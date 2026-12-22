import type { Metadata } from "next";
import { Suspense } from "react";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { ProfilePreview } from "@/components/find/profile-preview";
import { findPublicProfile } from "@/lib/profiles";
import { rateLimit } from "@/lib/rate-limit";
import { HttpError } from "@/lib/http";

export const metadata: Metadata = {
  title: "Profil Boneka — WONLANDIA",
  description: "Lihat karakter dan koleksi boneka Wonlandia. Profil publik hanya untuk dilihat.",
  robots: { index: false, follow: false },
};

async function Content({ params }: { params: Promise<{ code: string }> }) {
  try { await rateLimit(await headers(), "find"); }
  catch (error) {
    if (error instanceof HttpError && error.status === 429) {
      return <main className="px-4 pt-28"><p role="alert">{error.message}</p></main>;
    }
    throw error;
  }
  const { code } = await params;
  const profile = await findPublicProfile(code);
  if (!profile) notFound();
  return <main className="mx-auto w-full max-w-5xl px-4 pb-16 pt-28">
    <ProfilePreview profile={profile} />
    <Link href="/find" className="mt-6 inline-block text-cyber underline">Cari boneka lain</Link>
  </main>;
}

export default function Page({ params }: { params: Promise<{ code: string }> }) {
  return <Suspense fallback={<p className="pt-28">Memuat profil boneka…</p>}>
    <Navbar /><Content params={params} />
  </Suspense>;
}
