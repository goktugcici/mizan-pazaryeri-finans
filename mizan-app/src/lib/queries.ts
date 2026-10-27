import { prisma } from "@/lib/db";
import { calculateSellerMetrics, type MetricOrder, type SellerMetrics } from "@/lib/domain/metrics";
import { reconcileOrder, type ReconcileResult } from "@/lib/domain/reconciliation";

const orderInclude = {
  orderLines: { include: { product: true } },
  invoice: true,
  returns: true,
  settlementLines: true,
  reconciliationMatches: true,
} as const;

export async function getSellerCompany(tenantId: string) {
  return prisma.company.findFirst({
    where: { tenantId },
    orderBy: { createdAt: "asc" },
  });
}

export async function getSellerDashboard(companyId: string) {
  const [company, orders, bankTransactions, taxPeriod] = await Promise.all([
    prisma.company.findUnique({ where: { id: companyId } }),
    prisma.order.findMany({
      where: { companyId },
      include: orderInclude,
      orderBy: { orderedAt: "desc" },
    }),
    prisma.bankTransaction.findMany({
      where: { companyId },
      orderBy: { transactionDate: "desc" },
    }),
    prisma.taxPeriod.findFirst({
      where: { companyId, period: "2026-10" },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  const metrics = calculateSellerMetrics(orders, bankTransactions, taxPeriod);
  return { company, orders, bankTransactions, taxPeriod, metrics };
}

export type SellerOrderRow = {
  order: Awaited<ReturnType<typeof prisma.order.findMany>>[number];
  result: ReconcileResult;
};

export async function getSellerOrders(companyId: string, filters?: { marketplace?: string; status?: string }) {
  const orders = await prisma.order.findMany({
    where: {
      companyId,
      ...(filters?.marketplace ? { marketplace: filters.marketplace } : {}),
    },
    include: orderInclude,
    orderBy: { orderedAt: "desc" },
  });

  const rows = orders.map((order) => {
    const approved = order.reconciliationMatches.some((match) => match.status === "APPROVED");
    return {
      order,
      result: reconcileOrder({ ...order, approved }),
    };
  });

  const filtered = rows.filter(({ result }) => {
    if (!filters?.status || filters.status === "ALL") return true;
    if (filters.status === "ISSUES") return result.status !== "MATCHED" && result.status !== "APPROVED";
    return result.status === filters.status;
  });

  const counts = {
    ALL: rows.length,
    ISSUES: rows.filter(({ result }) => result.status !== "MATCHED" && result.status !== "APPROVED").length,
    MISSING_INVOICE: rows.filter(({ result }) => result.status === "MISSING_INVOICE").length,
    VARIANCE: rows.filter(({ result }) => result.status === "VARIANCE").length,
    MATCHED: rows.filter(({ result }) => result.status === "MATCHED").length,
    APPROVED: rows.filter(({ result }) => result.status === "APPROVED").length,
    PENDING: rows.filter(({ result }) => result.status === "PENDING").length,
  };

  return { rows: filtered, counts };
}

export async function getOrderDetail(companyId: string, orderId: string) {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: {
      company: true,
      orderLines: { include: { product: true } },
      invoice: true,
      returns: true,
      settlementLines: true,
      reconciliationMatches: true,
    },
  });

  if (!order || order.companyId !== companyId) return null;

  const approved = order.reconciliationMatches.some((match) => match.status === "APPROVED");
  const result = reconcileOrder({ ...order, approved });
  return { order, result };
}

export async function getInvoices(companyId: string) {
  const invoices = await prisma.invoice.findMany({
    where: { companyId },
    include: { order: true },
    orderBy: { issuedAt: "desc" },
  });

  const summary = {
    count: invoices.length,
    totalKurus: invoices.reduce((total, invoice) => total + invoice.totalKurus, 0),
    vatKurus: invoices.reduce((total, invoice) => total + invoice.vatKurus, 0),
    sent: invoices.filter((invoice) => invoice.status === "SENT").length,
    accepted: invoices.filter((invoice) => invoice.status === "ACCEPTED").length,
  };

  return { invoices, summary };
}

export async function getMissingInvoiceOrders(companyId: string) {
  return prisma.order.findMany({
    where: { companyId, invoice: null },
    include: { orderLines: { include: { product: true } } },
    orderBy: { orderedAt: "asc" },
  });
}

export async function getAccountantDashboard(tenantId: string) {
  const companies = await prisma.company.findMany({
    where: { tenantId },
    include: {
      documents: true,
      taxPeriods: { orderBy: { period: "desc" } },
      orders: { select: { grossKurus: true } },
      invoices: { select: { status: true } },
    },
    orderBy: { name: "asc" },
  });

  const latestPeriod = (periods: { period: string; vatOutKurus: number; vatInKurus: number }[]) => periods[0] ?? null;

  const clients = companies.map((company) => {
    const period = latestPeriod(company.taxPeriods);
    return {
      id: company.id,
      name: company.name,
      taxNo: company.taxNo,
      eInvoiceStatus: company.eInvoiceStatus,
      missingDocs: company.documents.filter((document) => document.status === "MISSING").length,
      pendingDocs: company.documents.filter((document) => document.status === "UPLOADED").length,
      invoiceCount: company.invoices.length,
      salesKurus: company.orders.reduce((total, order) => total + order.grossKurus, 0),
      period: period?.period ?? "—",
      vatPayableKurus: period ? Math.max(0, period.vatOutKurus - period.vatInKurus) : 0,
    };
  });

  const recentDocuments = await prisma.document.findMany({
    where: { company: { tenantId } },
    include: { company: true },
    orderBy: { createdAt: "desc" },
    take: 8,
  });

  return {
    clients,
    recentDocuments,
    summary: {
      clientCount: clients.length,
      missingDocs: clients.reduce((total, client) => total + client.missingDocs, 0),
      pendingDocs: clients.reduce((total, client) => total + client.pendingDocs, 0),
      totalSalesKurus: clients.reduce((total, client) => total + client.salesKurus, 0),
      totalVatKurus: clients.reduce((total, client) => total + client.vatPayableKurus, 0),
    },
  };
}

export async function getAccountantClient(tenantId: string, companyId: string) {
  const company = await prisma.company.findUnique({
    where: { id: companyId },
    include: {
      tenant: true,
      documents: { orderBy: { createdAt: "desc" } },
      taxPeriods: { orderBy: { period: "desc" } },
      orders: {
        include: orderInclude,
        orderBy: { orderedAt: "desc" },
      },
      invoices: { orderBy: { issuedAt: "desc" } },
    },
  });

  if (!company || company.tenantId !== tenantId) return null;

  const metrics = calculateSellerMetrics(
    company.orders as MetricOrder[],
    [],
    company.taxPeriods[0] ?? null,
  );

  return { company, metrics };
}

export async function getIntegrations(companyId: string) {
  return prisma.company.findUnique({
    where: { id: companyId },
    include: { marketplaceConnections: true },
  });
}

export async function getRecentAuditLogs(tenantId: string, take = 8) {
  return prisma.auditLog.findMany({
    where: { tenantId },
    orderBy: { createdAt: "desc" },
    take,
  });
}

export type { SellerMetrics, MetricOrder };
