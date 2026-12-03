"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// Web NFC belum ada di lib.dom; hanya tipe minimal yang dipakai.
type NDEFRecord = { recordType: string; data?: DataView };
type NDEFReadingEvent = Event & { message: { records: NDEFRecord[] } };
type NDEFReaderLike = {
  scan(opts?: { signal?: AbortSignal }): Promise<void>;
  onreading: ((e: NDEFReadingEvent) => void) | null;
  onreadingerror: (() => void) | null;
};

export type NfcState = "idle" | "scanning" | "unsupported" | "denied" | "error";

export function useNfc(onCode: (text: string) => void) {
  const [state, setState] = useState<NfcState>("idle");
  const ctrl = useRef<AbortController | null>(null);
  const cb = useRef(onCode);

  useEffect(() => {
    cb.current = onCode;
  });
  useEffect(() => () => ctrl.current?.abort(), []);

  const stop = useCallback(() => {
    ctrl.current?.abort();
    ctrl.current = null;
    setState("idle");
  }, []);

  const start = useCallback(async () => {
    const Reader = (window as unknown as { NDEFReader?: new () => NDEFReaderLike })
      .NDEFReader;
    if (!Reader) return setState("unsupported");
    try {
      const reader = new Reader();
      ctrl.current = new AbortController();
      await reader.scan({ signal: ctrl.current.signal });
      setState("scanning");
      reader.onreadingerror = () => setState("error");
      reader.onreading = (e) => {
        const dec = new TextDecoder();
        for (const r of e.message.records) {
          if ((r.recordType === "text" || r.recordType === "url") && r.data) {
            cb.current(dec.decode(r.data));
            stop();
            return;
          }
        }
        setState("error");
      };
    } catch (err) {
      setState((err as Error).name === "NotAllowedError" ? "denied" : "error");
    }
  }, [stop]);

  return { state, start, stop };
}

export const NFC_MESSAGES: Record<Exclude<NfcState, "idle">, string> = {
  scanning: "Dekatkan boneka ke bagian belakang ponselmu…",
  unsupported:
    "Perangkat/browser ini belum mendukung scan NFC. Gunakan Chrome di Android, atau masukkan kode manual.",
  denied: "Izin NFC ditolak. Aktifkan izin NFC untuk situs ini lalu coba lagi.",
  error: "Tag tidak terbaca atau bukan boneka Wonlandia. Coba lagi.",
};
