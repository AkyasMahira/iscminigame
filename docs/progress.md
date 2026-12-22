# Status Proyek — Wonlandia

Diperbarui: 22 Desember 2026
Branch kerja: `docs/handoff-protocol` (dibuat dari `e0727dd`; isinya sama dengan `main`)
Tahap aktif: **Tahap 0 — belum dimulai**

## Ringkas

Prototipe frontend statis Next.js 16 + React 19 + Tailwind v4. Lima route (`/`, `/buy`, `/find`, `/login`, `/register`).
Belum ada database, auth, API, session, pembayaran, atau email. Semua data hardcode di komponen.

## Sudah selesai

- [x] Landing page: Navbar, Hero, NewsSection, Leaderboard, ContactFooter
- [x] `/buy`: checkout 4 langkah simulasi + validasi alamat Indonesia
- [x] `/find`: input kode + Web NFC + preview read-only (data `SAMPLE_PROFILES`)
- [x] `/login` dan `/register`: form dengan validasi, tanpa backend
- [x] Dokumen: `docs/rencana-implementasi.md`, `docs/keputusan.md`, `AGENTS.md`

## Sedang dikerjakan

- (kosong)

## Berikutnya (urut, dari Tahap 0)

1. **0.2** Perbaiki copy "kode dikirim ke email" → "kode aktivasi tercetak di dalam kemasan"
   - `src/components/buy/buy-boneka.tsx` (4 tempat)
   - `src/components/buy/shipping-form.tsx` (label + pesan validasi email)
   - `src/components/auth/auth-form.tsx` (hint "kartu/email")
2. **0.3** Tambah tombol Login di Navbar (desktop + mobile) dan di Hero
3. **0.4** Seragamkan mata uang ke Rupiah (`leaderboard.tsx`, `profile-preview.tsx`, `DESIGN.md`)
4. **0.5** Rapikan `CLAUDE.md` (file map), tulis ulang `README.md`, rename `package.json` → `wonlandia`
5. **0.6** `npm install`, lalu `npm run lint` + `npx tsc --noEmit` harus hijau
6. Lanjut Tahap 1 (skema DB → auth → aktivasi → Find Yours dari API → dashboard shell)

Detail lengkap: `docs/rencana-implementasi.md` §5.

## Blocker

- **Angka ekonomi belum ada** (fee cerai, syarat WD) — lihat `docs/keputusan.md`, jangan dikarang.
- **Kredensial belum ada** (DB, auth secret, Resend, Midtrans, storage) — memblokir Tahap 1.2 ke atas.
- **`node_modules` belum ter-install** — lint & typecheck belum bisa dijalankan.

## Verifikasi terakhir

| Perintah | Hasil |
| --- | --- |
| `npm install` | belum dijalankan |
| `npm run lint` | belum dijalankan |
| `npx tsc --noEmit` | belum dijalankan |

## Log sesi

### 22 Des 2026 — setup handoff

- Menambah `AGENTS.md` (sumber kebenaran aturan), `docs/rencana-implementasi.md`, `docs/keputusan.md`, `docs/progress.md`, `.env.example`.
- `CLAUDE.md` dijadikan peta file + styling, aturan dipindah ke `AGENTS.md`.
- Repo keluar dari detached HEAD ke branch `docs/handoff-protocol`.
- Belum ada perubahan kode aplikasi.
- Commit: `2af3d5e` (env example), `c169269` (AGENTS.md + docs).
