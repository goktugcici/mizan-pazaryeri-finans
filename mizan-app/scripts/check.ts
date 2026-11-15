import "dotenv/config";
import { createPrismaClient } from "../src/lib/prisma-client";

const prisma = createPrismaClient();

async function main() {
  console.log("orders", await prisma.order.count());
  console.log("invoices", await prisma.invoice.count());
  console.log("settlements", await prisma.settlement.count());
  console.log("docs", await prisma.document.count());
  console.log(
    "reconciliation",
    await prisma.reconciliationMatch.groupBy({ by: ["status"], _count: true }),
  );
  const flagged = await prisma.reconciliationMatch.findMany({
    where: { status: { not: "MATCHED" } },
    include: { order: true },
    take: 5,
  });
  console.log(
    flagged.map((item) => ({
      order: item.order.orderNo,
      status: item.status,
      variance: item.varianceKurus,
      note: item.note,
    })),
  );
  await prisma.$disconnect();
}

main().catch(async (error) => {
  console.error(error);
  await prisma.$disconnect();
  process.exit(1);
});
