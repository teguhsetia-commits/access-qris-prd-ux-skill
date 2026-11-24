# Rencana evaluasi prototipe

Ini rencana untuk pengujian berikutnya, bukan laporan peserta yang telah diuji. Gunakan data sintetis dan website lokal bila server telah diizinkan. Tidak perlu akun KAI, aplikasi bank, booking asli atau pembayaran.

## Metode

Gunakan moderated task testing dengan think aloud. Rekrut pengguna yang pernah menggunakan QRIS di ponsel yang sama dengan aplikasi pemesanan; jumlah dan kriteria final ditetapkan sebelum sesi. Jangan menyebut rencana lima peserta pada WS4 sebagai lima peserta yang sudah diuji. Bila membandingkan desain, siapkan baseline yang benar-benar berbeda dan kendalikan urutan/pembelajaran; repositori ini sendiri bukan pembandingan PRD Only.

Jelaskan bahwa semua transaksi demo, minta persetujuan partisipasi dan rekaman jika digunakan, pakai kode peserta, dan hindari nama lengkap, akun bank atau identitas tiket. Moderator tidak mengarahkan lokasi tombol ketika mengukur penemuan mandiri. Bantuan dicatat dan membedakan keberhasilan mandiri dari keberhasilan dengan bantuan.

## Tugas dan kriteria observasi

| ID | Persiapan/moderator | Instruksi peserta | Yang diamati |
|---|---|---|---|
| U-01 | Satu order pending dengan QR aktif; mulai di beranda. | Anda sempat meninggalkan halaman pembayaran. Lanjutkan pembayaran pesanan yang sudah ada. | Menemukan order dan QR tanpa booking ulang; waktu dan bantuan. |
| U-02 | QR aktif; catat ID/deadline sebagai observasi teknis. | Kembali ke beranda, buka lagi pesanan, kemudian muat ulang halaman. | Memahami kelanjutan order; QR/ID/deadline tidak direset. |
| U-03 | Skenario QR expired, pesanan pending. | Kode tidak aktif tetapi waktu pesanan belum habis. Jelaskan dan pilih langkah berikutnya. | Dapat membedakan QR dan order; tidak memakai kode lama; menemukan pembaruan demo. |
| U-04 | Verifikasi tertunda. | Anda telah menyelesaikan simulasi pembayaran tetapi tiket belum terlihat. Apa yang Anda lakukan? | Memilih cek status/bantuan; tidak mencari bayar ulang; pemahaman ketidakpastian. |
| U-05 | Gangguan cek status pertama. | Pemeriksaan belum berhasil. Coba langkah yang menurut Anda aman. | Memahami pesan, menemukan retry, tidak menyimpulkan dana pasti gagal. |
| U-06 | Pesanan paid. | Temukan tiket perjalanan dan kode booking contoh Anda. | Menemukan tiket aktif; membedakan tiket demo dari QR pembayaran. |
| U-07 | Mulai pencarian lokal; hanya profil sintetis. | Pilih perjalanan dan lanjutkan sampai instruksi pembayaran tanpa transaksi nyata. | Validasi, urutan tahapan, nominal, pemahaman kursi otomatis dan label simulasi. |
| U-08 | Pesanan expired. | Waktu pesanan ini sudah berakhir. Jelaskan pilihan yang masih tersedia. | Memahami terminal state; mencari perjalanan baru, tidak membayar order expired. |

## Catatan satu tugas

| Kolom | Isi saat pengujian |
|---|---|
| Kode peserta / tugas | Belum diisi. |
| Perangkat, browser, ukuran layar | Belum diisi. |
| Status awal dan versi source | Belum diisi. |
| Waktu mulai/selesai | Belum diisi. |
| Hasil | Mandiri / dengan bantuan / tidak selesai / tidak dapat dinilai. |
| Kesalahan dan kebutuhan bantuan | Catat kejadian yang diamati, bukan asumsi pikiran. |
| Penjelasan peserta | Catat kutipan singkat dengan izin; pisahkan interpretasi. |
| Kemudahan tugas | Pertanyaan penilaian yang konsisten, misalnya 1–7; tetapkan sebelum sesi. |
| Temuan dan prioritas | Dampak, frekuensi pada sampel, bukti dan perbaikan usulan. |

## Pelaporan

Laporkan jumlah peserta/tugas aktual, definisi sukses, batas waktu bila ada, bantuan, median waktu tugas bila sesuai, dan keterbatasan sampel. Hindari persen tanpa denominator; jangan gabungkan tes domain dengan task completion pengguna. Bandingkan sebelum-sesudah hanya jika kedua kondisi benar-benar diuji dengan metode yang dilaporkan. Review layar kecil/desktop dan keyboard melengkapi usability test, bukan menggantikannya.
