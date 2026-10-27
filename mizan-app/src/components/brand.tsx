import Link from "next/link";

export function Brand({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const isDark = variant === "dark";
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-teal-600 text-sm font-black text-white shadow-sm">
        M
      </span>
      <span className="leading-tight">
        <span className={`block text-sm font-bold ${isDark ? "text-white" : "text-navy-900"}`}>
          Mizan
        </span>
        <span
          className={`block text-[9px] font-semibold uppercase tracking-[0.18em] ${
            isDark ? "text-white/50" : "text-ink-400"
          }`}
        >
          Pazaryeri Finans
        </span>
      </span>
    </Link>
  );
}
