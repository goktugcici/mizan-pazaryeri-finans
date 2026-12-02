import Link from "next/link";
import { notFound } from "next/navigation";
import { requireRole } from "@/lib/auth";
import { getAccountantClient } from "@/lib/queries";
import { formatDate, formatTRY } from "@/lib/money";
import { Icon } from "@/components/icons";
import { Card, CardHeader, EmptyState, PageHeader, StatCard } from "@/components/ui";
import { StatusBadge } from "@/components/status-badge";
import { approveDocumentAction } from "@/lib/actions/accountant";

export const dynamic = "force-dynamic";

const documentTypeLabels: Record<string, string> = {
  RECEIPT: "Fiş",
  INVOICE: "Fatura",
  BANK_STATEMENT: "Banka ekstresi",
  OTHER: "Diğer",
};

export default async function AccountantClientPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await requireRole(["ACCOUNTANT"]);
  const { id } = await params;
  const data = await getAccountantClient(session.tenant.id, id);
  if (!data) notFound();

  const { company, metrics } = data;
  const latestPeriod = company.taxPeriods[0];

  return (
    <div>
      <PageHeader
        eyebrow={`Müşteri · ${latestPeriod?.period ?? "Dönem yok"}`}
        title={company.name}
        description={`Vergi no: ${company.taxNo} · e-Belge durumu: ${company.eInvoiceStatus === "ACTIVE" ? "Aktif" : "Pasif"}`}
        actions={
          <>
            <Link href="/accountant" className="btn-secondary">
              <Icon name="arrow-right" className="h-4 w-4 rotate-180" />
              Müşteriler
            </Link>
            <a href={`/api/export/invoices?companyId=${company.id}`} className="btn-primary">
              <Icon name="download" className="h-4 w-4" />
              Faturaları indir (CSV)
            </a>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Net satış"
          value={formatTRY(metrics.netSalesKurus)}
          hint={`${metrics.orderCount} sipariş`}
          tone="teal"
          icon={<Icon name="banknote" className="h-4 w-4" />}
        />
        <StatCard
          label="Tahmini kâr"
          value={formatTRY(metrics.netProfitKurus)}
          hint={`COGS ${formatTRY(metrics.cogsKurus)}`}
          tone="green"
          icon={<Icon name="chart" className="h-4 w-4" />}
        />
        <StatCard
          label="KDV"
          value={formatTRY(latestPeriod ? Math.max(0, latestPeriod.vatOutKurus - latestPeriod.vatInKurus) : 0)}
          hint={latestPeriod ? `${latestPeriod.period} dönemi` : "Dönem yok"}
          tone="blue"
          icon={<Icon name="wallet" className="h-4 w-4" />}
        />
        <StatCard
          label="Eksik belge"
          value={`${company.documents.filter((document) => document.status === "MISSING").length}`}
          hint={`${metrics.missingInvoiceCount} eksik fatura`}
          tone="amber"
          icon={<Icon name="alert" className="h-4 w-4" />}
        />
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[1fr_1fr]">
        <Card>
          <CardHeader
            title="Belgeler"
            description="Eksik belgeleri talep edin; onay bekleyenleri tek tıkla onaylayın."
          />
          <div className="table-wrap">
            <table className="table min-w-[560px]">
              <thead>
                <tr>
                  <th>Tür</th>
                  <th>Dönem</th>
                  <th>Dosya</th>
                  <th>Durum</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {company.documents.map((document) => (
                  <tr key={document.id}>
                    <td className="font-semibold text-navy-900">
                      {documentTypeLabels[document.type] ?? document.type}
                    </td>
                    <td>{document.period}</td>
                    <td className="max-w-[160px] truncate text-[11px] text-ink-500">
                      {document.fileName ?? "—"}
                    </td>
                    <td>
                      <StatusBadge status={document.status} kind="document" />
                    </td>
                    <td className="text-right">
                      {document.status === "UPLOADED" ? (
                        <form action={approveDocumentAction}>
                          <input type="hidden" name="documentId" value={document.id} />
                          <button type="submit" className="btn-teal btn-sm">
                            Onayla
                          </button>
                        </form>
                      ) : document.status === "MISSING" ? (
                        <span className="text-[10px] font-semibold text-red-600">Talep et</span>
                      ) : (
                        <span className="text-[10px] text-ink-400">Tamam</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {company.documents.length === 0 ? <EmptyState title="Belge yok" /> : null}
        </Card>

        <Card>
          <CardHeader title="Vergi dönemleri" description="KDV ve stopaj özeti." />
          <div className="table-wrap">
            <table className="table min-w-[480px]">
              <thead>
                <tr>
                  <th>Dönem</th>
                  <th>Hesaplanan KDV</th>
                  <th>İndirilecek KDV</th>
                  <th>Stopaj</th>
                  <th>Durum</th>
                </tr>
              </thead>
              <tbody>
                {company.taxPeriods.map((period) => (
                  <tr key={period.id}>
                    <td className="font-semibold text-navy-900">{period.period}</td>
                    <td>{formatTRY(period.vatOutKurus)}</td>
                    <td>{formatTRY(period.vatInKurus)}</td>
                    <td>{formatTRY(period.withholdingKurus)}</td>
                    <td>
                      <span className="rounded-full bg-surface-100 px-2 py-0.5 text-[10px] font-semibold text-ink-500">
                        {period.status === "FILED" ? "Verildi" : "Açık"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <Card className="mt-5">
        <CardHeader
          title="Faturalar"
          description="Müşterinin e-Fatura/e-Arşiv kayıtları."
          action={
            <a href={`/api/export/invoices?companyId=${company.id}`} className="text-[11px] font-semibold text-teal-700 hover:underline">
              CSV indir
            </a>
          }
        />
        <div className="table-wrap">
          <table className="table min-w-[820px]">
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
              {company.invoices.map((invoice) => (
                <tr key={invoice.id}>
                  <td className="font-semibold text-navy-900">{invoice.invoiceNo}</td>
                  <td>{invoice.orderId ?? "—"}</td>
                  <td>{formatDate(invoice.issuedAt)}</td>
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
        {company.invoices.length === 0 ? <EmptyState title="Fatura yok" /> : null}
      </Card>

      <p className="mt-3 text-[10px] text-ink-400">
        Demo notu: CSV indirme çalışır; harici muhasebe yazılımlarına gerçek API aktarımı sonraki
        sprintte eklenecek.
      </p>
    </div>
  );
}
