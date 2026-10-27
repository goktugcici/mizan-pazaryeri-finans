import Link from "next/link";
import { requireSession } from "@/lib/auth";
import { getSellerCompany } from "@/lib/queries";
import { ROLE_LABELS } from "@/lib/constants";
import { formatDate } from "@/lib/money";
import { Icon } from "@/components/icons";
import { Badge, Card, CardHeader, PageHeader } from "@/components/ui";

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const session = await requireSession();
  const company = session.user.role === "ACCOUNTANT" ? null : await getSellerCompany(session.tenant.id);

  return (
    <div>
      <PageHeader
        eyebrow="Çalışma alanı"
        title="Ayarlar"
        description="Firma, kullanıcı, abonelik ve veri dışa aktarma ayarları."
        actions={<Badge tone="teal">Demo sürümü</Badge>}
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader title="Firma bilgileri" description="Demo tenant ve şirket kaydı." />
          <dl className="space-y-3 p-5 text-xs">
            <div className="flex items-center justify-between gap-3">
              <dt className="text-ink-500">Tenant</dt>
              <dd className="font-semibold text-navy-900">{session.tenant.name}</dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-ink-500">Tenant tipi</dt>
              <dd>{session.tenant.type === "ACCOUNTANT_OFFICE" ? "Mali müşavir ofisi" : "Satıcı"}</dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-ink-500">Vergi no</dt>
              <dd>{session.tenant.taxNo ?? "—"}</dd>
            </div>
            {company ? (
              <>
                <div className="flex items-center justify-between gap-3 border-t border-surface-100 pt-3">
                  <dt className="text-ink-500">Şirket</dt>
                  <dd className="font-semibold text-navy-900">{company.name}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-ink-500">e-Belge durumu</dt>
                  <dd>
                    <Badge tone={company.eInvoiceStatus === "ACTIVE" ? "green" : "gray"}>
                      {company.eInvoiceStatus === "ACTIVE" ? "Aktif" : "Pasif"}
                    </Badge>
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-ink-500">Oluşturulma</dt>
                  <dd>{formatDate(company.createdAt)}</dd>
                </div>
              </>
            ) : null}
          </dl>
        </Card>

        <Card>
          <CardHeader title="Kullanıcı" description="Oturum açan demo kullanıcı." />
          <dl className="space-y-3 p-5 text-xs">
            <div className="flex items-center justify-between gap-3">
              <dt className="text-ink-500">Ad soyad</dt>
              <dd className="font-semibold text-navy-900">{session.user.name}</dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-ink-500">E-posta</dt>
              <dd>{session.user.email}</dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-ink-500">Rol</dt>
              <dd>
                <Badge tone="blue">{ROLE_LABELS[session.user.role] ?? session.user.role}</Badge>
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-ink-500">Kimlik doğrulama</dt>
              <dd className="text-amber-700">Demo JWT · üretimde MFA</dd>
            </div>
          </dl>
        </Card>

        <Card>
          <CardHeader title="Abonelik" description="Demo planı; ödeme altyapısı bağlı değil." />
          <div className="p-5">
            <div className="flex items-center justify-between rounded-xl bg-surface-50 p-4">
              <div>
                <p className="text-xs font-bold text-navy-900">Büyüme planı</p>
                <p className="mt-0.5 text-[10px] text-ink-400">3.000 sipariş/ay · 3 pazaryeri</p>
              </div>
              <p className="text-lg font-bold text-navy-900">₺2.490<span className="text-[10px] font-medium text-ink-400">/ay</span></p>
            </div>
            <p className="mt-3 text-[11px] leading-relaxed text-ink-500">
              Üretimde iyzico/PayTR abonelik, 14 gün deneme, yıllık indirim ve şeffaf kontör
              yönetimi eklenecek.
            </p>
          </div>
        </Card>

        <Card>
          <CardHeader title="Veri dışa aktarma" description="Müşteri verisi üzerinde tam kontrol." />
          <div className="space-y-2 p-5">
            {company ? (
              <>
                <a href={`/api/export/orders?companyId=${company.id}`} className="flex items-center justify-between rounded-xl border border-surface-200 px-3.5 py-3 text-xs transition hover:bg-surface-50">
                  <span className="font-semibold text-navy-900">Siparişleri CSV indir</span>
                  <Icon name="download" className="h-4 w-4 text-ink-400" />
                </a>
                <a href={`/api/export/invoices?companyId=${company.id}`} className="flex items-center justify-between rounded-xl border border-surface-200 px-3.5 py-3 text-xs transition hover:bg-surface-50">
                  <span className="font-semibold text-navy-900">Faturaları CSV indir</span>
                  <Icon name="download" className="h-4 w-4 text-ink-400" />
                </a>
              </>
            ) : (
              <Link href="/accountant" className="flex items-center justify-between rounded-xl border border-surface-200 px-3.5 py-3 text-xs transition hover:bg-surface-50">
                <span className="font-semibold text-navy-900">Müşteri portalına git</span>
                <Icon name="chevron-right" className="h-4 w-4 text-ink-400" />
              </Link>
            )}
            <div className="rounded-xl bg-teal-50/60 p-3 text-[10px] leading-relaxed text-teal-800">
              Veri sahipliği ilkesi: müşteri verisini istediği zaman indirebilir, silebilir. Üretimde
              KVKK aydınlatma, VERBIS ve veri işleyen sözleşmeleri tamamlanacak.
            </div>
          </div>
        </Card>
      </div>

      <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50/60 p-5">
        <div className="flex items-start gap-3">
          <Icon name="alert" className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
          <div>
            <p className="text-xs font-bold text-amber-900">Üretim öncesi yapılacaklar</p>
            <ul className="mt-2 grid gap-1.5 text-[11px] text-amber-800 sm:grid-cols-2">
              <li>• Auth.js/NextAuth + MFA + kurumsal SSO</li>
              <li>• KVKK/VERBIS ve veri ikametgahı</li>
              <li>• Lisanslı Özel Entegratör API sözleşmesi</li>
              <li>• Trendyol/Hepsiburada resmi API başvuruları</li>
              <li>• iyzico/PayTR abonelik ve dunning</li>
              <li>• ISO 27001 yol haritası ve penetrasyon testi</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
