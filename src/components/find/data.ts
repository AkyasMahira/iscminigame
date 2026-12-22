export { CODE_RE, normalizeCode } from "@/lib/codes";

export type Asset = {
  id: string;
  kind: "mobil" | "rumah" | "pakaian" | "aksesori" | "kantor";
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
  wealth: number | null;
  family: string;
  assets: Asset[];
};
