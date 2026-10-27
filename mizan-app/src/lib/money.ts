export const KURUS_PER_TL = 100;

export function formatTRY(kurus: number, options?: { decimals?: boolean; compact?: boolean }) {
  const value = kurus / KURUS_PER_TL;
  const formatter = new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    minimumFractionDigits: options?.decimals ? 2 : 0,
    maximumFractionDigits: options?.decimals ? 2 : 0,
    notation: options?.compact ? "compact" : "standard",
  });
  return formatter.format(value);
}

export function formatNumber(value: number) {
  return new Intl.NumberFormat("tr-TR").format(value);
}

export function formatPercent(value: number, digits = 1) {
  return new Intl.NumberFormat("tr-TR", {
    style: "percent",
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

export function formatDate(value: Date | string, options?: Intl.DateTimeFormatOptions) {
  const date = typeof value === "string" ? new Date(value) : value;
  return new Intl.DateTimeFormat("tr-TR", options ?? { day: "2-digit", month: "short", year: "numeric" }).format(date);
}

export function sum(values: number[]) {
  return values.reduce((total, value) => total + value, 0);
}
