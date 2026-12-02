"use server";

import { revalidatePath } from "next/cache";
import { authorizeAction } from "@/lib/auth";
import { prisma } from "@/lib/db";

function computeVatKurus(lines: { unitPriceKurus: number; quantity: number; discountKurus: number; vatRate: number }[]) {
  return lines.reduce((total, line) => {
    const gross = line.unitPriceKurus * line.quantity - line.discountKurus;
    const net = Math.round((gross * 100) / (100 + line.vatRate));
    return total + (gross - net);
  }, 0);
}

async function createInvoiceRecord(orderId: string, tenantId: string) {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { orderLines: true, invoice: true, company: true },
  });

  if (!order || order.invoice || order.company.tenantId !== tenantId) return null;

  const count = await prisma.invoice.count({ where: { companyId: order.companyId } });
  const year = new Date().getFullYear();
  const invoiceNo = `MZN-${year}-${String(count + 1).padStart(5, "0")}`;
  const vatKurus = computeVatKurus(order.orderLines);

  const invoice = await prisma.invoice.create({
    data: {
      companyId: order.companyId,
      orderId: order.id,
      invoiceNo,
      type: order.company.eInvoiceStatus === "ACTIVE" ? "E_FATURA" : "E_ARSIV",
      status: "SENT",
      issuedAt: new Date(),
      totalKurus: order.grossKurus,
      vatKurus,
    },
  });

  await prisma.auditLog.create({
    data: {
      tenantId: order.company.tenantId,
      action: "INVOICE_CREATED",
      entity: "Invoice",
      entityId: invoice.id,
      metadata: JSON.stringify({ orderNo: order.orderNo, invoiceNo }),
    },
  });

  return invoice;
}

export async function createInvoiceForOrder(orderId: string) {
  const session = await authorizeAction(["SELLER_OWNER", "STAFF"]);
  if (!session) return { ok: false, invoiceId: null, error: "Yetkisiz erişim." };

  const invoice = await createInvoiceRecord(orderId, session.tenant.id);
  revalidatePath("/dashboard");
  revalidatePath("/orders");
  revalidatePath(`/orders/${orderId}`);
  revalidatePath("/invoices");
  return { ok: Boolean(invoice), invoiceId: invoice?.id ?? null };
}

export async function bulkCreateMissingInvoices(companyId: string) {
  const session = await authorizeAction(["SELLER_OWNER", "STAFF"]);
  if (!session) return { ok: false, created: 0, error: "Yetkisiz erişim." };

  const company = await prisma.company.findFirst({
    where: { id: companyId, tenantId: session.tenant.id },
  });
  if (!company) return { ok: false, created: 0, error: "Şirket bulunamadı." };

  const orders = await prisma.order.findMany({
    where: { companyId },
    select: { id: true },
    orderBy: { orderedAt: "asc" },
  });

  let created = 0;
  for (const order of orders) {
    const invoice = await createInvoiceRecord(order.id, session.tenant.id);
    if (invoice) created += 1;
  }

  revalidatePath("/dashboard");
  revalidatePath("/orders");
  revalidatePath("/invoices");
  return { ok: true, created };
}

export async function createInvoiceAction(formData: FormData) {
  const orderId = String(formData.get("orderId") ?? "");
  if (!orderId) return;
  await createInvoiceForOrder(orderId);
}

export async function bulkCreateMissingInvoicesAction(formData: FormData) {
  const companyId = String(formData.get("companyId") ?? "");
  if (!companyId) return;
  await bulkCreateMissingInvoices(companyId);
}
