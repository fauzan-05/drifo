import { requireAdmin } from "@/server/auth/require-admin";
import AdminShell from "@/features/admin/admin-shell";
import "./admin.css";
import "./invoice.css";

export default async function AdminLayout({ children }) {
  const session = await requireAdmin();
  return <AdminShell email={session.email}>{children}</AdminShell>;
}
