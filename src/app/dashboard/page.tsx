import { Suspense } from "react";
import { redirect } from "next/navigation";
import { requireSession } from "@/lib/session";
import { roleHome } from "@/lib/roles";
import { LogoutButton } from "@/components/auth/logout-button";

async function Content() {
  const { user } = await requireSession();
  if (roleHome(user.role) !== "/dashboard") redirect(roleHome(user.role));
  return <main className="p-8"><h1>Dashboard {user.username}</h1><LogoutButton /></main>;
}

export default function Page() {
  return <Suspense fallback={<p>Memuat dashboard…</p>}><Content /></Suspense>;
}
