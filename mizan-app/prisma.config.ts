import "dotenv/config";
import { defineConfig, env } from "prisma/config";

/**
 * Prisma 7 konfigürasyonu.
 *
 * v7'de bağlantı URL'i, şema yolu ve seed komutu şemadan çıkarılıp buraya taşındı.
 * `.env` dosyası artık otomatik yüklenmiyor; bu yüzden `dotenv/config` açıkça import edilir.
 *
 * `PRISMA_SCHEMA_PATH` yalnızca CI'da PostgreSQL doğrulaması için kullanılır:
 * `scripts/pg-schema.mjs` şemanın provider'ını `postgresql` yapan bir kopya üretir
 * ve bu değişkenle ona işaret edilir. Yerel geliştirme SQLite ile devam eder.
 */
export default defineConfig({
  schema: process.env.PRISMA_SCHEMA_PATH ?? "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    url: env("DATABASE_URL"),
  },
});
