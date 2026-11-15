import { expect, test } from "@playwright/test";
import { loginAs, SELLER_PAGES } from "./helpers";

test.describe("Satıcı paneli", () => {
  test.beforeEach(async ({ page }) => {
    await loginAs(page, "seller");
  });

  for (const item of SELLER_PAGES) {
    test(`${item.path} açılır ve başlığı doğru`, async ({ page }) => {
      await page.goto(item.path);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(item.heading);
      // Sunucu tarafı hata sayfası sızmamalı.
      await expect(page.locator("body")).not.toContainText("Application error");
    });
  }

  test("dashboard metrik kartlarını gösterir", async ({ page }) => {
    await page.goto("/dashboard");
    await expect(page.getByText("Net satış (KDV hariç)")).toBeVisible();
    await expect(page.getByText("Tahmini net kâr")).toBeVisible();
    await expect(page.getByText("KDV tahmini")).toBeVisible();
    await expect(page.getByText("Pazaryeri dağılımı")).toBeVisible();
  });

  test("açık işler filtresi yalnızca sorunlu siparişleri getirir", async ({ page }) => {
    await page.goto("/orders?status=ISSUES");
    const rows = page.locator("table tbody tr");
    await expect(rows.first()).toBeVisible();

    // "Açık işler" görünümünde "Eşleşti" rozeti görünmemeli.
    await expect(page.locator("table tbody")).not.toContainText("Eşleşti");
  });

  test("pazaryeri filtresi uygulanır", async ({ page }) => {
    await page.goto("/orders");
    await page.locator('select[name="marketplace"]').selectOption("TRENDYOL");
    await page.getByRole("button", { name: /Filtrele/ }).click();

    await page.waitForURL("**/orders?marketplace=TRENDYOL");
    const rows = page.locator("table tbody tr");
    await expect(rows.first()).toBeVisible();

    const count = await rows.count();
    for (let i = 0; i < count; i += 1) {
      await expect(rows.nth(i)).toContainText("Trendyol");
    }
  });

  test("sipariş detayı mutabakat kırılımını gösterir", async ({ page }) => {
    await page.goto("/orders");
    await page.locator("table tbody tr").first().getByRole("link").first().click();

    await expect(page.getByText("Mutabakat kontrolleri")).toBeVisible();
    await expect(page.getByText("Beklenen hakediş")).toBeVisible();
    await expect(page.getByText("Gelen hakediş")).toBeVisible();
  });

  test("faturalar sayfası eksik fatura kuyruğunu gösterir", async ({ page }) => {
    await page.goto("/invoices");
    await expect(page.getByText("Toplam fatura")).toBeVisible();
    await expect(page.getByRole("table")).toBeVisible();
  });

  test("CSV dışa aktarma indirilebilir dosya döndürür", async ({ page }) => {
    await page.goto("/settings");
    const link = page.locator('a[href*="/api/export/invoices"]').first();
    await expect(link).toBeVisible();

    const href = await link.getAttribute("href");
    expect(href).toBeTruthy();

    const response = await page.request.get(href!);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("text/csv");

    const body = await response.text();
    expect(body).toContain("Fatura No");
  });
});
