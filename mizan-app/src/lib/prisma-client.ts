import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../../prisma/generated/client";

/**
 * Prisma 7 istemci fabrikası.
 *
 * v7'de istemci `node_modules` yerine `prisma/generated` altında üretilir ve her
 * bağlantı bir driver adapter üzerinden kurulur (SQLite için better-sqlite3).
 *
 * Bu dosya yalnızca istemciyi kurar; singleton ve ortam değişkeni yükleme
 * sorumluluğu çağırana aittir (`src/lib/db.ts` uygulama için, script'ler kendi
 * `dotenv` çağrıları için).
 */
export function createPrismaClient() {
  const adapter = new PrismaBetterSqlite3({
    url: process.env.DATABASE_URL ?? "file:./dev.db",
  });

  return new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });
}

export type { PrismaClient };
