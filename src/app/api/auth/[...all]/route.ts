import { auth } from "@/lib/auth";
import { failure, json, requireOrigin } from "@/lib/http";
import { rateLimit } from "@/lib/rate-limit";

async function handler(request: Request) {
  const path = new URL(request.url).pathname;
  const allowed = request.method === "GET"
    ? ["/api/auth/get-session"]
    : ["/api/auth/sign-in/username", "/api/auth/sign-out"];
  if (!allowed.includes(path)) return json({ error: "Endpoint tidak tersedia." }, 404);
  try {
    if (request.method === "POST") {
      requireOrigin(request);
      await rateLimit(request.headers, "auth", 20);
    }
    return await auth.handler(request);
  } catch (error) { return failure(error); }
}

export { handler as GET, handler as POST };
