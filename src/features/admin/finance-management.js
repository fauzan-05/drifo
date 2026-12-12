"use client";

import { useState } from "react";
import RecordManager from "./record-manager";
import "./finance.css";

export default function FinanceManagement({ income, expenses }) {
  const [tab, setTab] = useState("income");
  const [month, setMonth] = useState("");
  const received = income.filter((entry) => !month || entry.date.startsWith(month));
  const spent = expenses.filter((entry) => !month || entry.date.startsWith(month));
  const sum = (records) => records.reduce((total, entry) => total + Math.round(Number(entry.amount || 0) * 100), 0);
  const totalIncome = sum(received);
  const totalExpenses = sum(spent);
  const money = (cents) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(cents / 100);
  return <div className="finance-management"><section className="admin-page finance-overview"><p className="admin-eyebrow">BAND FINANCES</p><h1>Management</h1><p className="admin-muted">Track money received, running costs, and your available balance.</p><div className="admin-toolbar"><label>Reporting month <input type="month" value={month} onChange={(event) => setMonth(event.target.value)} /></label><button onClick={() => setMonth("")}>All time</button></div><div className="admin-stats finance-stats">{[["Total income", totalIncome], ["Total expenses", totalExpenses], ["Net balance", totalIncome - totalExpenses]].map(([label, value]) => <div className="admin-card" key={label}><span>{label}</span><strong>{money(value)}</strong><small>{month || "All time"}</small></div>)}</div><p className="admin-muted">Record actual money received as income and actual spending as expenses. Invoice payments are tracked separately and are not automatically added here, avoiding duplicate entries.</p><div className="finance-tabs" role="group" aria-label="Transaction type"><button aria-pressed={tab === "income"} onClick={() => setTab("income")}>Income ({received.length})</button><button aria-pressed={tab === "expenses"} onClick={() => setTab("expenses")}>Expenses ({spent.length})</button></div></section><RecordManager key={tab} module={tab} records={tab === "income" ? received : spent} /></div>;
}
