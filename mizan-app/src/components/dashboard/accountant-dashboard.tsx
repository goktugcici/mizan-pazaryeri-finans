import Link from "next/link";
import { Icon } from "@/components/icons";
import { Card, CardHeader, EmptyState, PageHeader, StatCard } from "@/components/ui";
import { StatusBadge } from "@/components/status-badge";
import { formatDate, formatTRY } from "@/lib/money";
import { approveDocumentAction } from "@/lib/actions/accountant";

type AccountantDashboardData = {
  clients: {
    id: string;
    name: string;
    taxNo: string;
    eInvoiceStatus: string;
    missingDocs: number;
    pendingDocs: number;
    invoiceCount: number;
    salesKurus: number;
    period: string;
    vatPayableKurus: number;
  }[];
  recentDocuments: {
    id: string;
    type: string;
    status: string;
    period: string;
    fileName: string | null;
    uploadedAt: Date | null;
    company: { id: string; name: string };
  }[];
  summary: {
    clientCount: number;
    missingDocs: number;
    pendingDocs: number;
    totalSalesKurus: number;
    totalVatKurus: number;
  };
};

const documentTypeLabels: Record<string, string> = {
  RECEIPT: "Fiş",
  INVOICE: "Fatura",
  BANK_STATEMENT: "Banka ekstresi",
  OTHER: "Diğer",
};

export function AccountantDashboard({ data }: { data: AccountantDashboardData }) {
  return (
    <div>
      <PageHeader
        eyebrow="Mali müşavir çalışma alanı"
        title="Müşteri Portalı"
        description="Müşterilerinizin belge durumu, KDV görünümü ve onay kuyruğu tek ekranda."
        actions={
          <Link href="/settings" className="btn-secondary">
            <Icon name="settings" className="h-4 w-4" />
            Ayarlar
          </Link>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Müşteri"
          value={`${data.summary.clientCount}`}
          hint="Aktif çalışma alanı"
          tone="teal"
          icon={<Icon name="users" className="h-4 w-4" />}
        />
        <StatCard
          label="Eksik belge"
          value={`${data.summary.missingDocs}`}
          hint="Müşteriden talep edilmeli"
          tone="red"
          icon={<Icon name="alert" className="h-4 w-4" />}
        />
        <StatCard
          label="Onay bekleyen"
          value={`${data.summary.pendingDocs}`}
          hint="Belge kuyruğunda"
          tone="amber"
          icon={<Icon name="file" className="h-4 w-4" />}
        />
        <StatCard
          label="Toplam KDV"
          value={formatTRY(data.summary.totalVatKurus)}
          hint={`Satış ${formatTRY(data.summary.totalSalesKurus)}`}
          tone="blue"
          icon={<Icon name="wallet" className="h-4 w-4" />}
        />
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[1.15fr_0.85fr]">
        <Card>
          <CardHeader
            title="Müşteriler"
            description="Dönem, satış ve KDV özeti; detay için müşteri kartını açın."
          />
          <div className="table-wrap">
            <table className="table min-w-[760px]">
              <thead>
                <tr>
                  <th>Müşteri</th>
                  <th>Dönem</th>
                  <th>Satış</th>
                  <th>KDV</th>
                  <th>Belge</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {data.clients.map((client) => (
                  <tr key={client.id}>
                    <td>
                      <p className="font-semibold text-navy-900">{client.name}</p>
                      <p className="text-[10px] text-ink-400">{client.taxNo}</p>
                    </td>
                    <td>{client.period}</td>
                    <td>{formatTRY(client.salesKurus)}</td>
                    <td className="font-semibold text-navy-900">{formatTRY(client.vatPayableKurus)}</td>
                    <td>
                      <div className="flex flex-wrap gap-1">
                        {client.missingDocs > 0 ? (
                          <span className="rounded-full bg-red-50 px-2 py-0.5 text-[10px] font-semibold text-red-700">
                            {client.missingDocs} eksik
                          </span>
                        ) : null}
                        {client.pendingDocs > 0 ? (
                          <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-700">
                            {client.pendingDocs} onay
                          </span>
                        ) : null}
                        {client.missingDocs === 0 && client.pendingDocs === 0 ? (
                          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                            Temiz
                          </span>
                        ) : null}
                      </div>
                    </td>
                    <td className="text-right">
                      <Link href={`/accountant/clients/${client.id}`} className="btn-secondary btn-sm">
                        Aç
                        <Icon name="chevron-right" className="h-3.5 w-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card>
          <CardHeader
            title="Belge kuyruğu"
            description="Onay bekleyen belgeleri tek tıkla onaylayın."
          />
          {data.recentDocuments.length === 0 ? (
            <EmptyState title="Belge yok" />
          ) : (
            <div className="divide-y divide-surface-100">
              {data.recentDocuments.map((document) => (
                <div key={document.id} className="flex items-start gap-3 px-5 py-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-surface-100 text-ink-500">
                    <Icon name="file" className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold text-navy-900">
                      {documentTypeLabels[document.type] ?? document.type} · {document.company.name}
                    </p>
                    <p className="mt-0.5 text-[10px] text-ink-400">
                      {document.period}
                      {document.fileName ? ` · ${document.fileName}` : ""}
                      {document.uploadedAt ? ` · ${formatDate(document.uploadedAt)}` : ""}
                    </p>
                    <div className="mt-1.5">
                      <StatusBadge status={document.status} kind="document" />
                    </div>
                  </div>
                  {document.status === "UPLOADED" ? (
                    <form action={approveDocumentAction}>
                      <input type="hidden" name="documentId" value={document.id} />
                      <button type="submit" className="btn-teal btn-sm">
                        Onayla
                      </button>
                    </form>
                  ) : null}
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      <div className="mt-5 rounded-2xl border border-teal-200 bg-teal-50/50 p-4">
        <div className="flex items-start gap-3">
          <Icon name="sparkles" className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
          <div>
            <p className="text-xs font-bold text-teal-900">Mizan nasıl çalışıyor?</p>
            <p className="mt-1 text-[11px] leading-relaxed text-teal-800/80">
              Bu demo, mali müşavirin müşteri belgelerini tek ekrandan takip etmesini ve onaylamasını
              gösterir. Gerçek sürümde Luca, Zirve, Logo ve Uyumsoft&apos;a CSV/API aktarımı; e-Defter
              partneriyle berat takibi eklenecek.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
