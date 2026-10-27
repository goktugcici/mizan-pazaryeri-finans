"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Brand } from "@/components/brand";
import { Icon, type IconName } from "@/components/icons";

type NavItem = {
  href: string;
  label: string;
  icon: IconName;
  exact?: boolean;
};

const sellerNav: NavItem[] = [
  { href: "/dashboard", label: "Genel Bakış", icon: "dashboard", exact: true },
  { href: "/orders", label: "Sipariş & Mutabakat", icon: "orders" },
  { href: "/invoices", label: "Faturalar", icon: "invoices" },
  { href: "/integrations", label: "Entegrasyonlar", icon: "plug" },
  { href: "/settings", label: "Ayarlar", icon: "settings" },
];

const accountantNav: NavItem[] = [
  { href: "/accountant", label: "Müşteri Portalı", icon: "users", exact: true },
  { href: "/settings", label: "Ayarlar", icon: "settings" },
];

function navFor(role: string) {
  return role === "ACCOUNTANT" ? accountantNav : sellerNav;
}

function isActive(pathname: string, item: NavItem) {
  if (item.exact) return pathname === item.href;
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

export function Sidebar({ role }: { role: string }) {
  const pathname = usePathname();
  const items = navFor(role);

  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-navy-950 text-white md:flex">
      <div className="px-5 py-5">
        <Brand variant="dark" />
      </div>
      <nav className="mt-2 flex flex-1 flex-col gap-1 px-3">
        {items.map((item) => {
          const active = isActive(pathname, item);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
                active
                  ? "bg-white/10 font-semibold text-white"
                  : "text-white/65 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span
                className={`grid h-8 w-8 place-items-center rounded-lg ring-1 ring-inset transition ${
                  active
                    ? "bg-teal-600 text-white ring-teal-500/30"
                    : "bg-white/5 text-white/60 ring-white/10 group-hover:text-white"
                }`}
              >
                <Icon name={item.icon} className="h-4 w-4" />
              </span>
              <span className="truncate">{item.label}</span>
              {active ? <span className="ml-auto h-1.5 w-1.5 rounded-full bg-teal-400" /> : null}
            </Link>
          );
        })}
      </nav>
      <div className="m-3 rounded-xl border border-white/10 bg-white/5 p-3">
        <div className="flex items-center gap-2 text-[11px] font-semibold text-teal-300">
          <Icon name="sparkles" className="h-3.5 w-3.5" />
          Demo modu
        </div>
        <p className="mt-1 text-[10px] leading-relaxed text-white/50">
          Veriler örnek amaçlıdır. Gerçek pazaryeri/GİB entegrasyonu bu sürümde simüle edilir.
        </p>
      </div>
    </aside>
  );
}

export function MobileNav({ role }: { role: string }) {
  const pathname = usePathname();
  const items = navFor(role);

  return (
    <div className="flex gap-1 overflow-x-auto border-b border-surface-200 bg-white px-2 py-2 md:hidden">
      {items.map((item) => {
        const active = isActive(pathname, item);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-medium ${
              active ? "bg-navy-900 text-white" : "text-ink-500 hover:bg-surface-100"
            }`}
          >
            <Icon name={item.icon} className="h-3.5 w-3.5" />
            {item.label}
          </Link>
        );
      })}
    </div>
  );
}
