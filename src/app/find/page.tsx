import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { FindBoneka } from "@/components/find/find-boneka";

export const metadata: Metadata = {
  title: "Find Your Boneka — WONLANDIA",
  description:
    "Cari boneka dengan kode atau scan NFC untuk melihat kota, aset, dan koleksinya.",
};

export default function FindPage() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col">
        <FindBoneka />
      </main>
    </>
  );
}
