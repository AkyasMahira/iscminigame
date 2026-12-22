import type { BonekaProfile } from "../components/find/data";
import { db } from "./db";
import { CODE_RE, normalizeCode } from "./codes";

export async function findPublicProfile(raw: string): Promise<BonekaProfile | null> {
  const code = normalizeCode(raw);
  if (!CODE_RE.test(code)) return null;
  const boneka = await db.boneka.findUnique({
    where: { code },
    select: {
      code: true, edition: true, activatedAt: true,
      owner: { select: {
        username: true,
        dashboard: { select: {
          city: true, level: true, family: true,
          assets: { select: { id: true, template: { select: { name: true, kind: true, rarity: true, value: true } } } },
        } },
      } },
    },
  });
  const owner = boneka?.owner;
  const dashboard = owner?.dashboard;
  if (!boneka?.activatedAt || !owner || !dashboard) return null;
  const values = dashboard.assets.map((asset) => asset.template.value);
  return {
    code: boneka.code, owner: owner.username, mine: false, edition: boneka.edition,
    city: dashboard.city, level: dashboard.level, family: dashboard.family,
    wealth: values.length && values.every((value) => value !== null)
      ? values.reduce((sum, value) => sum + (value?.toNumber() ?? 0), 0) : null,
    assets: dashboard.assets.map(({ id, template }) => ({
      id, name: template.name, kind: template.kind, rarity: template.rarity,
    })),
  };
}
