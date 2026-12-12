import { requireAdmin } from "@/server/auth/require-admin";
import { listRecords } from "@/server/db/admin-store";
import FinanceManagement from "@/features/admin/finance-management";

export default async function ManagementPage() {
  await requireAdmin();
  return <FinanceManagement income={listRecords("income")} expenses={listRecords("expenses")} />;
}
