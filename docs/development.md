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
