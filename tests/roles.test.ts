import { expect, test } from "vitest";
import { hasRole, ownsDashboard, roleHome } from "../src/lib/roles";

test("guest dan player tidak mendapat akses admin; role tidak dikenal ditolak", () => {
  for (const role of [undefined, "PLAYER", "admin", "SUPER_ADMIN"]) {
    expect(hasRole(role, ["ADMIN", "MASTER_ADMIN"])).toBe(false);
  }
  expect(hasRole("ADMIN", ["ADMIN", "MASTER_ADMIN"])).toBe(true);
  expect(hasRole("MASTER_ADMIN", ["MASTER_ADMIN"])).toBe(true);
  expect(hasRole("ADMIN", ["MASTER_ADMIN"])).toBe(false);
});

test("redirect sesuai role dan kepemilikan tidak memberi hak pada akun lain", () => {
  expect(roleHome("PLAYER")).toBe("/dashboard");
  expect(roleHome("ADMIN")).toBe("/admin");
  expect(ownsDashboard("player-a", "player-b")).toBe(false);
  expect(ownsDashboard("player-a", "player-a")).toBe(true);
});
