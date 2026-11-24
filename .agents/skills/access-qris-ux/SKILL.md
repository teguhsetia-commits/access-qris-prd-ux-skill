---
name: access-qris-ux
description: "Rancang, ubah, atau review UX prototipe Access QRIS berdasarkan Worksheet 1–8, dengan kontinuitas pesanan, batas waktu QR, status verifikasi dan akses tiket. Gunakan untuk pekerjaan pada proyek ini, bukan implementasi gateway pembayaran produksi."
---

# Access QRIS UX

Skill ini memformalkan pengetahuan UX proyek untuk pengumpulan PRD + UX Skill dan revisi berikutnya. Dibuat 24 November 2026; bukan bukti bahwa nama skill ini digunakan pada implementasi sebelumnya.

## Tentukan sumber dan pekerjaan

Baca [PRD](../../../README.md), [aturan produk](../../../PRODUCT.md), dan [instruksi agen](../../../agent.md). Untuk pertanyaan bukti/persona, baca [riset](references/research.md). Untuk mengubah alur atau menerima implementasi, baca [keterlacakan](references/traceability.md). Untuk merencanakan atau menjalankan evaluasi, baca [skenario usability](references/usability-scenarios.md).

Perubahan visual mengikuti [DESIGN.md](../../../DESIGN.md); perilaku bersama mengikuti [UX-CONTRACT.md](../../../UX-CONTRACT.md). Jangan memindahkan ketidakpastian riset menjadi klaim fakta atau menyalin aturan provider yang belum diverifikasi.

Paket spesifikasi format contoh berada di root: [PRD.md](../../../PRD.md), [UX-SPEC.md](../../../UX-SPEC.md), [DESIGN-SYSTEM.md](../../../DESIGN-SYSTEM.md), [INTERACTION-SPEC.md](../../../INTERACTION-SPEC.md), dan [ACCEPTANCE-CRITERIA.md](../../../ACCEPTANCE-CRITERIA.md). Gunakan ID FR/AC yang sama saat memeriksa perubahan. Dokumen format contoh merinci sumber yang sudah ada; README/PRODUCT, DESIGN/CSS dan UX-CONTRACT tetap memiliki tanggung jawab yang dinyatakan di atas.

## Ubah temuan menjadi keputusan

1. Sebutkan masalah, sumbernya, dan konteks: kembali ke QR, memindahkan instruksi pembayaran, memahami status, atau menemukan tiket.
2. Pilih kebutuhan FR yang relevan. Bedakan kebutuhan pengguna dari pilihan solusi. Contoh: kebutuhan akses ulang tidak otomatis mewajibkan membuat QR baru.
3. Tentukan perilaku masuk, aksi utama, feedback, tujuan, serta pemulihan untuk state yang terdampak.
4. Implementasikan pada owner bersama: status/timestamp/QR di `dist/domain.mjs`; view, dialog dan navigasi di `dist/app.js`; token di `dist/styles.css`.
5. Verifikasi perilaku nyata yang berubah dan catat hasil/batasnya. Perbarui PRD, keterlacakan, QA dan changelog jika terkait.

## Invarian yang harus dipertahankan

- **Satu pesanan yang berlanjut.** Keluar/masuk halaman, Back, refresh dan download tidak membuat pesanan baru atau mereset deadline. QR aktif yang dibuka ulang memiliki identitas yang sama.
- **Dua masa berlaku.** QR bisa expired ketika pesanan masih pending. Label kedua waktu harus jelas; jangan mengganti tanggal deadline dengan tanggal keberangkatan. Durasi 15/9 menit adalah fixture.
- **Pembaruan bukan booking ulang.** RENEW_QR hanya saat QR expired dan order pending. Pertahankan ID serta deadline pesanan; tambah versi QR, batasi deadline QR oleh deadline pesanan. Jelaskan ini simulasi pemeriksaan status, bukan request provider nyata.
- **Ketidakpastian bukan kegagalan.** Setelah simulasi bayar, state verifying tidak memiliki bayar ulang atau pembatalan. Gagal cek status mempertahankan verifying, menampilkan bantuan/retry, dan tidak mengklaim saldo nyata diterima/terpotong.
- **Hasil akhir konsisten.** Paid menampilkan tiket demo dan tidak kembali pending. Cancelled/expired tidak dapat dibayar. Bila state berubah ketika aksi busy berjalan, gunakan state terbaru sebelum menerapkan hasil.
- **Tidak menyimpan identitas asli.** Profil Raka, QR DEMO dan kode sintetis cukup. Jangan meminta data penumpang nyata hanya untuk mereplikasi tampilan.

## Kesetiaan visual dengan perbaikan UX

Pertahankan struktur yang diamati: header gradasi ungu-magenta, kartu putih, aksi biru, lima navigasi bawah, tahapan booking dan detail tiket. Ikon/font/ilustrasi adalah padanan, bukan jaminan pixel-identical. Jangan meniru hilangnya akses QR atau inkonsistensi countdown hanya demi kesamaan.

Perubahan lintas layar memakai komponen bersama. Aksi tetap di bawah harus menyisakan ruang untuk konten dan fokus. Pertahankan label Indonesia, IDR, WIB, teks status selain warna, label input, error inline, feedback busy, fokus terlihat, Escape dan pemulihan fokus dialog. Jangan mengumumkan countdown setiap detik melalui live region.

Native date/select boleh berbeda sesuai OS. Kursi lokal Supas otomatis dari fixture walkthrough; jangan menggeneralisasi pilihan manual persona antarkota ke seluruh jenis kereta.

## Verifikasi yang proporsional

Jalankan `npm test` untuk invarian domain dan `npm run verify` untuk token/aset/perilaku statis. Keduanya tidak membuktikan usability. Review alur browser jika diizinkan: akses ulang+refresh, QR/order expired, verifikasi/retry, tiket, form invalid dan layar sempit. Tes CLI boleh berjalan tanpa server; server dan deployment mengikuti izin pengguna terbaru.

Laporan memisahkan: temuan dokumen, walkthrough aplikasi asli, pemeriksaan prototipe, serta usability test dengan peserta. Jika peserta belum diuji, berikan rencana dan lembar kosong, bukan angka keberhasilan yang dibuat. Tidak ada tes finansial atau booking HP tambahan yang tersirat oleh skill ini.

## Kapan berhenti atau meminta konteks

Bila perubahan membutuhkan API/provider nyata, aturan pembayaran belum diketahui, data pribadi, atau publikasi baru, selesaikan bagian lokal yang bisa dinilai lalu jelaskan kebutuhan spesifiknya. Jangan memaksa bank deeplink, memperpanjang deadline, atau membuka kembali hosting sebagai asumsi solusi.

Selesai ketika kebutuhan yang dipilih dapat ditelusuri ke perubahan, state relevan telah diperiksa, dan keterbatasan dicatat. Jangan memperluas pekerjaan menjadi redesign seluruh aplikasi ketika permintaan hanya satu alur.
