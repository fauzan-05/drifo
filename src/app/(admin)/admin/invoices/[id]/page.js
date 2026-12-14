import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/server/auth/require-admin";
import { listRecords } from "@/server/db/admin-store";
import PrintButton from "@/features/admin/print-button";

export default async function InvoicePage({ params }) {
  await requireAdmin();
  const { id } = await params;
  const invoice = (await listRecords("invoices")).find((entry) => entry.id === id);
  if (!invoice) notFound();
  const subtotal = Number(invoice.amount);
  const tax = Math.round(subtotal * Number(invoice.tax || 0)) / 100;
  const total = Math.round((subtotal + tax) * 100) / 100;
  const money = (amount) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(amount);
  return <section className="admin-page"><div className="invoice-actions admin-page-heading"><Link href="/admin/invoices">← All invoices</Link><PrintButton /></div><article className="invoice-sheet admin-card"><header><div><h1>DrifooTune</h1><p>Music band · hello@drifo.com</p></div><div><h2>INVOICE</h2><strong>{invoice.name}</strong><p>{invoice.status}</p></div></header><section className="invoice-parties"><div><small>BILL TO</small><h2>{invoice.client}</h2><p>{invoice.email}</p></div><div><p>Issued: {invoice.date}</p><p>Due: {invoice.due}</p></div></section><table><thead><tr><th>Description</th><th>Amount</th></tr></thead><tbody><tr><td>{invoice.description}</td><td>{money(subtotal)}</td></tr></tbody></table><div className="invoice-totals"><p>Subtotal <strong>{money(subtotal)}</strong></p><p>Tax ({invoice.tax || 0}%) <strong>{money(tax)}</strong></p><p>Total <strong>{money(total)}</strong></p><p>Paid <strong>{money(Number(invoice.paid || 0))}</strong></p><h2>Balance due <span>{money(Math.max(0, total - Number(invoice.paid || 0)))}</span></h2></div><p className="admin-muted">Thank you for supporting live music. For payment details, contact hello@drifo.com.</p></article></section>;
}
