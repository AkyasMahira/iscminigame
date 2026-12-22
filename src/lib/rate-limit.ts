import { isIP } from "node:net";
import { db } from "./db";
import { HttpError } from "./http";

export function clientIp(headers: Headers) {
  // Hanya percaya header yang ditimpa oleh reverse proxy milik deployment.
  const ip = process.env.TRUST_PROXY === "true" ? headers.get("x-real-ip")?.trim() : undefined;
  return ip && isIP(ip) ? ip : "local";
}

export async function rateLimit(headers: Headers, scope: string, max = 30) {
  const key = `${scope}:${clientIp(headers)}`;
  const rows = await db.$queryRaw<{ count: number }[]>`
    INSERT INTO "RateLimit" ("key", "count", "expiresAt")
    VALUES (${key}, 1, NOW() + INTERVAL '1 minute')
    ON CONFLICT ("key") DO UPDATE SET
      "count" = CASE WHEN "RateLimit"."expiresAt" <= NOW() THEN 1 ELSE "RateLimit"."count" + 1 END,
      "expiresAt" = CASE WHEN "RateLimit"."expiresAt" <= NOW() THEN NOW() + INTERVAL '1 minute' ELSE "RateLimit"."expiresAt" END
    RETURNING "count"
  `;
  // Window baru dimulai: bersihkan baris yang sudah kedaluwarsa agar tabel tidak menumpuk.
  if (rows[0].count === 1) {
    await db.$executeRaw`DELETE FROM "RateLimit" WHERE "expiresAt" < NOW() - INTERVAL '1 minute'`;
  }
  if (rows[0].count > max) throw new HttpError(429, "Terlalu banyak percobaan. Tunggu satu menit.");
}
