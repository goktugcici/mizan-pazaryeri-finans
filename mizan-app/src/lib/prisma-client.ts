import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import type { PrismaClient as PrismaClientType } from "../../prisma/generated/client";
import { PrismaClient } from "../../prisma/generated/client";

/**
 * Prisma 7 istemci fabrikası.
 *
 * v7'de istemci `node_modules` yerine `prisma/generated` altında üretilir ve her
 * bağlantı bir driver adapter üzerinden kurulur. Hangi adapter'ın kullanılacağı
 * `DATABASE_URL` şemasından çıkarılır:
 *
 * - `postgres://` / `postgresql://` → `@prisma/adapter-pg` (üretim hedefi)
 * - `file:` → `@prisma/adapter-better-sqlite3` (yerel demo/test)
 *
 * Bu dosya yalnızca istemciyi kurar; singleton ve ortam değişkeni yükleme
 * sorumluluğu çağırana aittir (`src/lib/db.ts` uygulama için, script'ler kendi
 * `dotenv` çağrıları için).
 */

type PrismaClientInstance = InstanceType<typeof PrismaClient>;

function isPostgres(url: string) {
  return url.startsWith("postgres://") || url.startsWith("postgresql://");
}

export function createPrismaClient(): PrismaClientInstance {
  const url = process.env.DATABASE_URL ?? "file:./dev.db";

  const log: ("error" | "warn")[] =
    process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"];

  if (isPostgres(url)) {
    // Prisma 7, node-pg'ye geçtiği için SSL sertifika doğrulaması artık katı.
    // Yönetilen sağlayıcılarda (Supabase, Neon, RDS) genelde doğru CA gerekir;
    // `PGSSLMODE=no-verify` yalnızca geçici teşhis için kullanılmalıdır.
    const noVerify = process.env.PGSSLMODE === "no-verify";
    const adapter = new PrismaPg({
      connectionString: url,
      ...(noVerify ? { ssl: { rejectUnauthorized: false } } : {}),
    });
    return new PrismaClient({ adapter, log });
  }

  const adapter = new PrismaBetterSqlite3({ url });
  return new PrismaClient({ adapter, log });
}

export type { PrismaClientType };
