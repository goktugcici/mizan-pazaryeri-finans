"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";

function computeVatKurus(lines: { unitPriceKurus: number; quantity: number; discountKurus: number; vatRate: number }[]) {
  return lines.reduce((total, line) => {
    const gross = line.unitPriceKurus * line.quantity - line.discountKurus;
    const net = Math.round((gross * 100) / (100 + line.vatRate));
    return total + (gross - net);
  }, 0);
}

async function createInvoiceRecord(orderId: string) {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { orderLines: true, invoice: true, company: true },
  });

  if (!order || order.invoice) return null;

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
  const invoice = await createInvoiceRecord(orderId);
  revalidatePath("/dashboard");
  revalidatePath("/orders");
  revalidatePath(`/orders/${orderId}`);
  revalidatePath("/invoices");
  return { ok: Boolean(invoice), invoiceId: invoice?.id ?? null };
}

export async function bulkCreateMissingInvoices(companyId: string) {
  const orders = await prisma.order.findMany({
    where: { companyId, invoice: null },
    select: { id: true },
    orderBy: { orderedAt: "asc" },
  });

  let created = 0;
  for (const order of orders) {
    const invoice = await createInvoiceRecord(order.id);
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
