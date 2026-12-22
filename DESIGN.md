# 🎨 WONLANDIA - Design System & UI Specification

Dokumen ini berisi panduan desain visual, tipografi, palet warna, komponen antarmuka (UI), serta struktur tata letak (*layout*) untuk website **WONLANDIA** berdasarkan referensi desain yang diberikan.

---

## 1. Konsep & Tema Visual
* **Tema Utama:** *Cyber-Playful / Retro-Futuristic Synthwave* yang dipadukan dengan maskot 3D yang menggemaskan (*Suro & Boyo*).
* **Atmosfer:** Gelap (*Dark Mode*), neon bercahaya (*glowing*), garis-garis geometris tajam (*chamfered/angled corners*), dan elemen retro seperti *grid perspective* dan matahari *synthwave*.

---

## 2. Palet Warna (Color Palette)

### Background & Surface
* **Primary Background:** `#0A0B1E` (Biru malam sangat gelap / *Deep Space Navy*)
* **Secondary / Card Surface:** `#131633` (Biru gelap keunguan untuk kontainer/kartu)
* **Input / Inner Surface:** `#0D0F26` (Untuk kolom pencarian dan kotak input)
* **Grid & Horizon Line:** `#2A1B54` dengan aksen neon `#00F0FF` & `#FF2A85`

### Brand & Neon Accents
* **Neon Cyan (Primary Accent):** `#00F0FF` (Digunakan untuk *border*, garis pemisah, dan *glow* utama)
* **Neon Magenta / Pink (Secondary Accent):** `#FF2A85` (Digunakan untuk tombol CTA utama, *badge* "TERBARU", dan aksen gradien)
* **Cyber Purple:** `#9D4EDD` (Digunakan untuk efek *ambient glow* dan bayangan kartu berita)
* **Gold / Wealth Yellow:** `#FFD166` (Digunakan untuk peringkat 1, teks nominal kekayaan `Rp 8,8 M`, dan indikator menu aktif)
* **Warm Orange (Action Accent):** `#FF6B6B` / `#FF8E53` (Tombol pencarian dan tombol WhatsApp CS)

### Text Colors
* **Primary Text:** `#FFFFFF` (Putih bersih untuk judul dan teks utama)
* **Secondary Text:** `#A0A8C8` (Abu-abu kebiruan untuk deskripsi, *handle* username, dan metadata)
* **Muted Text:** `#5C6488` (Untuk *placeholder* input dan *copyright*)

---

## 3. Tipografi (Typography)

### Font Families
1. **Display / Headings (Futuristic / Sci-Fi):**
   * *Rekomendasi Font:* `Orbitron`, `Syncopate`, atau `Chakra Petch` (Bold/ExtraBold).
   * *Karakteristik:* Huruf kapital semua (*ALL CAPS*), lebar, sudut tegas, dilengkapi efek `text-shadow: 0 0 15px rgba(0, 240, 255, 0.6)`.
2. **Body / UI Text (Clean Sans-Serif):**
   * *Rekomendasi Font:* `Plus Jakarta Sans`, `Inter`, atau `Space Grotesk` (Regular, Medium, SemiBold).
   * *Karakteristik:* Mudah dibaca di atas latar belakang gelap untuk paragraf berita dan informasi daftar.

### Hierarki Teks
* **Hero Title (`WONLANDIA`):** `48px - 64px`, Bold, All-Caps, Neon White/Cyan Glow.
* **Section Title (`WONLANDIA NEWS`, `THE RICHEST IN WONLANDIA`):** `28px - 36px`, Bold, All-Caps, Letter-spacing `2px`.
* **Card Title (`HARI JADI KOTA SURABAYA`):** `18px - 20px`, Bold, All-Caps.
* **Body Text:** `14px`, Regular, Line-height `1.6`.
* **Caption / Eyebrow (`// SELAMAT DATANG DI`):** `11px - 12px`, SemiBold, All-Caps, Letter-spacing `3px`.

---

## 4. Gaya Bentuk & Komponen UI (UI Components)

### A. Cyber-Box / Chamfered Containers
* Semua kontainer utama (Kartu Berita, Tabel Leaderboard, Kotak CS) menggunakan sudut terpotong miring (*chamfered corners* menggunakan `clip-path: polygon(...)`) atau *border* tipis `1px solid` dengan gradasi warna Cyan ke Magenta.

### B. Buttons (Tombol)
1. **Primary CTA (`BUY BONEKA`):**
   * *Fill:* Gradasi Magenta ke Ungu (`linear-gradient(90deg, #FF2A85, #B5179E)`).
   * *Text:* Putih, Bold, All-Caps.
   * *Shape:* Sudut sedikit terpotong / *rounded* kecil (`4px`).
2. **Secondary / Ghost CTA (`FIND YOUR BONEKA`, `CREATE ACCOUNT`):**
   * *Fill:* Transparan / Gelap semi-transparan (`rgba(0, 240, 255, 0.05)`).
   * *Border:* `1px solid #00F0FF` dengan efek *outer glow* tipis.
   * *Text:* `#00F0FF` atau Putih.
3. **Icon Action Button (Search & WhatsApp):**
   * Kotak persegi kecil dengan gradasi Oranye-Pink (`#FF5E62` ke `#FF9966`) dan ikon putih di tengah.

### C. Badges & Avatars
* **Diamond Rank Badge:** Bingkai berbentuk belah ketupat (*rotated square* `45deg`) dengan *border* warna berbeda tiap peringkat (Rank 1: Emas, Rank 2: Cyan, Rank 3: Magenta, Rank 4+: Ungu).
* **Hexagon Partner Logo:** Bingkai berbentuk segi enam (*hexagon*) berwarna biru gelap (`#131633`) dengan *border* tipis untuk menampilkan logo sponsor/partner di bagian *footer*.

---

## 5. Struktur Layout Per Bagian (Page Sections)

### 1. Navigation Bar (Header)
* **Layout:** *Flexbox* horizontal, transparan dengan *backdrop-blur*.
* **Kiri:** Logo ikon segitiga neon + teks `WONLANDIA`.
* **Tengah:** Menu navigasi (`HOME`, `BUY BONEKA`, `FIND YOUR BONEKA`). Item aktif memiliki garis bawah (*underline*) berwarna kuning/emas.
* **Kanan:** Tombol `CREATE ACCOUNT` dengan ikon profil dan *border* Cyan.

### 2. Hero Section
* **Latar Belakang:** Langit malam berbintang, siluet gedung kota futuristik dengan garis tepi neon, lantai *synthwave grid* perspektif, dan matahari retro gradasi oranye-pink di tengah.
* **Konten Tengah:**
  * *Eyebrow text:* `// SELAMAT DATANG DI`
  * *Judul Utama:* `WONLANDIA`
  * *Sub-judul:* Deskripsi singkat 2-3 baris rata tengah.
  * *CTA Group:* Dua tombol berdampingan (`BUY BONEKA` dan `FIND YOUR BONEKA`).
  * *Visual Utama:* Karakter maskot 3D Suro (hijau) & Boyo (biru dengan pita merah muda) melompat ceria di depan matahari retro.
* **Elemen Floating:** Indikator `SCROLL` di kiri bawah, indikator halaman di tengah bawah, dan tombol kontrol `|| JEDA ANIMASI` di kanan bawah.

### 3. Wonlandia News Section
* **Layout:** 2 Kolom asimetris di bawah judul bagian `WONLANDIA NEWS`.
* **Kolom Kiri (Maskot Reporter):** Ilustrasi 3D Suro mengenakan rompi jurnalis, memegang mikrofon bertuliskan "NEWS" dan buku catatan. Di bawahnya terdapat 2 tombol ikon sosial media (Instagram & TikTok) berbingkai Cyan.
* **Kolom Kanan (News Carousel):**
  * Kartu utama dengan efek tumpukan kartu ungu di sisi kiri dan kanan.
  * Tombol panah navigasi (`<` dan `>`) di kedua sisi.
  * Isi kartu: *Tag* `TERBARU`, judul berita, area gambar berbingkai garis putus-putus (`[Foto berita]`), ringkasan teks, serta indikator paginasi (`1 / 3`) di bagian bawah.

### 4. Leaderboard Section (`THE RICHEST IN WONLANDIA`)
* **Kontainer:** Kotak lebar berbingkai gradasi Cyan-Magenta dengan *custom scrollbar* di sisi kanan.
* **Header Tabel:** Label `// PERINGKAT / BONEKA` di kiri dan `KEKAYAAN` di kanan.
* **Baris Data (List Item):**
  * Nomor urut (1, 2, 3, 4...) dengan warna senada peringkat.
  * Avatar inisial dalam bingkai *Diamond* (belah ketupat).
  * Nama pengguna (Bold Putih) dan `@username` (Abu-abu kecil).
  * Nominal kekayaan rata kanan dengan font futuristik berwarna kuning emas (contoh: `Rp 8,8 M`).
* **Search Bar (Bagian Bawah Kontainer):** Input teks gelap dengan *placeholder* `Cari username...` dan tombol pencarian oranye-pink di sisi kanan.

### 5. Customer Service & Footer Section
* **Kotak Bantuan CS:**
  * Kontainer terpusat berbingkai neon dengan judul `Butuh bantuan? Hubungi CS`.
  * 2 baris kontak (`CS 1` dan `CS 2`), masing-masing berisi kotak teks `[Nomor WhatsApp]` dan tombol ikon WhatsApp berwarna oranye-pink.
* **Support By (Partner Grid):**
  * Judul `SUPPORT BY` rata tengah.
  * Grid 2 baris (masing-masing 8 kolom = 16 slot) berbentuk *Hexagon* untuk logo mitra.
* **Copyright:** Teks kecil di bagian paling bawah: `© 2025 WONLANDIA. All rights reserved.`

---

## 6. Efek & Interaktivitas (Micro-interactions)
* **Glow & Hover:** Tombol dan kartu interaktif meningkatkan intensitas `box-shadow` (efek neon menyala) saat di-*hover*.
* **Parallax / Floating:** Karakter maskot 3D dan elemen dekoratif (seperti pesawat UFO kecil di dekat judul dan mobil terbang di sisi kanan) memiliki animasi mengambang (*floating*) halus yang dapat dihentikan melalui tombol `JEDA ANIMASI`.