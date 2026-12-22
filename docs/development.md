# Pengembangan lokal — Tahap 1

Hanya untuk development, bukan produksi.

## Database

PostgreSQL 16 via DBngin, localhost:5432, role `postgres`, trust lokal,
database `wonlandia`. Simpan URL Prisma dan secret auth di `.env.local` (gitignored).
Parameter `?schema=public` milik Prisma; jangan teruskan ke pg/psql.

```sh
npm install
npx prisma generate
npx prisma migrate deploy
npx prisma db seed
npm run dev
```

Prisma 6 digunakan karena didukung adapter Better Auth tanpa driver adapter tambahan.
Better Auth 1.7.31 menyatakan dukungan Next 16 pada dokumentasi resmi
https://www.better-auth.com/docs/integrations/next dan peer dependency.
Vitest 4 sesuai dengan `@types/node` 20 proyek; npm 11 dipakai saat instalasi
karena npm 10 mengalami error internal `edgesOut`.

## Seed

- Admin: `admin_dev` / `WonlandiaDev123!`
- Player: `demo_player` / `WonlandiaDev123!`
- Profil publik aktif: `WONL-DEMO-0001`
- Kode belum dipakai: `WONL-TEST-0001`, `WONL-TEST-0002`, `WONL-TEST-0003`

Seed idempoten: tidak mengganti password atau mengaktifkan ulang kode yang sudah terpakai.
Seed menolak database nonlokal dan `NODE_ENV=production`.
Valuasi aset demo belum ditetapkan (`null`), bukan harga ekonomi.

## Auth dan keamanan request

Login hanya username/password lewat Better Auth. Registrasi memakai `/api/register`,
bukan signup bawaan, supaya akun + klaim kode + dashboard + audit atomik dalam Prisma.
Hash password memakai `better-auth/crypto`; sesi dan cookie dikelola Better Auth.
Endpoint auth yang dipublikasikan hanya login username, get-session, dan logout.
Role tidak diterima dari input registrasi. Proxy hanya redirect optimistis;
halaman terlindungi selalu membaca sesi asli di server.

`BETTER_AUTH_URL` harus sama dengan origin aplikasi (lokal `http://localhost:3000`).
POST wajib Origin yang cocok. Rate limit memakai counter atomik PostgreSQL.
Tanpa `TRUST_PROXY=true`, request memakai bucket lokal bersama agar header IP
buatan client tidak dapat melewati batas. Untuk deployment di belakang reverse proxy,
aktifkan variabel itu hanya bila proxy menimpa `X-Real-IP` dengan IP koneksi asli.
Jangan mengekspos server origin langsung ketika mode tersebut aktif.
Baris `RateLimit` yang kedaluwarsa lebih dari satu menit dibersihkan oportunistik
saat window baru dimulai; tidak memerlukan cron terpisah.

Catatan Next 16 `cacheComponents`: halaman dinamis di-stream dari static shell.
`notFound()` yang terjadi saat request pada `/find/[code]` tetap berstatus HTTP 200
dengan UI not-found dan `noindex` (metadata halaman); API `/api/find/[code]` tetap
mengembalikan 404. Jika status 404 halaman wajib, pengecekan harus dilakukan di
`src/proxy.ts` sebelum streaming dimulai.

## Order (1.7)

Tabel `Order` sudah dimigrasikan: `userId` opsional, `amount` Decimal,
`currency` IDR, edisi, snapshot alamat `shipping`, status PENDING/PAID/CANCELLED/EXPIRED,
`providerRef` unik opsional, `paidAt`, dan timestamps.
Belum ada API pembuatan/pembayaran order atau gateway. UI Buy hanya simulasi,
tidak menulis Order, tidak mengirim email, dan tidak menghasilkan kode aktivasi.
Harga Rp 200.000 yang sudah ada tetap contoh UI, bukan harga transaksi final.
Kode aktivasi fisik tetap berasal dari kemasan, bukan Order/email.

## Verifikasi dan cara uji manual

```sh
npx next typegen && npx tsc --noEmit
npm run lint
npm run build
npm test
# Dengan npm run dev aktif di BETTER_AUTH_URL:
npx tsx scripts/smoke.ts
```

Vitest memakai DB lokal dengan data tes berprefix/acak dan membersihkannya.
Smoke membuat satu kode/akun sementara, menguji alur HTTP asli, lalu membersihkannya.
Smoke sengaja mencapai rate limit Find Yours: tunggu satu menit sebelum pencarian berikutnya.

1. Guest membuka `/dashboard` → diarahkan ke `/login`.
2. `/register`: masukkan username baru, email notifikasi, password (huruf+angka,
   minimal 8 karakter), konfirmasi, dan kode belum dipakai dari daftar seed.
   Periksa kode → buat akun → login. Dashboard menampilkan kota akun tersebut.
3. Registrasi akun kedua dengan kode yang sama → ditolak; kode hanya sekali pakai.
4. Login `demo_player` → dashboard berisi karakter/rumah/kendaraan seed;
   keenam menu membuka placeholder terkunci. `/admin` tidak memberi akses Player.
5. Login `admin_dev` → `/admin`. Logout → akses terlindungi kembali meminta login.
6. Guest mencari `WONL-DEMO-0001` di `/find` atau membuka
   `/find/WONL-DEMO-0001`: profil DB tanpa email, tombol aksi nonaktif, ajakan login.
   Kode salah/belum aktif tidak menampilkan profil. Lebih dari 30 request/menit
   pada bucket IP yang sama → API 429 (halaman permanen menampilkan pesan batas).
7. NFC: Chrome Android + tag NDEF teks kode atau URL `/find/WONL-...`.
   QR: browser yang mendukung BarcodeDetector, beri izin kamera, pindai QR berisi
   kode atau URL profil. Browser tanpa dukungan menampilkan petunjuk input manual.
   Kamera/NFC memerlukan secure context (HTTPS atau localhost).
8. `/buy`: checkout bertuliskan simulasi; akhir alur tidak mengklaim pengiriman
   email atau pembayaran nyata.

Uji perangkat NFC/kamera fisik belum dijalankan dalam sesi otomatis.
Tidak ada blocker implementasi Tahap 1; integrasi ekonomi/layanan eksternal
menunggu izin Tahap 2 dan keputusan harga/aturan dari pemilik proyek.
