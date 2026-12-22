# Keputusan Produk & Teknis — Wonlandia

Catatan keputusan supaya setiap model/agen tidak mengulang perdebatan yang sama.
Status: **OPEN** (belum diputuskan) · **DEFAULT** (dipakai sementara, boleh diubah) · **CONFIRMED** (final).

Terakhir diperbarui: 22 Desember 2026

## Keputusan teknis

| # | Keputusan | Default yang dipakai | Status | Catatan |
| --- | --- | --- | --- | --- |
| 1 | Login | username + password (email untuk notifikasi) | CONFIRMED | Keputusan pemilik proyek, Tahap 1 |
| 2 | Mata uang tampilan | Rupiah (Rp) di seluruh UI | CONFIRMED | Leaderboard ringkas `Rp 8,8 M` (disetujui pemilik proyek); helper `formatRupiah` & `formatRupiahShort` di `src/lib/utils.ts` |
| 3 | Database + ORM | PostgreSQL 16 lokal via DBngin + Prisma | CONFIRMED | localhost:5432, database wonlandia, role postgres, trust lokal; URL di .env.local telah diperiksa |
| 4 | Auth | Better Auth (plugin username + field role) | CONFIRMED | Dokumentasi resmi /docs/integrations/next dan peer dependency 1.7.31 mendukung Next 16; berhenti dan lapor jika integrasi bermasalah |
| 5 | Payment gateway | Midtrans Snap (mulai sandbox) | DEFAULT | Alternatif: Xendit |
| 6 | Email transaksional | Resend | DEFAULT | Hanya konfirmasi pembayaran/transfer |
| 7 | Storage aset | Supabase Storage | DEFAULT | Foto berita, logo sponsor, model 3D |
| 8 | Validasi | Zod (form + server) | DEFAULT | — |
| 9 | Testing | Vitest untuk aturan bisnis | CONFIRMED | Aktivasi sekali pakai, validasi kode, proteksi role |
| 10 | Format kode aktivasi | WONL-XXXX-XXXX | CONFIRMED | Huruf kapital A–Z dan digit 0–9; sekali pakai, tercetak dalam kemasan |
| 11 | Seed development | Admin + kode aktivasi dan profil demo | CONFIRMED | Kredensial dev didokumentasikan; tidak untuk produksi |
| 12 | Rate limit Find Yours | Counter atomik tabel PostgreSQL | CONFIRMED | Per IP proxy terpercaya; lokal bucket bersama. Find 30/menit, aktivasi/register 10/menit, auth 20/menit; angka teknis bukan ekonomi |
| 13 | Lingkup sesi | Tahap 1.1–1.7 saja | CONFIRMED | Berhenti sebelum ekonomi; tanpa integrasi Midtrans/Resend/Storage |

## Angka ekonomi — BELUM ADA, JANGAN DIKARANG

Dokumen perancangan tidak menyebutkan angka pasti. Ini harus dijawab pemilik produk sebelum Tahap 3.

| # | Parameter | Nilai | Status | Dibutuhkan untuk |
| --- | --- | --- | --- | --- |
| E1 | Fee cerai | — | OPEN | Tahap 4 |
| E2 | Syarat umur akun untuk menikah | 2 tahun (dari dokumen) | CONFIRMED | Tahap 4 |
| E3 | Masa tunggu WD | — | OPEN | Tahap 3 |
| E4 | Minimum WD | — | OPEN | Tahap 3 |
| E5 | Batas WD harian | — | OPEN | Tahap 3 |
| E6 | Biaya/fee WD | — | OPEN | Tahap 3 |
| E7 | Ambang "WD besar" yang butuh Master Admin | — | OPEN | Tahap 3 |
| E8 | Harga boneka & aset | Rp 200.000 (contoh di UI) | DEFAULT | Tahap 2 |

## Keputusan konten & UX

| # | Keputusan | Default | Status | Catatan |
| --- | --- | --- | --- | --- |
| C1 | Asal aset anak saat dashboard orang tua dipisah | — | OPEN | Tahap 4 |
| C2 | Tujuan link tambahan di section berita | akun sosmed resmi | OPEN | Tahap 2 |
| C3 | Tampilan 16:9 di ponsel | belum diputuskan | OPEN | Tahap 1 |
| C4 | Boneka 3D + suara di halaman Buy | model glb yang ada | OPEN | Tahap 2 |
| C5 | Role CS/Moderator | belum ada | OPEN | Setelah volume pengguna naik |
| C6 | Hero background 3D bergerak | skyline SVG 2D (sekarang) | DEFAULT | Bisa diterima bila disepakati |

## Kredensial yang dibutuhkan

DB lokal dan secret auth tersedia di `.env.local` worktree Tahap 1 (gitignored).
Kredensial layanan Tahap 2 belum dibutuhkan pada lingkup ini.

- [x] `DATABASE_URL` (Postgres lokal; `?schema=public` hanya untuk Prisma, buang sebelum memakai pg/psql)
- [x] `BETTER_AUTH_SECRET` / secret auth
- [ ] `RESEND_API_KEY` + alamat pengirim
- [ ] `MIDTRANS_SERVER_KEY` + `MIDTRANS_CLIENT_KEY` (sandbox)
- [ ] `SUPABASE_URL` + service role key

Cara mengubah status: edit tabel di atas, ganti `OPEN` → `DEFAULT`/`CONFIRMED`, lalu commit.
