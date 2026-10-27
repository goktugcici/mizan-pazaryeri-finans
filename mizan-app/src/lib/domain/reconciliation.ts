export const RECONCILIATION_TOLERANCE_KURUS = 1;

export type SettlementLineInput = {
  id: string;
  type: string;
  amountKurus: number;
  description: string;
};

export type ReconcileOrderInput = {
  id: string;
  orderNo: string;
  marketplace: string;
  grossKurus: number;
  status: string;
  orderedAt?: Date | string;
  expectedCommissionRate?: number;
  expectedCargoKurus?: number;
  expectedWithholdingRate?: number;
  expectedOtherKurus?: number;
  invoice: { id: string; status: string } | null;
  returns: { amountKurus: number }[];
  settlementLines: SettlementLineInput[];
  approved?: boolean;
};

export type ReconcileIssueCode =
  | "MISSING_INVOICE"
  | "RETURN_NOT_REFLECTED"
  | "SETTLEMENT_VARIANCE"
  | "PENDING_SETTLEMENT"
  | "COMMISSION_VARIANCE"
  | "CARGO_VARIANCE"
  | "WITHHOLDING_VARIANCE"
  | "OTHER_VARIANCE";

export type ReconcileIssue = {
  code: ReconcileIssueCode;
  label: string;
  amountKurus: number;
};

export type ReconcileStatus = "MATCHED" | "APPROVED" | "MISSING_INVOICE" | "VARIANCE" | "PENDING";

export type ReconcileResult = {
  orderId: string;
  orderNo: string;
  marketplace: string;
  grossKurus: number;
  returnKurus: number;
  actualReturnKurus: number;
  commissionKurus: number;
  cargoKurus: number;
  withholdingKurus: number;
  otherKurus: number;
  expectedReturnKurus: number;
  expectedCommissionKurus: number;
  expectedCargoKurus: number;
  expectedWithholdingKurus: number;
  expectedOtherKurus: number;
  expectedNetKurus: number;
  actualNetKurus: number;
  varianceKurus: number;
  settlementLineCount: number;
  status: ReconcileStatus;
  approved: boolean;
  issues: ReconcileIssue[];
};

const abs = (value: number) => Math.abs(value);

function pushIssue(
  issues: ReconcileIssue[],
  differenceKurus: number,
  code: ReconcileIssueCode,
  label: string,
) {
  if (abs(differenceKurus) > RECONCILIATION_TOLERANCE_KURUS) {
    issues.push({ code, label, amountKurus: differenceKurus });
  }
}

export function reconcileOrder(input: ReconcileOrderInput): ReconcileResult {
  const lines = input.settlementLines ?? [];
  const returns = input.returns ?? [];
  const returnKurus = returns.reduce((total, item) => total + abs(item.amountKurus), 0);

  const actualReturnKurus = lines
    .filter((line) => line.type === "RETURN")
    .reduce((total, line) => total + abs(line.amountKurus), 0);

  const commissionKurus = lines
    .filter((line) => line.type === "COMMISSION")
    .reduce((total, line) => total + abs(line.amountKurus), 0);

  const cargoKurus = lines
    .filter((line) => line.type === "CARGO")
    .reduce((total, line) => total + abs(line.amountKurus), 0);

  const withholdingKurus = lines
    .filter((line) => line.type === "WITHHOLDING")
    .reduce((total, line) => total + abs(line.amountKurus), 0);

  const otherKurus = lines
    .filter((line) => line.type === "OTHER")
    .reduce((total, line) => total + line.amountKurus, 0);

  const actualNetKurus = lines.reduce((total, line) => total + line.amountKurus, 0);

  const expectedCommissionKurus =
    input.expectedCommissionRate !== undefined
      ? Math.round(input.grossKurus * input.expectedCommissionRate)
      : commissionKurus;

  const expectedCargoKurus = input.expectedCargoKurus ?? cargoKurus;

  const expectedWithholdingKurus =
    input.expectedWithholdingRate !== undefined
      ? Math.round(input.grossKurus * input.expectedWithholdingRate)
      : withholdingKurus;

  const expectedOtherKurus = input.expectedOtherKurus ?? otherKurus;

  // Expected payout is modelled from marketplace rules, not from the lines that
  // the marketplace actually sent. This is what makes amount-level variances visible.
  const expectedNetKurus =
    input.grossKurus -
    returnKurus -
    expectedCommissionKurus -
    expectedCargoKurus -
    expectedWithholdingKurus +
    expectedOtherKurus;

  const varianceKurus = actualNetKurus - expectedNetKurus;
  const approved = Boolean(input.approved);
  const issues: ReconcileIssue[] = [];

  if (lines.length === 0) {
    issues.push({
      code: "PENDING_SETTLEMENT",
      label: "Hakediş bekleniyor",
      amountKurus: input.grossKurus,
    });
  }

  if (!input.invoice) {
    issues.push({
      code: "MISSING_INVOICE",
      label: "Fatura kesilmemiş",
      amountKurus: input.grossKurus,
    });
  }

  pushIssue(issues, returnKurus - actualReturnKurus, "RETURN_NOT_REFLECTED", "İade farkı");
  pushIssue(
    issues,
    expectedCommissionKurus - commissionKurus,
    "COMMISSION_VARIANCE",
    "Komisyon farkı",
  );
  pushIssue(issues, expectedCargoKurus - cargoKurus, "CARGO_VARIANCE", "Kargo farkı");
  pushIssue(
    issues,
    expectedWithholdingKurus - withholdingKurus,
    "WITHHOLDING_VARIANCE",
    "Stopaj farkı",
  );
  pushIssue(issues, expectedOtherKurus - otherKurus, "OTHER_VARIANCE", "Diğer kesinti farkı");

  if (lines.length > 0 && abs(varianceKurus) > RECONCILIATION_TOLERANCE_KURUS) {
    const hasSpecificIssue = issues.some((issue) => issue.code !== "MISSING_INVOICE" && issue.code !== "PENDING_SETTLEMENT");
    if (!hasSpecificIssue) {
      issues.push({
        code: "SETTLEMENT_VARIANCE",
        label: "Hakediş farkı",
        amountKurus: varianceKurus,
      });
    }
  }

  let status: ReconcileStatus = "MATCHED";
  if (approved) status = "APPROVED";
  else if (lines.length === 0) status = "PENDING";
  else if (!input.invoice) status = "MISSING_INVOICE";
  else if (abs(varianceKurus) > RECONCILIATION_TOLERANCE_KURUS) status = "VARIANCE";

  return {
    orderId: input.id,
    orderNo: input.orderNo,
    marketplace: input.marketplace,
    grossKurus: input.grossKurus,
    returnKurus,
    actualReturnKurus,
    commissionKurus,
    cargoKurus,
    withholdingKurus,
    otherKurus,
    expectedReturnKurus: returnKurus,
    expectedCommissionKurus,
    expectedCargoKurus,
    expectedWithholdingKurus,
    expectedOtherKurus,
    expectedNetKurus,
    actualNetKurus,
    varianceKurus,
    settlementLineCount: lines.length,
    status,
    approved,
    issues,
  };
}

export function reconcileMany(orders: ReconcileOrderInput[]) {
  return orders.map(reconcileOrder);
}

export function isOpenIssue(result: ReconcileResult) {
  return result.status !== "MATCHED" && result.status !== "APPROVED";
}
