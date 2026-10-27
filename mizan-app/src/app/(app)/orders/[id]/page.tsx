import Link from "next/link";
import { notFound } from "next/navigation";
import { requireRole } from "@/lib/auth";
import { getOrderDetail, getSellerCompany } from "@/lib/queries";
import { MARKETPLACE_LABELS, INVOICE_STATUS_LABELS } from "@/lib/constants";
import { formatDate, formatTRY } from "@/lib/money";
import { Icon } from "@/components/icons";
import { Badge, Card, CardHeader, PageHeader } from "@/components/ui";
import { StatusBadge } from "@/components/status-badge";
import { createInvoiceAction } from "@/lib/actions/invoices";
import { approveVarianceAction } from "@/lib/actions/reconciliation";

export const dynamic = "force-dynamic";

const lineLabels: Record<string, string> = {
  SALE: "Satış",
  COMMISSION: "Komisyon",
  CARGO: "Kargo",
  WITHHOLDING: "Stopaj",
  RETURN: "İade",
  OTHER: "Diğer",
};

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await requireRole(["SELLER_OWNER", "STAFF"]);
  const { id } = await params;
  const company = await getSellerCompany(session.tenant.id);
  if (!company) notFound();

  const data = await getOrderDetail(company.id, id);
  if (!data) notFound();

  const { order, result } = data;

  return (
    <div>
      <PageHeader
        eyebrow={`${MARKETPLACE_LABELS[order.marketplace] ?? order.marketplace} · ${formatDate(order.orderedAt)}`}
        title={order.orderNo}
        description={`${order.customerName} · Sipariş durumu: ${order.status === "RETURNED" ? "İade" : "Teslim edildi"}`}
        actions={
          <>
            <Link href="/orders" className="btn-secondary">
              <Icon name="arrow-right" className="h-4 w-4 rotate-180" />
              Siparişler
            </Link>
            {!order.invoice ? (
              <form action={createInvoiceAction}>
                <input type="hidden" name="orderId" value={order.id} />
                <button type="submit" className="btn-teal">
                  <Icon name="invoices" className="h-4 w-4" />
                  Fatura kes
                </button>
              </form>
            ) : null}
            {result.status === "VARIANCE" ? (
              <form action={approveVarianceAction}>
                <input type="hidden" name="orderId" value={order.id} />
                <button type="submit" className="btn-primary">
                  <Icon name="check" className="h-4 w-4" />
                  Farkı onayla
                </button>
              </form>
            ) : null}
          </>
        }
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-ink-500">Sipariş özeti</p>
            <StatusBadge status={result.status} kind="reconciliation" />
          </div>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex items-center justify-between gap-3">
              <dt className="text-ink-500">Brüt satış</dt>
              <dd className="font-semibold text-navy-900">{formatTRY(order.grossKurus)}</dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-ink-500">Beklenen hakediş</dt>
              <dd className="font-semibold text-navy-900">{formatTRY(result.expectedNetKurus)}</dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-ink-500">Gelen hakediş</dt>
              <dd className="font-semibold text-navy-900">{formatTRY(result.actualNetKurus)}</dd>
            </div>
            <div className="flex items-center justify-between gap-3 border-t border-surface-100 pt-3">
              <dt className="font-semibold text-ink-700">Fark</dt>
              <dd className={result.varianceKurus === 0 ? "font-bold text-emerald-700" : "font-bold text-red-700"}>
                {result.varianceKurus === 0 ? "Fark yok" : formatTRY(result.varianceKurus)}
              </dd>
            </div>
          </dl>
        </Card>

        <Card className="p-5 lg:col-span-2">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-ink-500">Mutabakat kontrolleri</p>
              <p className="mt-1 text-[11px] text-ink-400">
                Komisyon, kargo, stopaj ve iade satırları beklenen kurallarla karşılaştırılır.
              </p>
            </div>
            <Icon name="shield" className="h-5 w-5 text-teal-600" />
          </div>
          {result.issues.length === 0 ? (
            <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-semibold text-emerald-800">
              Tüm satırlar eşleşti. Fatura ve hakediş tutarları tutarlı.
            </div>
          ) : (
            <div className="mt-4 space-y-2">
              {result.issues.map((issue) => (
                <div
                  key={`${issue.code}-${issue.amountKurus}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50/70 px-3 py-2.5"
                >
                  <span className="text-xs font-semibold text-amber-900">{issue.label}</span>
                  <span className="text-xs font-bold text-amber-800">{formatTRY(issue.amountKurus)}</span>
                </div>
              ))}
            </div>
          )}
          <div className="mt-4 grid grid-cols-2 gap-3 border-t border-surface-100 pt-4 text-xs sm:grid-cols-4">
            <div>
              <p className="text-ink-400">Komisyon</p>
              <p className="mt-1 font-semibold text-navy-900">{formatTRY(result.commissionKurus)}</p>
            </div>
            <div>
              <p className="text-ink-400">Kargo</p>
              <p className="mt-1 font-semibold text-navy-900">{formatTRY(result.cargoKurus)}</p>
            </div>
            <div>
              <p className="text-ink-400">Stopaj</p>
              <p className="mt-1 font-semibold text-navy-900">{formatTRY(result.withholdingKurus)}</p>
            </div>
            <div>
              <p className="text-ink-400">İade</p>
              <p className="mt-1 font-semibold text-navy-900">{formatTRY(result.returnKurus)}</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader title="Sipariş kalemleri" description="Ürün, adet, birim fiyat ve KDV." />
          <div className="table-wrap">
            <table className="table min-w-[640px]">
              <thead>
                <tr>
                  <th>Ürün</th>
                  <th>Adet</th>
                  <th>Birim</th>
                  <th>KDV</th>
                  <th className="text-right">Tutar</th>
                </tr>
              </thead>
              <tbody>
                {order.orderLines.map((line) => (
                  <tr key={line.id}>
                    <td>
                      <p className="font-semibold text-navy-900">{line.product.name}</p>
                      <p className="text-[10px] text-ink-400">{line.product.sku}</p>
                    </td>
                    <td>{line.quantity}</td>
                    <td>{formatTRY(line.unitPriceKurus)}</td>
                    <td>%{line.vatRate}</td>
                    <td className="text-right font-semibold text-navy-900">
                      {formatTRY(line.unitPriceKurus * line.quantity - line.discountKurus)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader title="Fatura" description="e-Fatura / e-Arşiv durumu." />
            <div className="p-5">
              {order.invoice ? (
                <dl className="space-y-2 text-xs">
                  <div className="flex justify-between gap-2">
                    <dt className="text-ink-500">No</dt>
                    <dd className="font-semibold text-navy-900">{order.invoice.invoiceNo}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-ink-500">Tür</dt>
                    <dd>{order.invoice.type === "E_FATURA" ? "e-Fatura" : "e-Arşiv"}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-ink-500">Durum</dt>
                    <dd>
                      <StatusBadge status={order.invoice.status} kind="invoice" />
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-ink-500">Tarih</dt>
                    <dd>{formatDate(order.invoice.issuedAt)}</dd>
                  </div>
                  <div className="flex justify-between gap-2 border-t border-surface-100 pt-2">
                    <dt className="text-ink-500">Toplam</dt>
                    <dd className="font-bold text-navy-900">{formatTRY(order.invoice.totalKurus)}</dd>
                  </div>
                </dl>
              ) : (
                <div className="rounded-xl border border-red-200 bg-red-50 p-3">
                  <p className="text-xs font-bold text-red-800">Fatura kesilmemiş</p>
                  <p className="mt-1 text-[10px] text-red-700">
                    Bu sipariş için e-Fatura/e-Arşiv oluşturulmamış. Yukarıdaki &quot;Fatura kes&quot;
                    butonunu kullanın.
                  </p>
                </div>
              )}
            </div>
          </Card>

          <Card>
            <CardHeader title="İadeler" description="Siparişe bağlı iade kayıtları." />
            <div className="p-5">
              {order.returns.length === 0 ? (
                <p className="text-xs text-ink-400">İade yok.</p>
              ) : (
                <div className="space-y-2">
                  {order.returns.map((item) => (
                    <div key={item.id} className="flex items-center justify-between gap-2 rounded-lg bg-surface-50 px-3 py-2">
                      <span className="text-xs text-ink-700">{item.reason}</span>
                      <span className="text-xs font-bold text-red-700">{formatTRY(item.amountKurus)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>

      <Card className="mt-4">
        <CardHeader
          title="Hakediş satırları"
          description="Pazaryeri ekstresinden gelen satış, kesinti ve iade hareketleri."
          action={<Badge tone="gray">{result.settlementLineCount} satır</Badge>}
        />
        <div className="table-wrap">
          <table className="table min-w-[640px]">
            <thead>
              <tr>
                <th>Tür</th>
                <th>Açıklama</th>
                <th className="text-right">Tutar</th>
              </tr>
            </thead>
            <tbody>
              {order.settlementLines.map((line) => (
                <tr key={line.id}>
                  <td>
                    <span className="rounded-md bg-surface-100 px-2 py-1 text-[10px] font-semibold text-ink-700">
                      {lineLabels[line.type] ?? line.type}
                    </span>
                  </td>
                  <td>{line.description}</td>
                  <td
                    className={`text-right font-semibold ${
                      line.amountKurus >= 0 ? "text-emerald-700" : "text-red-700"
                    }`}
                  >
                    {line.amountKurus > 0 ? "+" : ""}
                    {formatTRY(line.amountKurus)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <p className="mt-3 text-[10px] text-ink-400">
        Fatura durumu: {order.invoice ? INVOICE_STATUS_LABELS[order.invoice.status] : "Fatura yok"}.
        Bu ekran demo verisiyle çalışır; GİB&apos;e gerçek gönderim yapılmaz.
      </p>
    </div>
  );
}
