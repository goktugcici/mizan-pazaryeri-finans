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

  const orders = await prisma.order.findMany({
    where: { companyId },
    include: {
      invoice: true,
      returns: true,
      settlementLines: true,
    },
    orderBy: { orderedAt: "asc" },
  });

  const rows: (string | number)[][] = [
    [
      "Sipariş No",
      "Pazaryeri",
      "Tarih",
      "Müşteri",
      "Brüt (TL)",
      "Hakediş (TL)",
      "Komisyon (TL)",
      "Kargo (TL)",
      "Stopaj (TL)",
      "İade (TL)",
      "Fatura No",
      "Fatura Durumu",
    ],
  ];

  for (const order of orders) {
    const commission = order.settlementLines
      .filter((line) => line.type === "COMMISSION")
      .reduce((total, line) => total + Math.abs(line.amountKurus), 0);
    const cargo = order.settlementLines
      .filter((line) => line.type === "CARGO")
      .reduce((total, line) => total + Math.abs(line.amountKurus), 0);
    const withholding = order.settlementLines
      .filter((line) => line.type === "WITHHOLDING")
      .reduce((total, line) => total + Math.abs(line.amountKurus), 0);
    const returns = order.returns.reduce((total, item) => total + item.amountKurus, 0);
    const payout = order.settlementLines.reduce((total, line) => total + line.amountKurus, 0);

    rows.push([
      order.orderNo,
      order.marketplace,
      order.orderedAt.toISOString().slice(0, 10),
      order.customerName,
      (order.grossKurus / 100).toFixed(2),
      (payout / 100).toFixed(2),
      (commission / 100).toFixed(2),
      (cargo / 100).toFixed(2),
      (withholding / 100).toFixed(2),
      (returns / 100).toFixed(2),
      order.invoice?.invoiceNo ?? "",
      order.invoice?.status ?? "YOK",
    ]);
  }

  return csvResponse(`mizan-siparisler-${company.name.replace(/\s+/g, "-")}.csv`, toCsv(rows));
}
