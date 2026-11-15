import { execSync } from "node:child_process";
import { existsSync, rmSync } from "node:fs";
import path from "node:path";

/**
 * E2E veritabanını hazırlar.
 *
 * Testler yazma işlemleri (fatura kesme, fark onaylama, belge onaylama) yaptığı
 * için geliştirme veritabanını (`dev.db`) kirletmemek adına ayrı bir `e2e.db`
 * kullanılır. Her çalıştırmada sıfırdan kurulur ve seed edilir.
 *
 * Not: Prisma 7'de `file:./...` yolu `prisma.config.ts` konumuna (proje kökü)
 * göre çözülür; bu yüzden dosya kökte aranır.
 */
const projectRoot = process.cwd();
const dbFile = path.join(projectRoot, "e2e.db");

export default function globalSetup() {
  for (const suffix of ["", "-journal", "-wal", "-shm"]) {
    const file = `${dbFile}${suffix}`;
    if (existsSync(file)) rmSync(file, { force: true });
  }

  const env = {
    ...process.env,
    DATABASE_URL: "file:./e2e.db",
    AUTH_SECRET: process.env.AUTH_SECRET ?? "e2e-only-secret",
  };

  execSync("npx prisma db push", { cwd: projectRoot, env, stdio: "inherit" });
  execSync("npx prisma db seed", { cwd: projectRoot, env, stdio: "inherit" });
}
