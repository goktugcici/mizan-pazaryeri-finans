import { describe, expect, it } from "vitest";
import { reconcileOrder, type ReconcileOrderInput } from "./reconciliation";

const baseOrder: ReconcileOrderInput = {
  id: "order-1",
  orderNo: "TY-2026-0001",
  marketplace: "TRENDYOL",
  grossKurus: 10000,
  status: "DELIVERED",
  expectedCommissionRate: 0.2,
  expectedCargoKurus: 500,
  expectedWithholdingRate: 0.01,
  expectedOtherKurus: 0,
  invoice: { id: "invoice-1", status: "SENT" },
  returns: [],
  settlementLines: [
    { id: "line-sale", type: "SALE", amountKurus: 10000, description: "Satış" },
    { id: "line-commission", type: "COMMISSION", amountKurus: -2000, description: "Komisyon" },
    { id: "line-cargo", type: "CARGO", amountKurus: -500, description: "Kargo" },
    { id: "line-withholding", type: "WITHHOLDING", amountKurus: -100, description: "Stopaj" },
  ],
};

describe("reconcileOrder", () => {
  it("matches a fully reconciled order", () => {
    const result = reconcileOrder(baseOrder);
    expect(result.status).toBe("MATCHED");
    expect(result.varianceKurus).toBe(0);
    expect(result.expectedNetKurus).toBe(7400);
    expect(result.actualNetKurus).toBe(7400);
    expect(result.issues).toHaveLength(0);
  });

  it("flags a commission difference", () => {
    const result = reconcileOrder({
      ...baseOrder,
      settlementLines: baseOrder.settlementLines.map((line) =>
        line.type === "COMMISSION" ? { ...line, amountKurus: -2200 } : line,
      ),
    });
    expect(result.status).toBe("VARIANCE");
    expect(result.varianceKurus).toBe(-200);
    expect(result.issues.some((issue) => issue.code === "COMMISSION_VARIANCE")).toBe(true);
  });

  it("flags a cargo difference", () => {
    const result = reconcileOrder({
      ...baseOrder,
      settlementLines: baseOrder.settlementLines.map((line) =>
        line.type === "CARGO" ? { ...line, amountKurus: -700 } : line,
      ),
    });
    expect(result.status).toBe("VARIANCE");
    expect(result.varianceKurus).toBe(-200);
    expect(result.issues.some((issue) => issue.code === "CARGO_VARIANCE")).toBe(true);
  });

  it("flags a missing withholding line", () => {
    const result = reconcileOrder({
      ...baseOrder,
      settlementLines: baseOrder.settlementLines.filter((line) => line.type !== "WITHHOLDING"),
    });
    expect(result.status).toBe("VARIANCE");
    expect(result.varianceKurus).toBe(100);
    expect(result.issues.some((issue) => issue.code === "WITHHOLDING_VARIANCE")).toBe(true);
  });

  it("flags a return that is not reflected in the settlement", () => {
    const result = reconcileOrder({
      ...baseOrder,
      returns: [{ amountKurus: 2000 }],
      settlementLines: baseOrder.settlementLines.filter((line) => line.type !== "RETURN"),
    });
    expect(result.status).toBe("VARIANCE");
    expect(result.varianceKurus).toBe(2000);
    expect(result.issues.some((issue) => issue.code === "RETURN_NOT_REFLECTED")).toBe(true);
  });

  it("prioritizes a missing invoice over a variance", () => {
    const result = reconcileOrder({ ...baseOrder, invoice: null });
    expect(result.status).toBe("MISSING_INVOICE");
    expect(result.issues.some((issue) => issue.code === "MISSING_INVOICE")).toBe(true);
  });

  it("marks an order without settlement lines as pending", () => {
    const result = reconcileOrder({ ...baseOrder, settlementLines: [] });
    expect(result.status).toBe("PENDING");
    expect(result.issues.some((issue) => issue.code === "PENDING_SETTLEMENT")).toBe(true);
  });

  it("marks an approved variance as approved", () => {
    const result = reconcileOrder({
      ...baseOrder,
      approved: true,
      settlementLines: baseOrder.settlementLines.map((line) =>
        line.type === "COMMISSION" ? { ...line, amountKurus: -2200 } : line,
      ),
    });
    expect(result.status).toBe("APPROVED");
    expect(result.approved).toBe(true);
  });
});
