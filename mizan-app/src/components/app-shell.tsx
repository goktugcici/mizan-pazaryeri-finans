import type { ReactNode } from "react";
import { Brand } from "@/components/brand";
import { Icon } from "@/components/icons";
import { Badge } from "@/components/ui";
import { ROLE_LABELS } from "@/lib/constants";
import { logoutAction } from "@/lib/actions/auth";
import { MobileNav, Sidebar } from "@/components/sidebar";

export function AppShell({
  role,
  userName,
  tenantName,
  companyName,
  children,
}: {
  role: string;
  userName: string;
  tenantName: string;
  companyName?: string | null;
  children: ReactNode;
}) {
  const initials = userName
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="flex min-h-screen bg-surface-50">
      <Sidebar role={role} />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 border-b border-surface-200 bg-white/90 backdrop-blur">
          <div className="flex items-center justify-between gap-3 px-4 py-3 md:px-8">
            <div className="flex items-center gap-3">
              <div className="md:hidden">
                <Brand variant="light" />
              </div>
              <div className="hidden md:block">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-400">
                  {companyName ?? tenantName}
                </p>
                <p className="text-sm font-semibold text-navy-900">
                  {role === "ACCOUNTANT" ? "Müşavir çalışma alanı" : "Satıcı çalışma alanı"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <Badge tone="teal" className="hidden sm:inline-flex">
                <Icon name="sparkles" className="h-3 w-3" />
                Demo verisi
              </Badge>
              <div className="hidden text-right sm:block">
                <p className="text-xs font-semibold text-navy-900">{userName}</p>
                <p className="text-[10px] text-ink-400">{ROLE_LABELS[role] ?? role}</p>
              </div>
              <span className="grid h-9 w-9 place-items-center rounded-full bg-navy-900 text-xs font-bold text-white">
                {initials}
              </span>
              <form action={logoutAction}>
                <button
                  type="submit"
                  className="grid h-9 w-9 place-items-center rounded-lg border border-surface-200 text-ink-500 transition hover:bg-surface-100 hover:text-navy-900"
                  title="Çıkış yap"
                >
                  <Icon name="logout" className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
          <MobileNav role={role} />
        </header>
        <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 md:px-8 lg:px-10">
          {children}
        </main>
      </div>
    </div>
  );
}
