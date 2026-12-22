import { findPublicProfile } from "@/lib/profiles";
import { rateLimit } from "@/lib/rate-limit";
import { failure, json } from "@/lib/http";
import { CODE_RE, normalizeCode } from "@/lib/codes";

export async function GET(request: Request, context: RouteContext<"/api/find/[code]">) {
  try {
    await rateLimit(request.headers, "find");
    const code = normalizeCode((await context.params).code);
    if (!CODE_RE.test(code)) return json({ error: "Format kode tidak valid." }, 400);
    const profile = await findPublicProfile(code);
    return profile ? json(profile) : json({ error: "Profil belum tersedia atau kode tidak ditemukan." }, 404);
  } catch (error) { return failure(error); }
}
