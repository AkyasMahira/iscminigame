import { afterAll, expect, test } from "vitest";
import { findPublicProfile } from "../src/lib/profiles";
import { db } from "../src/lib/db";
import { clientIp, rateLimit } from "../src/lib/rate-limit";

afterAll(() => db.$disconnect());

test("DTO publik tidak membawa email, password, session, atau role", async () => {
  const profile = await findPublicProfile("WONL-DEMO-0001");
  expect(profile?.owner).toBe("demo_player");
  expect(profile?.wealth).toBeNull();
  const data = JSON.stringify(profile);
  for (const key of ["email", "password", "role", "token", "userId"]) expect(data).not.toContain(`"${key}"`);
  expect(await findPublicProfile("WONL-TEST-0001")).toBeNull();
});

test("rate limit membersihkan baris kedaluwarsa saat window baru dimulai", async () => {
  const headers = new Headers();
  const scope = `test-clean-${Date.now()}`;
  const expiredKey = `${scope}:expired`;
  const activeKey = `${scope}:active`;
  await db.$executeRaw`
    INSERT INTO "RateLimit" ("key", "count", "expiresAt") VALUES
      (${expiredKey}, 1, NOW() - INTERVAL '2 minutes'),
      (${activeKey}, 1, NOW() + INTERVAL '1 minute')
  `;
  try {
    await rateLimit(headers, `${scope}:fresh`, 2);
    expect(await db.rateLimit.findUnique({ where: { key: expiredKey } })).toBeNull();
    expect(await db.rateLimit.findUnique({ where: { key: activeKey } })).not.toBeNull();
  } finally {
    await db.rateLimit.deleteMany({ where: { key: { startsWith: scope } } });
  }
});

test("rate limit atomik membatasi request serentak dan tidak percaya IP client", async () => {
  const headers = new Headers({ "x-real-ip": "198.51.100.1", "x-forwarded-for": "198.51.100.2" });
  expect(clientIp(headers)).toBe("local");
  const scope = `test-limit-${Date.now()}`;
  try {
    const results = await Promise.allSettled(Array.from({ length: 5 }, () => rateLimit(headers, scope, 2)));
    expect(results.filter((r) => r.status === "fulfilled")).toHaveLength(2);
    expect(results.filter((r) => r.status === "rejected")).toHaveLength(3);
  } finally {
    await db.rateLimit.deleteMany({ where: { key: `${scope}:local` } });
  }
});
