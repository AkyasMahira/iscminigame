# AGENTS.md — Wonlandia

Panduan kerja untuk agen AI di repo ini. **File ini sumber kebenaran aturan proyek.**
`CLAUDE.md` hanya memuat peta file dan catatan styling; `DESIGN.md` memuat spesifikasi visual.

## Produk

Wonlandia: situs + game web berbahasa Indonesia (maskot Suro & Boyo, gaya synthwave gelap).
Repo: `https://github.com/AkyasMahira/iscminigame.git` — nama paket `wonlandia`, nama produk **Wonlandia**.

## Status saat ini

Fondasi **Tahap 1**: PostgreSQL lokal + Prisma, Better Auth username/password,
aktivasi atomik, profil publik DB, dashboard shell. Checkout masih simulasi;
berita/leaderboard/partner masih hardcode. Belum ada ekonomi, pembayaran, atau email.

> **Sebelum menulis kode, baca `docs/progress.md`.** Di situ ada state terbaru, langkah berikutnya, dan blocker.

## Dokumen

| File | Isi |
| --- | --- |
| `docs/rencana-implementasi.md` | Gap analysis, arsitektur target, Tahap 0–4, kriteria selesai |
| `docs/progress.md` | State berjalan: selesai / berikutnya / blocker / hasil verifikasi |
| `docs/keputusan.md` | Keputusan produk + status (`OPEN` / `DEFAULT` / `CONFIRMED`) |
| `DESIGN.md` | Palet, tipografi, layout (visual) |
| `CLAUDE.md` | Peta file, arsitektur, catatan styling |

Dokumen perancangan asli (di luar repo): `~/Documents/Wonlandia Dokumen Perancangan Web App (Draft 1).md`.

## Perintah

- `npm run dev` — dev server (Turbopack)
- `npm run build` / `npm start` — build produksi / serve
- `npm run lint` — ESLint (flat config)
- `npx next typegen` — generate tipe Next ke `.next/` (gitignored). **Wajib dijalankan sebelum `tsc` di checkout bersih**; tanpa ini typecheck gagal karena tipe global `LayoutProps<"/">` belum ada.
- `npx tsc --noEmit` — typecheck (setelah `next typegen`). Urutan lengkap: `npx next typegen && npx tsc --noEmit`
- `npm run build` — build produksi; jalankan di akhir tahap
- `npm install` bisa mengubah `package-lock.json` (npm menghapus flag `"peer": true`); commit terpisah, jangan dicampur ke commit fitur
- `npm test` — Vitest (termasuk integrasi DB wonlandia lokal; jalankan migrasi dan seed dahulu).
- `npx prisma generate` / `npx prisma migrate deploy` / `npx prisma db seed` — setup DB lokal.

## Next.js 16

Versi ini punya breaking changes dibanding Next 13–15. Baca panduan di `node_modules/next/dist/docs/` sebelum menulis kode Next-specific.
`next.config.ts` mengaktifkan `cacheComponents` dan `partialPrefetching`; root layout memakai tipe global `LayoutProps<"/">`.

## Aturan wajib

1. **Kode aktivasi tidak pernah dikirim lewat email.** Kode tercetak di dalam kemasan boneka. Email hanya untuk konfirmasi pembayaran/transfer.
2. **Login = username + password.** Email hanya untuk notifikasi.
3. **Aktivasi sekali pakai dan atomik.** Satu boneka = satu akun. Register dimulai dari kode/NFC yang valid dan belum diaktifkan.
4. **Find Yours read-only untuk publik**, wajib rate limit per IP; tombol aksi nonaktif + ajakan login.
5. **Role ditegakkan di server**, bukan hanya UI: Guest / Player / Admin / Master Admin.
6. **Semua keputusan sensitif masuk audit log** (WD, cerai, perubahan aturan).
7. **UI copy bahasa Indonesia**, `<html lang="id">`.
8. **Jangan tambah file gambar.** Ikon ke `src/components/icons.tsx`, maskot ke `src/components/mascots.tsx` (SVG inline).
9. **Pakai token `@theme`** di `src/app/globals.css`. Jangan menambah raw hex baru.
10. **Reuse `ChamferBox`** untuk kontainer bertepi dan **`cn()`** untuk penggabung class. `cn()` bukan `tailwind-merge`.
11. **Navbar pakai `next/link`**; active state dari `usePathname`.
12. **Jangan commit secret.** Kredensial di `.env.local` (gitignored); daftar variabel di `.env.example`.

## Angka ekonomi

Fee cerai, syarat WD (masa tunggu, minimum, batas harian, biaya), dan harga aset **belum ditetapkan**.
Jangan mengarang angka. Kalau butuh, taruh konstanta di satu file konfigurasi dengan komentar
`// TODO: konfirmasi pemilik produk` dan catat di `docs/keputusan.md`.

## Alur kerja (handoff antar model/agen)

Model bisa berganti kapan saja, jadi state tidak boleh hanya hidup di percakapan.

**Awal sesi:**
1. Baca `docs/progress.md` → `docs/keputusan.md`.
2. Jalankan `npx next typegen && npx tsc --noEmit` dan `npm run lint`.
3. Ringkas 3 baris: di mana kita, apa berikutnya, apa yang memblokir. Kalau ringkasanmu salah, berhenti dan cek ulang dokumen.

**Selama bekerja:**
- Satu butir pekerjaan = satu commit kecil (conventional commit).
- Jangan biarkan repo dalam keadaan setengah jadi tanpa catatan.

**Akhir sesi:**
1. Update `docs/progress.md`: selesai, berikutnya, blocker, hasil verifikasi.
2. Commit + push.

## Jangan

- Melompat ke fitur ekonomi sebelum fondasi data + auth + role ada.
- Memperluas data hardcode (`SAMPLE_PROFILES`, `PLAYERS`, `NEWS`, `PARTNERS`) — semuanya akan diganti API/DB.
- Menganggap tombol `href="#"` sebagai fitur selesai.
- Menempel percakapan panjang sebagai konteks; tunjuk file, bukan ringkasan lisan.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
