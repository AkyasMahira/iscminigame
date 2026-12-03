"use client";

import { useState } from "react";
import { ModelViewer } from "@/components/model-viewer";
import { ChamferBox } from "@/components/chamfer-box";
import {
  ChevronLeft,
  ChevronRight,
  InstagramIcon,
  TikTokIcon,
} from "@/components/icons";

const NEWS = [
  {
    tag: "TERBARU",
    title: "Hari Jadi Kota Surabaya",
    excerpt:
      "Suro & Boyo mengajak seluruh warga Wonlandia merayakan ulang tahun Kota Pahlawan dengan turnamen mini-game spesial dan hadiah boneka edisi terbatas.",
    meta: "12 NOV 2025 · EVENT",
  },
  {
    tag: "EVENT",
    title: "Festival Suro & Boyo 2025",
    excerpt:
      "Sebulan penuh tantangan baru, skin eksklusif, dan papan peringkat musiman. Kumpulkan poin sebanyak mungkin dan rebut kursi teratas.",
    meta: "06 NOV 2025 · FESTIVAL",
  },
  {
    tag: "UPDATE",
    title: "Boneka Legendary Baru Hadir",
    excerpt:
      "Koleksi Legendary Neon Series resmi rilis. Lengkapi koleksimu dan dapatkan bonus kekayaan untuk melesat di leaderboard.",
    meta: "28 OKT 2025 · RILIS",
  },
];

function DashedPhoto({ label }: { label: string }) {
  return (
    <div className="relative flex h-40 items-center justify-center border border-dashed border-cyber/40 bg-well/70 sm:h-52">
      <span className="absolute left-2 top-2 h-3 w-3 border-l-2 border-t-2 border-cyber/70" />
      <span className="absolute right-2 top-2 h-3 w-3 border-r-2 border-t-2 border-cyber/70" />
      <span className="absolute bottom-2 left-2 h-3 w-3 border-b-2 border-l-2 border-cyber/70" />
      <span className="absolute bottom-2 right-2 h-3 w-3 border-b-2 border-r-2 border-cyber/70" />
      <span className="font-display text-[11px] uppercase tracking-[0.3em] text-mist/70">
        [{label}]
      </span>
    </div>
  );
}

export function NewsSection() {
  const [index, setIndex] = useState(0);
  const item = NEWS[index];

  const go = (dir: number) =>
    setIndex((prev) => (prev + dir + NEWS.length) % NEWS.length);

  return (
    <section
      id="news"
      className="relative mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mb-10 text-center">
        <p className="font-display text-[11px] font-semibold uppercase tracking-[0.35em] text-cyber">
          {"// Kabar Terkini"}
        </p>
        <h2 className="mt-3 font-display text-2xl font-extrabold uppercase tracking-[0.14em] text-white text-glow-soft sm:text-3xl">
          Wonlandia News
        </h2>
        <div className="mx-auto mt-4 h-px w-24 bg-gradient-to-r from-transparent via-cyber to-transparent" />
      </div>

      <div className="grid items-stretch gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        {/* Reporter */}
        <ChamferBox
          gradient="from-royal/70 to-cyber/60"
          glow
          innerClassName="flex flex-col items-center justify-center gap-6 p-6 sm:p-8"
        >
          <ModelViewer
            src="/models/wowon.glb"
            alt="Suro Reporter 3D — seret untuk memutar"
            className="h-64 w-64 sm:h-80 sm:w-80"
          />
          <div className="text-center">
            <p className="font-display text-sm font-bold uppercase tracking-[0.16em] text-white">
              Suro Reporter
            </p>
            <p className="mt-1 text-xs text-mist">
              Selalu terdepan membawa berita dari Wonlandia.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="#"
              aria-label="Instagram Wonlandia"
              className="flex h-11 w-11 items-center justify-center border border-cyber/60 bg-cyber/5 text-cyber transition-all hover:bg-cyber/15 hover:shadow-[0_0_18px_rgba(0,240,255,0.5)] clip-chamfer-sm"
            >
              <InstagramIcon className="h-5 w-5" />
            </a>
            <a
              href="#"
              aria-label="TikTok Wonlandia"
              className="flex h-11 w-11 items-center justify-center border border-cyber/60 bg-cyber/5 text-cyber transition-all hover:bg-cyber/15 hover:shadow-[0_0_18px_rgba(0,240,255,0.5)] clip-chamfer-sm"
            >
              <TikTokIcon className="h-5 w-5" />
            </a>
          </div>
        </ChamferBox>

        {/* Carousel */}
        <div className="relative">
          <div className="absolute inset-0 -translate-x-3 translate-y-3 rounded-sm bg-royal/20 blur-[1px]" />
          <div className="absolute inset-0 translate-x-3 -translate-y-3 rounded-sm bg-royal/10" />

          <ChamferBox
            gradient="from-cyber/60 via-royal/50 to-magenta/60"
            className="relative"
            innerClassName="flex flex-col p-5 sm:p-7"
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="bg-magenta px-3 py-1 font-display text-[10px] font-bold uppercase tracking-[0.2em] text-white shadow-[0_0_14px_rgba(255,42,133,0.6)] clip-chamfer-sm">
                {item.tag}
              </span>
              <span className="font-display text-[10px] uppercase tracking-[0.2em] text-mist">
                {item.meta}
              </span>
            </div>

            <h3 className="font-display text-lg font-extrabold uppercase leading-tight tracking-[0.03em] text-white sm:text-xl">
              {item.title}
            </h3>

            <div className="mt-4">
              <DashedPhoto label="Foto berita" />
            </div>

            <p className="mt-4 text-sm leading-relaxed text-mist">
              {item.excerpt}
            </p>

            <div className="mt-6 flex items-center justify-between">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Berita sebelumnya"
                className="flex h-10 w-10 items-center justify-center border border-cyber/50 bg-cyber/5 text-cyber transition-all hover:bg-cyber/15 hover:shadow-[0_0_16px_rgba(0,240,255,0.5)] clip-chamfer-sm"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="flex items-center gap-2">
                {NEWS.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`Berita ${i + 1}`}
                    className={
                      i === index
                        ? "h-1.5 w-6 rounded-full bg-gold shadow-[0_0_10px_rgba(255,209,102,0.9)]"
                        : "h-1.5 w-1.5 rounded-full bg-white/25 transition-colors hover:bg-white/50"
                    }
                  />
                ))}
                <span className="ml-2 font-display text-[11px] tracking-[0.18em] text-mist">
                  {index + 1} / {NEWS.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Berita selanjutnya"
                className="flex h-10 w-10 items-center justify-center border border-cyber/50 bg-cyber/5 text-cyber transition-all hover:bg-cyber/15 hover:shadow-[0_0_16px_rgba(0,240,255,0.5)] clip-chamfer-sm"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </ChamferBox>
        </div>
      </div>
    </section>
  );
}
