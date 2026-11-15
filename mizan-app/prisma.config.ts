import "dotenv/config";
import { defineConfig, env } from "prisma/config";

/**
 * Prisma 7 konfigürasyonu.
 *
 * v7'de bağlantı URL'i, şema yolu ve seed komutu şemadan çıkarılıp buraya taşındı.
 * `.env` dosyası artık otomatik yüklenmiyor; bu yüzden `dotenv/config` açıkça import edilir.
 */
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    url: env("DATABASE_URL"),
  },
});
