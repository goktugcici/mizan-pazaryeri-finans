import type { ReactNode } from "react";
import { AppShell } from "@/components/app-shell";
import { requireSession } from "@/lib/auth";
import { getSellerCompany } from "@/lib/queries";

export default async function AppLayout({ children }: { children: ReactNode }) {
  const session = await requireSession();
  const company =
    session.user.role === "ACCOUNTANT" ? null : await getSellerCompany(session.tenant.id);

  return (
    <AppShell
      role={session.user.role}
      userName={session.user.name}
      tenantName={session.tenant.name}
      companyName={company?.name ?? session.tenant.name}
    >
      {children}
    </AppShell>
  );
}
