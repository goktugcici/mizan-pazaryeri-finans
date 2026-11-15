import { expect, test } from "@playwright/test";
import { loginAs } from "./helpers";

test.describe("Mali müşavir portalı", () => {
  test.beforeEach(async ({ page }) => {
    await loginAs(page, "accountant");
  });

  test("müşteri listesi ve özet kartları görünür", async ({ page }) => {
    await page.goto("/accountant");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Müşteri Portalı");

    // StatCard başlıkları; metin eşleşmesi başlık öğeleriyle sınırlanır.
    const cards = page.locator(".card");
    await expect(cards.filter({ hasText: "Müşteri" }).first()).toBeVisible();
    await expect(cards.filter({ hasText: "Eksik belge" }).first()).toBeVisible();
    await expect(cards.filter({ hasText: "Onay bekleyen" }).first()).toBeVisible();

    await expect(page.getByRole("table")).toBeVisible();
    await expect(page.locator("table tbody tr").first()).toBeVisible();
  });

  test("müşteri detayında belgeler ve vergi dönemleri listelenir", async ({ page }) => {
    await page.goto("/accountant");
    await page.locator("table tbody tr").first().getByRole("link", { name: /Aç/ }).click();

    await expect(page).toHaveURL(/\/accountant\/clients\/.+/);

    // Başlık öğeleriyle sınırla: aynı kelimeler açıklama metinlerinde de geçiyor.
    await expect(page.getByRole("heading", { name: "Belgeler" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Vergi dönemleri" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Faturalar" })).toBeVisible();
  });

  test("müşteri faturaları CSV olarak indirilebilir", async ({ page }) => {
    await page.goto("/accountant");
    await page.locator("table tbody tr").first().getByRole("link", { name: /Aç/ }).click();
    await expect(page).toHaveURL(/\/accountant\/clients\/.+/);

    const link = page.locator('a[href*="/api/export/invoices"]').first();
    const href = await link.getAttribute("href");
    expect(href).toBeTruthy();

    const response = await page.request.get(href!);
    expect(response.status()).toBe(200);
    expect(await response.text()).toContain("Fatura No");
  });

  test("satıcı sayfasına erişim engellenir", async ({ page }) => {
    await page.goto("/orders");
    await expect(page).not.toHaveURL(/\/orders$/);
  });
});
