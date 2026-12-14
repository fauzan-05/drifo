"use server";

import { requireAdmin } from "@/server/auth/require-admin";
import { saveRecord, deleteRecord, listRecords } from "@/server/db/admin-store";
import { modules } from "@/features/admin/modules";
import { revalidatePath } from "next/cache";

export async function mutateRecord(module, operation, id, values) {
  await requireAdmin();
  const definition = Object.hasOwn(modules, module) ? modules[module] : null;
  if (!definition) return { error: "Unknown module." };
  try {
    if (operation === "delete") {
      if (!id) return { error: "Record missing." };
      await deleteRecord(module, id);
    } else if (operation === "save") {
      const data = {};
      for (const [key, label, type, required] of definition.fields) {
        const value = String(values?.[key] ?? "").trim();
        if (required && !value) return { error: `${label} is required.` };
        if (value.length > 5000) return { error: `${label} is too long.` };
        if (Array.isArray(type) && !type.includes(value)) return { error: `Choose a valid ${label}.` };
        if (type === "number" && value && (!Number.isFinite(Number(value)) || Number(value) < 0 || Number(value) > 100000000)) return { error: `${label} must be a valid positive number.` };
        if (type === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return { error: "Enter a valid email." };
        if (type === "url" && value) {
          try { if (new URL(value).protocol !== "https:") return { error: "Image URLs must use HTTPS." }; } catch { return { error: "Enter a valid image URL." }; }
        }
        if (type === "date" && value && (!/^\d{4}-\d{2}-\d{2}$/.test(value) || !Number.isFinite(Date.parse(value)) || new Date(value).toISOString().slice(0, 10) !== value)) return { error: "Enter a valid date." };
        if (type === "time" && value && !/^([01]\d|2[0-3]):[0-5]\d$/.test(value)) return { error: "Enter a valid time." };
        data[key] = value;
      }
      if (module === "invoices") {
        if (data.due < data.date) return { error: "Due date must be on or after the invoice date." };
        if (Number(data.tax) > 100) return { error: "Tax must be between 0 and 100%." };
        if ((await listRecords(module)).some((entry) => entry.name === data.name && entry.id !== id)) return { error: "Invoice number already exists." };
        if (Number(data.paid) > Number(data.amount) * (1 + Number(data.tax || 0) / 100)) return { error: "Paid amount cannot exceed the total." };
        if (data.status === "Paid" && Math.round(Number(data.paid || 0) * 100) !== Math.round(Number(data.amount) * (1 + Number(data.tax || 0) / 100) * 100)) return { error: "Record the full payment before marking this invoice Paid." };
      }
      if (module === "blog") {
        if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(data.slug)) return { error: "Slug must use lowercase letters, numbers, and hyphens." };
        if ((await listRecords("blog")).some((entry) => entry.slug === data.slug && entry.id !== id)) return { error: "This post URL is already in use." };
      }
      await saveRecord(module, data, id);
    } else return { error: "Unknown operation." };
    revalidatePath("/admin", "layout");
    if (["artists", "gallery", "blog"].includes(module)) revalidatePath(`/${module}`, "layout");
    return { success: true };
  } catch {
    return { error: "Unable to save. Please retry." };
  }
}
