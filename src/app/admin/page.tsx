import { Suspense } from "react";
import { requireSession } from "@/lib/session";
import { LogoutButton } from "@/components/auth/logout-button";
import { ChamferBox } from "@/components/chamfer-box";

export const metadata = { title: "Admin — WONLANDIA", robots: { index: false, follow: false } };

async function Content() {
  const { user } = await requireSession(["ADMIN", "MASTER_ADMIN"]);
  return <main className="mx-auto max-w-3xl p-8">
    <ChamferBox innerClassName="p-6">
      <h1 className="font-display text-cyber">Panel Admin</h1>
      <p className="my-4">Masuk sebagai {user.username} ({user.role}). Fitur administrasi tersedia pada tahap berikutnya.</p>
      <LogoutButton />
    </ChamferBox>
  </main>;
}

export default function Page() {
  return <Suspense fallback={<p>Memuat panel…</p>}><Content /></Suspense>;
}
