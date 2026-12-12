"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { modules } from "./modules";
import { logoutAdmin } from "@/server/auth/actions";

export default function AdminShell({ email, children }) {
  const pathname = usePathname();
  return <div className="admin-workspace"><aside className="admin-sidebar"><Link className="admin-brand" href="/admin">✳ DrifooTune<span>BACKSTAGE</span></Link><nav aria-label="Admin navigation">{[["", "Overview"], ...Object.entries(modules).filter(([key]) => key !== "income").map(([key, value]) => key === "expenses" ? ["management", "Management"] : [key, value.title])].map(([key, title], index) => <Link key={key} href={`/admin${key ? `/${key}` : ""}`} aria-current={pathname === `/admin${key ? `/${key}` : ""}` ? "page" : undefined}><span aria-hidden="true">{["◈", "♧", "◷", "▤", "↗", "♫", "✓", "☏"][index]}</span>{title}</Link>)}</nav><div className="admin-account"><strong>Super admin</strong><small>{email}</small><Link href="/">Visit website ↗</Link><form action={logoutAdmin}><button>Sign out</button></form></div></aside><div className="admin-main"><header className="admin-topbar"><span>YOUR BAND. ALL TOGETHER.</span><span className="admin-avatar">D</span></header>{children}</div></div>;
}
