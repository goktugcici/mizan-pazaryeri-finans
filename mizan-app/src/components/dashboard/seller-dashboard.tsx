import Link from "next/link";
import { Icon } from "@/components/icons";
import { Card, CardHeader, EmptyState, MiniBarChart, PageHeader, StatCard } from "@/components/ui";
import { StatusBadge } from "@/components/status-badge";
import { MARKETPLACE_LABELS } from "@/lib/constants";
import type { SellerMetrics } from "@/lib/domain/metrics";
import { formatDate, formatPercent, formatTRY } from "@/lib/money";

export function SellerDashboard({
  companyName,
  metrics,
  bankTransactions,
  vatInKurus,
}: {
  companyName: string;
  metrics: SellerMetrics;
  bankTransactions: { id: string; transactionDate: Date; amountKurus: number; description: string }[];
  vatInKurus: number;
}) {
  const topIssue = metrics.issues[0];

  return (
    <div>
      <PageHeader
        eyebrow="Ekim 2026 · Demo verisi"
        title="Genel Bakış"
        description={`${companyName} için pazaryeri satışları, mutabakat ve vergi görünümü.`}
        actions={
          <>
            <Link href="/orders?status=ISSUES" className="btn-secondary">
              <Icon name="alert" className="h-4 w-4" />
              Açık işler ({metrics.openIssueCount})
            </Link>
            <Link href="/invoices" className="btn-primary">
              <Icon name="invoices" className="h-4 w-4" />
              Faturalar
            </Link>
          </>
        }
      />

      {topIssue ? (
        <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-amber-100 text-amber-700">
              <Icon name="alert" className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-bold text-amber-900">
                {metrics.openIssueCount} işlem incelenmeli
              </p>
              <p className="mt-0.5 text-[11px] text-amber-700">
                {topIssue.orderNo} · {topIssue.issues[0]?.label ?? "Mutabakat farkı"} ·{" "}
                {formatTRY(Math.abs(topIssue.varianceKurus))}
              </p>
            </div>
          </div>
          <Link href="/orders?status=ISSUES" className="btn-secondary btn-sm shrink-0">
            İncele
            <Icon name="arrow-right" className="h-3.5 w-3.5" />
          </Link>
        </div>
      ) : null}

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          label="Net satış (KDV hariç)"
          value={formatTRY(metrics.netSalesKurus)}
          hint={`${metrics.orderCount} sipariş · ortalama ${formatTRY(metrics.averageOrderKurus)}`}
          tone="teal"
          icon={<Icon name="banknote" className="h-4 w-4" />}
        />
        <StatCard
          label="Tahmini net kâr"
          value={formatTRY(metrics.netProfitKurus)}
          hint={`Marj ${formatPercent(metrics.profitMargin)} · COGS ${formatTRY(metrics.cogsKurus)}`}
          tone="green"
          icon={<Icon name="chart" className="h-4 w-4" />}
        />
        <StatCard
          label="KDV tahmini"
          value={formatTRY(metrics.vatPayableKurus)}
          hint={`Hesaplanan ${formatTRY(metrics.vatOutKurus)} · indirilecek ${formatTRY(vatInKurus)}`}
          tone="blue"
          icon={<Icon name="wallet" className="h-4 w-4" />}
        />
        <StatCard
          label="Eksik fatura"
          value={`${metrics.missingInvoiceCount}`}
          hint="Sipariş bazında eşleşmeyen faturalar"
          tone="red"
          icon={<Icon name="invoices" className="h-4 w-4" />}
        />
        <StatCard
          label="Mutabakat farkı"
          value={formatTRY(metrics.varianceKurus)}
          hint={`${metrics.openIssueCount} açık işlem · komisyon/iade/kargo`}
          tone="amber"
          icon={<Icon name="alert" className="h-4 w-4" />}
        />
        <StatCard
          label="Nakit girişi"
          value={formatTRY(metrics.cashInKurus)}
          hint={`Net nakit ${formatTRY(metrics.cashNetKurus)}`}
          tone="navy"
          icon={<Icon name="banknote" className="h-4 w-4" />}
        />
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader
            title="Pazaryeri dağılımı"
            description="Brüt satış ve sipariş sayısı; net hakediş için sipariş detayına gidin."
            action={
              <Link href="/orders" className="text-[11px] font-semibold text-teal-700 hover:underline">
                Tümünü gör
              </Link>
            }
          />
          <div className="p-5">
            {metrics.marketplaceBreakdown.length > 0 ? (
              <MiniBarChart
                items={metrics.marketplaceBreakdown.map((item) => ({
                  label: MARKETPLACE_LABELS[item.marketplace] ?? item.marketplace,
                  value: item.grossKurus,
                  secondary: item.orderCount,
                }))}
              />
            ) : (
              <EmptyState title="Henüz pazaryeri verisi yok" />
            )}
            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-surface-100 pt-4">
              <div>
                <p className="text-[10px] text-ink-400">Komisyon</p>
                <p className="mt-1 text-sm font-bold text-navy-900">{formatTRY(metrics.commissionKurus)}</p>
              </div>
              <div>
                <p className="text-[10px] text-ink-400">Kargo</p>
                <p className="mt-1 text-sm font-bold text-navy-900">{formatTRY(metrics.cargoKurus)}</p>
              </div>
              <div>
                <p className="text-[10px] text-ink-400">İade</p>
                <p className="mt-1 text-sm font-bold text-navy-900">{formatTRY(metrics.returnsKurus)}</p>
              </div>
              <div>
                <p className="text-[10px] text-ink-400">Stopaj</p>
                <p className="mt-1 text-sm font-bold text-navy-900">{formatTRY(metrics.withholdingKurus)}</p>
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader
            title="En kârlı ürünler"
            description="KDV hariç satış, maliyet ve brüt kâr."
            action={
              <Link href="/orders" className="text-[11px] font-semibold text-teal-700 hover:underline">
                Siparişler
              </Link>
            }
          />
          <div className="table-wrap">
            <table className="table min-w-[520px]">
              <thead>
                <tr>
                  <th>Ürün</th>
                  <th>Adet</th>
                  <th>Satış</th>
                  <th>Kâr</th>
                </tr>
              </thead>
              <tbody>
                {metrics.topProducts.map((product) => (
                  <tr key={product.id}>
                    <td>
                      <p className="font-semibold text-navy-900">{product.name}</p>
                      <p className="text-[10px] text-ink-400">{product.sku}</p>
                    </td>
                    <td>{product.quantity}</td>
                    <td>{formatTRY(product.revenueKurus)}</td>
                    <td className="font-semibold text-emerald-700">{formatTRY(product.profitKurus)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader
            title="Öncelikli işler"
            description="Fatura eksikleri ve hakediş farkları; tek tek inceleyip onaylayın."
            action={
              <Link href="/orders?status=ISSUES" className="btn-secondary btn-sm">
                Tümü
              </Link>
            }
          />
          {metrics.issues.length === 0 ? (
            <EmptyState title="Açık iş yok" description="Tüm siparişler eşleşmiş görünüyor." />
          ) : (
            <div className="divide-y divide-surface-100">
              {metrics.issues.map((issue) => (
                <Link
                  key={issue.orderId}
                  href={`/orders/${issue.orderId}`}
                  className="flex items-center gap-3 px-5 py-3 transition hover:bg-surface-50"
                >
                  <StatusBadge status={issue.status} kind="reconciliation" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold text-navy-900">{issue.orderNo}</p>
                    <p className="truncate text-[10px] text-ink-400">
                      {issue.issues[0]?.label ?? "Mutabakat farkı"} · {MARKETPLACE_LABELS[issue.marketplace]}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-navy-900">
                    {issue.varianceKurus === 0 ? formatTRY(issue.grossKurus) : formatTRY(Math.abs(issue.varianceKurus))}
                  </span>
                  <Icon name="chevron-right" className="h-4 w-4 text-ink-400" />
                </Link>
              ))}
            </div>
          )}
        </Card>

        <Card>
          <CardHeader title="Son banka hareketleri" description="Hakediş ve operasyon ödemeleri." />
          <div className="divide-y divide-surface-100">
            {bankTransactions.slice(0, 6).map((transaction) => (
              <div key={transaction.id} className="flex items-center gap-3 px-5 py-3">
                <span
                  className={`grid h-8 w-8 place-items-center rounded-lg ${
                    transaction.amountKurus > 0
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-red-50 text-red-700"
                  }`}
                >
                  <Icon name="banknote" className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-navy-900">{transaction.description}</p>
                  <p className="text-[10px] text-ink-400">{formatDate(transaction.transactionDate)}</p>
                </div>
                <span
                  className={`text-xs font-bold ${
                    transaction.amountKurus > 0 ? "text-emerald-700" : "text-red-700"
                  }`}
                >
                  {transaction.amountKurus > 0 ? "+" : ""}
                  {formatTRY(transaction.amountKurus)}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
