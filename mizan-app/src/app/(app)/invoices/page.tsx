import Link from "next/link";
import type { ReactNode } from "react";
import { requireRole } from "@/lib/auth";
import { getInvoices, getMissingInvoiceOrders, getSellerCompany } from "@/lib/queries";
import { formatDate, formatTRY } from "@/lib/money";
import { Icon } from "@/components/icons";
import { Card, CardHeader, EmptyState, PageHeader, StatCard } from "@/components/ui";
import { StatusBadge } from "@/components/status-badge";
import { bulkCreateMissingInvoicesAction, createInvoiceAction } from "@/lib/actions/invoices";

export const dynamic = "force-dynamic";

export default async function InvoicesPage() {
  const session = await requireRole(["SELLER_OWNER", "STAFF"]);
  const company = await getSellerCompany(session.tenant.id);
  if (!company) return <EmptyState title="Şirket bulunamadı" />;

  const [{ invoices, summary }, missingOrders] = await Promise.all([
    getInvoices(company.id),
    getMissingInvoiceOrders(company.id),
  ]);

  return (
    <div>
      <PageHeader
        eyebrow="e-Belge · Demo entegrasyon"
        title="Faturalar"
        description="Siparişlerden oluşturulan e-Fatura/e-Arşiv kayıtları ve eksik fatura kuyruğu."
        actions={
          <>
            <Link href="/orders" className="btn-secondary">
              <Icon name="orders" className="h-4 w-4" />
              Siparişler
            </Link>
            <form action={bulkCreateMissingInvoicesAction}>
              <input type="hidden" name="companyId" value={company.id} />
              <button type="submit" className="btn-primary">
                <Icon name="sparkles" className="h-4 w-4" />
                Eksik faturaları oluştur
              </button>
            </form>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Toplam fatura"
          value={`${summary.count}`}
          hint={`${summary.sent} gönderildi · ${summary.accepted} kabul`}
          tone="teal"
          icon={<Icon name="invoices" className="h-4 w-4" />}
        />
        <StatCard
          label="Fatura tutarı"
          value={formatTRY(summary.totalKurus)}
          hint="KDV dahil"
          tone="navy"
          icon={<Icon name="banknote" className="h-4 w-4" />}
        />
        <StatCard
          label="KDV"
          value={formatTRY(summary.vatKurus)}
          hint="Faturalardaki KDV toplamı"
          tone="blue"
          icon={<Icon name="wallet" className="h-4 w-4" />}
        />
        <StatCard
          label="Eksik fatura"
          value={`${missingOrders.length}`}
          hint="Sipariş var, fatura yok"
          tone="red"
          icon={<Icon name="alert" className="h-4 w-4" />}
        />
      </div>

      {missingOrders.length > 0 ? (
        <Card className="mt-5 border-amber-200">
          <CardHeader
            title={`Fatura kesilmemiş ${missingOrders.length} sipariş`}
            description="Tek tek veya toplu olarak e-Fatura/e-Arşiv oluşturabilirsiniz."
            action={
              <form action={bulkCreateMissingInvoicesAction}>
                <input type="hidden" name="companyId" value={company.id} />
                <button type="submit" className="btn-teal btn-sm">
                  Hepsini oluştur
                </button>
              </form>
            }
          />
          <div className="divide-y divide-surface-100">
            {missingOrders.slice(0, 6).map((order) => (
              <div key={order.id} className="flex items-center gap-3 px-5 py-3">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-amber-50 text-amber-700">
                  <Icon name="invoices" className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-navy-900">{order.orderNo}</p>
                  <p className="text-[10px] text-ink-400">
                    {formatDate(order.orderedAt)} · {formatTRY(order.grossKurus)}
                  </p>
                </div>
                <form action={createInvoiceAction}>
                  <input type="hidden" name="orderId" value={order.id} />
                  <button type="submit" className="btn-secondary btn-sm">
                    Fatura kes
                  </button>
                </form>
              </div>
            ))}
          </div>
        </Card>
      ) : null}

      <Card className="mt-5">
        <CardHeader
          title="Fatura listesi"
          description="GİB entegrasyonu demo modunda; gerçek gönderim yapılmaz."
          action={<BadgeLike>{invoices.length} kayıt</BadgeLike>}
        />
        <div className="table-wrap">
          <table className="table min-w-[900px]">
            <thead>
              <tr>
                <th>Fatura no</th>
                <th>Sipariş</th>
                <th>Tarih</th>
                <th>Tür</th>
                <th>Durum</th>
                <th className="text-right">Toplam</th>
                <th className="text-right">KDV</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((invoice) => (
                <tr key={invoice.id}>
                  <td className="font-semibold text-navy-900">{invoice.invoiceNo}</td>
                  <td>
                    {invoice.order ? (
                      <Link href={`/orders/${invoice.order.id}`} className="link text-[11px]">
                        {invoice.order.orderNo}
                      </Link>
                    ) : (
                      "—"
                    )}
                  </td>
                  <td className="whitespace-nowrap">{formatDate(invoice.issuedAt)}</td>
                  <td>{invoice.type === "E_FATURA" ? "e-Fatura" : "e-Arşiv"}</td>
                  <td>
                    <StatusBadge status={invoice.status} kind="invoice" />
                  </td>
                  <td className="text-right font-semibold text-navy-900">{formatTRY(invoice.totalKurus)}</td>
                  <td className="text-right">{formatTRY(invoice.vatKurus)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {invoices.length === 0 ? <EmptyState title="Henüz fatura yok" /> : null}
      </Card>

      <p className="mt-3 text-[10px] text-ink-400">
        Üretim sürümünde bu ekran lisanslı bir Özel Entegratör API&apos;si ile GİB&apos;e bağlanacak;
        kontör, arşiv ve hata yönetimi aynı akışta olacak.
      </p>
    </div>
  );
}

function BadgeLike({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full bg-surface-100 px-2.5 py-1 text-[10px] font-semibold text-ink-500">
      {children}
    </span>
  );
}
