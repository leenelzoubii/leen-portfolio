import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

export const SESSION_COOKIE = "leen_admin_session";
const SESSION_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours

function adminPassword() {
  return process.env.ADMIN_PASSWORD || "";
}

function adminSecret(): string {
  const configured = process.env.ADMIN_SECRET;
  if (configured) return configured;
  // In production a missing secret must fail closed, never fall back.
  if (process.env.NODE_ENV === "production") return "";
  return "dev-only-insecure-admin-secret";
}

function sign(payload: string) {
  return createHmac("sha256", adminSecret()).update(payload).digest("hex");
}

export function isAdminConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_SECRET);
}

/** Constant-time password check. */
export function checkPassword(candidate: string) {
  const expected = adminPassword();
  if (!expected) return false;

  const a = Buffer.from(candidate);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function createSessionToken() {
  const expiry = Date.now() + SESSION_TTL_MS;
  const payload = `${expiry}.${randomBytes(8).toString("hex")}`;
  return `${payload}.${sign(payload)}`;
}

export function verifySessionToken(token: string | undefined | null) {
  if (!token) return false;
  if (!adminSecret()) return false;

  const parts = token.split(".");
  if (parts.length !== 3) return false;

  const [expiry, nonce, signature] = parts;
  const expected = sign(`${expiry}.${nonce}`);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false;

  const expiryMs = Number(expiry);
  if (!Number.isFinite(expiryMs) || expiryMs < Date.now()) return false;

  return true;
}

export const SESSION_MAX_AGE_SECONDS = SESSION_TTL_MS / 1000;
