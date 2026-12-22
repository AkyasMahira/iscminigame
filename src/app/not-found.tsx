import Link from "next/link";
import { ChamferBox } from "@/components/chamfer-box";

export default function NotFound() {
  return <main className="mx-auto w-full max-w-3xl px-4 py-28">
    <ChamferBox innerClassName="p-6">
      <h1 className="font-display text-cyber">Halaman tidak ditemukan</h1>
      <p className="my-4 text-mist">Profil mungkin belum diaktifkan, atau alamat tidak tersedia.</p>
      <Link href="/find" className="text-cyber underline">Cari boneka</Link>
    </ChamferBox>
  </main>;
}
