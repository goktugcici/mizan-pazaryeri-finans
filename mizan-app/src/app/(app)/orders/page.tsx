import Link from "next/link";
import { requireRole } from "@/lib/auth";
import { getSellerCompany, getSellerOrders } from "@/lib/queries";
import { MARKETPLACE_LABELS } from "@/lib/constants";
import { formatDate, formatTRY } from "@/lib/money";
import { Icon } from "@/components/icons";
import { Card, EmptyState, PageHeader } from "@/components/ui";
import { StatusBadge } from "@/components/status-badge";
import { bulkCreateMissingInvoicesAction, createInvoiceAction } from "@/lib/actions/invoices";
import { approveVarianceAction } from "@/lib/actions/reconciliation";

export const dynamic = "force-dynamic";

const tabs = [
  { key: "ALL", label: "Tümü" },
  { key: "ISSUES", label: "Açık işler" },
  { key: "MISSING_INVOICE", label: "Fatura eksik" },
  { key: "VARIANCE", label: "Fark var" },
  { key: "MATCHED", label: "Eşleşen" },
  { key: "APPROVED", label: "Onaylanan" },
];

export default async function OrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ marketplace?: string; status?: string }>;
}) {
  const session = await requireRole(["SELLER_OWNER", "STAFF"]);
  const company = await getSellerCompany(session.tenant.id);
  const params = await searchParams;
  const status = params.status ?? "ALL";
  const marketplace = params.marketplace ?? "";

  if (!company) {
    return <EmptyState title="Şirket bulunamadı" description="Demo verisini yükleyin." />;
  }

  const { rows, counts } = await getSellerOrders(company.id, { marketplace, status });

  const tabHref = (key: string) => {
    const query = new URLSearchParams();
    if (key !== "ALL") query.set("status", key);
    if (marketplace) query.set("marketplace", marketplace);
    const suffix = query.toString();
    return suffix ? `/orders?${suffix}` : "/orders";
  };

  return (
    <div>
      <PageHeader
        eyebrow="Ekim 2026 · Demo verisi"
        title="Sipariş & Mutabakat"
        description="Pazaryeri siparişlerini hakediş, komisyon, iade ve fatura ile eşleştirin."
        actions={
          <>
            <form action={bulkCreateMissingInvoicesAction}>
              <input type="hidden" name="companyId" value={company.id} />
              <button type="submit" className="btn-secondary">
                <Icon name="invoices" className="h-4 w-4" />
                Eksik faturaları oluştur
              </button>
            </form>
            <Link href="/invoices" className="btn-primary">
              <Icon name="download" className="h-4 w-4" />
              Faturalar
            </Link>
          </>
        }
      />

      <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {tabs.map((tab) => {
            const active = status === tab.key;
            const count = counts[tab.key as keyof typeof counts] ?? 0;
            return (
              <Link
                key={tab.key}
                href={tabHref(tab.key)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-semibold transition ${
                  active
                    ? "bg-navy-900 text-white"
                    : "border border-surface-200 bg-white text-ink-500 hover:bg-surface-50"
                }`}
              >
                {tab.label}
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[9px] ${
                    active ? "bg-white/15 text-white" : "bg-surface-100 text-ink-500"
                  }`}
                >
                  {count}
                </span>
              </Link>
            );
          })}
        </div>

        <form method="get" className="flex items-center gap-2">
          {status !== "ALL" ? <input type="hidden" name="status" value={status} /> : null}
          <select name="marketplace" defaultValue={marketplace} className="select h-9 w-44 py-0 text-xs">
            <option value="">Tüm pazaryerleri</option>
            <option value="TRENDYOL">Trendyol</option>
            <option value="HEPSIBURADA">Hepsiburada</option>
          </select>
          <button type="submit" className="btn-secondary btn-sm h-9">
            <Icon name="search" className="h-3.5 w-3.5" />
            Filtrele
          </button>
          {marketplace ? (
            <Link href={status === "ALL" ? "/orders" : `/orders?status=${status}`} className="btn-ghost btn-sm h-9">
              Temizle
            </Link>
          ) : null}
        </form>
      </div>

      <Card>
        <div className="table-wrap">
          <table className="table min-w-[980px]">
            <thead>
              <tr>
                <th>Sipariş</th>
                <th>Tarih</th>
                <th>Pazaryeri</th>
                <th>Brüt</th>
                <th>Hakediş</th>
                <th>Fark</th>
                <th>Durum</th>
                <th className="text-right">Aksiyon</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ order, result }) => (
                <tr key={order.id}>
                  <td>
                    <Link href={`/orders/${order.id}`} className="font-semibold text-navy-900 hover:text-teal-700">
                      {order.orderNo}
                    </Link>
                    <p className="text-[10px] text-ink-400">{order.customerName}</p>
                  </td>
                  <td className="whitespace-nowrap">{formatDate(order.orderedAt)}</td>
                  <td>
                    <span className="rounded-md bg-surface-100 px-2 py-1 text-[10px] font-semibold text-ink-700">
                      {MARKETPLACE_LABELS[order.marketplace] ?? order.marketplace}
                    </span>
                  </td>
                  <td>{formatTRY(order.grossKurus)}</td>
                  <td>
                    {result.settlementLineCount > 0 ? formatTRY(result.actualNetKurus) : "—"}
                  </td>
                  <td>
                    {result.varianceKurus === 0 ? (
                      <span className="text-ink-400">—</span>
                    ) : (
                      <span className={result.varianceKurus < 0 ? "font-semibold text-red-700" : "font-semibold text-emerald-700"}>
                        {result.varianceKurus > 0 ? "+" : ""}
                        {formatTRY(result.varianceKurus)}
                      </span>
                    )}
                  </td>
                  <td>
                    <StatusBadge status={result.status} kind="reconciliation" />
                  </td>
                  <td>
                    <div className="flex items-center justify-end gap-1.5">
                      {result.status === "MISSING_INVOICE" ? (
                        <form action={createInvoiceAction}>
                          <input type="hidden" name="orderId" value={order.id} />
                          <button type="submit" className="btn-teal btn-sm">
                            Fatura kes
                          </button>
                        </form>
                      ) : null}
                      {result.status === "VARIANCE" ? (
                        <form action={approveVarianceAction}>
                          <input type="hidden" name="orderId" value={order.id} />
                          <button type="submit" className="btn-secondary btn-sm">
                            Onayla
                          </button>
                        </form>
                      ) : null}
                      <Link href={`/orders/${order.id}`} className="btn-ghost btn-sm">
                        Detay
                        <Icon name="chevron-right" className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {rows.length === 0 ? (
          <EmptyState title="Bu filtrede sipariş yok" description="Filtreleri temizleyip tekrar deneyin." />
        ) : null}
      </Card>

      <p className="mt-3 text-[10px] text-ink-400">
        Demo notu: Sipariş, hakediş ve fatura verileri gerçek API yerine seed verisinden gelir. Fatura
        kesme ve fark onaylama işlemleri veritabanına yazılır.
      </p>
    </div>
  );
}
