import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHmac, randomUUID } from "node:crypto";
import { Client } from "pg";

const origin = process.env.TEST_ORIGIN || "http://localhost:3012";
const settings = Object.fromEntries(readFileSync(".env.local", "utf8").split(/\r?\n/).filter((line) => line.includes("=")).map((line) => { const index = line.indexOf("="); return [line.slice(0, index), line.slice(index + 1)]; }));
const sign = (session) => {
  const payload = Buffer.from(JSON.stringify(session)).toString("base64url");
  return `${payload}.${createHmac("sha256", settings.ADMIN_SESSION_SECRET).update(payload).digest("hex")}`;
};
const valid = sign({ email: settings.ADMIN_EMAIL, role: "super-admin", expires: Date.now() + 60000 });
for (const route of ["/admin", "/admin/artists", "/admin/programs", "/admin/invoices"]) {
  const response = await fetch(`${origin}${route}`, { redirect: "manual" });
  assert.equal(response.status, 307, route);
  assert.equal(response.headers.get("location"), "/login");
}
for (const token of [valid + "bad", sign({ email: settings.ADMIN_EMAIL, role: "super-admin", expires: 1 }), sign({ email: settings.ADMIN_EMAIL, role: "user", expires: Date.now() + 60000 })]) {
  assert.equal((await fetch(`${origin}/admin`, { headers: { Cookie: `drifoo_admin=${token}` }, redirect: "manual" })).status, 307);
}
for (const route of ["/admin", "/admin/artists", "/admin/programs", "/admin/invoices", "/admin/expenses", "/admin/equipment", "/admin/tasks", "/admin/contacts"]) {
  const response = await fetch(`${origin}${route}`, { headers: { Cookie: `drifoo_admin=${valid}` } });
  assert.equal(response.status, 200, route);
  assert.match(await response.text(), /DrifooTune/);
}
const url = process.env.DATABASE_URL || settings.DATABASE_URL;
const pg = url ? new Client({ connectionString: url }) : null;
if (pg) await pg.connect();
const database = pg ? null : new (await import("node:sqlite")).DatabaseSync("data/band.sqlite");
const id = randomUUID();
try {
  const invoice = { name: `VERIFY-${id}`, client: "Verification client", date: "2026-12-01", due: "2026-12-15", amount: "1000", tax: "18", paid: "180", description: "Verification performance", status: "Sent" };
  if (pg) await pg.query("INSERT INTO drifo_records (id, module, payload) VALUES ($1, $2, $3)", [id, "invoices", invoice]);
  else database.prepare("INSERT INTO records VALUES (?, ?, ?, ?, ?)").run(id, "invoices", JSON.stringify(invoice), new Date().toISOString(), new Date().toISOString());
  const response = await fetch(`${origin}/admin/invoices/${id}`, { headers: { Cookie: `drifoo_admin=${valid}` } });
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Verification client/);
  assert.match(html, /1,180\.00/);
  assert.match(html, /1,000\.00/);
  assert.match(html, /Print \/ Save PDF/);
} finally {
  if (pg) {
    await pg.query("DELETE FROM drifo_records WHERE id = $1", [id]);
    await pg.end();
  } else {
    database.prepare("DELETE FROM records WHERE id = ?").run(id);
    database.close();
  }
}
console.log("Verified: protected routes, valid/invalid/expired sessions, all admin modules, persisted invoice rendering and totals.");
