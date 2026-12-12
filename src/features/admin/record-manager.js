"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { modules } from "./modules";
import { mutateRecord } from "@/server/services/admin-actions";

export default function RecordManager({ module, records }) {
  const definition = modules[module];
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const statusField = definition.fields.find(([key]) => key === "status");
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();
  function save(event) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    startTransition(async () => {
      const result = await mutateRecord(module, "save", editing.id, values);
      setMessage(result.error || "Saved successfully.");
      if (result.success) setEditing(null);
    });
  }
  const filtered = records.filter((record) => JSON.stringify(record).toLowerCase().includes(search.toLowerCase()) && (status === "All" || record.status === status)).sort((first, second) => module === "programs" ? `${first.date}${first.time}`.localeCompare(`${second.date}${second.time}`) : 0);
  return <section className="admin-page"><div className="admin-page-heading"><div><p className="admin-eyebrow">BAND MANAGEMENT</p><h1>{definition.title}</h1><p>{definition.description}</p></div><button className="admin-primary" onClick={() => { setEditing({}); setMessage(""); }}>+ Add {definition.singular}</button></div><div className="admin-toolbar"><input aria-label={`Search ${definition.title}`} placeholder={`Search ${definition.title.toLowerCase()}…`} value={search} onChange={(event) => setSearch(event.target.value)} />{statusField && <select aria-label="Filter by status" value={status} onChange={(event) => setStatus(event.target.value)}><option>All</option>{statusField[2].map((option) => <option key={option}>{option}</option>)}</select>}<span>{filtered.length} records</span></div><p role="status" className="admin-message">{message}</p>{editing && <form className="admin-editor admin-card" onSubmit={save}><div className="admin-page-heading"><h2>{editing.id ? "Edit" : "New"} {definition.singular}</h2><button type="button" onClick={() => setEditing(null)} disabled={pending}>Cancel</button></div><div className="admin-fields">{definition.fields.map(([key, label, type, required]) => <label key={key}>{label}{required ? " *" : ""}{Array.isArray(type) ? <select name={key} defaultValue={editing[key] || type[0]}>{type.map((option) => <option key={option}>{option}</option>)}</select> : type === "textarea" ? <textarea name={key} defaultValue={editing[key] || ""} required={required} maxLength={5000} rows={3} /> : <input name={key} type={type} defaultValue={editing[key] || ""} required={required} min={type === "number" ? 0 : undefined} step={type === "number" ? ".01" : undefined} maxLength={type === "number" ? undefined : 5000} />}</label>)}</div><button disabled={pending} className="admin-primary">{pending ? "Saving…" : "Save record"}</button></form>}<div className="admin-table-wrap admin-card"><table><thead><tr>{definition.fields.slice(0, 4).map(([key, label]) => <th key={key}>{label}</th>)}<th>Actions</th></tr></thead><tbody>{filtered.map((record) => <tr key={record.id}>{definition.fields.slice(0, 4).map(([key]) => <td key={key}>{record[key] || "—"}</td>)}<td>{module === "invoices" && <Link className="admin-invoice-link" href={`/admin/invoices/${record.id}`}>View / Print</Link>}<button onClick={() => { setEditing(record); setMessage(""); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Edit</button> <button disabled={pending} onClick={() => { if (window.confirm(`Delete ${record.name}? This cannot be undone.`)) startTransition(async () => { const result = await mutateRecord(module, "delete", record.id); setMessage(result.error || "Deleted."); }); }}>Delete</button></td></tr>)}</tbody></table>{!filtered.length && <div className="admin-empty"><span>✧</span><h2>{search ? "No matching records" : `Your ${definition.title.toLowerCase()} start here`}</h2><p>{search ? "Try a different search." : `Use Add ${definition.singular} to create your first record.`}</p></div>}</div></section>;
}
