# SM Sahabat Mebel — Katalog Furniture (Static HTML/CSS/JS)

Website katalog e-commerce furniture, dibangun dengan **HTML, CSS, dan JavaScript murni** (vanilla — tanpa framework/build tool), sehingga ringan, cepat, dan **langsung bisa di-deploy ke Vercel tanpa proses build**.

Tampilan dirancang meniru gaya situs referensi `mebel-delta.vercel.app` (tema warna coklat/krem furniture premium), lengkap dengan navbar, banner benefit, katalog dengan filter & sorting, grid produk dengan label promo, serta tombol WhatsApp & wishlist.

---

## ✨ Fitur

- **Navbar** — logo "SM Sahabat Mebel", search bar, menu navigasi, tombol Chat WhatsApp, menu mobile (hamburger).
- **Top strip** info benefit (Gratis Ongkir, Garansi 2 Tahun, dst).
- **Benefit bar** dengan 5 ikon (Gratis Ongkir, Garansi 2 Tahun, Material Premium, Konsultasi Gratis, Rating 4.9).
- **Katalog produk**:
  - Filter **Kategori**: Sofa, Kursi, Meja, Lemari, Rak, Kasur, Rak Sepatu.
  - Filter **Material**: Kayu, Microfiber, Fabric, Velvet, Marmer, MDF/HPL.
  - **Slider rentang harga** (maks Rp 100rb – Rp 20jt).
  - **Sorting**: Relevansi, Harga Terendah, Harga Tertinggi, Rating Tertinggi, Paling Populer.
  - Filter responsif: jadi drawer/panel slide-in di mobile.
- **Grid produk**, tiap card menampilkan:
  - Label **PROMO** / **BARU** / **HEMAT %**
  - Gambar produk (placeholder, mudah diganti)
  - Nama, kategori & material, rating, jumlah terjual
  - Harga normal (dicoret jika ada promo) & harga promo
  - Tombol **Chat WhatsApp** langsung ke nomor toko dengan pesan otomatis
  - Icon **Wishlist** (love/heart) yang bisa di-toggle
- **Promo banner** dengan **countdown timer** real-time (hari/jam/menit/detik).
- **Floating WhatsApp button** dengan animasi pulse.
- **Animasi**: hover scale pada gambar produk, fade-up saat scroll, transisi warna pada tombol & filter chip.
- **Responsif penuh**: mobile, tablet, desktop (mobile-first, breakpoint di 640px, 860px, 960px, 1180px).

---

## 🗂️ Struktur Folder

```
sahabat-mebel/
├── index.html              # Halaman utama (struktur lengkap semua section)
├── css/
│   └── style.css            # Semua styling (variabel warna, layout, animasi, responsif)
├── js/
│   └── main.js               # Logika filter, sorting, render produk, wishlist, countdown
├── data/
│   └── products.json         # Data produk awal (12 produk contoh, siap diganti/ditambah)
├── assets/
│   └── images/                # Folder untuk gambar produk asli (saat ini pakai placeholder online)
├── vercel.json               # Konfigurasi deploy Vercel (static site)
├── package.json             # Script opsional untuk menjalankan local server
├── .gitignore
└── README.md
```

> Catatan: Project ini **tidak menggunakan Next.js/React** karena permintaan akhir adalah HTML + CSS + JavaScript murni. Struktur folder tetap rapi dan modular (components dipisah secara logis via file CSS/JS), serta tetap 100% kompatibel untuk deploy ke Vercel sebagai static site. Jika nanti Anda ingin versi Next.js, struktur data JSON ini bisa langsung dipakai ulang sebagai data source komponen React.

---

## 🚀 Cara Install & Menjalankan di Lokal

### Opsi 1 — Langsung buka di browser (paling simpel)
1. Extract/clone folder project.
2. Buka file `index.html` langsung dengan double-click, atau klik kanan → **Open with Browser**.

> ⚠️ **Penting**: gambar dan tampilan CSS akan tetap muncul normal di mode ini. Namun **daftar produk akan memakai data cadangan bawaan** (12 produk contoh yang sudah ditanam langsung di `js/main.js`), bukan dari `data/products.json` — karena browser memblokir `fetch()` ke file lokal (`file://`) untuk alasan keamanan (CORS). Jika Anda mengedit `products.json` tapi perubahannya tidak muncul saat dibuka dengan cara double-click, ini sebabnya. Gunakan **Opsi 2** di bawah supaya `products.json` benar-benar terbaca.

### Opsi 2 — Menjalankan local server (disarankan, terutama saat mengedit `products.json`)

Pastikan [Node.js](https://nodejs.org/) sudah terinstall (cek dengan `node -v`).

```bash
# 1. Masuk ke folder project
cd sahabat-mebel

# 2. Install dependency (hanya untuk dev server, tidak ada framework)
npm install

# 3. Jalankan local server
npm run dev
```

Lalu buka browser ke `http://localhost:3000`.

### Opsi 3 — Pakai Python (alternatif tanpa Node.js)
```bash
cd sahabat-mebel
python3 -m http.server 3000
```
Buka `http://localhost:3000`.

---

## 🧩 Mengganti / Menambah Produk

Edit file `data/products.json`. Setiap produk berbentuk objek seperti ini:

```json
{
  "id": 13,
  "name": "Nama Produk Baru",
  "category": "Sofa",
  "material": "Velvet",
  "price": 5000000,
  "promoPrice": 3800000,
  "rating": 4.8,
  "sold": 50,
  "image": "URL_GAMBAR_PRODUK_ANDA.jpg",
  "label": "PROMO",
  "discountPercent": 24
}
```

- `category` harus salah satu dari: `Sofa`, `Kursi`, `Meja`, `Lemari`, `Rak`, `Kasur`, `Rak Sepatu`.
- `material` harus salah satu dari: `Kayu`, `Microfiber`, `Fabric`, `Velvet`, `Marmer`, `MDF/HPL`.
- `label` salah satu dari: `PROMO`, `BARU`, `HEMAT`.
- `promoPrice` boleh `null` jika produk tidak sedang promo.
- Untuk gambar asli, letakkan file di `assets/images/` lalu isi `image` dengan path relatif, contoh: `"assets/images/sofa-01.jpg"`.

Tidak perlu restart server — cukup refresh browser setelah menyimpan file JSON.

---

## ☁️ Cara Deploy ke Vercel

### Cara A — Lewat Vercel Dashboard (tanpa CLI, paling mudah)
1. Push folder project ini ke repository GitHub/GitLab/Bitbucket.
2. Buka [vercel.com](https://vercel.com) → **Add New... → Project**.
3. Import repository tersebut.
4. Di pengaturan project:
   - **Framework Preset**: pilih **Other** (karena ini static HTML, bukan Next.js).
   - **Build Command**: kosongkan (tidak perlu build).
   - **Output Directory**: kosongkan / biarkan default (root `.`).
5. Klik **Deploy**. Selesai — Vercel akan langsung menyajikan `index.html` sebagai halaman utama.

### Cara B — Lewat Vercel CLI
```bash
npm install -g vercel
cd sahabat-mebel
vercel
```
Ikuti instruksi di terminal (login, pilih scope, konfirmasi folder). Untuk deploy ke production:
```bash
vercel --prod
```

Karena project ini static (tanpa build step, tanpa dependency framework), proses deploy akan **selalu sukses tanpa error build**, selama struktur file (terutama `index.html` di root) tidak diubah.

---

## 🛠️ Tech Stack

| Bagian | Teknologi |
|---|---|
| Markup | HTML5 semantik |
| Styling | CSS3 murni (custom properties / CSS variables, Grid, Flexbox) |
| Interaktivitas | JavaScript (Vanilla JS, ES6+) |
| Font | Google Fonts — Poppins (heading) & Inter (body) |
| Data | JSON statis (`data/products.json`) |
| Hosting | Vercel (static hosting) |

---

## 📝 Catatan Pengembangan Lanjutan

- Untuk integrasi database (misal Supabase/Firebase) atau CMS, cukup ganti `fetch("data/products.json")` di `js/main.js` dengan endpoint API Anda — struktur data lain tetap sama.
- Search bar (desktop & mobile) sudah aktif — mengetik di salah satu otomatis menyaring produk berdasarkan nama/kategori dan men-scroll ke bagian katalog.
- Semua gambar produk memakai placeholder (`placehold.co`). Ganti URL di `products.json` dengan gambar asli produk Anda kapan saja.
