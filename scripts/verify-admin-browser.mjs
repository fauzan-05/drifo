import { chromium } from "@playwright/test";
import { readFileSync } from "node:fs";
import { createHmac, randomUUID } from "node:crypto";
import assert from "node:assert/strict";

const origin = process.env.TEST_ORIGIN || "http://localhost:3012";
const settings = Object.fromEntries(readFileSync(".env.local", "utf8").split(/\r?\n/).filter((line) => line.includes("=")).map((line) => { const index = line.indexOf("="); return [line.slice(0, index), line.slice(index + 1)]; }));
const payload = Buffer.from(JSON.stringify({ email: settings.ADMIN_EMAIL, role: "super-admin", expires: Date.now() + 600000 })).toString("base64url");
const token = `${payload}.${createHmac("sha256", settings.ADMIN_SESSION_SECRET).update(payload).digest("hex")}`;
const browser = await chromium.launch({ channel: "msedge", headless: true });
try {
  const context = await browser.newContext();
  await context.addCookies([{ name: "drifoo_admin", value: token, url: origin }]);
  const page = await context.newPage();
  page.on("dialog", (dialog) => dialog.accept());
  for (const [module, label, fields] of [
    ["artists", "Artist", { "Artist name *": "Browser verification artist", "Instrument / role *": "Guitar" }],
    ["programs", "Program", { "Program name *": "Browser verification show", "Date *": "2027-02-18", "Time *": "18:30", "Venue *": "Verification stage" }],
    ["invoices", "Invoice", { "Invoice number *": `TEST-${randomUUID().slice(0, 8)}`, "Bill to *": "Browser verification client", "Invoice date *": "2026-12-12", "Due date *": "2026-12-20", "Service description *": "Live performance", "Subtotal (INR) *": "1000" }],
  ]) {
    await page.goto(`${origin}/admin/${module}`);
    await page.getByRole("button", { name: `+ Add ${label}`, exact: true }).click();
    for (const [name, value] of Object.entries(fields)) await page.getByLabel(name, { exact: true }).fill(value);
    await page.getByRole("button", { name: "Save record", exact: true }).click();
    await page.getByText("Saved successfully.", { exact: true }).waitFor();
    const firstValue = Object.values(fields)[0];
    const row = page.getByRole("row").filter({ hasText: firstValue });
    await row.waitFor();
    await row.getByRole("button", { name: "Edit", exact: true }).click();
    const firstLabel = Object.keys(fields)[0];
    await page.getByLabel(firstLabel, { exact: true }).fill(`${firstValue} edited`);
    await page.getByRole("button", { name: "Save record", exact: true }).click();
    await page.getByText("Saved successfully.", { exact: true }).waitFor();
    await page.reload();
    const editedRow = page.getByRole("row").filter({ hasText: `${firstValue} edited` });
    await editedRow.waitFor();
    if (module === "invoices") {
      await editedRow.getByRole("link", { name: "View / Print" }).click();
      await page.getByRole("button", { name: "Print / Save PDF" }).waitFor();
      await page.goto(`${origin}/admin/invoices`);
    }
    await page.getByRole("row").filter({ hasText: `${firstValue} edited` }).getByRole("button", { name: "Delete", exact: true }).click();
    await page.getByText("Deleted.", { exact: true }).waitFor();
    assert.equal(await page.getByRole("row").filter({ hasText: `${firstValue} edited` }).count(), 0);
    console.log(`Verified browser CRUD and persistence: ${module}`);
  }
  for (const width of [375, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ["/admin", "/admin/artists", "/admin/programs", "/admin/invoices"]) {
      await page.goto(`${origin}${route}`);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `Overflow ${route} at ${width}`);
    }
  }
  await page.goto(`${origin}/admin`);
  await page.getByRole("button", { name: "Sign out", exact: true }).click();
  await page.waitForURL("**/login");
  await page.goto(`${origin}/admin`);
  await page.waitForURL("**/login");
  console.log("Verified responsive admin layouts and sign-out protection.");
} finally {
  await browser.close();
}
