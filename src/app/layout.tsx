import type { Metadata } from "next";
import { Orbitron, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "WONLANDIA — Cyber Playground Suro & Boyo",
  description:
    "Selamat datang di WONLANDIA, dunia mini-game retro-futuristik bersama maskot Suro & Boyo. Beli Boneka, temukan koleksimu, dan taklukkan leaderboard!",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${orbitron.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-night text-white">
        {children}
      </body>
    </html>
  );
}
