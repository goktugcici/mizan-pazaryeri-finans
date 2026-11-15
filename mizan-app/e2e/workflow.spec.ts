import { expect, test, type Page } from "@playwright/test";
import { loginAs } from "./helpers";

/**
 * Yazma akışları: fatura kesme, mutabakat farkı onaylama, belge onaylama.
 *
 * Bu testler veriyi değiştirdiği için ayrı (disposable) `e2e.db` üzerinde çalışır
 * ve dosya adı alfabetik olarak en sonda yer alır; böylece okuma testlerini
 * etkilemez.
 */

/** Sekme rozetinden sayıyı okur (örn. "Fatura eksik 8"). */
async function tabCount(page: Page, label: string): Promise<number> {
  const tab = page.getByRole("link", { name: new RegExp(`^${label}`) }).first();
  const text = (await tab.innerText()).replace(/\s+/g, " ");
  const match = text.match(new RegExp(`${label}\\s*(\\d+)`));
  if (!match) throw new Error(`rozet bulunamadı: "${text}"`);
  return Number(match[1]);
}

test.describe("Satıcı yazma akışları", () => {
  test.beforeEach(async ({ page }) => {
    await loginAs(page, "seller");
  });

  test("fatura kesme eksik fatura sayısını azaltır", async ({ page }) => {
    await page.goto("/orders?status=MISSING_INVOICE");
    const before = await tabCount(page, "Fatura eksik");
    expect(before).toBeGreaterThan(0);

    const firstRow = page.locator("table tbody tr").first();
    const orderNo = (await firstRow.locator("td").first().innerText()).split("\n")[0].trim();
    await firstRow.getByRole("button", { name: "Fatura kes" }).click();

    // Sunucu action'ı sonrası liste yeniden render edilir; satır artık bu filtrede olmamalı.
    await expect(page.locator("table tbody")).not.toContainText(orderNo, { timeout: 15_000 });

    await page.goto("/orders?status=MISSING_INVOICE");
    const after = await tabCount(page, "Fatura eksik");
    expect(after).toBe(before - 1);
  });

  test("fark onaylama kaydı onaylanan durumuna taşır", async ({ page }) => {
    await page.goto("/orders?status=VARIANCE");
    const before = await tabCount(page, "Fark var");
    expect(before).toBeGreaterThan(0);

    await page.locator("table tbody tr").first().getByRole("button", { name: "Onayla" }).click();
    await page.waitForLoadState("networkidle");

    await page.goto("/orders?status=VARIANCE");
    const after = await tabCount(page, "Fark var");
    expect(after).toBe(before - 1);

    await page.goto("/orders?status=APPROVED");
    await expect(page.locator("table tbody")).toContainText("Onaylandı");
  });

  test("toplu fatura oluşturma eksik fatura kuyruğunu boşaltır", async ({ page }) => {
    await page.goto("/invoices");

    const bulk = page.getByRole("button", { name: /Eksik faturaları oluştur/ }).first();
    if (!(await bulk.isVisible().catch(() => false))) {
      test.skip(true, "Eksik fatura kalmadı");
    }

    await bulk.click();
    await page.waitForLoadState("networkidle");
    await page.goto("/invoices");

    await expect(page.getByText(/Fatura kesilmemiş \d+ sipariş/)).toHaveCount(0, {
      timeout: 15_000,
    });
  });
});

test.describe("Mali müşavir yazma akışları", () => {
  test("belge onaylama onay bekleyen sayısını azaltır", async ({ page }) => {
    await loginAs(page, "accountant");
    await page.goto("/accountant");

    const approveButton = page.getByRole("button", { name: "Onayla" }).first();
    if (!(await approveButton.isVisible().catch(() => false))) {
      test.skip(true, "Onay bekleyen belge kalmadı");
    }

    const card = page.locator(".card").filter({ hasText: "Onay bekleyen" }).first();
    const readPending = async () => {
      const text = (await card.innerText()).replace(/\s+/g, " ");
      const match = text.match(/Onay bekleyen\s*(\d+)/);
      return match ? Number(match[1]) : -1;
    };

    const before = await readPending();
    await approveButton.click();
    await page.waitForLoadState("networkidle");

    await page.goto("/accountant");
    const after = await readPending();
    expect(before).toBeGreaterThan(0);
    expect(after).toBe(before - 1);
  });
});
