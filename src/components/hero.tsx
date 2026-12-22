"use client";

import { useState } from "react";
import Link from "next/link";
import { Boyo, Suro } from "@/components/mascots";
import { ArrowDown, CarIcon, PauseIcon, PlayIcon, UfoIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

const BUILDINGS = [
  { x: 0, w: 70, h: 80 },
  { x: 78, w: 50, h: 120 },
  { x: 136, w: 90, h: 60 },
  { x: 234, w: 44, h: 140 },
  { x: 288, w: 70, h: 95 },
  { x: 366, w: 58, h: 165 },
  { x: 432, w: 84, h: 70 },
  { x: 524, w: 46, h: 120 },
  { x: 578, w: 66, h: 150 },
  { x: 652, w: 92, h: 85 },
  { x: 752, w: 50, h: 175 },
  { x: 810, w: 74, h: 110 },
  { x: 892, w: 58, h: 145 },
  { x: 958, w: 88, h: 75 },
  { x: 1054, w: 48, h: 130 },
  { x: 1110, w: 72, h: 100 },
  { x: 1190, w: 62, h: 160 },
  { x: 1260, w: 86, h: 82 },
  { x: 1354, w: 86, h: 125 },
];

export function Skyline() {
  return (
    <svg
      viewBox="0 0 1440 180"
      preserveAspectRatio="none"
      className="absolute inset-x-0 bottom-0 h-44 w-full opacity-80"
      aria-hidden="true"
    >
      {BUILDINGS.map((b, i) => (
        <g key={i}>
          <rect
            x={b.x}
            y={180 - b.h}
            width={b.w}
            height={b.h}
            fill="#0b0d24"
            stroke="rgba(0,240,255,0.5)"
            strokeWidth="1.4"
          />
          <line
            x1={b.x + b.w / 2}
            y1={180 - b.h}
            x2={b.x + b.w / 2}
            y2={180 - b.h - 16}
            stroke="rgba(255,42,133,0.8)"
            strokeWidth="1.4"
          />
          <circle cx={b.x + b.w / 2} cy={180 - b.h - 18} r="2.4" fill="#FF2A85" />
        </g>
      ))}
    </svg>
  );
}

export function Hero() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      id="home"
      className={cn(
        "relative flex min-h-screen flex-col overflow-hidden pt-16",
        paused && "paused",
      )}
    >
      {/* Background layers */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,#1a1546_0%,#0a0b1e_55%,#06071a_100%)]" />
      <div className="starfield absolute inset-0 -z-10 opacity-70" />
      <div className="starfield absolute inset-0 -z-10 animate-twinkle [background-position:60px_40px,0_0]" />

      {/* Retro sun */}
      <div className="pointer-events-none absolute left-1/2 top-[44%] -z-10 -translate-x-1/2 -translate-y-1/2">
        <div className="h-[380px] w-[380px] rounded-full bg-magenta/30 blur-[70px]" />
      </div>
      <div className="pointer-events-none absolute left-1/2 top-[44%] -z-10 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 sm:h-[440px] sm:w-[440px]">
        <div className="synth-sun h-full w-full rounded-full opacity-90" />
      </div>

      <Skyline />

      {/* Perspective grid floor */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[42%] overflow-hidden">
        <div className="absolute inset-x-[-40%] bottom-0 h-[130%] animate-grid bg-grid-floor opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-t from-night via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-4 pb-32 pt-10 text-center sm:px-6">
        <UfoIcon className="absolute left-3 top-10 h-14 w-14 animate-drift opacity-90 sm:left-10 sm:top-16 sm:h-20 sm:w-20" />
        <CarIcon className="absolute right-2 top-24 h-16 w-16 animate-float-slow opacity-90 sm:right-10 sm:top-28 sm:h-24 sm:w-24" />

        <p className="font-display text-[11px] font-semibold uppercase tracking-[0.35em] text-cyber sm:text-xs">
          {"// Selamat Datang Di"}
        </p>

        <h1 className="mt-4 font-display text-5xl font-black uppercase leading-none tracking-[0.06em] text-white text-glow sm:text-7xl lg:text-8xl">
          Wonlandia
        </h1>

        <p className="mt-6 max-w-xl border-x-2 border-cyber/50 bg-night/65 px-5 py-3 text-sm leading-relaxed text-white/90 backdrop-blur-md [text-shadow:0_1px_8px_rgba(10,11,30,0.9)] sm:text-base">
          Dunia mini-game retro-futuristik tempat Suro &amp; Boyo bersiap
          berpetualang. Kumpulkan boneka, temukan koleksimu, dan jadilah yang
          terkaya di Wonlandia.
        </p>

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
          <Link
            href="/buy"
            className="w-full bg-gradient-to-r from-magenta to-royal px-8 py-3.5 font-display text-xs font-bold uppercase tracking-[0.16em] text-white shadow-[0_0_24px_rgba(255,42,133,0.45)] transition-all hover:shadow-[0_0_38px_rgba(255,42,133,0.8)] clip-chamfer-sm sm:w-auto"
          >
            Beli Boneka
          </Link>
          <Link
            href="/find"
            className="w-full border border-cyber bg-cyber/5 px-8 py-3.5 font-display text-xs font-bold uppercase tracking-[0.16em] text-cyber transition-all hover:bg-cyber/15 hover:shadow-[0_0_28px_rgba(0,240,255,0.5)] clip-chamfer-sm sm:w-auto"
          >
            Cari Boneka Disini
          </Link>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/login"
            className="border border-white/20 bg-white/5 px-5 py-2.5 font-display text-[11px] font-bold uppercase tracking-[0.16em] text-white transition-all hover:border-cyber/60 hover:text-cyber hover:shadow-[0_0_20px_rgba(0,240,255,0.3)] clip-chamfer-sm"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="border border-gold/60 bg-gold/5 px-5 py-2.5 font-display text-[11px] font-bold uppercase tracking-[0.16em] text-gold transition-all hover:bg-gold/15 hover:shadow-[0_0_20px_rgba(255,209,102,0.35)] clip-chamfer-sm"
          >
            Create Account
          </Link>
        </div>

        {/* Mascots */}
        <div className="mt-10 flex items-end justify-center gap-2 sm:mt-12 sm:gap-6">
          <Suro className="w-32 animate-float drop-shadow-[0_10px_30px_rgba(43,217,123,0.35)] sm:w-44" />
          <Boyo className="w-32 animate-float-slow drop-shadow-[0_10px_30px_rgba(46,155,230,0.35)] sm:w-44" />
        </div>
      </div>

      {/* Bottom controls */}
      <div className="absolute inset-x-0 bottom-0 z-20 flex items-center justify-between px-4 pb-6 sm:px-8">
        <a
          href="#news"
          className="hidden items-center gap-2 font-display text-[10px] font-semibold uppercase tracking-[0.3em] text-mist transition-colors hover:text-cyber sm:flex"
        >
          <ArrowDown className="h-4 w-4 animate-bounce text-cyber" />
          Scroll
        </a>

        <div className="flex items-center gap-2">
          <span className="h-1.5 w-6 rounded-full bg-cyber shadow-[0_0_10px_rgba(0,240,255,0.9)]" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
        </div>

        <button
          type="button"
          onClick={() => setPaused((v) => !v)}
          className="flex items-center gap-2 rounded-full border border-white/15 bg-panel/70 px-3 py-1.5 font-display text-[10px] font-semibold uppercase tracking-[0.18em] text-mist backdrop-blur transition-colors hover:border-cyber/60 hover:text-cyber"
        >
          {paused ? (
            <PlayIcon className="h-3 w-3" />
          ) : (
            <PauseIcon className="h-3 w-3" />
          )}
          {paused ? "Main Animasi" : "Jeda Animasi"}
        </button>
      </div>
    </section>
  );
}
