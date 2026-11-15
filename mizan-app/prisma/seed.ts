import "dotenv/config";
import { PrismaClient } from "../prisma/generated/client";
import { createPrismaClient } from "../src/lib/prisma-client";
import { hash } from "bcryptjs";
import { reconcileOrder } from "../src/lib/domain/reconciliation";

const prisma: PrismaClient = createPrismaClient();

const now = new Date();

const customerNames = [
  "Ayşe Demir",
  "Mehmet Kaya",
  "Zeynep Şahin",
  "Emre Çelik",
  "Elif Yıldız",
  "Burak Aydın",
  "Selin Arslan",
  "Kaan Doğan",
  "Derya Koç",
  "Onur Kurt",
  "İrem Özkan",
  "Cem Yalçın",
];

const atlasProductSeeds = [
  { sku: "ATL-001", name: "Keten Gömlek", category: "Giyim", costKurus: 28000, priceKurus: 74900, vatRate: 20 },
  { sku: "ATL-002", name: "Oversize Sweatshirt", category: "Giyim", costKurus: 32000, priceKurus: 89900, vatRate: 20 },
  { sku: "ATL-003", name: "Deri Cüzdan", category: "Aksesuar", costKurus: 18000, priceKurus: 54900, vatRate: 20 },
  { sku: "ATL-004", name: "Minimal Steps", category: "Aksesuar", costKurus: 9500, priceKurus: 27900, vatRate: 20 },
  { sku: "ATL-005", name: "Seramik Kupa", category: "Ev", costKurus: 5500, priceKurus: 18900, vatRate: 20 },
  { sku: "ATL-006", name: "Ahşap Organizer", category: "Ev", costKurus: 12000, priceKurus: 34900, vatRate: 20 },
  { sku: "ATL-007", name: "Bez Çanta", category: "Aksesuar", costKurus: 6500, priceKurus: 19900, vatRate: 20 },
  { sku: "ATL-008", name: "Spor Çorap Seti", category: "Giyim", costKurus: 4200, priceKurus: 12900, vatRate: 20 },
  { sku: "ATL-009", name: "Telefon Kılıfı", category: "Elektronik", costKurus: 3800, priceKurus: 14900, vatRate: 20 },
  { sku: "ATL-010", name: "Cam Matara", category: "Ev", costKurus: 7800, priceKurus: 22900, vatRate: 20 },
];

const denizProductSeeds = [
  { sku: "DNZ-001", name: "Pamuk Nevresim", category: "Ev", costKurus: 85000, priceKurus: 189900, vatRate: 20 },
  { sku: "DNZ-002", name: "Bambu Havlu", category: "Ev", costKurus: 22000, priceKurus: 59900, vatRate: 20 },
  { sku: "DNZ-003", name: "Organik Yastık", category: "Ev", costKurus: 18000, priceKurus: 49900, vatRate: 20 },
  { sku: "DNZ-004", name: "Koku Difüzörü", category: "Ev", costKurus: 9000, priceKurus: 24900, vatRate: 20 },
];

const novaProductSeeds = [
  { sku: "NVA-001", name: "Saten Elbise", category: "Giyim", costKurus: 42000, priceKurus: 119900, vatRate: 20 },
  { sku: "NVA-002", name: "Trençkot", category: "Giyim", costKurus: 65000, priceKurus: 179900, vatRate: 20 },
  { sku: "NVA-003", name: "Topuklu Ayakkabı", category: "Ayakkabı", costKurus: 38000, priceKurus: 99900, vatRate: 20 },
  { sku: "NVA-004", name: "Deri Kemer", category: "Aksesuar", costKurus: 12000, priceKurus: 39900, vatRate: 20 },
];

function vatFromLine(unitPriceKurus: number, quantity: number, discountKurus: number, vatRate: number) {
  const gross = unitPriceKurus * quantity - discountKurus;
  const net = Math.round((gross * 100) / (100 + vatRate));
  return gross - net;
}

function money(value: number) {
  return Math.round(value);
}

async function main() {
  console.log("Seed başlıyor...");
  const passwordHash = await hash("demo1234", 10);

  await prisma.auditLog.deleteMany();
  await prisma.reconciliationMatch.deleteMany();
  await prisma.invoice.deleteMany();
  await prisma.settlementLine.deleteMany();
  await prisma.settlement.deleteMany();
  await prisma.bankTransaction.deleteMany();
  await prisma.document.deleteMany();
  await prisma.taxPeriod.deleteMany();
  await prisma.return.deleteMany();
  await prisma.orderLine.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.marketplaceConnection.deleteMany();
  await prisma.company.deleteMany();
  await prisma.user.deleteMany();
  await prisma.tenant.deleteMany();

  const sellerTenant = await prisma.tenant.create({
    data: { name: "Atlas E-Ticaret", type: "SELLER", taxNo: "1234567890" },
  });
  const accountantTenant = await prisma.tenant.create({
    data: { name: "Merve Mali Müşavirlik", type: "ACCOUNTANT_OFFICE", taxNo: "9876543210" },
  });

  await prisma.user.createMany({
    data: [
      {
        tenantId: sellerTenant.id,
        email: "owner@atlas.demo",
        name: "Serkan Yılmaz",
        passwordHash,
        role: "SELLER_OWNER",
      },
      {
        tenantId: sellerTenant.id,
        email: "ece@atlas.demo",
        name: "Ece Aksoy",
        passwordHash,
        role: "STAFF",
      },
      {
        tenantId: accountantTenant.id,
        email: "merve@mizan.demo",
        name: "Merve Kaya",
        passwordHash,
        role: "ACCOUNTANT",
      },
    ],
  });

  const atlas = await prisma.company.create({
    data: {
      tenantId: sellerTenant.id,
      name: "Atlas E-Ticaret",
      taxNo: "1234567890",
      eInvoiceStatus: "ACTIVE",
    },
  });
  const deniz = await prisma.company.create({
    data: {
      tenantId: accountantTenant.id,
      name: "Deniz Home",
      taxNo: "9876543210",
      eInvoiceStatus: "ACTIVE",
    },
  });
  const nova = await prisma.company.create({
    data: {
      tenantId: accountantTenant.id,
      name: "Nova Moda",
      taxNo: "4567891230",
      eInvoiceStatus: "ACTIVE",
    },
  });

  const atlasProducts = [];
  for (const product of atlasProductSeeds) {
    atlasProducts.push(
      await prisma.product.create({
        data: {
          companyId: atlas.id,
          sku: product.sku,
          name: product.name,
          category: product.category,
          costKurus: product.costKurus,
          vatRate: product.vatRate,
        },
      }),
    );
  }

  const denizProducts = [];
  for (const product of denizProductSeeds) {
    denizProducts.push(
      await prisma.product.create({
        data: {
          companyId: deniz.id,
          sku: product.sku,
          name: product.name,
          category: product.category,
          costKurus: product.costKurus,
          vatRate: product.vatRate,
        },
      }),
    );
  }

  const novaProducts = [];
  for (const product of novaProductSeeds) {
    novaProducts.push(
      await prisma.product.create({
        data: {
          companyId: nova.id,
          sku: product.sku,
          name: product.name,
          category: product.category,
          costKurus: product.costKurus,
          vatRate: product.vatRate,
        },
      }),
    );
  }

  await prisma.marketplaceConnection.createMany({
    data: [
      { companyId: atlas.id, marketplace: "TRENDYOL", status: "CONNECTED", lastSyncAt: now },
      { companyId: atlas.id, marketplace: "HEPSIBURADA", status: "CONNECTED", lastSyncAt: now },
      { companyId: deniz.id, marketplace: "TRENDYOL", status: "CONNECTED", lastSyncAt: now },
      { companyId: nova.id, marketplace: "HEPSIBURADA", status: "CONNECTED", lastSyncAt: now },
    ],
  });

  const atlasOrders: {
    order: { id: string; orderNo: string; grossKurus: number };
    index: number;
    period: string;
    marketplace: string;
    status: string;
    returnAmountKurus: number;
  }[] = [];

  let invoiceCounter = 0;

  for (let month = 0; month < 3; month += 1) {
    const period = `2026-${String(8 + month).padStart(2, "0")}`;
    for (let i = 0; i < 12; i += 1) {
      const index = month * 12 + i;
      const product = atlasProducts[(i + month * 2) % atlasProducts.length];
      const marketplace = i % 2 === 0 ? "TRENDYOL" : "HEPSIBURADA";
      const quantity = 1 + (i % 3);
      const unitPriceKurus = atlasProductSeeds[(i + month * 2) % atlasProductSeeds.length].priceKurus;
      const discountKurus = i % 6 === 0 ? money(unitPriceKurus * quantity * 0.1) : 0;
      const grossKurus = unitPriceKurus * quantity - discountKurus;
      const status = index % 7 === 0 ? "RETURNED" : "DELIVERED";
      const orderedAt = new Date(Date.UTC(2026, 7 + month, 2 + i));
      const orderNo = `TY-${period.replace("-", "")}-${String(index + 1).padStart(4, "0")}`;

      const order = await prisma.order.create({
        data: {
          companyId: atlas.id,
          marketplace,
          orderNo,
          orderedAt,
          customerName: customerNames[index % customerNames.length],
          grossKurus,
          status,
          expectedCommissionRate: marketplace === "TRENDYOL" ? 0.2 : 0.18,
          expectedCargoKurus: marketplace === "TRENDYOL" ? 7754 : 6500,
          expectedWithholdingRate: index % 3 === 0 ? 0.01 : 0,
          expectedOtherKurus: index % 4 === 0 ? -money(grossKurus * 0.005) : 0,
          orderLines: {
            create: [
              {
                productId: product.id,
                quantity,
                unitPriceKurus,
                discountKurus,
                vatRate: 20,
              },
            ],
          },
        },
      });

      let returnAmountKurus = 0;
      if (status === "RETURNED") {
        returnAmountKurus = money(grossKurus * 0.2);
        await prisma.return.create({
          data: {
            orderId: order.id,
            amountKurus: returnAmountKurus,
            reason: i % 2 === 0 ? "Beden uymadı" : "Ürün hasarlı",
          },
        });
      }

      if (index % 5 !== 0) {
        invoiceCounter += 1;
        const vatKurus = vatFromLine(unitPriceKurus, quantity, discountKurus, 20);
        await prisma.invoice.create({
          data: {
            companyId: atlas.id,
            orderId: order.id,
            invoiceNo: `MZN-2026-${String(invoiceCounter).padStart(5, "0")}`,
            type: "E_FATURA",
            status: index % 4 === 0 ? "ACCEPTED" : "SENT",
            issuedAt: new Date(orderedAt.getTime() + 24 * 60 * 60 * 1000),
            totalKurus: grossKurus,
            vatKurus,
          },
        });
      }

      atlasOrders.push({
        order: { id: order.id, orderNo: order.orderNo, grossKurus: order.grossKurus },
        index,
        period,
        marketplace,
        status,
        returnAmountKurus,
      });
    }
  }

  // Settlement lines are intentionally imperfect for five orders so the
  // reconciliation screen has real-looking variances to investigate.
  const groups = new Map<string, typeof atlasOrders>();
  for (const item of atlasOrders) {
    const key = `${item.period}:${item.marketplace}`;
    const group = groups.get(key) ?? [];
    group.push(item);
    groups.set(key, group);
  }

  for (const [key, items] of groups) {
    const [period, marketplace] = key.split(":");
    const grossKurus = items.reduce((total, item) => total + item.order.grossKurus, 0);
    const settlement = await prisma.settlement.create({
      data: {
        companyId: atlas.id,
        marketplace,
        period,
        grossKurus,
        netKurus: 0,
        status: "OPEN",
      },
    });

    let netKurus = 0;
    for (const item of items) {
      const gross = item.order.grossKurus;
      const commissionRate = marketplace === "TRENDYOL" ? 0.2 : 0.18;
      let commission = money(gross * commissionRate);
      if (item.index === 3) commission += 500;
      if (item.index === 19) commission -= 300;

      let cargo = marketplace === "TRENDYOL" ? 7754 : 6500;
      if (item.index === 7) cargo += 1200;

      const lines: { type: string; amountKurus: number; description: string }[] = [
        { type: "SALE", amountKurus: gross, description: "Pazaryeri satış tutarı" },
        { type: "COMMISSION", amountKurus: -commission, description: "Pazaryeri komisyonu" },
        { type: "CARGO", amountKurus: -cargo, description: "Kargo bedeli" },
      ];

      if (item.index % 3 === 0 && item.index !== 18) {
        lines.push({
          type: "WITHHOLDING",
          amountKurus: -money(gross * 0.01),
          description: "Pazaryeri stopajı",
        });
      }

      if (item.status === "RETURNED" && item.index !== 14) {
        lines.push({
          type: "RETURN",
          amountKurus: -item.returnAmountKurus,
          description: "İade tutarı",
        });
      }

      if (item.index % 4 === 0) {
        lines.push({
          type: "OTHER",
          amountKurus: -money(gross * 0.005),
          description: "Hizmet bedeli",
        });
      }

      for (const line of lines) {
        await prisma.settlementLine.create({
          data: {
            settlementId: settlement.id,
            orderId: item.order.id,
            type: line.type,
            amountKurus: line.amountKurus,
            description: line.description,
          },
        });
        netKurus += line.amountKurus;
      }
    }

    await prisma.settlement.update({
      where: { id: settlement.id },
      data: { netKurus, status: "RECONCILED" },
    });
  }

  // A few bank transactions so the dashboard has a cash view.
  for (let month = 0; month < 3; month += 1) {
    const period = `2026-${String(8 + month).padStart(2, "0")}`;
    const periodOrders = atlasOrders.filter((item) => item.period === period);
    const trendyoNet = periodOrders
      .filter((item) => item.marketplace === "TRENDYOL")
      .reduce((total, item) => total + item.order.grossKurus, 0);
    const hepsiburadaNet = periodOrders
      .filter((item) => item.marketplace === "HEPSIBURADA")
      .reduce((total, item) => total + item.order.grossKurus, 0);

    await prisma.bankTransaction.create({
      data: {
        companyId: atlas.id,
        transactionDate: new Date(Date.UTC(2026, 7 + month, 20)),
        amountKurus: money(trendyoNet * 0.62),
        description: `Trendyol ${period} hakediş ödemesi`,
        matched: true,
      },
    });
    await prisma.bankTransaction.create({
      data: {
        companyId: atlas.id,
        transactionDate: new Date(Date.UTC(2026, 7 + month, 22)),
        amountKurus: money(hepsiburadaNet * 0.6),
        description: `Hepsiburada ${period} hakediş ödemesi`,
        matched: true,
      },
    });
    await prisma.bankTransaction.create({
      data: {
        companyId: atlas.id,
        transactionDate: new Date(Date.UTC(2026, 7 + month, 24)),
        amountKurus: -money(trendyoNet * 0.04),
        description: "Kargo ve operasyon ödemesi",
        matched: false,
      },
    });
  }

  // Accountant office clients: a lighter order/invoice set for the client portal.
  for (const [company, products, marketplaces] of [
    [deniz, denizProducts, ["TRENDYOL"]],
    [nova, novaProducts, ["HEPSIBURADA"]],
  ] as const) {
    for (let i = 0; i < 6; i += 1) {
      const product = products[i % products.length];
      const productSeed = (company.id === deniz.id ? denizProductSeeds : novaProductSeeds)[i % products.length];
      const quantity = 1 + (i % 2);
      const grossKurus = productSeed.priceKurus * quantity;
      const orderedAt = new Date(Date.UTC(2026, 9, 3 + i));
      const order = await prisma.order.create({
        data: {
          companyId: company.id,
          marketplace: marketplaces[0],
          orderNo: `${company.id === deniz.id ? "DNZ" : "NVA"}-202610-${String(i + 1).padStart(3, "0")}`,
          orderedAt,
          customerName: customerNames[(i + 3) % customerNames.length],
          grossKurus,
          status: "DELIVERED",
          expectedCommissionRate: 0.18,
          expectedCargoKurus: 6500,
          expectedWithholdingRate: 0.01,
          expectedOtherKurus: 0,
          orderLines: {
            create: [
              {
                productId: product.id,
                quantity,
                unitPriceKurus: productSeed.priceKurus,
                discountKurus: 0,
                vatRate: 20,
              },
            ],
          },
        },
      });

      if (i !== 2) {
        await prisma.invoice.create({
          data: {
            companyId: company.id,
            orderId: order.id,
            invoiceNo: `${company.id === deniz.id ? "DNZ" : "NVA"}-2026-${String(i + 1).padStart(5, "0")}`,
            type: "E_FATURA",
            status: "SENT",
            issuedAt: new Date(orderedAt.getTime() + 24 * 60 * 60 * 1000),
            totalKurus: grossKurus,
            vatKurus: vatFromLine(productSeed.priceKurus, quantity, 0, 20),
          },
        });
      }
    }
  }

  // Documents for the accountant portal.
  const documentSeeds = [
    { companyId: atlas.id, type: "RECEIPT", status: "MISSING", period: "2026-10", fileName: null },
    { companyId: atlas.id, type: "INVOICE", status: "MISSING", period: "2026-10", fileName: null },
    { companyId: atlas.id, type: "BANK_STATEMENT", status: "UPLOADED", period: "2026-10", fileName: "atlas-ekim-banka.pdf" },
    { companyId: atlas.id, type: "RECEIPT", status: "APPROVED", period: "2026-10", fileName: "atlas-fis-01.jpg" },
    { companyId: atlas.id, type: "OTHER", status: "UPLOADED", period: "2026-10", fileName: "atlas-kargo-faturasi.pdf" },
    { companyId: deniz.id, type: "INVOICE", status: "MISSING", period: "2026-10", fileName: null },
    { companyId: deniz.id, type: "BANK_STATEMENT", status: "UPLOADED", period: "2026-10", fileName: "deniz-banka.pdf" },
    { companyId: deniz.id, type: "RECEIPT", status: "APPROVED", period: "2026-10", fileName: "deniz-fis.jpg" },
    { companyId: nova.id, type: "INVOICE", status: "MISSING", period: "2026-10", fileName: null },
    { companyId: nova.id, type: "RECEIPT", status: "MISSING", period: "2026-10", fileName: null },
    { companyId: nova.id, type: "BANK_STATEMENT", status: "UPLOADED", period: "2026-10", fileName: "nova-banka.pdf" },
  ];

  for (const document of documentSeeds) {
    await prisma.document.create({
      data: {
        companyId: document.companyId,
        type: document.type,
        status: document.status,
        period: document.period,
        fileName: document.fileName,
        uploadedAt: document.status === "MISSING" ? null : now,
      },
    });
  }

  // Tax periods: VAT out is derived from the invoices in each period.
  const atlasInvoices = await prisma.invoice.findMany({
    where: { companyId: atlas.id },
    include: { order: true },
  });
  for (let month = 0; month < 3; month += 1) {
    const period = `2026-${String(8 + month).padStart(2, "0")}`;
    const vatOutKurus = atlasInvoices
      .filter((invoice) => {
        const date = invoice.issuedAt;
        return date.getUTCFullYear() === 2026 && date.getUTCMonth() === 7 + month;
      })
      .reduce((total, invoice) => total + invoice.vatKurus, 0);
    const withholdingKurus = await prisma.settlementLine
      .findMany({
        where: {
          settlement: { companyId: atlas.id, period },
          type: "WITHHOLDING",
        },
      })
      .then((lines) => lines.reduce((total, line) => total + Math.abs(line.amountKurus), 0));

    await prisma.taxPeriod.create({
      data: {
        companyId: atlas.id,
        period,
        vatOutKurus,
        vatInKurus: [3800000, 4200000, 4500000][month],
        withholdingKurus,
        status: month === 2 ? "OPEN" : "FILED",
      },
    });
  }

  await prisma.taxPeriod.create({
    data: {
      companyId: deniz.id,
      period: "2026-10",
      vatOutKurus: 1250000,
      vatInKurus: 620000,
      withholdingKurus: 38000,
      status: "OPEN",
    },
  });
  await prisma.taxPeriod.create({
    data: {
      companyId: nova.id,
      period: "2026-10",
      vatOutKurus: 980000,
      vatInKurus: 410000,
      withholdingKurus: 29000,
      status: "OPEN",
    },
  });

  // Seed reconciliation matches so the UI has a mix of matched and flagged orders.
  const seededOrders = await prisma.order.findMany({
    where: { companyId: atlas.id },
    include: {
      invoice: true,
      returns: true,
      settlementLines: true,
      reconciliationMatches: true,
    },
  });

  for (const order of seededOrders) {
    if (order.settlementLines.length === 0) continue;
    const result = reconcileOrder({ ...order, approved: false });
    await prisma.reconciliationMatch.create({
      data: {
        orderId: order.id,
        settlementLineId: order.settlementLines[0].id,
        status: result.status,
        varianceKurus: result.varianceKurus,
        note: result.issues.map((issue) => issue.label).join(", "),
      },
    });
  }

  await prisma.auditLog.createMany({
    data: [
      {
        tenantId: sellerTenant.id,
        action: "DEMO_DATA_LOADED",
        entity: "Tenant",
        entityId: sellerTenant.id,
        metadata: JSON.stringify({ orders: atlasOrders.length, source: "seed" }),
      },
      {
        tenantId: sellerTenant.id,
        action: "MARKETPLACE_SYNCED",
        entity: "MarketplaceConnection",
        entityId: `${atlas.id}:TRENDYOL`,
        metadata: JSON.stringify({ marketplace: "TRENDYOL", mode: "demo" }),
      },
      {
        tenantId: accountantTenant.id,
        action: "DEMO_DATA_LOADED",
        entity: "Tenant",
        entityId: accountantTenant.id,
        metadata: JSON.stringify({ clients: 2, source: "seed" }),
      },
    ],
  });

  console.log("Seed tamamlandı.");
  console.log(`Satıcı demo: owner@atlas.demo / demo1234`);
  console.log(`Mali müşavir demo: merve@mizan.demo / demo1234`);
  console.log(`Atlas sipariş sayısı: ${atlasOrders.length}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
