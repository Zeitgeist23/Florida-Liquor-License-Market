import "server-only";

import { createHash, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "fllm_admin_session";
const OWNER_CODE_HASH = "4a5c2359edef10e7f74927fc78a5f79dbc70a3307eee6c6993063c6f912edfd8";

function adminKey() {
  return process.env.FLLM_ADMIN_KEY ?? "";
}

function adminSecret() {
  return (
    adminKey() ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.STRIPE_SECRET_KEY ||
    process.env.STRIPE_WEBHOOK_SECRET ||
    process.env.CRON_SECRET ||
    process.env.GOOGLE_REFRESH_TOKEN ||
    process.env.GOOGLE_CLIENT_SECRET ||
    ""
  );
}

function tokenFor(key: string) {
  return createHash("sha256").update(`fllm-admin:${OWNER_CODE_HASH}:${key}`, "utf8").digest("hex");
}

export function configuredAdminToken() {
  const secret = adminSecret();
  return secret ? tokenFor(secret) : "";
}

export function validAdminKey(candidate: string) {
  if (!candidate) return false;

  const expected = adminKey();
  if (expected) {
    const candidateKey = Buffer.from(candidate);
    const expectedKey = Buffer.from(expected);
    if (candidateKey.length === expectedKey.length && timingSafeEqual(candidateKey, expectedKey)) {
      return true;
    }
  }

  const candidateHash = createHash("sha256")
    .update(`fllm-owner-code:${candidate}`, "utf8")
    .digest("hex");
  const left = Buffer.from(candidateHash);
  const right = Buffer.from(OWNER_CODE_HASH);
  return left.length === right.length && timingSafeEqual(left, right);
}

export async function isAdminAuthenticated() {
  const expected = configuredAdminToken();
  if (!expected) return false;
  const store = await cookies();
  const candidate = store.get(ADMIN_COOKIE)?.value ?? "";
  const left = Buffer.from(candidate);
  const right = Buffer.from(expected);
  return left.length === right.length && timingSafeEqual(left, right);
}
