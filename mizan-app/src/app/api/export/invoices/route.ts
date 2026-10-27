import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { csvResponse, toCsv } from "@/lib/csv";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const session = await getSession();
  if (!session) return new Response("Yetkisiz", { status: 401 });

  const url = new URL(request.url);
  const companyId = url.searchParams.get("companyId");
  if (!companyId) return new Response("companyId gerekli", { status: 400 });

  const company = await prisma.company.findFirst({
    where: { id: companyId, tenantId: session.tenant.id },
  });
  if (!company) return new Response("Şirket bulunamadı", { status: 404 });

  const invoices = await prisma.invoice.findMany({
    where: { companyId },
    include: { order: true },
    orderBy: { issuedAt: "asc" },
  });

  const rows: (string | number)[][] = [
    ["Fatura No", "Sipariş No", "Tarih", "Tür", "Durum", "Toplam (TL)", "KDV (TL)"],
    ...invoices.map((invoice) => [
      invoice.invoiceNo,
      invoice.order?.orderNo ?? "",
      invoice.issuedAt.toISOString().slice(0, 10),
      invoice.type,
      invoice.status,
      (invoice.totalKurus / 100).toFixed(2),
      (invoice.vatKurus / 100).toFixed(2),
    ]),
  ];

  return csvResponse(`mizan-faturalar-${company.name.replace(/\s+/g, "-")}.csv`, toCsv(rows));
}
