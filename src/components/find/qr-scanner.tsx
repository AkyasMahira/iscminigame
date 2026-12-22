"use client";

import { useEffect, useRef, useState } from "react";
import { CODE_RE, scannedCode } from "@/lib/codes";

type Detector = { detect(video: HTMLVideoElement): Promise<{ rawValue: string }[]> };
type DetectorClass = { new (options: { formats: string[] }): Detector; getSupportedFormats(): Promise<string[]> };

export function QrScanner({ onCode }: { onCode: (code: string) => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const stream = useRef<MediaStream | null>(null);
  const frame = useRef(0);
  const generation = useRef(0);
  const [active, setActive] = useState(false);
  const [message, setMessage] = useState("");

  function stop() {
    generation.current++;
    cancelAnimationFrame(frame.current);
    stream.current?.getTracks().forEach((track) => track.stop());
    stream.current = null;
    setActive(false);
  }

  useEffect(() => () => {
    generation.current++;
    cancelAnimationFrame(frame.current);
    stream.current?.getTracks().forEach((track) => track.stop());
  }, []);

  async function start() {
    const token = ++generation.current;
    setActive(true);
    setMessage("Meminta izin kamera…");
    try {
      const Barcode = (window as unknown as { BarcodeDetector?: DetectorClass }).BarcodeDetector;
      if (!Barcode || !(await Barcode.getSupportedFormats()).includes("qr_code")) {
        throw new Error("Browser ini belum mendukung scan QR. Masukkan kode manual atau buka tautan QR lewat kamera ponsel.");
      }
      const media = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" }, audio: false });
      if (token !== generation.current) { media.getTracks().forEach((track) => track.stop()); return; }
      stream.current = media;
      if (!video.current) { stop(); return; }
      video.current.srcObject = media;
      await video.current.play();
      const detector = new Barcode({ formats: ["qr_code"] });
      setMessage("Arahkan kamera ke QR boneka.");
      const scan = async () => {
        if (token !== generation.current || !video.current) return;
        try {
          const results = await detector.detect(video.current);
          if (token !== generation.current) return;
          for (const result of results) {
            const code = scannedCode(result.rawValue);
            if (CODE_RE.test(code)) {
              stop();
              setMessage("Kode QR terbaca.");
              onCode(code);
              return;
            }
          }
          frame.current = requestAnimationFrame(scan);
        } catch {
          stop();
          setMessage("QR tidak terbaca. Coba lagi atau masukkan kode manual.");
        }
      };
      frame.current = requestAnimationFrame(scan);
    } catch (error) {
      if (token !== generation.current) return;
      stop();
      setMessage(error instanceof Error ? error.message : "Kamera tidak tersedia. Masukkan kode manual.");
    }
  }

  return <div className="mt-3">
    <button type="button" onClick={active ? stop : start} className="text-sm text-cyber underline">
      {active ? "Tutup kamera" : "Scan QR"}
    </button>
    <video ref={video} muted playsInline hidden={!active} className="mt-3 max-h-64 w-full" aria-label="Kamera pemindai QR" />
    <p role="status" className="mt-2 text-xs text-mist">{message}</p>
  </div>;
}
