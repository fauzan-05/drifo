import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const sessionCookie = "drifoo_admin";
export const sessionLifetime = 60 * 60 * 8;

function signature(value) {
  if (!process.env.ADMIN_SESSION_SECRET) throw new Error("Admin session secret missing");
  return createHmac("sha256", process.env.ADMIN_SESSION_SECRET).update(value).digest("hex");
}

export function createSession() {
  const payload = Buffer.from(JSON.stringify({ role: "super-admin", email: process.env.ADMIN_EMAIL, expires: Date.now() + sessionLifetime * 1000 })).toString("base64url");
  return `${payload}.${signature(payload)}`;
}

export async function getAdminSession() {
  const token = (await cookies()).get(sessionCookie)?.value;
  if (!token || !process.env.ADMIN_SESSION_SECRET) return null;
  try {
    const [payload, signed, extra] = token.split(".");
    if (extra || !payload || !/^[a-f0-9]{64}$/.test(signed ?? "")) return null;
    if (!timingSafeEqual(Buffer.from(signature(payload), "hex"), Buffer.from(signed, "hex"))) return null;
    const session = JSON.parse(Buffer.from(payload, "base64url").toString());
    return session.role === "super-admin" && session.email === process.env.ADMIN_EMAIL && session.expires > Date.now() ? session : null;
  } catch {
    return null;
  }
}
