---
version: alpha
name: "Access QRIS"
description: "Aplikasi perjalanan dengan kontinuitas pembayaran dan tiket digital yang jelas."
colors:
  primary: "#1657EF"
  primary-hover: "#1046CB"
  purple: "#6930DF"
  magenta: "#B91DDB"
  ink: "#15151A"
  muted: "#74747D"
  background: "#ECEEF5"
  surface: "#FFFFFF"
  line: "#E4E4E9"
  lavender: "#F0EBFB"
  orange: "#FF7A00"
  success: "#257B42"
  warning: "#C85723"
  danger: "#BE1748"
typography:
  display:
    fontFamily: "Access, Segoe UI, sans-serif"
  sans:
    fontFamily: "Access, Segoe UI, sans-serif"
  mono:
    fontFamily: "Consolas, monospace"
rounded:
  DEFAULT: "10px"
  sm: "9px"
  lg: "20px"
spacing:
  section-gap: "2rem"
  page-max: "440px"
components:
  button: {}
  card: {}
  dialog: {}
  field: {}
  badge: {}
  route: {}
---

## Overview
### Creative North Star
Rekonstruksi tampilan Access by KAI yang diamati langsung melalui HP pada 23 November 2026. Pengguna secara eksplisit meminta UI mendekati aplikasi asli. Header ungu-magenta, ilustrasi stasiun, ikon layanan bulat, kartu tiket putih dan tombol biru menggantikan dashboard desktop awal.

Register product. Audience Indonesia; bahasa id-ID; jadwal WIB; IDR. Mode simulasi selalu terlihat. Layout berbentuk aplikasi mobile, maksimal 440px, dengan navigasi bawah lima item. Pada desktop, panel dipusatkan tanpa mengubah hirarki layar mobile. Tidak menyalin identitas, saldo, NIK, QR atau kode booking dari HP.

Signature mengikuti aplikasi asli: header bergradasi, kartu perjalanan bertingkat dan timeline dua stasiun. Ilustrasi/ikon adalah rekonstruksi SVG; bukan klaim reproduksi aset resmi secara piksel sempurna. Bahasa UI diseragamkan ke Indonesia, alih-alih meniru campuran EN/ID yang diamati.

Token ownership Model B: `dist/styles.css :root` adalah sumber runtime. Frontmatter mencerminkan warna dan font; komponen mengonsumsi CSS variables. `verify.mjs` memeriksa drift. Perubahan sistem disetujui melalui permintaan revisi UI identik dalam percakapan ini.

## Colors
Primary biru untuk tombol seperti aplikasi asli. Purple/magenta untuk konteks perjalanan dan beranda; orange untuk batas waktu. Countdown detail memakai gradasi cyan-biru-ungu. Kartu putih, garis abu, teks gelap. Status selalu disertai kata/ikon. Forced colors mengikuti platform.

## Typography
Nunito Sans variabel disimpan lokal sebagai font Access (`assets/nunito-variable.woff2`) dengan lisensi OFL. Dipilih untuk mendekati bentuk huruf bulat pada referensi; font asli aplikasi belum diverifikasi. Body 16px/1.45, judul 18–25px, informasi transaksi 14–16px, metadata 12–13px. Tombol utama 16px; waktu memakai angka tabular. Font dipreload untuk mengurangi layout shift.

## Layout
Panel maksimum 440px, lebar penuh pada ponsel. Scroll dokumen alami, tidak ada scroll layar bersarang. Padding utama 18px; jarak antarkelompok 20–24px. Navigasi bawah lima item pada semua ukuran; rute transaksi memakai aksi tetap di bawah dengan ruang konten yang sesuai. Header putih sticky; header pemesanan gradasi. Breakpoint desktop 800px; penyesuaian padat 380px. Pada desktop, label konteks prototipe berada di luar panel aplikasi.

## Elevation & Depth
Wallet menumpuk pada hero. Lembar putih bersudut bulat masuk ke header gradasi. Kartu memakai border ringan, tidak ada bayangan berat selain modal. Sticky actions memiliki pemisah dan bayangan ringan. Countdown mempunyai tempat tetap.

## Shapes
Kartu 14–20px, field stasiun 15px, tombol 9px. Ikon layanan lingkaran berwarna. Chip kelas pink, status warna dengan teks. Modal 22px. Timeline stasiun memakai garis putus-putus dan titik yang didukung label.

## Components
### Shared owners
`header`, `view/frame`, `tripCard`, `pendingCard`, `nativeField`, `button`, `dualTime`, `countdownPanel`, `openDialog`, dan `notify` dalam app.js adalah owner lintas layar. Icons ada di icons.mjs; state uang/waktu/QR terpusat di domain.mjs.

### Interaction states
Hover, focus-visible, pressed, disabled dan busy tersedia. Spinner menandai pemeriksaan terbatas; tidak mengklaim progres server. Dialog memakai native showModal, fokus kembali, Escape dan latar inert. Toast satu region; informasi penting tetap inline. Empty menggunakan ilustrasi clipboard yang direkonstruksi dari gaya layar referensi.

### Navigation and forms
Beranda, Kereta, Tiket Saya, Promo, Akun memakai satu bottom nav. Form search memakai select/date native; popup OS dan format tanggal platform diterima. Label tetap terkait field dan validation dimiliki aplikasi. Data penumpang hanya profil contoh; checkbox ringkasan merupakan pemeriksaan simulasi, bukan kontrak tiket asli.

### Payment and recovery
Tombol Lanjutkan pembayaran ditambahkan pada kartu serta fixed action detail. QR aktif memakai kode yang sama ketika dibuka kembali. QR kedaluwarsa dan pesanan aktif mendapat label berbeda dari pesanan kedaluwarsa. Kedua deadline ditampilkan terpisah. Perbarui QRIS hanya simulasi usulan, memerlukan pemeriksaan server pada integrasi nyata.

### Iconography and imagery
SVG garis konsisten. Ilustrasi stasiun, kereta, clipboard dan penanda KAI adalah rekonstruksi vektor untuk prototipe. Tidak menggunakan screenshot pribadi sebagai background. Semua ilustrasi memiliki geometri tetap.

### Motion and content
Perubahan warna 150ms dan spinner saja; reduced motion mematikan animasi. Konten Indonesia ringkas, menyebut tindakan konkret. Status menunggu, verifikasi dan tiket aktif dipisahkan. Saldo, data, QR serta tiket selalu ditandai simulasi.

## Do's and Don'ts
- Do: pertahankan susunan native pada pencarian, tahapan booking, QRIS dan tiket.
- Do: tampilkan dua batas waktu dan akses pembayaran pada pesanan yang sama.
- Don't: menyalin identitas atau QR transaksi asli dari pengujian HP.
- Don't: meniru hilangnya tombol QRIS, metadata tidak konsisten, atau lonjakan countdown yang diamati.
