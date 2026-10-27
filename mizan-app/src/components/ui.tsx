import type { ReactNode } from "react";
import { formatTRY } from "@/lib/money";

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`card ${className}`}>
      {children}
    </div>
  );
}

export function CardHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-surface-200 px-5 py-4">
      <div>
        <h2 className="text-sm font-semibold text-navy-900">{title}</h2>
        {description ? <p className="mt-1 text-xs text-ink-500">{description}</p> : null}
      </div>
      {action}
    </div>
  );
}

type Tone = "teal" | "green" | "amber" | "red" | "blue" | "gray" | "navy";

const toneStyles: Record<Tone, string> = {
  teal: "bg-teal-50 text-teal-700 ring-teal-600/15",
  green: "bg-emerald-50 text-emerald-700 ring-emerald-600/15",
  amber: "bg-amber-50 text-amber-700 ring-amber-600/15",
  red: "bg-red-50 text-red-700 ring-red-600/15",
  blue: "bg-blue-50 text-blue-700 ring-blue-600/15",
  gray: "bg-surface-100 text-ink-500 ring-ink-500/10",
  navy: "bg-navy-900 text-white ring-navy-900/10",
};

export function Badge({
  children,
  tone = "gray",
  className = "",
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold ring-1 ring-inset ${toneStyles[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export function StatCard({
  label,
  value,
  hint,
  tone = "teal",
  icon,
}: {
  label: string;
  value: string;
  hint?: string;
  tone?: Tone;
  icon?: ReactNode;
}) {
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs font-medium text-ink-500">{label}</p>
        {icon ? (
          <span className={`grid h-8 w-8 place-items-center rounded-lg ring-1 ring-inset ${toneStyles[tone]}`}>
            {icon}
          </span>
        ) : null}
      </div>
      <p className="mt-3 text-2xl font-bold tracking-tight text-navy-900">{value}</p>
      {hint ? <p className="mt-1 text-[11px] text-ink-400">{hint}</p> : null}
    </div>
  );
}

export function PageHeader({
  title,
  description,
  actions,
  eyebrow,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
  eyebrow?: string;
}) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow ? (
          <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-teal-700">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="text-2xl font-bold tracking-tight text-navy-900">{title}</h1>
        {description ? <p className="mt-1 max-w-2xl text-sm text-ink-500">{description}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 px-6 py-12 text-center">
      <div className="grid h-10 w-10 place-items-center rounded-full bg-surface-100 text-ink-400">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
          <path d="M4 7h16M4 12h16M4 17h10" strokeLinecap="round" />
        </svg>
      </div>
      <p className="text-sm font-semibold text-navy-900">{title}</p>
      {description ? <p className="max-w-md text-xs text-ink-500">{description}</p> : null}
      {action}
    </div>
  );
}

export function MiniBarChart({
  items,
  valueFormatter = (value: number) => formatTRY(value),
}: {
  items: { label: string; value: number; secondary?: number }[];
  valueFormatter?: (value: number) => string;
}) {
  const max = Math.max(1, ...items.map((item) => item.value));
  return (
    <div className="space-y-4">
      {items.map((item) => {
        const width = Math.max(4, Math.round((item.value / max) * 100));
        return (
          <div key={item.label}>
            <div className="mb-1.5 flex items-center justify-between gap-3 text-xs">
              <span className="font-medium text-ink-700">{item.label}</span>
              <span className="font-semibold text-navy-900">{valueFormatter(item.value)}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-surface-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-teal-600 to-teal-500"
                style={{ width: `${width}%` }}
              />
            </div>
            {item.secondary !== undefined ? (
              <p className="mt-1 text-[10px] text-ink-400">
                Sipariş: {item.secondary} · Net hakediş bazlı
              </p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

export function ProgressBar({ value, max, tone = "teal" }: { value: number; max: number; tone?: Tone }) {
  const width = Math.max(0, Math.min(100, Math.round((value / Math.max(1, max)) * 100)));
  return (
    <div className="h-1.5 overflow-hidden rounded-full bg-surface-100">
      <div className={`h-full rounded-full ${tone === "amber" ? "bg-amber-500" : "bg-teal-600"}`} style={{ width: `${width}%` }} />
    </div>
  );
}
