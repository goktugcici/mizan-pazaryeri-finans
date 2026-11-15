import { defineConfig, devices } from "@playwright/test";

/**
 * E2E test yapılandırması.
 *
 * `webServer`, production build'i ayrı bir portta ayağa kaldırır ve testler
 * bitince kapatır. CI'da `CI=1` iken ilk denemede yeniden deneme yapılmaz ve
 * testler tek worker ile seri çalışır (paylaşılan SQLite veritabanı).
 */
const PORT = Number(process.env.E2E_PORT ?? 3300);
const BASE_URL = process.env.E2E_BASE_URL ?? `http://127.0.0.1:${PORT}`;
const isCI = Boolean(process.env.CI);

export default defineConfig({
  testDir: "./e2e",
  // Yazma yapan testler paylaşılan SQLite veritabanını kullandığı için seri çalışır.
  globalSetup: "./e2e/global-setup.ts",
  fullyParallel: false,
  forbidOnly: isCI,
  retries: isCI ? 1 : 0,
  workers: 1,
  reporter: isCI ? [["github"], ["list"]] : [["list"]],
  timeout: 60_000,
  expect: { timeout: 10_000 },

  use: {
    baseURL: BASE_URL,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    video: isCI ? "off" : "retain-on-failure",
    locale: "tr-TR",
    timezoneId: "Europe/Istanbul",
  },

  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],

  webServer: {
    command: `npm start -- -p ${PORT}`,
    url: `${BASE_URL}/api/health`,
    reuseExistingServer: !isCI,
    timeout: 120_000,
    stdout: "pipe",
    stderr: "pipe",
    env: {
      DATABASE_URL: "file:./e2e.db",
      AUTH_SECRET: process.env.AUTH_SECRET ?? "e2e-only-secret",
    },
  },
});
