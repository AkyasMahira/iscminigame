// Data contoh. Akan diganti API pada modul profil/aset berikutnya.
export type Asset = {
  id: string;
  kind: "mobil" | "rumah" | "pakaian" | "aksesori";
  name: string;
  rarity: "Common" | "Rare" | "Epic" | "Legendary";
};

export type BonekaProfile = {
  code: string;
  owner: string;
  mine: boolean;
  edition: string;
  city: string;
  level: number;
  wealth: number;
  rank: number;
  assets: Asset[];
};

export const SAMPLE_PROFILES: BonekaProfile[] = [
  {
    code: "WONL-7K2Q-9XPD",
    owner: "Rangga",
    mine: false,
    edition: "Edisi Neon",
    city: "Kota Rangga",
    level: 14,
    wealth: 2_450_000,
    rank: 7,
    assets: [
      { id: "a1", kind: "mobil", name: "Cyber Cruiser", rarity: "Epic" },
      { id: "a2", kind: "rumah", name: "Neon Loft", rarity: "Rare" },
      { id: "a3", kind: "pakaian", name: "Jaket Synthwave", rarity: "Rare" },
      { id: "a4", kind: "aksesori", name: "Visor Magenta", rarity: "Common" },
    ],
  },
  {
    code: "WONL-DEMO-0001",
    owner: "Kamu",
    mine: true,
    edition: "Edisi Sunset",
    city: "Kota Milikmu",
    level: 3,
    wealth: 180_000,
    rank: 128,
    assets: [
      { id: "b1", kind: "mobil", name: "Mini UFO", rarity: "Legendary" },
      { id: "b2", kind: "pakaian", name: "Hoodie Surabaya", rarity: "Common" },
    ],
  },
];

export function normalizeCode(raw: string) {
  const clean = raw.toUpperCase().replace(/[^A-Z0-9]/g, "");
  const body = clean.startsWith("WONL") ? clean.slice(4) : clean;
  const a = body.slice(0, 4);
  const b = body.slice(4, 8);
  return ["WONL", a, b].filter(Boolean).join("-");
}

export const CODE_RE = /^WONL-[A-Z0-9]{4}-[A-Z0-9]{4}$/;

export function findProfile(code: string) {
  return SAMPLE_PROFILES.find((p) => p.code === code) ?? null;
}
