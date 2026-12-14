import { notFound } from "next/navigation";
import { requireAdmin } from "@/server/auth/require-admin";
import { listRecords } from "@/server/db/admin-store";
import { modules } from "@/features/admin/modules";
import RecordManager from "@/features/admin/record-manager";

export default async function ModulePage({ params }) {
  await requireAdmin();
  const { module } = await params;
  if (!Object.hasOwn(modules, module)) notFound();
  return <RecordManager module={module} records={(await listRecords(module))} />;
}
