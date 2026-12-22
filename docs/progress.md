# Status Proyek — Wonlandia

Diperbarui: 22 Desember 2026
Branch kerja: `docs/handoff-protocol`
Tahap aktif: **Tahap 0** — 0.6, 0.2, 0.3, 0.4 selesai; 0.5 belum

## Ringkas

Prototipe frontend statis Next.js 16 + React 19 + Tailwind v4. Lima route (`/`, `/buy`, `/find`, `/login`, `/register`).
Belum ada database, auth, API, session, pembayaran, atau email. Semua data hardcode di komponen.

## Sudah selesai

- [x] Landing page: Navbar, Hero, NewsSection, Leaderboard, ContactFooter
- [x] `/buy`: checkout 4 langkah simulasi + validasi alamat Indonesia
- [x] `/find`: input kode + Web NFC + preview read-only (data `SAMPLE_PROFILES`)
- [x] `/login` dan `/register`: form dengan validasi, tanpa backend
- [x] Dokumen: `docs/rencana-implementasi.md`, `docs/keputusan.md`, `AGENTS.md`, `.env.example`
- [x] **0.6** `npm install` + verifikasi hijau (`lint`, `next typegen`, `tsc --noEmit`); `node_modules` sudah ada
- [x] **0.2** Copy kode aktivasi: `buy-boneka.tsx` (4 titik), `shipping-form.tsx` (2 titik), `auth-form.tsx` (hint) → "kode aktivasi tercetak di dalam kemasan"
- [x] **0.3** Tombol Login: `navbar.tsx` (desktop + menu mobile, di samping Create Account) dan `hero.tsx` (Login + Create Account di bawah CTA utama)
- [x] **0.4** Mata uang: helper `formatRupiah` & `formatRupiahShort` di `src/lib/utils.ts`; leaderboard pakai `Rp 8,8 M`, preview Find & Buy pakai format penuh; `DESIGN.md` diselaraskan

## Sedang dikerjakan

- (kosong)

## Berikutnya (urut, sisa Tahap 0)

1. **0.5** Tulis ulang `README.md`, rename `package.json` → `wonlandia` (file map `CLAUDE.md` sudah beres)
2. `npm run build` sebagai verifikasi akhir tahap
3. **Berhenti di Tahap 0** (keputusan pemilik proyek: Tahap 1 ditunda)
4. Tahap 1 (skema DB → auth → aktivasi → Find Yours dari API → dashboard shell) — lihat `docs/rencana-implementasi.md` §5

## Blocker

- **Angka ekonomi belum ada** (fee cerai, syarat WD) — lihat `docs/keputusan.md`, jangan dikarang. (Tahap 3)
- **Kredensial layanan belum ada** (DB, auth secret, Resend, Midtrans, storage). Tahap 1.1 bisa mulai dengan Postgres lokal + secret buatan sendiri; Midtrans/Resend baru perlu di Tahap 1.2+/2.
- **Tahap 1 ditunda** oleh pemilik proyek.

## Verifikasi terakhir

| Perintah | Hasil |
| --- | --- |
| `npm install` | ✅ `node_modules` ada. Mengubah `package-lock.json` (12 baris `"peer": true` dihapus npm) → commit `9e6663a` |
| `npm run lint` | ✅ exit 0, tanpa error |
| `npx next typegen` | ✅ menghasilkan `.next/types` (`.next/` gitignored) |
| `npx tsc --noEmit` | ✅ exit 0 **setelah** `next typegen`. Tanpa typegen gagal: tipe global `LayoutProps<"/">` belum ada |
| `npm run build` | belum dijalankan |

## Log sesi

### 22 Des 2026 — setup handoff

- Menambah `AGENTS.md` (sumber kebenaran aturan), `docs/rencana-implementasi.md`, `docs/keputusan.md`, `docs/progress.md`, `.env.example`.
- `CLAUDE.md` dijadikan peta file + styling, aturan dipindah ke `AGENTS.md`.
- Repo keluar dari detached HEAD ke branch `docs/handoff-protocol`.
- Belum ada perubahan kode aplikasi.
- Commit: `2af3d5e` (env example), `c169269` (AGENTS.md + docs), `a23a996` (hash progress).

### 22 Des 2026 — cold-start test (model setelah switch)

- `npm install`, `npx next typegen`, `npm run lint` + `npx tsc --noEmit` hijau.
- Temuan: `tsc` butuh `next typegen` dulu di checkout bersih; `package-lock.json` berubah setelah `npm install`.
- Loop ditutup: commit `9e6663a` (lockfile), commit `232e1a9` (`docs/progress.md` + `AGENTS.md`).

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
- Commit: `fix: unify currency to IDR with shared formatters`.
