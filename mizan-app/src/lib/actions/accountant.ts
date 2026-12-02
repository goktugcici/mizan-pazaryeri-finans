"use server";

import { revalidatePath } from "next/cache";
import { authorizeAction } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function approveDocument(documentId: string) {
  const session = await authorizeAction(["ACCOUNTANT"]);
  if (!session) return { ok: false, error: "Yetkisiz erişim." };

  const document = await prisma.document.findUnique({
    where: { id: documentId },
    include: { company: true },
  });
  if (!document || document.company.tenantId !== session.tenant.id) {
    return { ok: false, error: "Belge bulunamadı." };
  }

  await prisma.document.update({
    where: { id: documentId },
    data: { status: "APPROVED" },
  });

  await prisma.auditLog.create({
    data: {
      tenantId: document.company.tenantId,
      action: "DOCUMENT_APPROVED",
      entity: "Document",
      entityId: document.id,
      metadata: JSON.stringify({ company: document.company.name, period: document.period }),
    },
  });

  revalidatePath("/accountant");
  revalidatePath(`/accountant/clients/${document.companyId}`);
  return { ok: true };
}

export async function approveDocumentAction(formData: FormData) {
  const documentId = String(formData.get("documentId") ?? "");
  if (!documentId) return;
  await approveDocument(documentId);
}
