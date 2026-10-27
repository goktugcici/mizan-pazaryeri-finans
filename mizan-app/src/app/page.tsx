import Link from "next/link";
import { redirect } from "next/navigation";
import { Brand } from "@/components/brand";
import { Icon } from "@/components/icons";
import { Badge } from "@/components/ui";
import { getSession } from "@/lib/auth";

const stats = [
  { value: "3,93 mn", label: "KOBİ" },
  { value: "1,94 mn", label: "e-Fatura mükellefi" },
  { value: "~600 bin", label: "e-ticaret işletmesi" },
  { value: "2026-27", label: "e-Arşiv dalgası" },
];

const features = [
  {
    icon: "chart" as const,
    title: "Pazaryeri mutabakatı",
    text: "Komisyon, iade, kargo, stopaj ve hakedişi sipariş bazında eşleştirin. Farkı, nedeniyle birlikte görün.",
  },
  {
    icon: "invoices" as const,
    title: "e-Belge otomasyonu",
    text: "Siparişten faturaya, gelen fatura kabulünden arşive kadar tek akış. GİB entegrasyonu için hazır altyapı.",
  },
  {
    icon: "users" as const,
    title: "Mali müşavir işbirliği",
    text: "Belge toplama, onay ve dışa aktarım tek ekranda. Mevcut muhasebe yazılımınızı değiştirmeden.",
  },
];

export default async function HomePage() {
  const session = await getSession();
  if (session) redirect("/dashboard");

  return (
    <main className="overflow-hidden">
      <section className="relative bg-navy-950 text-white">
        <div className="hero-grid absolute inset-0 opacity-70" />
        <div className="absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-teal-500/10 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-6 sm:px-8">
          <nav className="flex items-center justify-between">
            <Brand variant="dark" />
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="rounded-xl border border-white/15 px-3.5 py-2 text-xs font-semibold text-white/80 transition hover:bg-white/10 hover:text-white"
              >
                Giriş yap
              </Link>
              <Link
                href="/login"
                className="rounded-xl bg-teal-500 px-3.5 py-2 text-xs font-bold text-navy-950 transition hover:bg-teal-400"
              >
                Demo&apos;yu aç
              </Link>
            </div>
          </nav>

          <div className="grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
            <div>
              <Badge tone="teal" className="border border-teal-400/20 bg-teal-400/10 text-teal-200 ring-0">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-300" />
                2026 e-Arşiv dalgasına hazır
              </Badge>
              <h1 className="mt-6 text-balance text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                Pazaryerinde ne kazandığını <span className="text-teal-300">tek ekranda</span> gör.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/65">
                Mizan; Trendyol ve Hepsiburada satıcıları için komisyon, iade, kargo, stopaj ve
                hakedişi otomatik mutabakatlaştırır. Faturaları keser, KDV&apos;yi tahmin eder,
                mali müşavirinizle aynı veri üzerinde çalışır.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/login" className="btn-teal h-11 px-5">
                  Satıcı demosunu aç
                  <Icon name="arrow-right" className="h-4 w-4" />
                </Link>
                <Link
                  href="/login"
                  className="btn h-11 border border-white/15 px-5 text-white/80 hover:bg-white/10 hover:text-white"
                >
                  Mali müşavir demosu
                </Link>
              </div>
              <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-[11px] text-white/45">
                <span className="inline-flex items-center gap-1.5">
                  <Icon name="check" className="h-3.5 w-3.5 text-teal-300" />
                  Kredi kartı gerekmez
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Icon name="check" className="h-3.5 w-3.5 text-teal-300" />
                  Gerçekçi demo verisi
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Icon name="shield" className="h-3.5 w-3.5 text-teal-300" />
                  KVKK odaklı mimari
                </span>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-3 rounded-[2rem] bg-teal-400/10 blur-2xl" />
              <div className="relative rounded-[1.6rem] border border-white/10 bg-white/[0.06] p-3 shadow-2xl backdrop-blur">
                <div className="rounded-[1.2rem] bg-white p-4 text-navy-900 sm:p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-400">
                        Atlas E-Ticaret · Ekim 2026
                      </p>
                      <p className="mt-1 text-sm font-bold">Finansal özet</p>
                    </div>
                    <Badge tone="green">Demo</Badge>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <div className="rounded-xl bg-surface-50 p-3">
                      <p className="text-[10px] text-ink-400">Net satış</p>
                      <p className="mt-1 text-lg font-bold">₺412.840</p>
                    </div>
                    <div className="rounded-xl bg-surface-50 p-3">
                      <p className="text-[10px] text-ink-400">Tahmini kâr</p>
                      <p className="mt-1 text-lg font-bold text-emerald-700">₺96.310</p>
                    </div>
                  </div>
                  <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3">
                    <div className="flex items-start gap-2">
                      <Icon name="alert" className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                      <div>
                        <p className="text-[11px] font-bold text-amber-900">3 işlem incelenmeli</p>
                        <p className="mt-0.5 text-[10px] leading-relaxed text-amber-700">
                          1 fatura eksik · 2 hakediş farkı
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 space-y-2">
                    {[
                      ["Trendyol", 68, "₺284.120"],
                      ["Hepsiburada", 42, "₺128.720"],
                    ].map(([label, width, value]) => (
                      <div key={label as string}>
                        <div className="flex justify-between text-[10px]">
                          <span className="font-medium text-ink-500">{label}</span>
                          <span className="font-semibold">{value}</span>
                        </div>
                        <div className="mt-1 h-1.5 rounded-full bg-surface-100">
                          <div className="h-full rounded-full bg-teal-600" style={{ width: `${width}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center justify-between rounded-xl bg-navy-900 px-3 py-2.5 text-white">
                    <span className="text-[10px] font-medium text-white/70">KDV tahmini</span>
                    <span className="text-sm font-bold">₺38.420</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-surface-200 bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-5 py-6 sm:px-8 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-xl font-bold tracking-tight text-navy-900 sm:text-2xl">{stat.value}</p>
              <p className="mt-0.5 text-[11px] text-ink-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-teal-700">
            Neden Mizan?
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy-900">
            Muhasebe programı değil; pazaryeri finans işletim sistemi.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-500">
            Genel muhasebe zaten var. Eksik olan; sipariş, komisyon, iade, kargo, stopaj ve
            mali müşavir arasındaki kopukluğu kapatan operasyon katmanı.
          </p>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="card p-5">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-teal-50 text-teal-700 ring-1 ring-inset ring-teal-600/10">
                <Icon name={feature.icon} className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-sm font-bold text-navy-900">{feature.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-ink-500">{feature.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-navy-950 py-16 text-white lg:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-teal-300">
                15 dakikada
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight">
                Kurulumdan ilk mutabakata, tek akış.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/55">
                Pazaryeri bağlantısı, ürün maliyeti, banka hareketi ve ilk fatura. Gerisini Mizan
                halleder; siz sadece farkları onaylarsınız.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                ["01", "Bağla", "Trendyol, Hepsiburada ve banka hesaplarını bağla."],
                ["02", "Mutabakat", "Sipariş, komisyon, iade ve hakedişi eşleştir."],
                ["03", "Kapat", "Faturayı kes, KDV'yi gör, mali müşavire gönder."],
              ].map(([step, title, text]) => (
                <div key={step} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-[10px] font-bold text-teal-300">{step}</p>
                  <h3 className="mt-2 text-sm font-bold">{title}</h3>
                  <p className="mt-1 text-[11px] leading-relaxed text-white/50">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="card flex flex-col items-start justify-between gap-5 bg-gradient-to-br from-white to-teal-50/60 p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-navy-900">
              Demo verisiyle 2 dakikada deneyin.
            </h2>
            <p className="mt-1 text-sm text-ink-500">
              Satıcı ve mali müşavir rolleriyle gerçekçi bir çalışma alanı.
            </p>
          </div>
          <Link href="/login" className="btn-primary h-11 px-5">
            Demo&apos;yu aç
            <Icon name="arrow-right" className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <footer className="border-t border-surface-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-6 text-[11px] text-ink-400 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>© 2026 Mizan — demo sürümü. Gerçek GİB/pazaryeri entegrasyonu içermez.</span>
          <span>Pazaryeri finans işletim sistemi · İstanbul</span>
        </div>
      </footer>
    </main>
  );
}
