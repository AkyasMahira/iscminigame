import { registerPlayer } from "@/lib/registration";
import { failure, json, readJson, requireOrigin } from "@/lib/http";
import { rateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
  try {
    requireOrigin(request);
    await rateLimit(request.headers, "register", 10);
    return json(await registerPlayer(await readJson(request)), 201);
  } catch (error) { return failure(error); }
}
