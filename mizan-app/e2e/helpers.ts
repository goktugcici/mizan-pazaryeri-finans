import { expect, test, type Page } from "@playwright/test";

/**
 * Login sonrası giriş yapılmış sayfa yardımcıları.
 * Demo hesapları seed'den gelir (`prisma/seed.ts`).
 */

export const DEMO = {
  seller: { email: "owner@atlas.demo", password: "demo1234" },
  accountant: { email: "merve@mizan.demo", password: "demo1234" },
} as const;

export async function loginAs(
  page: Page,
  role: "seller" | "accountant" = "seller",
): Promise<void> {
  const user = DEMO[role];

  await page.goto("/login");

  // Giriş sayfasında demo butonlarının gizli `email` alanları da var; bu yüzden
  // görünür e-posta alanı erişilebilir role ile seçilir.
  await page.getByLabel("E-posta").fill(user.email);
  await page.getByLabel("Şifre", { exact: true }).fill(user.password);
  await page.locator("form").first().getByRole("button", { name: /Giriş yap/ }).click();

  await page.waitForURL(role === "accountant" ? "**/accountant" : "**/dashboard", {
    timeout: 30_000,
  });
  await expect(page.locator("h1")).toBeVisible();
}

/** Oturumun gerçekten kurulduğunu doğrular; sonraki istekler yetkili gider. */
export async function expectSessionCookie(page: Page): Promise<void> {
  const cookies = await page.context().cookies();
  expect(cookies.some((cookie) => cookie.name === "mizan_session")).toBe(true);
}

/** Demo verisini bozmadan okuma testleri için güvenli sayfa listesi. */
export const SELLER_PAGES = [
  { path: "/dashboard", heading: "Genel Bakış" },
  { path: "/orders", heading: "Sipariş & Mutabakat" },
  { path: "/invoices", heading: "Faturalar" },
  { path: "/integrations", heading: "Bağlantılar" },
  { path: "/settings", heading: "Ayarlar" },
] as const;
