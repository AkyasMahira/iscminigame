import { ChamferBox } from "@/components/chamfer-box";
import { CarIcon, UfoIcon } from "@/components/icons";
import { cn, formatRupiah } from "@/lib/utils";
import type { Asset, BonekaProfile } from "@/components/find/data";
import Link from "next/link";

const RARITY: Record<Asset["rarity"], string> = {
  Common: "border-mist/50 text-mist",
  Rare: "border-cyber/60 text-cyber",
  Epic: "border-royal text-royal",
  Legendary: "border-gold text-gold",
};

const KIND_LABEL: Record<Asset["kind"], string> = {
  mobil: "Mobil",
  rumah: "Rumah",
  pakaian: "Pakaian",
  aksesori: "Aksesori",
  kantor: "Kantor",
};

function AssetIcon({ kind, className }: { kind: Asset["kind"]; className?: string }) {
  if (kind === "mobil") return <CarIcon className={className} />;
  if (kind === "aksesori") return <UfoIcon className={className} />;
  return (
    <span className={cn("font-display text-xs font-black", className)} aria-hidden="true">
      {kind === "rumah" ? "⌂" : "✦"}
    </span>
  );
}

export function ProfilePreview({ profile }: { profile: BonekaProfile }) {
  const stats = [
    { label: "Level", value: String(profile.level) },
    { label: "Karakter", value: profile.edition },
    { label: "Valuasi", value: profile.wealth === null ? "Belum ditetapkan" : formatRupiah(profile.wealth) },
  ];

  return (
    <ChamferBox
      gradient="from-cyber/60 via-royal/60 to-magenta/70"
      glow
      innerClassName="p-5 sm:p-7"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-display text-[11px] tracking-[0.3em] text-cyber">
            {"// Profil boneka"}
          </p>
          <h2 className="mt-2 font-display text-xl font-extrabold uppercase tracking-[0.1em] text-white text-glow-soft sm:text-2xl">
            {profile.city}
          </h2>
          <p className="mt-1 text-sm text-mist">
            Pemilik: <span className="text-white">{profile.owner}</span> · {profile.edition}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={cn(
              "clip-chamfer-sm border px-3 py-1.5 font-display text-[10px] font-bold uppercase tracking-[0.18em]",
              profile.mine ? "border-gold text-gold" : "border-cyber/60 text-cyber",
            )}
          >
            {profile.mine ? "Milikmu" : "Profil publik"}
          </span>
          <span className="clip-chamfer-sm border border-white/15 px-3 py-1.5 font-mono text-[11px] tracking-wider text-mist">
            {profile.code}
          </span>
        </div>
      </div>

      <dl className="mt-6 grid grid-cols-3 gap-2 sm:gap-4">
        {stats.map((s) => (
          <div key={s.label} className="clip-chamfer-sm border border-white/10 bg-well px-2 py-3 text-center sm:px-4">
            <dt className="font-display text-[9px] uppercase tracking-[0.2em] text-ash sm:text-[10px]">
              {s.label}
            </dt>
            <dd className="mt-1 break-words font-display text-xs font-bold text-gold sm:text-base">
              {s.value}
            </dd>
          </div>
        ))}
      </dl>

      <h3 className="mt-8 font-display text-xs font-semibold uppercase tracking-[0.2em] text-white">
        Koleksi aset ({profile.assets.length})
      </h3>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2">
        {profile.assets.map((a) => (
          <li
            key={a.id}
            className="clip-chamfer-sm flex items-center gap-3 border border-white/10 bg-well/70 p-3"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-gradient-to-br from-royal/40 to-cyber/30 text-cyber">
              <AssetIcon kind={a.kind} className="h-6 w-6" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-semibold text-white">{a.name}</span>
              <span className="text-xs text-mist">{KIND_LABEL[a.kind]}</span>
            </span>
            <span className={cn("border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider", RARITY[a.rarity])}>
              {a.rarity}
            </span>
          </li>
        ))}
      </ul>

      <dl className="mt-6 grid gap-3 text-sm text-mist sm:grid-cols-2">
        <div><dt>Garasi</dt><dd>{profile.assets.filter((a) => a.kind === "mobil").length} kendaraan</dd></div>
        <div><dt>Lemari</dt><dd>{profile.assets.filter((a) => a.kind === "pakaian" || a.kind === "aksesori").length} koleksi</dd></div>
        <div><dt>Kantor</dt><dd>{profile.assets.filter((a) => a.kind === "kantor").map((a) => a.name).join(", ") || "Belum ada kantor"}</dd></div>
        <div><dt>Keluarga</dt><dd>{profile.family}</dd></div>
      </dl>
      <div className="mt-6 flex gap-4 text-sm">
        <button disabled className="text-ash">Kelola aset (terkunci)</button>
        <button disabled className="text-ash">Interaksi (terkunci)</button>
      </div>
      <p className="mt-4 text-xs text-mist">
        Profil publik hanya untuk dilihat. <Link href="/login" className="text-cyber underline">Login untuk membuka dashboard milikmu.</Link>
      </p>
    </ChamferBox>
  );
}
