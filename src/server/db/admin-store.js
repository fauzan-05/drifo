import "server-only";
import { Pool } from "pg";
import { randomUUID } from "node:crypto";

let pool;
let initialized;

async function database() {
  if (!process.env.DATABASE_URL) {
    if (process.env.VERCEL) throw new Error("DATABASE_URL is required on Vercel");
    return null;
  }
  pool ??= new Pool({ connectionString: process.env.DATABASE_URL, max: 3, connectionTimeoutMillis: 10000 });
  // One implicit transaction serializes concurrent cold starts.
  initialized ??= pool.query(`
    SELECT pg_advisory_xact_lock(42075421);
    CREATE TABLE IF NOT EXISTS drifo_records (
      id uuid PRIMARY KEY,
      module text NOT NULL,
      payload jsonb NOT NULL,
      created timestamptz NOT NULL DEFAULT now(),
      updated timestamptz NOT NULL DEFAULT now()
    );
    CREATE INDEX IF NOT EXISTS drifo_module_created ON drifo_records (module, created DESC);
    CREATE UNIQUE INDEX IF NOT EXISTS drifo_invoice_number ON drifo_records ((payload->>'name')) WHERE module = 'invoices';
    CREATE UNIQUE INDEX IF NOT EXISTS drifo_blog_slug ON drifo_records ((payload->>'slug')) WHERE module = 'blog';
  `).catch(error => {
    initialized = undefined;
    throw error;
  });
  await initialized;
  return pool;
}

export async function listRecords(module) {
  const db = await database();
  if (!db) return (await import("./sqlite-store.js")).listRecords(module);
  const { rows } = await db.query("SELECT * FROM drifo_records WHERE module = $1 ORDER BY created DESC", [module]);
  return rows.map(({ payload, id, created, updated }) => ({
    ...payload, id, created: created.toISOString(), updated: updated.toISOString()
  }));
}

export async function saveRecord(module, data, id) {
  const db = await database();
  if (!db) return (await import("./sqlite-store.js")).saveRecord(module, data, id);
  if (id) {
    const result = await db.query(
      "UPDATE drifo_records SET payload = $1, updated = now() WHERE id = $2 AND module = $3",
      [data, id, module]
    );
    if (!result.rowCount) throw new Error("Record no longer exists.");
    return id;
  }
  const recordId = randomUUID();
  await db.query("INSERT INTO drifo_records (id, module, payload) VALUES ($1, $2, $3)", [recordId, module, data]);
  return recordId;
}

export async function deleteRecord(module, id) {
  const db = await database();
  if (!db) return (await import("./sqlite-store.js")).deleteRecord(module, id);
  await db.query("DELETE FROM drifo_records WHERE id = $1 AND module = $2", [id, module]);
}
