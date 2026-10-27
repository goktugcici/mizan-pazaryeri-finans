import { redirect } from "next/navigation";
import { requireSession } from "@/lib/auth";
import { getSellerCompany, getSellerDashboard } from "@/lib/queries";
import { SellerDashboard } from "@/components/dashboard/seller-dashboard";
import { EmptyState } from "@/components/ui";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const session = await requireSession();
  if (session.user.role === "ACCOUNTANT") redirect("/accountant");

  const company = await getSellerCompany(session.tenant.id);
  if (!company) {
    return (
      <EmptyState
        title="Henüz şirket yok"
        description="Demo verisini yüklemek için `npm run db:seed` komutunu çalıştırın."
      />
    );
  }

  const data = await getSellerDashboard(company.id);

  return (
    <SellerDashboard
      companyName={data.company?.name ?? company.name}
      metrics={data.metrics}
      bankTransactions={data.bankTransactions}
      vatInKurus={data.taxPeriod?.vatInKurus ?? 0}
    />
  );
}
