# Product Requirements Document (PRD) - Traviora Travel Website

## 1. Project Overview
**Project Name:** Traviora Travel Multi-page Website Refamp
**Target Audience:** Market Indonesia (B2C Travelers & B2B Web Agency Portfolio)
**Objective:** Mengubah desain *single-page* menjadi *multi-page* (5 halaman) yang lebih premium, memiliki layout yang lebih lebar (tidak terlalu ke tengah), responsif di semua perangkat (Mobile, Tablet, Desktop), dan memiliki *Call-to-Action* (CTA) yang terintegrasi langsung ke WhatsApp dan Sosial Media.

## 2. Pages Structure (5 Halaman Utama)
1. **Home (`index.html`)**: Landing page utama yang menampilkan ringkasan layanan, destinasi unggulan, paket populer, dan social proof.
2. **Tentang Kami (`about.html`)**: Detail perusahaan, tim profesional, nilai jual unik (Why Choose Us), dan visi misi.
3. **Destinasi (`destinations.html`)**: Katalog lengkap destinasi (Domestik & Internasional) dengan grid layout.
4. **Paket Tour (`packages.html`)**: Daftar harga dan rincian paket (Essential, Premium, Luxury).
5. **Kontak (`contact.html`)**: Informasi kontak lengkap, jam operasional, Google Maps, dan form kontak.

## 3. Functional Requirements
- **WhatsApp Integration:** Semua tombol CTA utama ("Book Now", "Hubungi Kami", "Tanya Paket") harus diarahkan ke tautan `https://wa.me/628XXXXXXXXXX?text=Halo%20Traviora...` dengan pesan *pre-filled* yang sesuai konteks halaman.
- **Social Media Links:** Icon Instagram dan Facebook di Footer harus mengarah ke URL yang valid (menggunakan atribut `target="_blank"`).
- **Responsive Navigation:** Navbar harus menggunakan mode *hamburger menu* saat diakses melalui *Mobile* dan *Tablet*, serta menampilkan menu penuh pada *Desktop*.
- **Active States:** Menu navigasi harus menunjukkan halaman mana yang sedang aktif (Active Link Highlighting).

## 4. Design & UI/UX Requirements
- **Layout Lebar (Wider Layout):** Mengubah *max-width* container utama dari `1200px` menjadi `1440px` atau menggunakan margin persentase (`w-[90%]`) agar konten mengisi layar lebih luas dan tidak terlalu berkumpul di tengah.
- **Responsiveness:** Wajib menggunakan pendekatan *Mobile-First*. Harus mematuhi breakpoint: Mobile (<768px), Tablet (768px - 1024px), Desktop (>1024px).
- **Typography:**
  - Headings (H1-H6): **Poppins** (Bold, Clean, Modern).
  - Body Text: **Inter** (Highly readable).
- **Color Palette:**
  - Primary Background: `#FFFFFF` (White)
  - Text/Dark: `#111111` (Hampir Hitam)
  - Brand/Ocean Blue: `#2B6CB0`
  - Accent/Green: `#4F9D69`
  - Soft Background: `#F7F7F7` & `#F5F1EB`
- **Component Style:** Border-radius 12-16px, soft shadow, *whitespace* (padding/margin) yang lega (minimum 80-120px antar section pada desktop).

## 5. Success Metrics
- Desain tampak nyata dan siap pakai layaknya website *travel agency* berstandar internasional.
- User dengan mudah bisa melakukan *booking* via WhatsApp dengan 1 kali klik dari perangkat apa pun.
- Layout terlihat proporsional dan tidak "tercekik" di tengah pada layar monitor besar.
