import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { BuyBoneka } from "@/components/buy/buy-boneka";

export const metadata: Metadata = {
  title: "Buy Boneka — WONLANDIA",
  description:
    "Beli boneka Wonlandia, isi alamat pengiriman, dan dapatkan kode bonekamu lewat email.",
};

export default function BuyPage() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col">
        <BuyBoneka />
      </main>
    </>
  );
}
