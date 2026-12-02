"use server";

import { revalidatePath } from "next/cache";
import { authorizeAction } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function syncMarketplace(companyId: string, marketplace: string) {
  const session = await authorizeAction(["SELLER_OWNER", "STAFF"]);
  if (!session) return { ok: false, error: "Yetkisiz erişim." };

  const company = await prisma.company.findFirst({
    where: { id: companyId, tenantId: session.tenant.id },
  });
  if (!company) return { ok: false, error: "Şirket bulunamadı." };

  await prisma.marketplaceConnection.updateMany({
    where: { companyId, marketplace },
    data: { lastSyncAt: new Date(), status: "CONNECTED" },
  });

  await prisma.auditLog.create({
    data: {
      tenantId: company.tenantId,
      action: "MARKETPLACE_SYNCED",
      entity: "MarketplaceConnection",
      entityId: `${companyId}:${marketplace}`,
      metadata: JSON.stringify({ marketplace, mode: "demo" }),
    },
  });

  revalidatePath("/integrations");
  return { ok: true };
}

export async function syncMarketplaceAction(formData: FormData) {
  const companyId = String(formData.get("companyId") ?? "");
  const marketplace = String(formData.get("marketplace") ?? "");
  if (!companyId || !marketplace) return;
  await syncMarketplace(companyId, marketplace);
}
