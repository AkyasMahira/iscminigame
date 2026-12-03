"use client";

import { useState } from "react";
import { ChamferBox } from "@/components/chamfer-box";
import { Skyline } from "@/components/hero";
import { NewsReporter } from "@/components/mascots";
import { ProfilePreview } from "@/components/find/profile-preview";
import { NFC_MESSAGES, useNfc } from "@/components/find/use-nfc";
import {
  CODE_RE,
  SAMPLE_PROFILES,
  findProfile,
  normalizeCode,
  type BonekaProfile,
} from "@/components/find/data";
import { cn } from "@/lib/utils";

type Result =
  | { kind: "idle" }
  | { kind: "invalid" }
  | { kind: "notfound"; code: string }
  | { kind: "found"; profile: BonekaProfile };

function NfcIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className={className} aria-hidden="true">
      <path d="M6 8.5a5 5 0 0 1 0 7M10 6a8.5 8.5 0 0 1 0 12M14 3.5a12 12 0 0 1 0 17" />
    </svg>
  );
}

export function FindBoneka() {
  const [code, setCode] = useState("");
  const [result, setResult] = useState<Result>({ kind: "idle" });

  const search = (raw: string) => {
    const c = normalizeCode(raw);
    setCode(c);
    if (!CODE_RE.test(c)) return setResult({ kind: "invalid" });
    const profile = findProfile(c);
    setResult(profile ? { kind: "found", profile } : { kind: "notfound", code: c });
  };

  const nfc = useNfc((text) => search(text.split("/").pop() ?? text));

  return (
    <section className="relative flex-1 overflow-hidden px-4 pb-56 pt-28 sm:px-6 lg:px-8">
      <div className="starfield pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-5xl">
        <div className="grid items-center gap-8 md:grid-cols-[0.8fr_1.2fr]">
          <div className="mx-auto hidden w-56 drop-shadow-[0_0_30px_rgba(0,240,255,0.25)] sm:block md:w-full md:max-w-xs">
            <NewsReporter className="animate-float" />
          </div>

          <ChamferBox gradient="from-cyber/70 via-royal/60 to-magenta/70" glow innerClassName="p-5 sm:p-7">
            <h1 className="font-display text-2xl font-black uppercase tracking-[0.1em] text-white text-glow sm:text-4xl">
              Find Your Boneka
            </h1>
            <p className="mt-3 text-sm text-mist sm:text-base">
              Masukkan kode atau scan NFC boneka untuk melihat kota, aset, dan koleksinya. Semua profil bersifat publik.
            </p>

            <form
              className="mt-5"
              onSubmit={(e) => {
                e.preventDefault();
                search(code);
              }}
            >
              <label htmlFor="kode" className="font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-cyber">
                Kode boneka
              </label>
              <input
                id="kode"
                value={code}
                onChange={(e) => setCode(normalizeCode(e.target.value))}
                placeholder="WONL-XXXX-XXXX"
                maxLength={14}
                autoCapitalize="characters"
                autoComplete="off"
                spellCheck={false}
                aria-invalid={result.kind === "invalid"}
                className="clip-chamfer-sm mt-1.5 w-full border border-white/10 bg-well px-3 py-3 font-mono text-sm tracking-[0.15em] text-white outline-none placeholder:text-ash focus:border-cyber focus:shadow-[0_0_14px_rgba(0,240,255,0.25)]"
              />
              <p className="mt-1.5 text-xs text-ash">Contoh kode: WONL-7K2Q-9XPD</p>

              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  className="clip-chamfer-sm flex-1 bg-gradient-to-r from-magenta to-tangerine px-6 py-3.5 font-display text-xs font-bold uppercase tracking-[0.2em] text-night transition-all hover:shadow-[0_0_24px_rgba(255,42,133,0.55)]"
                >
                  Cari
                </button>
                <button
                  type="button"
                  onClick={nfc.state === "scanning" ? nfc.stop : nfc.start}
                  className={cn(
                    "clip-chamfer-sm flex flex-1 items-center justify-center gap-2 border px-6 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.18em] transition-all",
                    nfc.state === "scanning"
                      ? "animate-pulse-glow border-gold bg-gold/10 text-gold"
                      : "border-cyber/60 bg-cyber/5 text-cyber hover:bg-cyber/15",
                  )}
                >
                  <NfcIcon className="h-5 w-5" />
                  {nfc.state === "scanning" ? "Batalkan scan" : "Scan NFC"}
                </button>
              </div>

              <p role="status" aria-live="polite" className={cn("mt-3 min-h-5 text-xs", nfc.state === "scanning" ? "text-gold" : "text-blaze")}>
                {nfc.state !== "idle" && NFC_MESSAGES[nfc.state]}
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-mist">
                <span>Coba:</span>
                {SAMPLE_PROFILES.map((p) => (
                  <button
                    key={p.code}
                    type="button"
                    onClick={() => search(p.code)}
                    className="border border-white/10 px-2 py-1 font-mono tracking-wider text-cyber hover:border-cyber/60"
                  >
                    {p.code}
                  </button>
                ))}
              </div>
            </form>
          </ChamferBox>
        </div>

        <div className="mt-8" aria-live="polite">
          {result.kind === "found" && <ProfilePreview profile={result.profile} />}
          {result.kind !== "found" && (
            <div className="clip-chamfer border border-cyber/30 bg-panel/60 px-4 py-8 text-center text-sm text-mist sm:py-10">
              {result.kind === "idle" && "Masukkan kode atau scan NFC untuk melihat kota boneka temanmu."}
              {result.kind === "invalid" && (
                <span className="text-blaze">Format kode tidak valid. Gunakan format WONL-XXXX-XXXX.</span>
              )}
              {result.kind === "notfound" && (
                <span className="text-blaze">
                  Boneka dengan kode <span className="font-mono">{result.code}</span> tidak ditemukan.
                </span>
              )}
            </div>
          )}
        </div>
      </div>
      <Skyline />
    </section>
  );
}
