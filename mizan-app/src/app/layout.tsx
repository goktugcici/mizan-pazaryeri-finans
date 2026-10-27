import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mizan — Pazaryeri Finans İşletim Sistemi",
  description:
    "Pazaryeri satıcıları için komisyon, iade, kargo, stopaj ve hakediş mutabakatı; e-belge ve mali müşavir işbirliği.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="tr">
      <body className="min-h-screen font-sans antialiased">{children}</body>
    </html>
  );
}
