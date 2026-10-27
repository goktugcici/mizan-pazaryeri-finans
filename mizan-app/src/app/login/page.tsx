import Link from "next/link";
import { redirect } from "next/navigation";
import { Brand } from "@/components/brand";
import { Icon } from "@/components/icons";
import { Badge } from "@/components/ui";
import { DEMO_USERS } from "@/lib/constants";
import { getSession } from "@/lib/auth";
import { loginAction } from "@/lib/actions/auth";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const session = await getSession();
  if (session) redirect("/dashboard");
  const { error } = await searchParams;

  return (
    <main className="grid min-h-screen lg:grid-cols-[1.05fr_0.95fr]">
      <section className="relative hidden overflow-hidden bg-navy-950 p-10 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="hero-grid absolute inset-0 opacity-70" />
        <div className="absolute -right-32 top-10 h-80 w-80 rounded-full bg-teal-500/10 blur-3xl" />
        <div className="relative">
          <Brand variant="dark" />
        </div>
        <div className="relative max-w-lg">
          <Badge tone="teal" className="border border-teal-400/20 bg-teal-400/10 text-teal-200 ring-0">
            <Icon name="sparkles" className="h-3 w-3" />
            Demo çalışma alanı
          </Badge>
          <h1 className="mt-5 text-balance text-4xl font-black leading-tight tracking-tight">
            Pazaryeri satıcısının finansal işletim sistemi.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-white/55">
            Komisyon, iade, kargo, stopaj ve hakedişi tek ekranda eşleştirin. Faturayı kesin,
            KDV&apos;yi görün, mali müşavirinizle aynı veri üzerinde çalışın.
          </p>
          <div className="mt-7 grid grid-cols-2 gap-3">
            {[
              ["₺412.840", "Net satış"],
              ["₺96.310", "Tahmini kâr"],
              ["3", "İncelenecek işlem"],
              ["%78", "Brüt marj hedefi"],
            ].map(([value, label]) => (
              <div key={label} className="rounded-xl border border-white/10 bg-white/5 p-3">
                <p className="text-lg font-bold">{value}</p>
                <p className="mt-0.5 text-[10px] text-white/45">{label}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="relative text-[10px] text-white/35">
          Demo verileri örnek amaçlıdır. Gerçek GİB/pazaryeri entegrasyonu içermez.
        </p>
      </section>

      <section className="flex items-center justify-center bg-white px-5 py-10 sm:px-10">
        <div className="w-full max-w-sm">
          <div className="mb-8 lg:hidden">
            <Brand variant="light" />
          </div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-teal-700">
            Hoş geldiniz
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-navy-900">Giriş yap</h2>
          <p className="mt-1 text-sm text-ink-500">
            Demo hesabıyla satıcı veya mali müşavir panelini deneyin.
          </p>

          {error ? (
            <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
              {error === "missing"
                ? "E-posta ve şifre gerekli."
                : "E-posta veya şifre hatalı. Demo bilgilerini kullanabilirsiniz."}
            </div>
          ) : null}

          <form action={loginAction} className="mt-6 space-y-4">
            <div>
              <label htmlFor="email" className="label">
                E-posta
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="ornek@sirket.com"
                className="input"
                required
              />
            </div>
            <div>
              <label htmlFor="password" className="label">
                Şifre
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="••••••••"
                className="input"
                required
              />
            </div>
            <button type="submit" className="btn-primary h-11 w-full">
              Giriş yap
              <Icon name="arrow-right" className="h-4 w-4" />
            </button>
          </form>

          <div className="my-6 flex items-center gap-3">
            <span className="h-px flex-1 bg-surface-200" />
            <span className="text-[10px] font-semibold uppercase tracking-widest text-ink-400">
              veya demo
            </span>
            <span className="h-px flex-1 bg-surface-200" />
          </div>

          <div className="space-y-2">
            <form action={loginAction}>
              <input type="hidden" name="email" value={DEMO_USERS.seller.email} />
              <input type="hidden" name="password" value={DEMO_USERS.seller.password} />
              <button
                type="submit"
                className="flex w-full items-center gap-3 rounded-xl border border-surface-200 bg-white p-3 text-left transition hover:border-teal-300 hover:bg-teal-50/40"
              >
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-navy-900 text-white">
                  <Icon name="store" className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-bold text-navy-900">Satıcı demo</span>
                  <span className="block truncate text-[10px] text-ink-400">
                    owner@atlas.demo · demo1234
                  </span>
                </span>
                <Icon name="chevron-right" className="h-4 w-4 text-ink-400" />
              </button>
            </form>
            <form action={loginAction}>
              <input type="hidden" name="email" value={DEMO_USERS.accountant.email} />
              <input type="hidden" name="password" value={DEMO_USERS.accountant.password} />
              <button
                type="submit"
                className="flex w-full items-center gap-3 rounded-xl border border-surface-200 bg-white p-3 text-left transition hover:border-teal-300 hover:bg-teal-50/40"
              >
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-teal-600 text-white">
                  <Icon name="users" className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-bold text-navy-900">Mali müşavir demo</span>
                  <span className="block truncate text-[10px] text-ink-400">
                    merve@mizan.demo · demo1234
                  </span>
                </span>
                <Icon name="chevron-right" className="h-4 w-4 text-ink-400" />
              </button>
            </form>
          </div>

          <p className="mt-6 text-center text-[10px] text-ink-400">
            <Link href="/" className="link">
              Pazarlama sayfasına dön
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
