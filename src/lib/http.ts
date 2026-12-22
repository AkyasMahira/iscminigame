export class HttpError extends Error {
  constructor(public status: number, message: string) { super(message); }
}

export function json(data: unknown, status = 200) {
  return Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
}

export function failure(error: unknown) {
  if (error instanceof HttpError) return json({ error: error.message }, error.status);
  console.error("Request failed:", error instanceof Error ? error.name : "Unknown");
  return json({ error: "Layanan sedang tidak tersedia. Coba lagi nanti." }, 503);
}

export function requireOrigin(request: Request) {
  const expected = new URL(process.env.BETTER_AUTH_URL ?? "http://localhost:3000").origin;
  if (request.headers.get("origin") !== expected) throw new HttpError(403, "Asal permintaan tidak diizinkan.");
}

export async function readJson(request: Request) {
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    throw new HttpError(415, "Gunakan format JSON.");
  }
  const reader = request.body?.getReader();
  if (!reader) throw new HttpError(400, "Data tidak tersedia.");
  let text = "";
  let size = 0;
  const decoder = new TextDecoder();
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 8192) {
      await reader.cancel();
      throw new HttpError(413, "Data terlalu besar.");
    }
    text += decoder.decode(value, { stream: true });
  }
  try { return JSON.parse(text + decoder.decode()); }
  catch { throw new HttpError(400, "JSON tidak valid."); }
}
