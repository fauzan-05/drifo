import "server-only";
import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";

let database;
function db() {
  if (!database) {
    const directory = process.env.ADMIN_DATA_DIR || path.join(process.cwd(), "data");
    mkdirSync(directory, { recursive: true });
    database = new DatabaseSync(path.join(directory, "band.sqlite"));
    database.exec("PRAGMA journal_mode=WAL; CREATE TABLE IF NOT EXISTS records (id TEXT PRIMARY KEY, module TEXT NOT NULL, payload TEXT NOT NULL, created TEXT NOT NULL, updated TEXT NOT NULL)");
  }
  return database;
}

export function listRecords(module) {
  return db().prepare("SELECT * FROM records WHERE module = ? ORDER BY created DESC").all(module).map((row) => ({ ...JSON.parse(row.payload), id: row.id, created: row.created, updated: row.updated }));
}

export function saveRecord(module, data, id) {
  const now = new Date().toISOString();
  if (id) {
    const result = db().prepare("UPDATE records SET payload = ?, updated = ? WHERE id = ? AND module = ?").run(JSON.stringify(data), now, id, module);
    if (!result.changes) throw new Error("Record no longer exists.");
    return id;
  }
  const recordId = randomUUID();
  db().prepare("INSERT INTO records VALUES (?, ?, ?, ?, ?)").run(recordId, module, JSON.stringify(data), now, now);
  return recordId;
}

export function deleteRecord(module, id) {
  db().prepare("DELETE FROM records WHERE id = ? AND module = ?").run(id, module);
}
