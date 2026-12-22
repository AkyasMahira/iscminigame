# Wonlandia

Situs dan mini-game web berbahasa Indonesia bertema **synthwave gelap**, dengan maskot **Suro & Boyo**.
Pemain mengumpulkan boneka, mengelola aset dan kota, lalu bersaing di papan peringkat kekayaan.

> **Status: prototipe frontend statis.** Belum ada database, autentikasi, API, session, pembayaran, maupun email.
> Semua data (berita, leaderboard, profil boneka, partner) masih hardcode di komponen.

## Stack

- [Next.js 16](https://nextjs.org) (App Router) + React 19 + TypeScript
- Tailwind CSS v4 (token di `@theme` pada `src/app/globals.css`)
- `@google/model-viewer` untuk model 3D (`public/models/wowon.glb`)
- Font: Orbitron (`font-display`) dan Plus Jakarta Sans (`font-body`) lewat `next/font/google`

## Menjalankan

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

### Perintah lain

```bash
npm run lint                         # ESLint (flat config)
npx next typegen && npx tsc --noEmit # generate tipe Next lalu typecheck
npm run build                        # build produksi
npm start                            # jalankan hasil build
```

Catatan:

- Di checkout bersih, `tsc` butuh `next typegen` dulu (tipe global `LayoutProps<"/">` di-generate ke `.next/`).
- `npm install` bisa mengubah `package-lock.json` (normalisasi flag npm); commit terpisah.

## Rute

| Rute | Isi |
| --- | --- |
| `/` | Landing: Navbar, Hero, Wonlandia News, Leaderboard, ContactFooter |
| `/buy` | Beli boneka: checkout 4 langkah (simulasi) + form alamat |
| `/find` | Find Your Boneka: cari lewat kode / scan NFC, preview read-only |
| `/login` | Login (form simulasi) |
| `/register` | Buat akun dengan kode aktivasi (form simulasi) |

## Konfigurasi lingkungan

Salin `.env.example` menjadi `.env.local` lalu isi nilainya. Saat ini belum ada variabel yang dipakai oleh kode
(semua fitur backend ada di tahap berikutnya). Jangan commit kredensial asli.

## Struktur proyek

```
src/
  app/           rute App Router + globals.css
  components/    section landing, auth/, buy/, find/, ikon & maskot SVG inline
  lib/utils.ts   cn(), formatRupiah(), formatRupiahShort()
docs/            rencana implementasi, keputusan produk, status berjalan
public/          model 3D
DESIGN.md        spesifikasi visual
AGENTS.md        aturan kerja & alur handoff
CLAUDE.md        peta file dan catatan styling
```

## Dokumen penting

- [`AGENTS.md`](AGENTS.md) — **sumber kebenaran aturan**, perintah, dan alur kerja (baca dulu sebelum mengubah kode)
- [`docs/progress.md`](docs/progress.md) — status terbaru, langkah berikutnya, blocker
- [`docs/keputusan.md`](docs/keputusan.md) — keputusan produk/teknis yang sudah dan belum final
- [`docs/rencana-implementasi.md`](docs/rencana-implementasi.md) — analisis kesenjangan + rencana Tahap 0–4
- [`DESIGN.md`](DESIGN.md) — palet, tipografi, dan tata letak

## Aturan singkat

- Copy UI berbahasa Indonesia, `<html lang="id">`.
- Kode aktivasi boneka **tercetak di dalam kemasan**, tidak pernah dikirim lewat email; email hanya untuk konfirmasi pembayaran/transfer.
- Jangan menambah file gambar — ikon ke `src/components/icons.tsx`, maskot ke `src/components/mascots.tsx`.
- Reuse `ChamferBox`, `cn()`, dan token warna di `@theme`; jangan menambah raw hex baru.
- Detail lengkap: [`AGENTS.md`](AGENTS.md).
