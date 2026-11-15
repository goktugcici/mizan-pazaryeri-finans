import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";

/**
 * PostgreSQL doğrulaması için şema hazırlar.
 *
 * Prisma şemasındaki `datasource` provider'ı derleme zamanında sabittir; tek bir
 * şemayla hem SQLite hem PostgreSQL kullanılamaz. Bu script, şemanın bir kopyasını
 * `prisma/schema.postgres.prisma` olarak yazar ve `provider`ı `postgresql` yapar.
 *
 * Kullanım (CI'da):
 *   node scripts/pg-schema.mjs
 *   PRISMA_SCHEMA_PATH=prisma/schema.postgres.prisma npx prisma db push
 *
 * Model tanımları SQLite ile uyumlu tutulduğu için (int, string, datetime, ilişkiler)
 * aynı şema PostgreSQL'de de geçerlidir; ileride native tipler (Decimal, Json, enum)
 * eklenirse bu script tür eşlemesi de yapmalıdır.
 */

const root = process.cwd();
const source = path.join(root, "prisma", "schema.prisma");
const target = path.join(root, "prisma", "schema.postgres.prisma");

const schema = readFileSync(source, "utf8");
const updated = schema.replace(
  /(datasource\s+db\s*\{[^}]*?provider\s*=\s*)"sqlite"/,
  '$1"postgresql"',
);

if (updated === schema) {
  throw new Error(
    'datasource provider "sqlite" bulunamadı; şema beklenen biçimde değil.',
  );
}

mkdirSync(path.dirname(target), { recursive: true });
writeFileSync(target, updated, "utf8");

console.log(`PostgreSQL şeması yazıldı: ${path.relative(root, target)}`);
