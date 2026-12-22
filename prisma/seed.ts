import { config } from "dotenv";
import { PrismaClient, Role } from "@prisma/client";
import { hashPassword } from "better-auth/crypto";

config({ path: ".env.local", quiet: true });
const db = new PrismaClient();

async function main() {
  const url = new URL(process.env.DATABASE_URL ?? "");
  if (process.env.NODE_ENV === "production" || !["localhost", "127.0.0.1"].includes(url.hostname) || url.pathname !== "/wonlandia") {
    throw new Error("Seed ini hanya untuk database wonlandia lokal.");
  }
  for (const [username, role] of [["admin_dev", Role.ADMIN], ["demo_player", Role.PLAYER]] as const) {
    const password = await hashPassword("WonlandiaDev123!");
    await db.user.upsert({
      where: { username },
      update: {},
      create: {
        id: username, username, displayUsername: username, name: username,
        email: `${username}@example.test`, role,
        accounts: { create: { providerId: "credential", accountId: username, password } },
        dashboard: { create: { city: `Kota ${username}` } },
      },
    });
  }
  await db.boneka.upsert({
    where: { code: "WONL-DEMO-0001" }, update: {},
    create: { code: "WONL-DEMO-0001", edition: "Edisi Neon", ownerId: "demo_player", activatedAt: new Date() },
  });
  for (const code of ["WONL-TEST-0001", "WONL-TEST-0002", "WONL-TEST-0003"]) {
    await db.boneka.upsert({ where: { code }, update: {}, create: { code, edition: "Edisi Neon" } });
  }
  for (const [id, kind, name] of [
    ["demo-home", "rumah", "Rumah demo"],
    ["demo-car", "mobil", "Mobil demo"],
    ["demo-clothes", "pakaian", "Pakaian demo"],
    ["demo-office", "kantor", "Kantor demo"],
  ] as const) {
    await db.assetTemplate.upsert({ where: { id }, update: {}, create: { id, kind, name } });
    const dashboard = await db.dashboard.findUniqueOrThrow({ where: { ownerId: "demo_player" } });
    await db.asset.upsert({ where: { id }, update: {}, create: { id, templateId: id, dashboardId: dashboard.id } });
  }
  console.log("Seed dev selesai; kredensial dan kode lihat docs/development.md.");
}

main().finally(() => db.$disconnect());
