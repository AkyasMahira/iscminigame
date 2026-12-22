# Wonlandia

Situs dan mini-game web berbahasa Indonesia bertema **synthwave gelap**, dengan maskot **Suro & Boyo**.
Pemain mengumpulkan boneka, mengelola aset dan kota, lalu bersaing di papan peringkat kekayaan.

> **Status: fondasi Tahap 1.** Auth username/password, aktivasi sekali pakai, profil publik DB, dashboard shell.
> Checkout masih simulasi; ekonomi, pembayaran, dan email belum tersedia. Berita/leaderboard/partner masih contoh.

## Stack

- [Next.js 16](https://nextjs.org) (App Router) + React 19 + TypeScript
- PostgreSQL 16 lokal (DBngin), Prisma 6, Better Auth 1.7, Vitest 4
- Tailwind CSS v4 (token di `@theme` pada `src/app/globals.css`)
- `@google/model-viewer` untuk model 3D (`public/models/wowon.glb`)
- Font: Orbitron (`font-display`) dan Plus Jakarta Sans (`font-body`) lewat `next/font/google`

## Menjalankan

```bash
npm install
# Siapkan .env.local dan PostgreSQL; lihat docs/development.md
npx prisma generate
npx prisma migrate deploy
npx prisma db seed
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

### Perintah lain

```bash
npm run lint                         # ESLint (flat config)
npx next typegen && npx tsc --noEmit # generate tipe Next lalu typecheck
npm run build                        # build produksi
npm start                            # jalankan hasil build
npm test                             # unit + integrasi database lokal
```

Catatan:

- Di checkout bersih, `tsc` butuh `next typegen` dulu (tipe global `LayoutProps<"/">` di-generate ke `.next/`).
- `npm install` bisa mengubah `package-lock.json` (normalisasi flag npm); commit terpisah.

## Rute

| Rute | Isi |
| --- | --- |
| `/` | Landing: Navbar, Hero, Wonlandia News, Leaderboard, ContactFooter |
| `/buy` | Beli boneka: checkout 4 langkah (simulasi) + form alamat |
| `/find`, `/find/[code]` | Profil DB publik, read-only, rate limit, input kode / NFC / QR |
| `/login` | Login username + password |
| `/register` | Akun + aktivasi kode sekali pakai secara atomik |
| `/dashboard`, `/dashboard/[section]` | Ringkasan pemain dan 6 menu terkunci; sesi/kepemilikan server |
| `/admin` | Shell Admin/Master Admin; role diperiksa server |

## Konfigurasi lingkungan

Salin `.env.example` menjadi `.env.local`, isi `DATABASE_URL`, secret acak `BETTER_AUTH_SECRET`,
dan `BETTER_AUTH_URL`. Jangan commit kredensial asli. Layanan eksternal belum dipakai.
Setup, seed development, batasan proxy, dan uji manual: [`docs/development.md`](docs/development.md).

## Struktur proyek

```
src/
  app/           rute App Router + globals.css
  components/    section landing, auth/, buy/, find/, ikon & maskot SVG inline
  lib/           auth, db, registration, session/role, profiles, rate-limit, utils
prisma/          skema, migrasi, seed dev
tests/           tes aturan bisnis dan integrasi DB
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
