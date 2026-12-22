export const CODE_RE = /^WONL-[A-Z0-9]{4}-[A-Z0-9]{4}$/;

// Jangan memotong input: kode dengan suffix ekstra harus ditolak.
export function normalizeCode(raw: string) {
  return raw.trim().toUpperCase();
}

export function scannedCode(raw: string) {
  try {
    const url = new URL(raw);
    if (!["http:", "https:"].includes(url.protocol)) return "";
    return normalizeCode(decodeURIComponent(url.pathname.split("/").filter(Boolean).pop() ?? ""));
  } catch {
    return normalizeCode(raw);
  }
}
