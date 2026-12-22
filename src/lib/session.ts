import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "./auth";
import { hasRole, type AppRole } from "./roles";

export async function requireSession(allowed: readonly AppRole[] = ["PLAYER", "ADMIN", "MASTER_ADMIN"]) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");
  if (!hasRole(session.user.role, allowed)) redirect("/dashboard");
  return session;
}
