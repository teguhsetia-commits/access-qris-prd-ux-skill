# Perbandingan PRD Only dan PRD + UX Skill

Kedua prototipe memakai produk dan kebutuhan fungsional yang sama. Perbandingan berikut meninjau implementasi, dokumentasi, dan hasil pemeriksaan teknis yang tersedia.

| Aspek | [PRD Only](https://github.com/teguhsetia-commits/access-qris-prd-only) | [PRD + UX Skill](https://github.com/teguhsetia-commits/access-qris-prd-ux-skill) |
| --- | --- | --- |
| Input | PRD sebagai acuan kebutuhan dan penerimaan. | PRD, UX Spec, Design System, Interaction Spec, Acceptance Criteria, dan instruksi agen serta UX Skill. |
| Implementasi | HTML, CSS, JavaScript dan localStorage. Logika order dipusatkan di `model.mjs`. | HTML, CSS, JavaScript dan localStorage. Logika order dipusatkan di `dist/domain.mjs`. |
| Alur inti | Pencarian hingga QRIS, pembukaan kembali QR pada pesanan aktif, pemeriksaan status, dan tiket simulasi. | Alur inti yang sama dengan dokumentasi rancangan, aturan navigasi, dan kondisi sistem yang lebih rinci. |
| Akses kembali ke QRIS | Detail dan daftar pesanan menyediakan akses untuk pesanan aktif. | Kartu pesanan menyediakan aksi langsung. Detail dan layar QRIS memberi konteks tentang kode yang sama dan dua batas waktu. |
| Saat status belum pasti | Layar verifikasi menyarankan pemeriksaan status sebelum pembayaran ulang. Gangguan simulasi dapat dicoba kembali. | Layar verifikasi menampilkan tahap proses, peringatan untuk menghindari pembayaran ulang, serta pesan gangguan sementara dan langkah cek ulang. |
| Bukti teknis | 12 tes domain lulus. | 12 tes domain lulus. Pemeriksaan browser Vercel menelusuri T1–T3. |

Dokumentasi versi PRD + UX Skill membuat keputusan desain dan kriteria penerimaan lebih mudah ditelusuri. Dampak pada waktu pengerjaan tugas, kesalahan, dan kemudahan penggunaan belum diukur melalui pengujian pengguna antarversi. Waktu pengembangan dan jumlah revisi juga belum tercatat dengan metode yang cukup seragam untuk dibandingkan.
