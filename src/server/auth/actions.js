"use server";

import { scryptSync, timingSafeEqual, createHash } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createSession, sessionCookie, sessionLifetime } from "./session";

const attempts = new Map();

export async function loginAdmin(previousState, formData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const error = { message: "Invalid email or password. Please try again." };
  if (!email || email.length > 254 || !password || password.length > 256) return error;
  const key = createHash("sha256").update(email).digest("hex");
  const now = Date.now();
  for (const [entry, attempt] of attempts) if (attempt.until <= now) attempts.delete(entry);
  const attempt = attempts.get(key) ?? { count: 0, until: now + 15 * 60 * 1000 };
  if (attempt.count >= 5) return { message: "Too many attempts. Please try again in 15 minutes." };
  if (!process.env.ADMIN_PASSWORD_HASH || !process.env.ADMIN_PASSWORD_SALT || !process.env.ADMIN_SESSION_SECRET) return { message: "Admin sign-in is not configured." };
  const actual = scryptSync(password, process.env.ADMIN_PASSWORD_SALT, 64);
  const expected = Buffer.from(process.env.ADMIN_PASSWORD_HASH, "hex");
  if (expected.length !== actual.length || !timingSafeEqual(actual, expected) || email !== process.env.ADMIN_EMAIL) {
    if (attempts.size >= 10000) attempts.delete(attempts.keys().next().value);
    attempts.set(key, { ...attempt, count: attempt.count + 1 });
    return error;
  }
  attempts.delete(key);
  (await cookies()).set(sessionCookie, createSession(), { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: sessionLifetime });
  redirect("/admin");
}

export async function logoutAdmin() {
  (await cookies()).delete(sessionCookie);
  redirect("/login");
}
