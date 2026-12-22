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
