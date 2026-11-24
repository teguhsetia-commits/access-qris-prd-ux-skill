# Access: prototipe perbaikan pembayaran QRIS

Versi website untuk evaluasi akademik, sebelum implementasi mobile. Dasar: delapan PDF Teguh Setia (NIM 202310370311061) yang dibaca pada percakapan ini. Bukan layanan resmi atau integrasi transaksi KAI.

## Bukti dan keputusan cakupan
- WS1–3: akses ulang QRIS untuk pesanan aktif setelah halaman ditinggalkan; dokumentasi belum memverifikasi kesinambungan satu transaksi.
- WS4 memiliki cakupan berbeda dan rencana lima peserta. Implementasi ini tidak mengklaim bahwa rencana tersebut telah dilaksanakan.
- WS5: tiga wawancara; screenshot/unggah, tekanan waktu, penundaan dan kepastian tiket.
- WS6–7: persona Raka berbasis R2; informasi demografi tidak diada-adakan.
- WS8: transparansi status, akses tiket, perpindahan yang ringkas, nominal/waktu, bantuan saat tertunda.
- Cakupan web: beranda, pencarian, ringkasan pesanan/kursi, QRIS, Tiket Saya, detail status/tiket, bantuan, pengaturan skenario demo.

## Batas domain prototipe
Semua jadwal, harga, kode dan penumpang adalah data contoh. Tidak ada API, autentikasi, pembayaran, pengembalian dana, pesan ke petugas, atau deeplink bank sungguhan. Tombol buka aplikasi pembayaran membuka simulator yang diberi label. Tidak meminta PIN, OTP, NIK atau rekening.

State pesanan: pending -> verifying -> paid. Pending dapat expired atau cancelled. Verifying tidak otomatis expired dan tidak dapat dibayar ulang/dibatalkan; status harus diperiksa. Pembayaran terverifikasi diteruskan ke tiket dalam simulasi. Gangguan demo memberi pesan pemulihan, bukan gagal bayar palsu. Tidak pernah mengklaim keberhasilan finansial nyata.

Pending memiliki deadline absolut 15 menit contoh dan masa berlaku QRIS 9 menit contoh. Angka ini adalah kebijakan simulasi, bukan klaim SLA KAI. Pindah halaman, refresh dan download tidak memperpanjang keduanya. Akses ulang memakai ID/kode QR demo yang sama. Hanya kontrol demo eksplisit yang mereset skenario. Cancel hanya pending dan memerlukan dialog. Buka simulator tidak menyelesaikan transaksi sebelum tombol simulasi dipilih.

Pesanan sintetis disimpan lokal di browser untuk menguji kelanjutan alur. Jangan meminta atau menyimpan identitas asli. Perubahan lintas tab direkonsiliasi lewat storage event. Tidak ada telemetry atau layanan eksternal.


## Revisi berbasis pengujian HP dan permintaan UI identik
Bukti: `../../output/ux-test/session-2026-11-23.json` dan screenshot pengujian privat di workspace, bukan bagian deployment. Satu pesanan Supas 454 Waru–Wonokromo, 23 November 2026, 06.15–06.22, Rp6.000 dibuat dengan izin; tidak dibayar. Kode aktif awal terlihat; akses ulang tidak terlihat pada dua jalur detail yang diperiksa. Temuan dibatasi pada walkthrough tersebut.

UI mengikuti struktur aplikasi asli: beranda, layanan lokal, formulir, hasil, Data Penumpang, Kursi, Layanan Lain, Ringkasan, metode pembayaran, QRIS, My Tickets dan detail. Fixture Supas/Dhoho memakai jadwal yang diamati; ini tetap data contoh. Perjalanan lokal Supas memberikan kursi otomatis, sehingga teks lama tanpa nomor kursi diganti. Perjalanan antarkota contoh masih mendukung pilihan kursi manual.

QRIS dan deadline pesanan dipisah. Pengujian melihat QR berlaku sampai 03.09 dan pesanan sampai 03.13; penyebabnya belum diverifikasi. UI revisi memperjelas kedua label tanpa mengklaim keduanya harus sama.

Transisi RENEW_QR adalah usulan simulasi untuk QR kedaluwarsa saat pesanan masih aktif: terlebih dahulu simulasikan pemeriksaan status, tingkatkan versi QR pada ID pesanan yang sama, batasi masa QR oleh deadline pesanan, dan jangan memperpanjang pesanan. Integrasi produksi wajib memeriksa pembayaran aktual, menonaktifkan QR sebelumnya, dan mengikuti API/idempotensi yang terverifikasi. Tidak mengulang booking secara otomatis.

Versi UI kedua memakai namespace data browser v2 yang terpisah; data simulasi lama tetap berada pada key v1. parseState mendukung validasi/migrasi struktur v1 untuk kompatibilitas. Tidak ada data aplikasi HP dimasukkan ke browser.
