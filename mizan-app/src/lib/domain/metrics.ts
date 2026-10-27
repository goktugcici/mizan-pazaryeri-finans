import { reconcileOrder, type ReconcileResult } from "./reconciliation";

export type MetricOrderLine = {
  quantity: number;
  unitPriceKurus: number;
  discountKurus: number;
  vatRate: number;
  product: {
    id: string;
    name: string;
    sku: string;
    costKurus: number;
  };
};

export type MetricOrder = {
  id: string;
  orderNo: string;
  marketplace: string;
  grossKurus: number;
  status: string;
  orderedAt: Date | string;
  expectedCommissionRate: number;
  expectedCargoKurus: number;
  expectedWithholdingRate: number;
  expectedOtherKurus: number;
  invoice: { id: string; status: string } | null;
  returns: { amountKurus: number }[];
  settlementLines: { id: string; type: string; amountKurus: number; description: string }[];
  reconciliationMatches: { status: string }[];
  orderLines: MetricOrderLine[];
};

export type MarketplaceBreakdown = {
  marketplace: string;
  orderCount: number;
  grossKurus: number;
  netSalesKurus: number;
  netPayoutKurus: number;
  profitKurus: number;
};

export type ProductBreakdown = {
  id: string;
  name: string;
  sku: string;
  quantity: number;
  revenueKurus: number;
  costKurus: number;
  profitKurus: number;
};

export type SellerMetrics = {
  grossSalesKurus: number;
  netSalesKurus: number;
  vatOutKurus: number;
  vatInKurus: number;
  vatPayableKurus: number;
  returnsKurus: number;
  commissionKurus: number;
  cargoKurus: number;
  withholdingKurus: number;
  otherKurus: number;
  netPayoutKurus: number;
  cogsKurus: number;
  netProfitKurus: number;
  profitMargin: number;
  orderCount: number;
  averageOrderKurus: number;
  missingInvoiceCount: number;
  openIssueCount: number;
  varianceKurus: number;
  cashInKurus: number;
  cashOutKurus: number;
  cashNetKurus: number;
  marketplaceBreakdown: MarketplaceBreakdown[];
  topProducts: ProductBreakdown[];
  issues: ReconcileResult[];
};

const vatExclusive = (grossKurus: number, vatRate: number) =>
  Math.round((grossKurus * 100) / (100 + vatRate));

export function calculateSellerMetrics(
  orders: MetricOrder[],
  bankTransactions: { amountKurus: number }[],
  taxPeriod?: { vatInKurus: number } | null,
): SellerMetrics {
  const marketplace = new Map<string, MarketplaceBreakdown>();
  const products = new Map<string, ProductBreakdown>();
  const issues: ReconcileResult[] = [];

  let grossSalesKurus = 0;
  let netSalesKurus = 0;
  let vatOutKurus = 0;
  let returnsKurus = 0;
  let commissionKurus = 0;
  let cargoKurus = 0;
  let withholdingKurus = 0;
  let otherKurus = 0;
  let netPayoutKurus = 0;
  let cogsKurus = 0;

  for (const order of orders) {
    const approved = order.reconciliationMatches.some((match) => match.status === "APPROVED");
    const result = reconcileOrder({ ...order, approved });
    if (result.status !== "MATCHED" && result.status !== "APPROVED") {
      issues.push(result);
    }

    const orderNetSales = order.orderLines.reduce(
      (total, line) => total + vatExclusive(line.unitPriceKurus * line.quantity - line.discountKurus, line.vatRate),
      0,
    );
    const orderVatOut = order.orderLines.reduce((total, line) => {
      const lineGross = line.unitPriceKurus * line.quantity - line.discountKurus;
      return total + (lineGross - vatExclusive(lineGross, line.vatRate));
    }, 0);
    const orderCogs = order.orderLines.reduce(
      (total, line) => total + line.product.costKurus * line.quantity,
      0,
    );
    const orderPayout =
      result.settlementLineCount > 0 ? result.actualNetKurus : result.expectedNetKurus;

    grossSalesKurus += order.grossKurus;
    netSalesKurus += orderNetSales;
    vatOutKurus += orderVatOut;
    returnsKurus += result.returnKurus;
    commissionKurus += result.commissionKurus;
    cargoKurus += result.cargoKurus;
    withholdingKurus += result.withholdingKurus;
    otherKurus += result.otherKurus;
    netPayoutKurus += orderPayout;
    cogsKurus += orderCogs;

    const currentMarketplace = marketplace.get(order.marketplace) ?? {
      marketplace: order.marketplace,
      orderCount: 0,
      grossKurus: 0,
      netSalesKurus: 0,
      netPayoutKurus: 0,
      profitKurus: 0,
    };
    currentMarketplace.orderCount += 1;
    currentMarketplace.grossKurus += order.grossKurus;
    currentMarketplace.netSalesKurus += orderNetSales;
    currentMarketplace.netPayoutKurus += orderPayout;
    currentMarketplace.profitKurus += orderNetSales - orderCogs;
    marketplace.set(order.marketplace, currentMarketplace);

    for (const line of order.orderLines) {
      const lineRevenue = vatExclusive(
        line.unitPriceKurus * line.quantity - line.discountKurus,
        line.vatRate,
      );
      const lineCost = line.product.costKurus * line.quantity;
      const currentProduct = products.get(line.product.id) ?? {
        id: line.product.id,
        name: line.product.name,
        sku: line.product.sku,
        quantity: 0,
        revenueKurus: 0,
        costKurus: 0,
        profitKurus: 0,
      };
      currentProduct.quantity += line.quantity;
      currentProduct.revenueKurus += lineRevenue;
      currentProduct.costKurus += lineCost;
      currentProduct.profitKurus += lineRevenue - lineCost;
      products.set(line.product.id, currentProduct);
    }
  }

  const vatInKurus = taxPeriod?.vatInKurus ?? 0;
  const vatPayableKurus = Math.max(0, vatOutKurus - vatInKurus);
  const netProfitKurus = netPayoutKurus - vatPayableKurus - cogsKurus;
  const cashInKurus = bankTransactions
    .filter((transaction) => transaction.amountKurus > 0)
    .reduce((total, transaction) => total + transaction.amountKurus, 0);
  const cashOutKurus = Math.abs(
    bankTransactions
      .filter((transaction) => transaction.amountKurus < 0)
      .reduce((total, transaction) => total + transaction.amountKurus, 0),
  );

  const priority: Record<string, number> = {
    MISSING_INVOICE: 0,
    VARIANCE: 1,
    PENDING: 2,
  };

  return {
    grossSalesKurus,
    netSalesKurus,
    vatOutKurus,
    vatInKurus,
    vatPayableKurus,
    returnsKurus,
    commissionKurus,
    cargoKurus,
    withholdingKurus,
    otherKurus,
    netPayoutKurus,
    cogsKurus,
    netProfitKurus,
    profitMargin: netSalesKurus > 0 ? netProfitKurus / netSalesKurus : 0,
    orderCount: orders.length,
    averageOrderKurus: orders.length > 0 ? Math.round(grossSalesKurus / orders.length) : 0,
    missingInvoiceCount: orders.filter((order) => !order.invoice).length,
    openIssueCount: issues.length,
    varianceKurus: issues.reduce((total, issue) => total + Math.abs(issue.varianceKurus), 0),
    cashInKurus,
    cashOutKurus,
    cashNetKurus: cashInKurus - cashOutKurus,
    marketplaceBreakdown: Array.from(marketplace.values()).sort((a, b) => b.grossKurus - a.grossKurus),
    topProducts: Array.from(products.values())
      .sort((a, b) => b.profitKurus - a.profitKurus)
      .slice(0, 5),
    issues: issues
      .sort((a, b) => (priority[a.status] ?? 9) - (priority[b.status] ?? 9))
      .slice(0, 6),
  };
}
