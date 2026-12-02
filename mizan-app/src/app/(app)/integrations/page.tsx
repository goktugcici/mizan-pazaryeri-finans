import { requireRole } from "@/lib/auth";
import { getIntegrations, getSellerCompany } from "@/lib/queries";
import { formatDate } from "@/lib/money";
import { Icon } from "@/components/icons";
import { Badge, Card, CardHeader, PageHeader } from "@/components/ui";
import { StatusBadge } from "@/components/status-badge";
import { syncMarketplaceAction } from "@/lib/actions/integrations";

export const dynamic = "force-dynamic";

const marketplaceMeta: Record<string, { name: string; color: string; description: string }> = {
  TRENDYOL: {
    name: "Trendyol",
    color: "bg-orange-500",
    description: "Sipariş, iade, komisyon, kargo ve cari hesap ekstresi.",
  },
  HEPSIBURADA: {
    name: "Hepsiburada",
    color: "bg-amber-500",
    description: "Sipariş, iade, komisyon ve hakediş verisi.",
  },
};

export default async function IntegrationsPage() {
  const session = await requireRole(["SELLER_OWNER", "STAFF"]);
  const company = await getSellerCompany(session.tenant.id);
  if (!company) return <div className="card p-6 text-sm">Şirket bulunamadı.</div>;

  const data = await getIntegrations(company.id);
  const connections = new Map(
    (data?.marketplaceConnections ?? []).map((connection) => [connection.marketplace, connection]),
  );

  const marketplaces = ["TRENDYOL", "HEPSIBURADA"];

  return (
    <div>
      <PageHeader
        eyebrow="Entegrasyonlar · Demo modu"
        title="Bağlantılar"
        description="Pazaryeri, banka, e-belge ve muhasebe yazılımı bağlantılarını tek yerden yönetin."
        actions={
          <Badge tone="amber">
            <Icon name="alert" className="h-3 w-3" />
            Gerçek API çağrısı yapılmaz
          </Badge>
        }
      />

      <div className="grid gap-4 md:grid-cols-2">
        {marketplaces.map((marketplace) => {
          const meta = marketplaceMeta[marketplace];
          const connection = connections.get(marketplace);
          return (
            <Card key={marketplace} className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className={`grid h-11 w-11 place-items-center rounded-xl ${meta.color} text-sm font-black text-white`}>
                    {meta.name.slice(0, 1)}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-navy-900">{meta.name}</h3>
                    <p className="text-[10px] text-ink-400">{meta.description}</p>
                  </div>
                </div>
                <StatusBadge status={connection?.status ?? "DISCONNECTED"} kind="integration" />
              </div>
              <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-surface-50 px-3 py-2.5">
                <div>
                  <p className="text-[10px] text-ink-400">Son senkronizasyon</p>
                  <p className="text-xs font-semibold text-navy-900">
                    {connection?.lastSyncAt ? formatDate(connection.lastSyncAt) : "Henüz bağlanmadı"}
                  </p>
                </div>
                <form action={syncMarketplaceAction}>
                  <input type="hidden" name="companyId" value={company.id} />
                  <input type="hidden" name="marketplace" value={marketplace} />
                  <button type="submit" className="btn-secondary btn-sm">
                    <Icon name="refresh" className="h-3.5 w-3.5" />
                    Senkronize et
                  </button>
                </form>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader title="Banka / açık bankacılık" description="Hesap hareketleri ve hakediş eşleştirmesi." />
          <div className="flex items-center justify-between gap-3 p-5">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-blue-700">
                <Icon name="banknote" className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-bold text-navy-900">Kobaküs / Finberg</p>
                <p className="text-[10px] text-ink-400">Tek API ile banka hareketleri</p>
              </div>
            </div>
            <Badge tone="gray">Planlandı</Badge>
          </div>
        </Card>

        <Card>
          <CardHeader title="e-Belge entegratörü" description="e-Fatura, e-Arşiv, e-İrsaliye, e-SMM." />
          <div className="flex items-center justify-between gap-3 p-5">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-teal-50 text-teal-700">
                <Icon name="invoices" className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-bold text-navy-900">Lisanslı Özel Entegratör</p>
                <p className="text-[10px] text-ink-400">GİB bağlantısı partner üzerinden</p>
              </div>
            </div>
            <Badge tone="amber">Demo</Badge>
          </div>
        </Card>

        <Card>
          <CardHeader title="Muhasebe yazılımı" description="Mali müşavir muhasebe yazılımlarıyla uyumlu dışa aktarım." />
          <div className="flex items-center justify-between gap-3 p-5">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-purple-50 text-purple-700">
                <Icon name="file" className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-bold text-navy-900">CSV / Excel dışa aktarım</p>
                <p className="text-[10px] text-ink-400">Mali müşavirin mevcut yazılımına aktarım</p>
              </div>
            </div>
            <Badge tone="green">Hazır</Badge>
          </div>
        </Card>

        <Card>
          <CardHeader title="API & webhook" description="Kendi ekosisteminize bağlanın." />
          <div className="flex items-center justify-between gap-3 p-5">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-surface-100 text-navy-900">
                <Icon name="plug" className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-bold text-navy-900">REST API</p>
                <p className="text-[10px] text-ink-400">Sipariş, fatura ve mutabakat uçları</p>
              </div>
            </div>
            <Badge tone="gray">Yol haritası</Badge>
          </div>
        </Card>
      </div>

      <div className="mt-5 rounded-2xl border border-surface-200 bg-white p-5">
        <div className="flex items-start gap-3">
          <Icon name="shield" className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />
          <div>
            <p className="text-xs font-bold text-navy-900">Üretim mimarisi notu</p>
            <p className="mt-1 text-[11px] leading-relaxed text-ink-500">
              Gerçek sürümde pazaryeri adaptörleri (Trendyol, Hepsiburada, Amazon), banka agregatörü
              (Kobaküs/Finberg) ve lisanslı e-belge entegratörü ayrı servisler olarak bağlanacak.
              Bu demo, veri modelini ve kullanıcı akışını doğrulamak için seed verisi kullanır.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
