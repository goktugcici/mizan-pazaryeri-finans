import { requireRole } from "@/lib/auth";
import { getAccountantDashboard } from "@/lib/queries";
import { AccountantDashboard } from "@/components/dashboard/accountant-dashboard";

export const dynamic = "force-dynamic";

export default async function AccountantPage() {
  const session = await requireRole(["ACCOUNTANT"]);
  const data = await getAccountantDashboard(session.tenant.id);

  return <AccountantDashboard data={data} />;
}
