import { randomUUID } from "node:crypto";
import { afterAll, beforeAll, expect, test } from "vitest";
import { db } from "../src/lib/db";
import { registerPlayer } from "../src/lib/registration";
import { CODE_RE, normalizeCode, scannedCode } from "../src/lib/codes";

const tag = `test_${randomUUID().slice(0, 8)}`;
const codes: string[] = [];
function input(username: string, kode: string) {
  return { username, email: `${username}@example.test`, password: "TestPassword123!", kode };
}
async function code(expiresAt?: Date) {
  const body = randomUUID().replaceAll("-", "").slice(0, 8).toUpperCase();
  const value = `WONL-${body.slice(0, 4)}-${body.slice(4)}`;
  codes.push(value);
  await db.boneka.create({ data: { code: value, edition: "Test", expiresAt } });
  return value;
}

beforeAll(() => {
  const url = new URL(process.env.DATABASE_URL ?? "");
  if (!["localhost", "127.0.0.1"].includes(url.hostname) || url.pathname !== "/wonlandia") {
    throw new Error("Tes integrasi hanya boleh di DB wonlandia lokal.");
  }
});
afterAll(async () => {
  await db.boneka.deleteMany({ where: { code: { in: codes } } });
  await db.auditLog.deleteMany({ where: { actor: { username: { startsWith: tag } } } });
  await db.user.deleteMany({ where: { username: { startsWith: tag } } });
  await db.$disconnect();
});

test("format kode ketat dan scan URL tidak memotong input berlebih", () => {
  expect(CODE_RE.test(normalizeCode(" wonl-test-0001 "))).toBe(true);
  for (const value of ["WONL-TEST-0001extra", "WONL-TEST-000", "WONL-!!!!-0001", "TEST0001"]) {
    expect(CODE_RE.test(normalizeCode(value))).toBe(false);
  }
  expect(scannedCode("https://example.test/find/WONL-TEST-0001?scan=1")).toBe("WONL-TEST-0001");
  expect(scannedCode("javascript:alert(1)")).toBe("");
});

test("dua registrasi serentak: satu menang, tidak ada akun/dashboard yatim", async () => {
  const kode = await code();
  const names = [`${tag}_a`, `${tag}_b`];
  const results = await Promise.allSettled(names.map((name) => registerPlayer(input(name, kode))));
  expect(results.filter((r) => r.status === "fulfilled")).toHaveLength(1);
  const users = await db.user.findMany({ where: { username: { in: names } }, include: { dashboard: true, boneka: true, accounts: true } });
  expect(users).toHaveLength(1);
  expect(users[0].dashboard).not.toBeNull();
  expect(users[0].boneka?.code).toBe(kode);
  expect(users[0].accounts).toHaveLength(1);
  await expect(registerPlayer(input(`${tag}_retry`, kode))).rejects.toMatchObject({ status: 409 });
  expect(await db.user.count({ where: { username: `${tag}_retry` } })).toBe(0);
});

test("kode kedaluwarsa dan tidak dikenal menolak akun; role injection ditolak", async () => {
  const expired = await code(new Date(0));
  await expect(registerPlayer(input(`${tag}_expired`, expired))).rejects.toMatchObject({ status: 409 });
  expect(await db.user.count({ where: { username: `${tag}_expired` } })).toBe(0);
  await expect(registerPlayer({ ...input(`${tag}_role`, expired), role: "ADMIN" })).rejects.toMatchObject({ status: 400 });
  await expect(registerPlayer(input(`${tag}_missing`, "WONL-NONE-NONE"))).rejects.toMatchObject({ status: 409 });
});

test("akun duplikat tidak mengonsumsi kode baru", async () => {
  const first = await code();
  const second = await code();
  const username = `${tag}_duplicate`;
  await registerPlayer(input(username, first));
  await expect(registerPlayer(input(username, second))).rejects.toMatchObject({ status: 409 });
  expect((await db.boneka.findUniqueOrThrow({ where: { code: second } })).activatedAt).toBeNull();
});
