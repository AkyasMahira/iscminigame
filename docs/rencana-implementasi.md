# Wonlandia — Analisis Kesenjangan & Rencana Implementasi

**Versi:** 1.0 (Draft)
**Tanggal:** 21 Desember 2026
**Acuan:** *Wonlandia: Dokumen Perancangan Web App (Draft 1)* dan `DESIGN.md`
**Basis kode:** worktree `lucky-orchid`, commit terakhir `e0727dd`

> **Snapshot 21 Des 2026 (sebelum Tahap 0).** Status terkini, keputusan, dan langkah berikutnya ada di [`progress.md`](progress.md) dan [`keputusan.md`](keputusan.md).

---

## 1. Ringkasan Eksekutif

Proyek saat ini adalah **prototipe statis frontend** Next.js 16 (App Router) + React 19 + Tailwind CSS v4 + `@google/model-viewer`. Terdapat 5 route (`/`, `/buy`, `/find`, `/login`, `/register`) dengan 5 komponen section landing page. **Belum ada backend, database, autentikasi nyata, session, pembayaran, email, maupun panel admin.** Dependencies hanya `next`, `react`, `react-dom`, dan `@google/model-viewer`.

Dibanding dokumen perancangan, implementasi saat ini baru mencakup **kerangka Tahap 1 versi UI mockup**. Seluruh aturan bisnis (aktivasi sekali pakai, role & hak akses, ekonomi, WD, pernikahan/cerai, transfer kepemilikan) belum terimplementasi, dan beberapa copy justru bertentangan dengan aturan keamanan dokumen (kode aktivasi disebut dikirim lewat email, padahal harus tercetak di dalam kemasan).

**Kesimpulan:** perlu Tahap 0 (perbaikan copy, keputusan produk, kerapian proyek) sebelum membangun fondasi backend Tahap 1.

---

## 2. Kondisi Proyek Saat Ini

### 2.1 Struktur file

```
src/
  app/
    layout.tsx            root layout: font Orbitron & Plus Jakarta Sans, metadata, lang="id"
    page.tsx              Navbar → Hero, NewsSection, Leaderboard, ContactFooter
    buy/page.tsx          /buy  → components/buy/buy-boneka
    find/page.tsx         /find → components/find/find-boneka
    login/page.tsx        /login → components/auth/auth-form (mode login)
    register/page.tsx     /register → components/auth/auth-form (mode register)
    globals.css           token @theme, keyframes, utilitas (clip-chamfer, glass-nav, dll.)
  components/
    navbar.tsx            Navbar (client)
    hero.tsx              Hero + Skyline (client, play/pause animasi)
    news-section.tsx      NewsSection (client, carousel + ModelViewer wowon.glb)
    leaderboard.tsx       Leaderboard (client, data hardcode + search)
    contact-footer.tsx    CS WhatsApp + 16 partner hexagon + copyright
    chamfer-box.tsx       kontainer sudut terpotong
    mascots.tsx           Suro, Boyo, NewsReporter (SVG)
    icons.tsx             ikon SVG inline
    model-viewer.tsx      wrapper @google/model-viewer
    auth/auth-form.tsx    form Login & Create Account (simulasi, tanpa backend)
    buy/buy-boneka.tsx    checkout 4 langkah (simulasi)
    buy/boneka-box.tsx    kotak boneka CSS 3D + EDITIONS
    buy/shipping-form.tsx form alamat + validasi
    find/find-boneka.tsx  pencarian kode + NFC
    find/use-nfc.ts       hook Web NFC
    find/profile-preview.tsx  preview profil read only
    find/data.ts          SAMPLE_PROFILES hardcode, normalizeCode, CODE_RE, findProfile
  lib/utils.ts            cn()
public/models/wowon.glb   model 3D
```

### 2.2 Yang sudah sesuai dokumen

| Area | Kondisi |
| --- | --- |
| Navbar | Home, Buy Boneka, Find Your Boneka + tombol Create Account, active state `usePathname`, menu mobile |
| Hero | Maskot Suro & Boyo, skyline + grid synthwave, CTA ke `/buy` dan `/find`, kontrol jeda animasi |
| Wonlandia News | Carousel 3 berita, model 3D, maskot reporter, tombol Instagram & TikTok |
| Leaderboard | Tabel 10 pemain + search bar + badge diamond berwarna per peringkat |
| Footer | CS 1/CS 2 dengan tombol WhatsApp, 16 slot partner hexagon, copyright |
| Buy Boneka | Alur 4 langkah, pilihan edisi, metode QRIS/VA/E-Wallet, validasi alamat Indonesia |
| Find Yours | Input kode + Web NFC + tombol kode contoh + preview read only |
| Auth (permukaan) | Halaman Login & Create Account dengan validasi format dan strength meter |

### 2.3 Catatan teknis

- `node_modules` belum ter-install sehingga `npm run lint` dan `npx tsc --noEmit` belum dapat dijalankan.
- `CLAUDE.md` merujuk `AGENTS.md` yang tidak ada; file map belum mencantumkan `login/`, `register/`, `auth/`, `boneka-box.tsx`.
- `README.md` masih default create-next-app (menyebut font Geist).
- `package.json` name masih `iscminigame`.
- Tidak ada pemakaian `localStorage`, cookie, `fetch`, atau API route di seluruh `src/`.

---

## 3. Analisis Kesenjangan (Gap Analysis)

Legenda status: **Sesuai** · **Sebagian** · **Belum ada** · **Bertentangan**

### 3.1 Ketidaksesuaian konten & aturan bisnis

| # | Dokumen | Implementasi sekarang | Status | Dampak |
| --- | --- | --- | --- | --- |
| 1 | Kode aktivasi TIDAK dikirim lewat email; tercetak di dalam kemasan (§3.2.4, §7.1) | Copy di `buy-boneka.tsx` (4 tempat) dan `shipping-form.tsx` (2 tempat) menyebut "kode boneka dikirim ke email"; label email "tujuan kode boneka"; hint `auth-form.tsx` "Ada di kartu/email pembelianmu" | Bertentangan | Aturan keamanan inti salah |
| 2 | Login pakai username + password (§3.4) | Login pakai email + password; tidak ada field username | Bertentangan | Perlu ubah skema & form |
| 3 | Create Account ± 4 field: username, password, email, data pendukung (§3.4) | Hanya email, password, konfirmasi, kode | Sebagian | — |
| 4 | Create Account dimulai dari scan NFC / kode valid & belum diaktifkan (§3.4, Alur A) | Register tidak memverifikasi kode ke DB, tidak menandai terpakai, tidak ada NFC di halaman register | Belum ada | Aktivasi belum nyata |
| 5 | Find Yours: total valuasi, karakter, ringkasan garasi, lemari, kantor, keluarga (§3.3) | Hanya level, peringkat, kekayaan, daftar aset datar. Tidak ada karakter/kantor/keluarga; jenis aset `kantor` tidak ada di tipe `Asset` | Sebagian | — |
| 6 | Scan NFC atau QR (§3.3) | Hanya NFC + input manual, tanpa QR | Sebagian | — |
| 7 | Find Yours: tombol aksi nonaktif untuk read only (§3.3) | Tidak ada tombol aksi sama sekali (hanya catatan teks) | Belum ada | Perlu keputusan desain |
| 8 | Pembayaran menampilkan kode bayar; email konfirmasi setelah sukses (§3.2.3–4) | Klik "Bayar" langsung lompat ke layar sukses; tanpa kode bayar, status menunggu, email | Belum ada | — |
| 9 | Halaman awal punya tombol Login dan Create Account (§3.4) | Navbar hanya Create Account; Login hanya lewat link di halaman register | Sebagian | — |
| 10 | Leaderboard dihitung otomatis dari valuasi aset (§4.2) | Data `PLAYERS` hardcode di `leaderboard.tsx` | Belum ada | — |
| 11 | Logo sponsor (~16) masing-masing menuju link sponsor (§3.1.4) | 16 nama teks dummy, tidak bisa diklik, tanpa logo | Sebagian | — |
| 12 | Link tambahan di section berita (§3.1.2, §9 belum final) | Tombol sosmed `href="#"` kosong | Belum ada | — |
| 13 | Konsistensi mata uang | Buy & Find pakai Rp; Leaderboard & DESIGN.md pakai $ (`$8,800M`) | Bertentangan | Perlu keputusan |
| 14 | Buy Boneka: boneka 3D bisa diputar + ada suara (§3.2.1) | Kotak CSS 3D berputar berisi SVG maskot, tanpa suara, 2 edisi | Sebagian | — |
| 15 | Hero: background Wonlandia 3D bergerak (§3.1.1) | Skyline SVG + grid CSS 2D | Sebagian | Bisa diterima jika disepakati |
| 16 | Harga contoh `$200K` | `Rp 200.000` | Perlu konfirmasi | — |

### 3.2 Fitur yang belum ada sama sekali

| Modul | Dokumen | Status |
| --- | --- | --- |
| Autentikasi & sesi nyata | §3.4, §4.1, §7.4 | Belum ada |
| Role & hak akses (Guest/Player/Admin/Master Admin) | §2 matriks hak akses | Belum ada |
| Aktivasi boneka (sekali pakai atomik) | §3.4, §4.1, Alur A | Belum ada |
| Transfer kepemilikan | §3.4, §4.1 | Belum ada |
| Dashboard pemain & 6 menu (Garage, Lemari, Office, Wallet, Family, Shop dalam) | §3.5 | Belum ada |
| Preloved | §3.6, §4.2 | Belum ada |
| Saham virtual | §3.6 | Belum ada |
| Top up & WD + verifikasi admin | §3.2, §3.5, §4.2, Alur C | Belum ada |
| Panel Admin & Master Admin | §3.7 | Belum ada |
| Pernikahan, anak, cerai | §4.3, Alur D | Belum ada |
| Backend & database (12 entitas §6) | §6 | Belum ada |
| Payment gateway & email transaksional | §3.2, §7.3 | Belum ada |
| Rate limit Find Yours, OTP WD/transfer, audit log, backup | §7.4, §7.3 | Belum ada |
| Manajemen konten (berita, sponsor, leaderboard) | §3.7 | Belum ada |

### 3.3 Matriks hak akses target (ringkasan §2)

| Fitur | Guest | Player | Admin | Master Admin |
| --- | --- | --- | --- | --- |
| Lihat landing, berita, peringkat, sponsor | Ya | Ya | Ya | Ya |
| Beli boneka (Shop luar) | Ya | Ya | Tidak | Tidak |
| Find Yours (scan, read only) | Ya | Ya | Ya | Ya |
| Buat akun via aktivasi boneka | Ya | Tidak | Tidak | Tidak |
| Kelola dashboard sendiri | Tidak | Ya | Tidak | Tidak |
| Shop dalam, preloved, saham virtual | Tidak | Ya | Tidak | Tidak |
| Top up, ajukan WD | Tidak | Ya | Tidak | Tidak |
| Verifikasi WD, putuskan cerai | Tidak | Tidak | Ya | Ya |
| Setujui WD bernilai besar | Tidak | Tidak | Tidak | Ya |
| Kelola berita & sponsor | Tidak | Tidak | Ya | Ya |
| Atur fee/harga/aturan, kelola akun Admin | Tidak | Tidak | Tidak | Ya |

---

## 4. Arsitektur Target

### 4.1 Stack yang diusulkan

| Lapisan | Usulan | Alasan |
| --- | --- | --- |
| Framework | Next.js 16 App Router (tetap) | Sudah dipakai; Server Components + Server Actions/Route Handlers cukup |
| Database | PostgreSQL (Supabase atau Neon) | Relasional, cocok untuk transaksi saldo & kepemilikan |
| ORM | Prisma atau Drizzle | Migrasi + type-safe; pilih salah satu di Tahap 0 |
| Auth | Better Auth (plugin username + role) atau Auth.js Credentials | Session cookie httpOnly, hash password (argon2/bcrypt) |
| Validasi | Zod | Validasi bersama di form & server |
| Email | Resend | Email konfirmasi pembayaran & transfer |
| Payment | Midtrans Snap atau Xendit | Mendukung QRIS, VA, e-wallet Indonesia + webhook |
| Storage | Supabase Storage / S3 | Foto berita, logo sponsor, model 3D |
| 3D | `@google/model-viewer` (sudah ada) | Model glb untuk hero/produk |
| Testing | Vitest untuk aturan bisnis | Syarat WD, umur akun, aktivasi sekali pakai |

### 4.2 Struktur route target

```
/                      landing (publik, konten dari DB)
/buy                   Shop luar: produk, form, pembayaran, status
/find                  Find Yours (read only, rate limited)
/find/[code]           (opsional) URL permanen hasil scan QR/NFC
/login                 login username + password
/register              aktivasi: scan NFC / kode → form akun
/dashboard             ringkasan pemain (wajib login, role PLAYER)
/dashboard/garage
/dashboard/lemari
/dashboard/office
/dashboard/wallet      saldo, top up, ajukan WD
/dashboard/family      pasangan, anak, ajukan menikah/cerai
/dashboard/shop        Shop dalam + Preloved
/dashboard/saham       saham virtual
/admin                 ringkasan admin
/admin/wd              antrean WD
/admin/cerai           antrean perkara cerai
/admin/transaksi       pemantauan transaksi mencurigakan
/admin/konten          berita, sponsor, leaderboard
/admin/pengaturan      khusus Master Admin: fee, harga, aturan, akun Admin
/admin/audit           audit log (Master Admin)
```

### 4.3 Struktur data target (dari §6)

| Entitas | Field pokok |
| --- | --- |
| `User` | id, username (unik), email (unik), passwordHash, role (GUEST/PLAYER/ADMIN/MASTER_ADMIN), createdAt, status |
| `Boneka` | id, kodeAktivasi (unik, sekali pakai), nfcUid (unik), status (INACTIVE/ACTIVE), ownerId, activationExpiresAt |
| `BonekaOwnershipHistory` | id, bonekaId, dariUserId, keUserId, tanggal |
| `Dashboard` | id, ownerIds (1 atau 2 akun jika menikah), saldo, totalValuasi |
| `AssetTemplate` | id, jenis (kendaraan/pakaian/rumah/aksesoris/kantor), nama, hargaShop, nilaiDasar, aset3dUrl |
| `Asset` | id, templateId, jenis, nilai, dashboardId, asal (SHOP/PRELOLVED), acquiredAt |
| `Transaction` | id, jenis (SHOP_BUY/PRELOLVED_SELL/TOPUP/WD/SAHAM/MARRIAGE_FEE/DIVORCE_FEE), pembeliId, penjualId, harga, status, tanggal |
| `WithdrawalRequest` | id, userId, jumlah, status (PENDING/APPROVED/REJECTED), reviewedById, catatan, tanggal, otpVerifiedAt |
| `Marriage` | id, userAId, userBId, tanggal, status (ACTIVE/DIVORCED) |
| `DivorceCase` | id, marriageId, pemohonId, fee, putusanHarta, putusanAnak, adminId, tanggal |
| `Child` | id, bonekaId, parentDashboardId, status (FOLLOW_PARENT/OWN_ACCOUNT) |
| `News` / `Sponsor` | konten landing page (judul, tag, ringkasan, gambar, url, urutan) |
| `AuditLog` | id, aktorId, aksi, entitas, entitasId, metadata, createdAt |
| `Order` | id, bonekaId, buyer data, alamat, metode bayar, kodeBayar, status, emailSentAt |
| `Session` | dikelola library auth |

### 4.4 Keamanan & operasional (dari §7.4)

- Password di-hash (argon2/bcrypt), session cookie `httpOnly` + `secure` + `sameSite`, pembatasan percobaan login.
- Kode aktivasi & transfer: sekali pakai, ada masa berlaku, konfirmasi dua pihak; aktivasi ditandai atomik dalam transaksi DB.
- Rate limit Find Yours per IP (mencegah penebakan kode).
- OTP (email) untuk WD dan transfer kepemilikan.
- Pemisahan Admin vs Master Admin di lapisan server (bukan hanya UI), semua keputusan tercatat di audit log.
- Backup database terjadwal; log akses admin.
- Kepatuhan: sebelum WD dibuka publik → KYC, S&K, konsultasi hukum (§7.5).

---

## 5. Rencana Implementasi Bertahap

### Tahap 0 — Keputusan & perbaikan cepat (estimasi ½–1 hari)

**Tujuan:** menyelaraskan copy dengan dokumen, menyepakati keputusan terbuka, merapikan proyek.

| # | Pekerjaan | File terdampak |
| --- | --- | --- |
| 0.1 | Putuskan: login username vs email, mata uang (Rp vs $), payment gateway, format kode aktivasi | — |
| 0.2 | Hapus semua copy "kode dikirim ke email" → "kode aktivasi tercetak di dalam kemasan"; perbaiki label email & hint register | `buy-boneka.tsx`, `shipping-form.tsx`, `auth-form.tsx` |
| 0.3 | Tambah tombol Login di Navbar (desktop + mobile); tambah tombol Login & Create Account di area awal/hero | `navbar.tsx`, `hero.tsx` |
| 0.4 | Samakan format mata uang di seluruh UI | `leaderboard.tsx`, `profile-preview.tsx`, `DESIGN.md` |
| 0.5 | Update `CLAUDE.md` (file map, hapus rujukan `AGENTS.md`), tulis ulang `README.md`, rename `package.json` | `CLAUDE.md`, `README.md`, `package.json` |
| 0.6 | `npm install`, pastikan `npm run lint` dan `npx tsc --noEmit` hijau | — |

**Kriteria selesai:** tidak ada lagi copy yang bertentangan dengan §3.2.4; lint & typecheck hijau; keputusan terbuka terdokumentasi.

### Tahap 1 — Inti: auth, aktivasi, Find Yours dinamis, dashboard dasar (estimasi 1–2 minggu)

**Tujuan:** alur A dan B berjalan end-to-end dengan data nyata.

| # | Pekerjaan | Detail |
| --- | --- | --- |
| 1.1 | Setup DB + ORM + migrasi awal | Skema: `User`, `Session`, `Boneka`, `Dashboard`, `AssetTemplate`, `Asset`, `Order`, `AuditLog`. Seed admin, kode aktivasi contoh, akun demo |
| 1.2 | Auth nyata | Register (username, email, password, data pendukung, kode aktivasi), login username+password, logout, middleware proteksi `/dashboard`, redirect sesuai role |
| 1.3 | Aktivasi boneka | Endpoint validasi kode (valid, belum terpakai, belum kedaluwarsa); tandai terpakai atomik dalam transaksi DB; satu boneka = satu akun; dukung scan NFC di halaman register; rate limit |
| 1.4 | Find Yours dinamis | `GET /api/find/[code]` (read only) ganti `SAMPLE_PROFILES`; rate limit per IP; tambah ringkasan karakter, garasi, lemari, kantor, keluarga; tambah scan QR; area tombol aksi nonaktif + ajakan login |
| 1.5 | Dashboard shell | `/dashboard` (Server Component): total valuasi, karakter, rumah, kendaraan, 6 tombol menu menuju halaman masing-masing (boleh placeholder terkunci); hanya pemilik yang bisa mengelola |
| 1.6 | Halaman pendukung | `/find/[code]` permanen; penanganan error/loading; metadata halaman |
| 1.7 | Order & copy Buy | Perbaiki narasi kode di kemasan; tabel `Order` disiapkan untuk gateway di Tahap 2 |

**Kriteria selesai:** pengunjung bisa scan kode → buat akun → login → melihat dashboard; Find Yours menampilkan data dari DB tanpa login; kode tidak bisa dipakai dua kali; rate limit aktif; lint & typecheck hijau; unit test aktivasi sekali pakai lulus.

### Tahap 2 — Ekonomi (estimasi 1–2 minggu)

**Tujuan:** dashboard pemain berfungsi penuh dengan saldo dan aset.

| # | Pekerjaan | Detail |
| --- | --- | --- |
| 2.1 | Katalog & aset | `AssetTemplate` + harga; `Asset` lengkap (jenis, nilai, asal, tanggal beli, pemilik dashboard) |
| 2.2 | Shop dalam | Beli aset dengan saldo; kurangi saldo atomik; catat transaksi; validasi kepemilikan |
| 2.3 | Garage, Lemari, Office | Daftar kendaraan & nilai; pakaian/aksesoris karakter; aset kantor + penghasilan berkala (cron/tick) |
| 2.4 | Wallet | Saldo, riwayat transaksi; halaman top up & ajukan WD (pengajuan masuk Tahap 2, verifikasi di Tahap 3) |
| 2.5 | Top up | Integrasi payment gateway (Snap + webhook), status transaksi, kredit saldo idempoten |
| 2.6 | Leaderboard dinamis | Agregat valuasi aset dari DB; search di server; format mata uang konsisten; cache revalidate |
| 2.7 | Konten dari DB | Berita, sponsor (16 logo + link), link sosmed dari DB/setting; ganti hardcode `NEWS`, `PARTNERS`, `PLAYERS`; halaman kelola konten minimal untuk Admin |
| 2.8 | Buy Boneka lengkap | Integrasi payment gateway, tampilan kode bayar/status menunggu, email konfirmasi (tanpa kode aktivasi); boneka 3D + suara bila disepakati |

**Kriteria selesai:** pemain bisa top up (sandbox) → saldo bertambah → beli aset → lihat di Garage/Lemari → naik di leaderboard; berita & sponsor dikelola dari DB; email konfirmasi terkirim.

### Tahap 3 — Preloved, saham virtual, WD, panel admin (estimasi 2–3 minggu)

**Tujuan:** alur C berjalan dan seluruh antrean admin tersedia.

| # | Pekerjaan | Detail |
| --- | --- | --- |
| 3.1 | Preloved | Listing aset pemain, pembelian dengan saldo, pencatatan asal aset & tanggal untuk syarat WD |
| 3.2 | Saham virtual | Simulasi harga, portofolio, order beli/jual dengan saldo; disclaimer "permainan" |
| 3.3 | WD | Pengajuan → pemeriksaan otomatis (masa tunggu, asal aset Preloved, batas harian/minimum, fee) → antrean admin (`PENDING → APPROVED/REJECTED` + alasan + admin pemutus); OTP sebelum WD; aturan WD besar khusus Master Admin |
| 3.4 | Panel Admin | `/admin`: antrean WD, antrean cerai, pemantauan transaksi mencurigakan (flag pola), kelola berita/sponsor/leaderboard |
| 3.5 | Master Admin | `/admin/pengaturan`: fee, harga, aturan sistem, manajemen akun Admin |
| 3.6 | Audit log & backup | Catat semua keputusan & aksi sensitif; backup DB terjadwal |
| 3.7 | Kepatuhan | Draf S&K, disclaimer, checklist KYC sebelum WD publik |

**Kriteria selesai:** pemain bisa jual aset Preloved → ajukan WD → admin setujui/tolak dengan alasan → saldo/status tercatat; semua keputusan ada di audit log; hak Admin vs Master Admin ditegakkan di server.

### Tahap 4 — Keluarga & transfer kepemilikan (estimasi 2 minggu)

**Tujuan:** alur D dan transfer dashboard berjalan.

| # | Pekerjaan | Detail |
| --- | --- | --- |
| 4.1 | Menikah | Ajukan → cek umur akun keduanya ≥ 2 tahun → konfirmasi dua pihak → dashboard digabung (dua owner) |
| 4.2 | Anak | Tebus boneka baru → masuk dashboard orang tua → status ikut orang tua / akun sendiri |
| 4.3 | Cerai | Ajukan + bayar fee → antrean admin → putusan pembagian harta & nasib anak → dashboard dipisah |
| 4.4 | Transfer kepemilikan | Pemilik lama mulai (OTP + konfirmasi), pemilik baru terima & konfirmasi, seluruh dashboard & riwayat pindah; kode sekali pakai + masa berlaku |
| 4.5 | Notifikasi email | Konfirmasi transfer, keputusan cerai, perubahan status |

**Kriteria selesai:** pasangan menikah dengan dashboard gabungan; cerai diputus admin dan dashboard terpisah sesuai putusan; transfer kepemilikan memindahkan seluruh dashboard dengan konfirmasi dua pihak.

### Ringkasan timeline

| Tahap | Estimasi | Fokus |
| --- | --- | --- |
| Tahap 0 | ½–1 hari | Keputusan, copy, kerapian |
| Tahap 1 | 1–2 minggu | Auth, aktivasi, Find Yours, dashboard |
| Tahap 2 | 1–2 minggu | Ekonomi, Shop, Wallet, leaderboard, konten |
| Tahap 3 | 2–3 minggu | Preloved, saham, WD, panel admin |
| Tahap 4 | 2 minggu | Menikah, anak, cerai, transfer |

Total perkiraan: **6–9 minggu** pengerjaan bertahap.

---

## 6. Verification & Definition of Done

- `npm run lint` dan `npx tsc --noEmit` hijau setiap akhir tahap.
- Uji manual alur utama dokumen §5: Alur A (beli → aktivasi), Alur B (Find Yours read only), Alur C (jual aset → WD), Alur D (menikah → cerai).
- Unit test logika aturan bisnis: aktivasi sekali pakai, syarat umur menikah, syarat WD (masa tunggu, asal aset, batas, fee), perhitungan valuasi leaderboard.
- Update `CLAUDE.md` file map dan README di setiap penambahan modul.

---

## 7. Keputusan yang Perlu Dikonfirmasi Sebelum Mulai

| # | Keputusan | Rekomendasi |
| --- | --- | --- |
| 1 | Login: username + password atau tetap email? | Ikuti dokumen: username; email untuk notifikasi |
| 2 | Mata uang tampilan: Rp di semua tempat atau $? | Rp konsisten; ubah leaderboard & DESIGN.md |
| 3 | Stack backend: Postgres + Prisma/Drizzle + Better Auth + Midtrans + Resend? | Setuju kecuali ada preferensi lain |
| 4 | Payment gateway: Midtrans vs Xendit? | Pilih satu, mulai dari sandbox |
| 5 | Urutan mulai: Tahap 0 + Tahap 1 dulu? | Ya, sebelum menyentuh ekonomi |
| 6 | Syarat WD pasti (masa tunggu, batas harian, minimum, biaya) dan fee pengadilan | Perlu diisi sebelum Tahap 3 |
| 7 | Asal aset anak saat dashboard orang tua dipisah | Perlu diisi sebelum Tahap 4 |
| 8 | Tujuan tombol link tambahan di section berita | Perlu diisi sebelum Tahap 2 |
| 9 | Kapan role CS/Moderator ditambahkan | Nanti saat volume pengguna besar |
| 10 | Apakah tampilan 16:9 diterapkan di ponsel | Perlu diisi saat Tahap 1 |

---

*Dokumen ini disusun dari pembacaan kode aktual proyek dan dokumen perancangan Draft 1. Status fitur dapat berubah setelah implementasi tiap tahap.*
