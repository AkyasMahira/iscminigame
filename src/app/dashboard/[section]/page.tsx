import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DASHBOARD_MENUS, requireDashboard } from "@/lib/dashboard";
import { ChamferBox } from "@/components/chamfer-box";
import { Navbar } from "@/components/navbar";

async function Content({ params }: { params: Promise<{ section: string }> }) {
  await requireDashboard();
  const { section } = await params;
  const menu = DASHBOARD_MENUS.find((item) => item.slug === section);
  if (!menu) notFound();
  return <main className="mx-auto w-full max-w-3xl px-4 pb-16 pt-28">
    <ChamferBox innerClassName="p-6">
      <h1 className="font-display text-xl text-cyber">{menu.label}</h1>
      <p className="my-4 text-mist">Fitur ini masih terkunci dan akan tersedia pada tahap berikutnya.</p>
      <Link href="/dashboard" className="text-cyber underline">Kembali ke dashboard</Link>
    </ChamferBox>
  </main>;
}

export default function Page({ params }: { params: Promise<{ section: string }> }) {
  return <Suspense fallback={<p className="pt-28">Memuat menu…</p>}><Navbar /><Content params={params} /></Suspense>;
}
