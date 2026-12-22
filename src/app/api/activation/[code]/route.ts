import { db } from "@/lib/db";
import { CODE_RE, normalizeCode } from "@/lib/codes";
import { failure, json } from "@/lib/http";
import { rateLimit } from "@/lib/rate-limit";

export async function GET(request: Request, context: RouteContext<"/api/activation/[code]">) {
  try {
    await rateLimit(request.headers, "activation", 10);
    const code = normalizeCode((await context.params).code);
    if (!CODE_RE.test(code)) return json({ error: "Format kode: WONL-XXXX-XXXX." }, 400);
    const boneka = await db.boneka.findFirst({
      where: { code, activatedAt: null, ownerId: null, OR: [{ expiresAt: null }, { expiresAt: { gt: new Date() } }] },
      select: { id: true },
    });
    return boneka ? json({ available: true }) : json({ error: "Kode tidak tersedia." }, 404);
  } catch (error) { return failure(error); }
}
