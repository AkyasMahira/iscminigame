import { redirect } from "next/navigation";
import { requireSession } from "./session";
import { db } from "./db";
import { ownsDashboard, roleHome } from "./roles";

export const DASHBOARD_MENUS = [
  { slug: "garage", label: "Garasi" },
  { slug: "lemari", label: "Lemari" },
  { slug: "office", label: "Kantor" },
  { slug: "wallet", label: "Dompet" },
  { slug: "family", label: "Keluarga" },
  { slug: "shop", label: "Toko" },
] as const;

export async function requireDashboard() {
  const { user } = await requireSession();
  if (user.role !== "PLAYER") redirect(roleHome(user.role));
  const dashboard = await db.dashboard.findUnique({
    where: { ownerId: user.id },
    include: { assets: { include: { template: true } }, owner: { select: { boneka: true } } },
  });
  if (!dashboard || !ownsDashboard(user.id, dashboard.ownerId)) {
    throw new Error("Dashboard milik akun belum tersedia.");
  }
  return { user, dashboard };
}
