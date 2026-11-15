import { createPrismaClient } from "@/lib/prisma-client";

/**
 * Uygulama genelinde tek Prisma istemcisi.
 * Geliştirme sırasında hot-reload'un yeni bağlantı açmasını engeller.
 */

const globalForPrisma = globalThis as unknown as {
  prisma: ReturnType<typeof createPrismaClient> | undefined;
};

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
