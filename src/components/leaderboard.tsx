"use client";

import { useMemo, useState } from "react";
import { ChamferBox } from "@/components/chamfer-box";
import { SearchIcon } from "@/components/icons";
import { cn, formatRupiahShort } from "@/lib/utils";

type Player = {
  name: string;
  username: string;
  wealth: number;
};

const PLAYERS: Player[] = [
  { name: "Boyo Sang Juara", username: "boyo_legend", wealth: 8_800_000_000 },
  { name: "Suro Neon", username: "suro_neon", wealth: 7_420_000_000 },
  { name: "Ratu Synthwave", username: "ratu_synth", wealth: 6_905_000_000 },
  { name: "Cak Lontong", username: "cak_lontong", wealth: 5_310_000_000 },
  { name: "Cyber Surabaya", username: "cyber_sby", wealth: 4_880_000_000 },
  { name: "Boneka Hunter", username: "boneka_hunter", wealth: 3_975_000_000 },
  { name: "Neon Racer", username: "neon_racer", wealth: 3_120_000_000 },
  { name: "Mbak Tahu", username: "mbak_tahu", wealth: 2_640_000_000 },
  { name: "Suro Kecil", username: "suro_kecil", wealth: 1_880_000_000 },
  { name: "Boyo Junior", username: "boyo_junior", wealth: 1_205_000_000 },
];

const RANK_STYLES = [
  {
    text: "text-gold",
    ring: "border-gold",
    fill: "bg-gold/10",
    shadow: "shadow-[0_0_14px_rgba(255,209,102,0.45)]",
  },
  {
    text: "text-cyber",
    ring: "border-cyber",
    fill: "bg-cyber/10",
    shadow: "shadow-[0_0_14px_rgba(0,240,255,0.4)]",
  },
  {
    text: "text-magenta",
    ring: "border-magenta",
    fill: "bg-magenta/10",
    shadow: "shadow-[0_0_14px_rgba(255,42,133,0.4)]",
  },
  {
    text: "text-royal",
    ring: "border-royal",
    fill: "bg-royal/10",
    shadow: "shadow-[0_0_14px_rgba(157,78,221,0.4)]",
  },
];

function rankStyle(rank: number) {
  return RANK_STYLES[Math.min(rank - 1, RANK_STYLES.length - 1)];
}

function initials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

export function Leaderboard() {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PLAYERS;
    return PLAYERS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.username.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <section
      id="find"
      className="relative mx-auto w-full max-w-5xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mb-10 text-center">
        <p className="font-display text-[11px] font-semibold uppercase tracking-[0.35em] text-gold">
          {"// Hall of Fame"}
        </p>
        <h2 className="mt-3 font-display text-2xl font-extrabold uppercase tracking-[0.12em] text-white text-glow-gold sm:text-3xl">
          The Richest in Wonlandia
        </h2>
        <div className="mx-auto mt-4 h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent" />
      </div>

      <ChamferBox
        gradient="from-cyber/70 via-royal/50 to-magenta/70"
        glow
        innerClassName="p-4 sm:p-6"
      >
        {/* Header */}
        <div className="mb-2 flex items-center justify-between border-b border-white/10 px-2 pb-3">
          <span className="font-display text-[10px] font-semibold uppercase tracking-[0.24em] text-mist">
            {"// Peringkat / Boneka"}
          </span>
          <span className="font-display text-[10px] font-semibold uppercase tracking-[0.24em] text-gold">
            Kekayaan
          </span>
        </div>

        {/* List */}
        <ul className="cyber-scroll max-h-[430px] space-y-1.5 overflow-y-auto pr-1.5">
          {results.map((player) => {
            const rank = PLAYERS.indexOf(player) + 1;
            const style = rankStyle(rank);
            return (
              <li
                key={player.username}
                className="group flex items-center gap-3 bg-well/60 px-3 py-3 transition-colors hover:bg-well clip-chamfer-sm sm:gap-4 sm:px-4"
              >
                <span
                  className={cn(
                    "w-6 shrink-0 text-center font-display text-base font-extrabold",
                    style.text,
                  )}
                >
                  {rank}
                </span>

                <div className="relative h-11 w-11 shrink-0">
                  <div
                    className={cn(
                      "absolute inset-0 rotate-45 border-2 transition-transform group-hover:scale-105",
                      style.ring,
                      style.fill,
                      style.shadow,
                    )}
                  />
                  <span className="absolute inset-0 flex rotate-0 items-center justify-center font-display text-[11px] font-bold text-white">
                    {initials(player.name)}
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate font-display text-sm font-bold uppercase tracking-wide text-white">
                    {player.name}
                  </p>
                  <p className="truncate text-xs text-mist">@{player.username}</p>
                </div>

                <span className="shrink-0 font-display text-sm font-bold text-gold text-glow-gold sm:text-base">
                  {formatRupiahShort(player.wealth)}
                </span>
              </li>
            );
          })}

          {results.length === 0 && (
            <li className="flex flex-col items-center gap-1 py-10 text-center">
              <span className="font-display text-sm font-bold uppercase tracking-[0.16em] text-mist">
                Username tidak ditemukan
              </span>
              <span className="text-xs text-ash">
                Coba kata kunci lain, ya!
              </span>
            </li>
          )}
        </ul>

        {/* Search */}
        <div className="mt-5 flex items-center gap-2">
          <div className="relative flex-1">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari username..."
              className="w-full border border-white/10 bg-well px-4 py-3 text-sm text-white placeholder:text-ash focus:border-cyber/60 focus:outline-none focus:ring-1 focus:ring-cyber/40 clip-chamfer-sm"
            />
          </div>
          <button
            type="button"
            aria-label="Cari"
            className="flex h-[46px] w-[46px] shrink-0 items-center justify-center bg-gradient-to-br from-blaze to-tangerine text-white transition-shadow hover:shadow-[0_0_22px_rgba(255,107,107,0.6)] clip-chamfer-sm"
          >
            <SearchIcon className="h-5 w-5" />
          </button>
        </div>
      </ChamferBox>
    </section>
  );
}
