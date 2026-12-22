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
