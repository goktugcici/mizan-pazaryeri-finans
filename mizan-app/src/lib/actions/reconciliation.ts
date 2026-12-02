"use server";

import { revalidatePath } from "next/cache";
import { authorizeAction } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { reconcileOrder } from "@/lib/domain/reconciliation";

export async function approveVariance(orderId: string, note?: string) {
  const session = await authorizeAction(["SELLER_OWNER", "STAFF"]);
  if (!session) return { ok: false, error: "Yetkisiz erişim." };

  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: {
      invoice: true,
      returns: true,
      settlementLines: true,
      reconciliationMatches: true,
      company: true,
    },
  });

  if (!order || order.company.tenantId !== session.tenant.id) {
    return { ok: false, error: "Sipariş bulunamadı." };
  }
  if (order.settlementLines.length === 0) {
    return { ok: false, error: "Bu sipariş için hakediş satırı yok." };
  }

  const result = reconcileOrder({
    ...order,
    approved: false,
  });

  const line = order.settlementLines[0];
  await prisma.reconciliationMatch.upsert({
    where: {
      orderId_settlementLineId: {
        orderId: order.id,
        settlementLineId: line.id,
      },
    },
    update: {
      status: "APPROVED",
      varianceKurus: result.varianceKurus,
      note: note ?? "Manuel onay",
    },
    create: {
      orderId: order.id,
      settlementLineId: line.id,
      status: "APPROVED",
      varianceKurus: result.varianceKurus,
      note: note ?? "Manuel onay",
    },
  });

  await prisma.auditLog.create({
    data: {
      tenantId: order.company.tenantId,
      action: "RECONCILIATION_APPROVED",
      entity: "Order",
      entityId: order.id,
      metadata: JSON.stringify({ orderNo: order.orderNo, varianceKurus: result.varianceKurus }),
    },
  });

  revalidatePath("/dashboard");
  revalidatePath("/orders");
  revalidatePath(`/orders/${orderId}`);
  return { ok: true };
}

export async function approveVarianceAction(formData: FormData) {
  const orderId = String(formData.get("orderId") ?? "");
  if (!orderId) return;
  await approveVariance(orderId, "Panelden onaylandı");
}
