# UX Specification — Access QRIS

Versi 1.1 · 24 November 2026 · Acuan [PRD](PRD.md) dan [README](README.md).

## 1. UX objectives dan principles

Pengguna dapat melanjutkan QRIS pada order yang sama, memahami nominal dan masa berlaku, mengecek hasil yang belum pasti, lalu menemukan tiket demo. Visibilitas status, kontinuitas, feedback yang jujur, pencegahan bayar ulang dan pemulihan menjadi prinsip utama. Pengalaman memakai struktur aplikasi asli yang diamati; kelemahan akses ulang tidak ikut ditiru.

## 2. User context, persona dan journey

Persona Raka merupakan sintesis berbasis R2; konteksnya QRIS dan aplikasi pembayaran di ponsel yang sama. Persona, sumber serta batas generalisasinya ada di [ringkasan riset](.agents/skills/access-qris-ux/references/research.md).

| Tahap | Tujuan pengguna | Hambatan | Respons desain |
|---|---|---|---|
| Memesan | Mendapat perjalanan sesuai pilihan. | Salah rute, tanggal atau rincian. | Validasi dekat input dan ulasan. |
| Membuka QR | Mencocokkan tagihan dan waktu. | Tekanan waktu dan langkah manual. | Nominal, dua masa berlaku, simulator perpindahan/unduh. |
| Keluar dan kembali | Melanjutkan order aktif. | Akses QR sulit ditemukan. | Lanjutkan pembayaran pada kartu/detail; QR aktif tetap sama. |
| Verifikasi | Mengetahui hasil setelah pembayaran demo. | Jeda atau cek gagal. | Status verifying, retry dan panduan tanpa bayar ulang. |
| Menemukan tiket | Memastikan hasil pemesanan. | Tiket sulit dicari. | Akses tiket dari status sukses dan Tiket Saya. |

## 3. Information architecture dan sitemap

```text
Beranda
├── Kereta → Pencarian → Hasil jadwal
│   └── Checkout: Penumpang → Kursi → Layanan → Ulasan
│       └── Metode → Instruksi → QRIS
├── Tiket Saya
│   ├── Menunggu Pembayaran → Detail → QRIS / Perbarui QR demo
│   ├── Sedang Diverifikasi → Detail → Cek status
│   └── Riwayat → Detail / Tiket Digital
├── Promo (konteks contoh)
└── Akun contoh → Pusat Bantuan / Skenario uji
```

Navigasi bawah: Beranda, Kereta, Tiket Saya, Promo, Akun. Halaman transaksi memakai header kembali dan aksi bawah sesuai konteks. Bantuan dapat dibuka dari detail. Rute `payment/id` merupakan alias detail; QR memiliki rute `qris/id`. Unknown route atau ID menampilkan halaman pemulihan, bukan halaman kosong.

## 4. Page specifications

| ID / route | Tujuan dan informasi | Aksi utama | Hasil yang diharapkan |
|---|---|---|---|
| PAGE-01 `home` | Sapaan Raka, wallet contoh, layanan, banner QRIS dan order pending. | Cari perjalanan; lihat order; lanjutkan pembayaran. | Pengguna menemukan perjalanan atau order yang sudah ada. |
| PAGE-02 `train`, `search` | Jenis layanan, asal/tujuan, tanggal dan 1–4 penumpang. | Isi form, tukar stasiun, cari. | Nilai valid menuju hasil; invalid mempertahankan isian. |
| PAGE-03 `results` | Fixture jadwal, waktu, kelas, tarif; filter/sort dan strip tanggal. | Periksa detail, pilih perjalanan, ubah pencarian. | Memilih perjalanan dengan rincian yang jelas. |
| PAGE-04 `checkout/.../passengers` | Profil penumpang sintetis dan jumlah penumpang. | Pilih profil; lanjutkan. | Checkout tidak meminta NIK asli. |
| PAGE-05 `checkout/.../seat` | Kursi otomatis lokal atau kursi contoh antarkota. | Periksa/ubah kursi jika tersedia. | Kursi yang ditampilkan konsisten di ulasan. |
| PAGE-06 `checkout/.../services` | Layanan tambahan tidak tersedia pada skenario yang diamati. | Lanjutkan ke ulasan. | Batas layanan dijelaskan tanpa transaksi tambahan. |
| PAGE-07 `checkout/.../review` | Perjalanan, penumpang, kursi, nominal dan centang ulasan simulasi. | Periksa dan lanjut ke pembayaran. | Satu order dibuat atau order aktif terkait dibuka kembali. |
| PAGE-08 `method/id`, `instructions/id` | Metode QRIS contoh, instruksi dan nominal. | Buka QRIS. | Pengguna memahami pembayaran tetap demo. |
| PAGE-09 `qris/id` | QR DEMO, nominal, ID, masa QR dan order; expired notice bila perlu. | Simulator bayar/unduh atau periksa & perbarui. | QR aktif bisa diakses ulang; kode lama tidak dapat digunakan. |
| PAGE-10 `tickets`, `waiting` | Order pending/verifying, tiket/riwayat, filter jenis dan cari kode lokal. | Resume, detail, tiket, cari perjalanan. | Tidak perlu membuat booking baru untuk menemukan pembayaran. |
| PAGE-11 `detail/id` | ID, status, countdown pending, perjalanan, penumpang, harga dan bantuan. | Resume/check/tiket/pencarian baru sesuai state; cancel pending. | Aksi cocok dengan status saat ini. |
| PAGE-12 `ticket/id` | Tiket demo: perjalanan, kode booking sintetis, kursi dan label tidak berlaku. | Unduh contoh; kembali. | Tujuan akhir jelas tanpa klaim tiket nyata. |
| PAGE-13 `help`, `account`, `promos` | Panduan status, profil dan promo contoh. | FAQ, navigasi, skenario uji. | Kontrol pendukung menjelaskan cakupan. |

## 5. User flows

### Pemesanan dan validasi

Pencarian → isi nilai → validasi. Invalid: tampilkan pesan, fokus field pertama dan pertahankan data. Valid: hasil → checkout bertahap → centang ulasan simulasi → cari order aktif yang sama atau buat satu order → instruksi QRIS.

### Resume order

QRIS → kembali ke beranda → Tiket Saya → detail → Lanjutkan pembayaran. Jika QR masih aktif, identitas/waktu tetap. Jika QR expired, jelaskan kondisi dan tawarkan pemeriksaan/pembaruan demo. Jika order expired, jangan menampilkan QR bayar.

### Verifikasi dan tiket

Simulator → Simulasikan pembayaran → verifying → Cek status. Hasil belum diketahui: pertahankan status dan tampilkan retry. Sukses: paid → Tiket Digital. Selama verifying jangan tampilkan aksi membayar ulang.

## 6. Hirarki informasi dan wireframe konseptual

```text
DETAIL ORDER PENDING
Header dan kembali
Kode pesanan                  Jenis
Status menunggu pembayaran
Countdown dan batas order
Masa QR | Masa order           (label berbeda)
Penjelasan akses ulang
Rincian perjalanan / penumpang / harga
Bantuan / pembatalan
Aksi bawah: Lanjutkan pembayaran
```

Wireframe ini menunjukkan prioritas isi, bukan pixel layout. Nilai visual dan ukuran komponen mengikuti [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md).

## 7. Empty states dan error prevention

| Kondisi | Informasi | Pemulihan |
|---|---|---|
| Belum ada tiket | Belum Ada Tiket Tersimpan; tiket aktif akan ditampilkan di sini. | Cari perjalanan. |
| Tidak ada pembayaran tertunda | Jelaskan daftar pending kosong. | Kembali ke Tiket Saya. |
| Hasil pencarian kosong | Jelaskan fixture tidak sesuai pilihan. | Ubah tanggal/rute/jenis. |
| Kode tidak ditemukan | Kode tidak ditemukan pada pesanan contoh browser ini. | Koreksi/hapus input; tidak meminta booking asli. |
| QR expired, order aktif | Kode QRIS tidak aktif; order masih pending. | Periksa dan perbarui demo, atau kembali. |
| Order expired/cancelled | Order tidak dapat dibayar lagi. | Cari perjalanan baru. |
| Storage tidak tersedia | Data hanya bertahan selama halaman terbuka. | Tetap bisa menggunakan data dalam memori. |
| Gangguan cek status | Hasil belum dapat diperbarui. | Retry dan bantuan; tanpa bayar ulang. |

Konfirmasi diperlukan untuk pembatalan pending dan reset data demo. Label simulasi selalu terlihat. QR/tiket DEMO berbeda konteks dan tidak berlaku untuk transaksi/perjalanan.

## 8. Responsive dan accessibility experience

Mobile mengisi lebar; tablet/desktop tetap memakai panel maksimum 440px dengan navigasi mobile sesuai permintaan kesamaan aplikasi. Desktop memiliki label pratinjau di luar panel. Tidak mengambil sidebar kalender dari contoh tugas yang berbeda.

Form satu kolom, native select/date, fokus terlihat, label terkait input, target aksi utama nyaman disentuh dan ruang aman untuk footer tetap. Status menggunakan teks selain warna. Dialog mendukung keyboard/Escape dan memulihkan fokus. Timer tidak dibacakan tiap detik. Pengujian lintas browser, keyboard virtual dan aksesibilitas penuh tetap perlu dilakukan.

## 9. UX deliverables dan batas klaim

Dokumen ini memuat IA, journey, page spec, flow dan wireframe konseptual; source website merupakan prototipe interaktif. Skill riset, matriks kebutuhan, skenario evaluasi, sistem visual dan spesifikasi interaksi melengkapinya. Bukti browser terdahulu ada di QA; belum ada hasil usability test peserta atau persetujuan final website.
