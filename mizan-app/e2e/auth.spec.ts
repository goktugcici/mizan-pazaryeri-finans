import { expect, test } from "@playwright/test";
import { DEMO, expectSessionCookie, loginAs, SELLER_PAGES } from "./helpers";

test.describe("Kimlik doğrulama", () => {
  test("landing ve login sayfası açılır", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Pazaryerinde");

    await page.goto("/login");
    await expect(page.getByRole("heading", { name: "Giriş yap" })).toBeVisible();
    await expect(page.getByLabel("E-posta")).toBeVisible();
    await expect(page.getByLabel("Şifre", { exact: true })).toBeVisible();
  });

  test("hatalı şifre reddedilir", async ({ page }) => {
    await page.goto("/login");
    await page.getByLabel("E-posta").fill(DEMO.seller.email);
    await page.getByLabel("Şifre", { exact: true }).fill("yanlis-sifre");
    await page.locator("form").first().getByRole("button", { name: /Giriş yap/ }).click();

    await page.waitForURL("**/login?error=invalid");
    await expect(page.getByText(/E-posta veya şifre hatalı/)).toBeVisible();
  });

  test("satıcı girişi dashboard'a yönlendirir", async ({ page }) => {
    await loginAs(page, "seller");
    await expect(page).toHaveURL(/\/dashboard$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Genel Bakış");
    await expectSessionCookie(page);
  });

  test("mali müşavir girişi müşteri portalına yönlendirir", async ({ page }) => {
    await loginAs(page, "accountant");
    await expect(page).toHaveURL(/\/accountant$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Müşteri Portalı");
    await expectSessionCookie(page);
  });

  test("oturum yokken korumalı sayfa login'e yönlendirir", async ({ page }) => {
    await page.goto("/dashboard");
    await expect(page).toHaveURL(/\/login/);
  });

  test("çıkış oturumu temizler", async ({ page }) => {
    await loginAs(page, "seller");
    await page.getByTitle("Çıkış yap").click();
    await page.waitForURL("**/login");

    const cookies = await page.context().cookies();
    expect(cookies.some((cookie) => cookie.name === "mizan_session")).toBe(false);

    await page.goto("/dashboard");
    await expect(page).toHaveURL(/\/login/);
  });
});
