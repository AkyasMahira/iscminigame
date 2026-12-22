export type AppRole = "PLAYER" | "ADMIN" | "MASTER_ADMIN";

export function hasRole(role: string | undefined, allowed: readonly AppRole[]) {
  return allowed.some((value) => value === role);
}

export function roleHome(role: string) {
  return hasRole(role, ["ADMIN", "MASTER_ADMIN"]) ? "/admin" : "/dashboard";
}

export function ownsDashboard(userId: string, ownerId: string) {
  return userId === ownerId;
}
