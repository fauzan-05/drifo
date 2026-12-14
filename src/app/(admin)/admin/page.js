import Link from "next/link";
import { requireAdmin } from "@/server/auth/require-admin";
import { listRecords } from "@/server/db/admin-store";

export default async function AdminPage() {
  await requireAdmin();
  const artists = (await listRecords("artists"));
  const programs = (await listRecords("programs"));
  const invoices = (await listRecords("invoices"));
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = programs.filter((entry) => entry.date >= today && entry.status !== "Cancelled").sort((first, second) => `${first.date}${first.time}`.localeCompare(`${second.date}${second.time}`));
  const outstanding = invoices.filter((entry) => !["Cancelled", "Draft"].includes(entry.status)).reduce((total, entry) => total + Math.max(0, Number(entry.amount) * (1 + Number(entry.tax || 0) / 100) - Number(entry.paid || 0)), 0);
  return <section className="admin-page"><div className="admin-welcome"><div className="admin-orbit">✧</div><p className="admin-eyebrow">YOUR CREATIVE HOME</p><h1>Welcome backstage.</h1><p>Less organising. More making music.</p></div><div className="admin-stats">{[["Artists", artists.length, "/admin/artists"], ["Upcoming programs", upcoming.length, "/admin/programs"], ["Outstanding", `₹${outstanding.toLocaleString("en-IN")}`, "/admin/invoices"]].map(([title, value, href]) => <Link className="admin-card" key={title} href={href}><span>{title}</span><strong>{value}</strong><small>View details ↗</small></Link>)}</div><div className="admin-dashboard-grid"><section className="admin-card"><div className="admin-page-heading"><h2>Coming up next</h2><Link href="/admin/programs">View schedule ↗</Link></div>{upcoming.slice(0, 5).map((program) => <div className="admin-agenda" key={program.id}><time>{program.date}<small>{program.time}</small></time><div><strong>{program.name}</strong><p>{program.venue}</p></div><span className="admin-badge">{program.status}</span></div>)}{!upcoming.length && <p className="admin-muted">No upcoming programs. Add a rehearsal or performance to get started.</p>}</section><section className="admin-card"><h2>Make your next move</h2>{[["Create an artist", "Build your band directory", "artists"], ["Prepare an invoice", "Keep your finances in tune", "invoices"], ["Plan a program", "Give the next show a home", "programs"]].map(([title, copy, slug]) => <Link className="admin-quick" href={`/admin/${slug}`} key={slug}><strong>{title} ↗</strong><span>{copy}</span></Link>)}</section></div></section>;
}
