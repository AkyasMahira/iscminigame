import { config } from "dotenv";
import { randomUUID } from "node:crypto";
import assert from "node:assert/strict";
import { PrismaClient } from "@prisma/client";

config({ path: ".env.local", quiet: true });
const base = process.env.BETTER_AUTH_URL ?? "http://localhost:3000";
const db = new PrismaClient();
const username = `smoke_${randomUUID().slice(0, 8)}`;
const body = randomUUID().replaceAll("-", "").slice(0, 8).toUpperCase();
const kode = `WONL-${body.slice(0, 4)}-${body.slice(4)}`;
const password = "SmokePassword123!";
let localVerified = false;

async function post(path: string, data: unknown, cookie = "") {
  return fetch(`${base}${path}`, {
    method: "POST", headers: { Origin: base, "Content-Type": "application/json", Cookie: cookie },
    body: JSON.stringify(data),
  });
}
function cookie(response: Response) {
  return response.headers.getSetCookie().map((value) => value.split(";")[0]).join("; ");
}

async function main() {
  const url = new URL(process.env.DATABASE_URL ?? "");
  assert.ok(["localhost", "127.0.0.1"].includes(url.hostname) && url.pathname === "/wonlandia");
  assert.ok(["localhost", "127.0.0.1"].includes(new URL(base).hostname));
  localVerified = true;
  await db.boneka.create({ data: { code: kode, edition: "Smoke" } });
  const guest = await fetch(`${base}/dashboard`, { redirect: "manual" });
  assert.equal(guest.status, 307);
  const data = { username, email: `${username}@example.test`, password, kode };
  assert.equal((await post("/api/register", data)).status, 201);
  assert.equal((await post("/api/register", { ...data, username: `${username}_2`, email: `${username}_2@example.test` })).status, 409);
  assert.equal((await post("/api/auth/sign-up/email", data)).status, 404);
  assert.equal((await post("/api/auth/sign-in/email", data)).status, 404);
  const login = await post("/api/auth/sign-in/username", { username, password });
  assert.equal(login.status, 200);
  const sessionCookie = cookie(login);
  const session = await fetch(`${base}/api/auth/get-session`, { headers: { Cookie: sessionCookie } });
  assert.equal((await session.json()).user.role, "PLAYER");
  const dashboard = await fetch(`${base}/dashboard`, { headers: { Cookie: sessionCookie } });
  assert.ok((await dashboard.text()).includes(`Kota ${username}`));
  const adminPage = await fetch(`${base}/admin`, { headers: { Cookie: sessionCookie }, redirect: "manual" });
  const adminHtml = await adminPage.text();
  assert.ok(adminPage.status === 307 || adminHtml.includes("NEXT_REDIRECT"));
  assert.ok(!adminHtml.includes("Masuk sebagai"));
  const profile = await fetch(`${base}/api/find/${kode}`);
  assert.equal(profile.status, 200);
  const dto = await profile.json();
  assert.equal(dto.owner, username);
  assert.ok(!("email" in dto) && !("role" in dto));
  assert.equal((await fetch(`${base}/find/${kode}`)).status, 200);
  assert.equal((await post("/api/auth/sign-out", {}, sessionCookie)).status, 200);
  const invalidated = await fetch(`${base}/api/auth/get-session`, { headers: { Cookie: sessionCookie } });
  assert.equal(await invalidated.json(), null);
  const adminLogin = await post("/api/auth/sign-in/username", { username: "admin_dev", password: "WonlandiaDev123!" });
  assert.equal(adminLogin.status, 200);
  const admin = await fetch(`${base}/admin`, { headers: { Cookie: cookie(adminLogin) } });
  assert.ok((await admin.text()).includes("admin_dev"));
  await post("/api/auth/sign-out", {}, cookie(adminLogin));
  const crossOrigin = await fetch(`${base}/api/register`, {
    method: "POST", headers: { Origin: "https://other.example", "Content-Type": "application/json" }, body: JSON.stringify(data),
  });
  assert.equal(crossOrigin.status, 403);
  const attempts = await Promise.all(Array.from({ length: 31 }, () => fetch(`${base}/api/find/${kode}`)));
  assert.ok(attempts.some((r) => r.status === 429));
  console.log("Smoke PASS: register/reuse, login/session/logout, role guards, dashboard, public profile, Origin, rate limit.");
}

main().finally(async () => {
  if (localVerified) {
    await db.boneka.deleteMany({ where: { code: kode } });
    await db.auditLog.deleteMany({ where: { actor: { username } } });
    await db.user.deleteMany({ where: { username: { in: [username, `${username}_2`] } } });
  }
  await db.$disconnect();
});
