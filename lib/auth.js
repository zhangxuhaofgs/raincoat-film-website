import { cookies } from "next/headers";
import { createHmac, timingSafeEqual } from "node:crypto";

const cookieName = "aoxiang_admin";

function secret() {
  return process.env.AUTH_SECRET || "change-this-local-development-secret";
}

function sign(value) {
  return createHmac("sha256", secret()).update(value).digest("hex");
}

export async function createSession(email) {
  const issued = Date.now();
  const payload = `${email}:${issued}`;
  const token = `${payload}:${sign(payload)}`;
  const jar = await cookies();
  jar.set(cookieName, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7,
    path: "/"
  });
}

export async function clearSession() {
  const jar = await cookies();
  jar.delete(cookieName);
}

export async function isAuthed() {
  const jar = await cookies();
  const token = jar.get(cookieName)?.value;
  if (!token) return false;
  const parts = token.split(":");
  if (parts.length !== 3) return false;
  const payload = `${parts[0]}:${parts[1]}`;
  const expected = Buffer.from(sign(payload));
  const actual = Buffer.from(parts[2]);
  if (expected.length !== actual.length) return false;
  const age = Date.now() - Number(parts[1]);
  return age < 1000 * 60 * 60 * 24 * 7 && timingSafeEqual(expected, actual);
}

export function checkCredentials(email, password) {
  const adminEmail = process.env.ADMIN_EMAIL || "admin@example.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "Admin123456";
  return email === adminEmail && password === adminPassword;
}
