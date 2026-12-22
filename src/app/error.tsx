"use client";

import Link from "next/link";
import { ChamferBox } from "@/components/chamfer-box";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <main className="mx-auto w-full max-w-3xl px-4 py-28">
    <ChamferBox innerClassName="p-6">
      <h1 className="font-display text-blaze">Layanan belum tersedia</h1>
      <p className="my-4 text-mist">Data belum dapat dimuat. Silakan coba lagi beberapa saat.</p>
      <button onClick={reset} className="mr-6 text-cyber underline">Coba lagi</button>
      <Link href="/" className="text-cyber underline">Beranda</Link>
    </ChamferBox>
  </main>;
}
