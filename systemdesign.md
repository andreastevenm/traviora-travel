# System Design Document (SDD) - Traviora Travel Website

## 1. System Architecture
Sistem ini menggunakan arsitektur **Static Multi-page Website**. Tidak memerlukan backend database langsung untuk tahap awal (cocok untuk environment Antigravity/Gutenberg/HTML Builder). Interaksi pengguna difasilitasi melalui link eksternal (WhatsApp Web/App API) dan Form ke Email (via form handler pihak ketiga jika diperlukan).

## 2. Tech Stack
- **HTML5:** Struktur semantik (header, nav, main, section, footer).
- **CSS Framework:** **Tailwind CSS** (direkomendasikan via CDN untuk kecepatan rendering dan kemudahan sistem grid/spacing).
- **JavaScript:** Vanilla JS (hanya untuk *toggle* Mobile Menu Navigasi, *Accordion* FAQ, dan transisi sederhana).
- **Icons:** Phosphor Icons, Lucide, atau FontAwesome (SVG base untuk performa).
- **Fonts:** Google Fonts (Poppins & Inter).

## 3. Directory & File Structure
```text
/traviora-travel
│
├── index.html         (Home Page)
├── about.html         (About Us Page)
├── destinations.html  (Destinations Page)
├── packages.html      (Packages & Pricing Page)
├── contact.html       (Contact Page)
│
└── /assets
    ├── /css
    │   └── style.css  (Custom overrides, animasi CSS)
    ├── /js
    │   └── script.js  (Logika Navbar, interaksi UI)
    └── /images
        └── (Semua aset gambar, logo, hero image)
```

## 4. Layout & Grid System (Tailwind Base)
Untuk mengatasi masalah "terlalu ke tengah", kita akan mengkonfigurasi Container sebagai berikut:

- **Global Container:**
  Daripada menggunakan `max-w-7xl` (1280px), gunakan `max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20`. Ini akan memberikan ruang bernapas di sisi kiri-kanan namun membiarkan konten melebar secara elegan di layar besar.
- **Section Padding:**
  `py-16 md:py-24 lg:py-32` untuk memastikan *whitespace* vertikal yang premium.
- **Grid Systems:**
  - Mobile: `grid-cols-1`
  - Tablet: `grid-cols-2`
  - Desktop: `grid-cols-3` atau `grid-cols-4` (tergantung konten seperti kartu destinasi).

## 5. Integrasi WhatsApp (CTA Action)
Setiap tombol aksi (CTA) akan distruktur dengan tag anchor (`<a>`) HTML.
Format URL:
`https://api.whatsapp.com/send?phone=628XXXXXXXXXX&text=[Pesan_URL_Encoded]`

**Contoh Implementasi Code:**
```html
<a href="https://api.whatsapp.com/send?phone=6281234567890&text=Halo%20Traviora,%20saya%20tertarik%20dengan%20Paket%20Premium%20Bali" target="_blank" class="bg-[#2B6CB0] text-white px-8 py-4 rounded-xl font-poppins font-semibold hover:bg-blue-800 transition duration-300">
  Pesan Sekarang via WA
</a>
```

## 6. WordPress / Gutenberg Compatibility Rules
- **Hindari CSS Grid yang terlalu kompleks** (contoh: *overlap* aneh). Gunakan Flexbox atau Grid dasar yang direplikasi oleh *GenerateBlocks*.
- **Semua styling harus bersifat *modular***. Kartu (Cards) dibungkus dalam div (mirip "Container" block di WP).
- **Styling Buttons** harus konsisten di seluruh aplikasi agar mudah dijadikan Global Style di WordPress/Blocksy.
