# Status Proyek — Wonlandia

Diperbarui: 22 Desember 2026
Branch kerja: `feat/tahap-1` (dari `0f52a2d`)
Tahap aktif: **Tahap 1.1–1.7 selesai — berhenti sebelum Tahap 2**

## Ringkas

Frontend Next.js 16 + React 19 + Tailwind v4 dengan fondasi PostgreSQL 16 lokal + Prisma 6.
Migrasi/seed, auth username, aktivasi atomik, profil DB read-only, rate limit, dashboard pemilik dan shell Admin tersedia.
Pembayaran/email/ekonomi belum diimplementasikan; Buy tetap simulasi.

## Sudah selesai

- [x] Landing page: Navbar, Hero, NewsSection, Leaderboard, ContactFooter
- [x] `/buy`: checkout 4 langkah simulasi + validasi alamat Indonesia
- [x] `/find`: input kode + Web NFC/QR + preview read-only dari DB, profil permanen, rate limit
- [x] `/login` dan `/register`: Better Auth username/password dan aktivasi atomik Prisma
- [x] Dokumen: `docs/rencana-implementasi.md`, `docs/keputusan.md`, `AGENTS.md`, `.env.example`
- [x] **0.6** `npm install` + verifikasi hijau (`lint`, `next typegen`, `tsc --noEmit`, `build`)
- [x] **0.2** Copy kode aktivasi: `buy-boneka.tsx` (4 titik), `shipping-form.tsx` (2 titik), `auth-form.tsx` (hint) → "kode aktivasi tercetak di dalam kemasan"
- [x] **0.3** Tombol Login: `navbar.tsx` (desktop + menu mobile, di samping Create Account) dan `hero.tsx` (Login + Create Account di bawah CTA utama)
- [x] **0.4** Mata uang: helper `formatRupiah` & `formatRupiahShort` di `src/lib/utils.ts`; leaderboard pakai `Rp 8,8 M`, preview Find & Buy pakai format penuh; `DESIGN.md` diselaraskan
- [x] **0.5** `README.md` ditulis ulang (bahasa Indonesia), paket di-rename `iscminigame` → `wonlandia` (`package.json` + `package-lock.json`)

## Sedang dikerjakan

- Tidak ada. Tahap 1 selesai; menunggu arahan pemilik proyek.

## Urutan Tahap 1 (diizinkan pemilik proyek)

1. **1.1 selesai** Setup DB + ORM + migrasi awal (`User`, `Session`, `Boneka`, `Dashboard`, `AssetTemplate`, `Asset`, `Order`, `AuditLog`), tabel pendukung Better Auth dan rate limit; seed dev.
2. **1.2 selesai** Auth nyata: register (username, email, password, kode aktivasi), login username+password, logout, proteksi `/dashboard`
3. **1.3 selesai** Aktivasi boneka sekali pakai (atomik, transaksi DB), scan NFC di halaman register, rate limit
4. **1.4 selesai** Find Yours dinamis: `GET /api/find/[code]`, rate limit per IP, ringkasan karakter/garasi/lemari/kantor/keluarga, scan QR
5. **1.5 selesai** Dashboard `/dashboard` (Server Component) + 6 tombol menu
6. **1.6–1.7 selesai** `/find/[code]` permanen; `Order` disiapkan untuk gateway, Buy ditandai simulasi

Berikutnya: uji manual perangkat NFC/QR dan review pemilik proyek. Jangan mulai Tahap 2 tanpa arahan.

Detail lengkap: `docs/rencana-implementasi.md` §5.

## Blocker

- **Angka ekonomi belum ada** (fee cerai, syarat WD) — lihat `docs/keputusan.md`, jangan dikarang. (Tahap 3)
- DB dan secret auth tersedia. Layanan pembayaran/email/storage di luar lingkup Tahap 1.
- Tidak ada blocker implementasi Tahap 1. NFC/QR perangkat fisik belum diuji; fallback manual tersedia.

## Verifikasi terakhir

| Perintah | Hasil |
| --- | --- |
| `npm install` | ✅ `node_modules` ada. Mengubah `package-lock.json` (12 baris `"peer": true` dihapus npm) → commit `9e6663a` |
| `npm run lint` | ✅ exit 0, tanpa error |
| `npx next typegen` | ✅ menghasilkan `.next/types` (`.next/` gitignored) |
| `npx tsc --noEmit` | ✅ exit 0 **setelah** `next typegen`. Tanpa typegen gagal: tipe global `LayoutProps<"/">` belum ada |
| `npm run build` | ✅ exit 0; route publik, auth API, dashboard/Admin, profil dinamis terkompilasi |
| `npm test` | ✅ 9 tes pada 3 file; termasuk transaksi serentak PostgreSQL, proteksi role, dan cleanup rate limit |
| `npx tsx scripts/smoke.ts` | ✅ HTTP nyata register/reuse, login/sesi/logout, role, dashboard, profil, Origin, 429 |

## Log sesi

### 22 Des 2026 — setup handoff

- Menambah `AGENTS.md` (sumber kebenaran aturan), `docs/rencana-implementasi.md`, `docs/keputusan.md`, `docs/progress.md`, `.env.example`.
- `CLAUDE.md` dijadikan peta file + styling, aturan dipindah ke `AGENTS.md`.
- Repo keluar dari detached HEAD ke branch `docs/handoff-protocol`.
- Commit: `2af3d5e` (env example), `c169269` (AGENTS.md + docs), `a23a996` (hash progress).

### 22 Des 2026 — cold-start test (model setelah switch)

- `npm install`, `npx next typegen`, `npm run lint` + `npx tsc --noEmit` hijau.
- Temuan: `tsc` butuh `next typegen` dulu di checkout bersih; `package-lock.json` berubah setelah `npm install`.
- Commit: `9e6663a` (lockfile), `232e1a9` (`docs/progress.md` + `AGENTS.md`).

### 22 Des 2026 — Tahap 0.2

- Copy kode aktivasi diperbaiki di 3 file; tidak ada lagi klaim "kode dikirim ke email".
- Verifikasi: `next typegen && tsc --noEmit` ✅, `npm run lint` ✅.
- Commit: `3ab16a1` (`fix: state activation code is printed in packaging, not emailed`).

### 22 Des 2026 — Tahap 0.3

- Tombol Login ditambah di navbar (desktop sm+ dan menu mobile) serta di hero (Login + Create Account).
- Verifikasi: `next typegen && tsc --noEmit` ✅, `npm run lint` ✅.
- Commit: `2c0d58f` (`feat: add login button to navbar and hero`).

### 22 Des 2026 — Tahap 0.4

- `formatRupiah` (penuh) + `formatRupiahShort` (ringkas: `Rp 8,8 M`) di `src/lib/utils.ts`.
- Leaderboard: `wealth` jadi number, tampil ringkas. Preview Find & Buy pakai helper; `rupiah()` lokal dihapus; `DESIGN.md` `$8,800M` → `Rp 8,8 M`.
- Verifikasi: `next typegen && tsc --noEmit` ✅, `npm run lint` ✅.
- Commit: `bfdd6f5` (`fix: unify currency to IDR with shared formatters`).

### 22 Des 2026 — Tahap 0.5 + build

- `README.md` ditulis ulang; paket di-rename `wonlandia`.
- Verifikasi: `next typegen && tsc --noEmit` ✅, `npm run lint` ✅, `npm run build` ✅.
- Commit: `docs: rewrite README for Wonlandia`, `chore: rename package to wonlandia`.
- **Tahap 0 selesai. Berhenti di sini sesuai keputusan pemilik proyek.**

### 22 Des 2026 — verifikasi independen Tahap 0

- Riwayat `a23a996..a4076fc` sesuai: 8 commit, terakhir `a4076fc`; working tree bersih sebelum verifikasi.
- `npx next typegen && npx tsc --noEmit`, `npm run lint`, dan `npm run build` semuanya exit 0.
- Review diff: tidak ada klaim kode aktivasi dikirim lewat email; Login tersedia di navbar desktop, menu mobile, dan hero; nominal UI memakai Rupiah dengan leaderboard `Rp 8,8 M`; `DESIGN.md` selaras; README berbahasa Indonesia dan nama paket `wonlandia`.
- Koreksi dokumentasi: nama paket lama di `AGENTS.md` dan helper Rupiah yang belum tercatat di peta `CLAUDE.md`.
- Gap prototipe yang tetap ditunda ke Tahap 1.2: form login masih memakai email, belum username + password sesuai keputusan target. Tidak ada implementasi DB/auth pada sesi ini.

### Tahap 1.1 — fondasi database

- `.env.local` diperiksa sebelum perubahan: localhost:5432/wonlandia, role postgres, schema public; gitignored.
- Keputusan stack/scope dikonfirmasi (`f4db98a`); Better Auth mendukung Next 16 menurut dokumentasi resmi dan peer dependency.
- Migrasi `20261222144657_foundation` berhasil diterapkan; seed Admin, Player, kode aktivasi, aset demo berhasil. Kredensial dev: `docs/development.md`.
- Instalasi Vitest terbaru konflik dengan tipe Node 20; Vitest 4 dipakai. npm 10 mengalami error internal; instalasi via npm 11 berhasil.
- Verifikasi 1.1: `next typegen && tsc --noEmit`, lint, build semuanya lulus; migrasi dan seed lulus.

### Tahap 1.2 — auth nyata

- Login username/password, sesi/logout Better Auth, role non-input, proxy Next 16 + pemeriksaan sesi server, redirect Admin/Player.
- Registrasi membuat akun, klaim kode, dashboard, audit secara atomik; endpoint signup bawaan tidak dipublikasikan.
- Smoke HTTP lokal: login Admin 200, sesi username `admin_dev`, logout 200; kompatibilitas Better Auth–Next 16 teruji.
- Vitest proteksi role/kepemilikan; Origin check dan rate limit DB pada registrasi/login.
- Verifikasi akhir: typegen + typecheck, lint, build, Vitest lulus. Dua peringatan lint navigasi diperbaiki menggunakan router Next.

### Tahap 1.3 — aktivasi dan NFC

- Endpoint validasi format/ketersediaan/kedaluwarsa, rate limit, tombol periksa kode, scan NFC register.
- Transaksi klaim kode bersyarat + unique owner memastikan satu boneka = satu akun; invalid/expired/duplikat menggagalkan seluruh transaksi.
- Vitest integrasi PostgreSQL: dua registrasi bersamaan hanya satu berhasil, tidak ada akun yatim, reuse ditolak, kode expired/unknown ditolak, role injection ditolak, akun duplikat tidak mengonsumsi kode.
- Verifikasi: typegen + typecheck, lint, build, 6 tes Vitest lulus. NFC fisik masih perlu perangkat Android kompatibel.

### Tahap 1.4 — Find Yours dinamis

- `SAMPLE_PROFILES` dihapus; `/api/find/[code]` mengambil DTO publik dari PostgreSQL tanpa email/role/session.
- Counter rate limit atomik DB; kebijakan IP/proxy didokumentasikan di `docs/development.md`.
- Ringkasan karakter, garasi, lemari, kantor, keluarga; tombol aksi disabled + ajakan login; valuasi null ditampilkan belum ditetapkan.
- Scan QR melalui BarcodeDetector/kamera, NFC dan input manual; browser tanpa dukungan QR mendapat petunjuk fallback.
- Verifikasi: typegen + typecheck, lint, build, 8 tes Vitest lulus (termasuk privasi DTO dan rate limit serentak).

### Tahap 1.5 — dashboard shell

- Dashboard Server Component dari sesi pemilik, ringkasan valuasi/karakter/rumah/kendaraan.
- Enam menu Garasi, Lemari, Kantor, Dompet, Keluarga, Toko menuju halaman placeholder terkunci; semuanya memeriksa sesi dan kepemilikan.
- Build pertama menemukan Navbar `usePathname` di route dinamis perlu Suspense; diperbaiki, build kedua hijau.
- Verifikasi akhir: typegen + typecheck, lint, build lulus; 8 tes Vitest lulus.

### Tahap 1.6 — halaman pendukung

- `/find/[code]` permanen dari DB, read-only dan memakai bucket rate limit yang sama dengan API; metadata profil, dashboard, admin.
- Loading, error, dan not-found berbahasa Indonesia. Navbar route dinamis dibungkus Suspense.
- Lint menemukan anchor lama Hero ke `/find`; CTA internal diperbaiki menjadi Next Link.
- Verifikasi akhir: typegen + typecheck, lint, build, 8 tes lulus. Smoke HTTP profil publik/API 200, kode tersedia 200, guest dashboard redirect 307 ke login.

### Tahap 1.7 — Order, copy Buy, handoff

- Order telah dimigrasikan pada 1.1; kontrak field/status dan batasan gateway dicatat di `docs/development.md`.
- Buy kini eksplisit simulasi; tidak mengklaim pesanan/email nyata. Kode aktivasi selalu dari kemasan; harga contoh lama tidak diubah.
- README, AGENTS, CLAUDE, env example, keputusan, dan panduan development diselaraskan dengan implementasi.
- Verifikasi akhir: typegen + typecheck, lint tanpa warning, build, 8 tes Vitest, smoke HTTP end-to-end lulus.
- Commit implementasi: `f4db98a` keputusan, `f68f486` 1.1, `b2b177c` 1.2, `71881a2` 1.3, `cf19053` 1.4, `ff213f6` 1.5, `a1b54c8` 1.6; commit 1.7 memuat entri ini.
- Berhenti di akhir 1.7. Tidak ada merge main, integrasi Midtrans/Resend/Storage, atau implementasi ekonomi.

### 22 Des 2026 — tindak lanjut verifikasi Tahap 1

- `RateLimit`: baris kedaluwarsa (>1 menit) dibersihkan saat window baru dimulai; tes integrasi ditambah (total 9 tes lulus).
- `.env.example`: `DIRECT_URL` dihapus karena tidak dipakai schema Prisma.
- Investigasi status `/find/[code]` tidak dikenal: dengan `cacheComponents`, `notFound()` saat request tetap HTTP 200 + `noindex` (perilaku yang didokumentasikan Next 16); refactor page di luar Suspense tidak mengubah status dan dikembalikan. Catatan ditambahkan di `docs/development.md`. `/api/find/[code]` tetap 404.
- Data pendukung form register belum diubah — menunggu keputusan field dari pemilik proyek.
- Verifikasi: `next typegen && tsc --noEmit` ✅, `npm run lint` ✅, `npm test` ✅ (9), `npm run build` ✅.
