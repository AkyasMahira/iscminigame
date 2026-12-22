import { Suspense } from "react";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { ChamferBox } from "@/components/chamfer-box";
import { DASHBOARD_MENUS, requireDashboard } from "@/lib/dashboard";
import { formatRupiah } from "@/lib/utils";
import { LogoutButton } from "@/components/auth/logout-button";

export const metadata = { title: "Dashboard — WONLANDIA", robots: { index: false, follow: false } };

async function Content() {
  const { user, dashboard } = await requireDashboard();
  const values = dashboard.assets.map((a) => a.template.value);
  const wealth = values.length && values.every((v) => v !== null)
    ? formatRupiah(values.reduce((sum, v) => sum + (v?.toNumber() ?? 0), 0))
    : "Belum ditetapkan";
  const names = (kind: "rumah" | "mobil") =>
    dashboard.assets.filter((a) => a.template.kind === kind).map((a) => a.template.name).join(", ") || "Belum ada";
  return <main className="mx-auto w-full max-w-5xl px-4 pb-16 pt-28">
    <ChamferBox glow innerClassName="p-6">
      <div className="flex flex-wrap justify-between gap-4">
        <h1 className="font-display text-xl text-cyber">{dashboard.city}</h1>
        <LogoutButton />
      </div>
      <p className="mt-3 text-mist">Selamat datang, {user.username}.</p>
      <dl className="mt-6 grid gap-4 sm:grid-cols-2">
        <div><dt className="text-ash">Total valuasi</dt><dd className="text-gold">{wealth}</dd></div>
        <div><dt className="text-ash">Karakter</dt><dd>{dashboard.owner.boneka?.edition ?? "Belum ada boneka"} · Level {dashboard.level}</dd></div>
        <div><dt className="text-ash">Rumah</dt><dd>{names("rumah")}</dd></div>
        <div><dt className="text-ash">Kendaraan</dt><dd>{names("mobil")}</dd></div>
      </dl>
      {dashboard.owner.boneka && <Link className="mt-5 inline-block text-cyber underline" href={`/find/${dashboard.owner.boneka.code}`}>Lihat profil publik</Link>}
    </ChamferBox>
    <nav aria-label="Menu dashboard" className="mt-6 grid gap-4 sm:grid-cols-3">
      {DASHBOARD_MENUS.map((menu) => <Link key={menu.slug} href={`/dashboard/${menu.slug}`}>
        <ChamferBox innerClassName="p-5">
          <span className="font-display text-cyber">{menu.label}</span>
          <span className="mt-2 block text-xs text-ash">Fitur terkunci — tahap berikutnya</span>
        </ChamferBox>
      </Link>)}
    </nav>
  </main>;
}

export default function Page() {
  return <><Navbar /><Suspense fallback={<p className="p-8 pt-28">Memuat dashboard…</p>}><Content /></Suspense></>;
}
