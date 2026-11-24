# Product Requirements Document — Access QRIS

Versi 1.1 · 24 November 2026 · Prototipe akademik website · Jalur PRD Only + UX Skill.

Dokumen ini menyediakan susunan PRD mengikuti contoh yang diberikan. **[README.md](README.md) tetap PRD utama untuk pengumpulan** dan memiliki daftar lengkap FR-01–FR-12. Dokumen ini menambahkan user needs, user stories, asumsi dan hubungan antarspesifikasi dengan ID kebutuhan yang sama. Jika cakupan berubah, perbarui keduanya; jangan menganggap ringkasan ini sebagai kebutuhan produk lain.

## 1. Product overview dan problem

Produk adalah prototipe perbaikan alur QRIS Access by KAI. Dalam alur pada Worksheet 1–3, pengguna meninggalkan QRIS dan menemukan pesanan masih aktif dengan waktu berjalan, tetapi akses untuk melanjutkan pembayaran tidak terlihat jelas. Worksheet 5–8 juga menyoroti beban screenshot/galeri, perpindahan aplikasi, penundaan status dan kepastian tiket.

Visi tahap ini adalah kelanjutan pembayaran pada satu pesanan yang dapat dipahami, dengan nominal, waktu dan status terlihat. Website dipakai untuk review dan revisi sebelum mobile. Produk tidak memesan tiket atau memindahkan uang sungguhan.

## 2. Persona dan user needs

Persona **Raka** berbasis R2 pada Worksheet 6–7: perjalanan rutin Surabaya–Malang, sekitar 2–3 kali per bulan, QRIS dan aplikasi pembayaran di ponsel yang sama. Tidak diasumsikan usia atau pekerjaan yang tidak didukung sumber. Walkthrough lokal Waru–Wonokromo adalah konteks observasi tambahan.

| ID | Pernyataan kebutuhan | Dasar |
|---|---|---|
| UN-01 | Penumpang yang keluar dari QRIS butuh cara melanjutkan pesanan aktif agar bisa menyelesaikan pembayaran tanpa booking ulang. | WS1–3. |
| UN-02 | Pengguna QRIS di satu ponsel butuh perpindahan instruksi yang lebih ringkas agar tidak bergantung pada screenshot dan unggah galeri. | WS5, WS8 kebutuhan 3. |
| UN-03 | Pengguna yang kembali dari aplikasi pembayaran butuh status yang jelas agar tahu apakah harus menunggu, mengecek, atau melihat tiket. | WS5, WS8 kebutuhan 1 dan 5. |
| UN-04 | Pengguna di bawah batas waktu butuh nominal dan waktu yang dapat dicocokkan agar tidak salah menafsirkan kondisi transaksi. | WS8 kebutuhan 4. |
| UN-05 | Penumpang butuh akses tiket setelah verifikasi agar dapat memastikan tujuan pemesanannya tercapai. | WS7, WS8 kebutuhan 2. |

UN-02 dieksplorasi melalui simulator perpindahan aplikasi. Dukungan deeplink bank nyata belum diverifikasi. Tidak ada klaim bahwa solusi sudah mengurangi langkah produksi.

## 3. Goals dan success metrics

| Sasaran | Kriteria teknis | Evaluasi pengguna yang direncanakan |
|---|---|---|
| Kontinuitas | ID, QR aktif dan deadline tetap setelah akses ulang/refresh. | Sukses tugas resume tanpa bantuan atau booking ulang. |
| Kepastian status | Verifying memiliki cek status/retry, tanpa bayar ulang. | Pemahaman status dan pilihan langkah aman. |
| Tiket ditemukan | Verifikasi sukses menuju tiket demo. | Sukses tugas menemukan tiket. |
| Waktu dipahami | Deadline QR dan order dibedakan. | Peserta menjelaskan kondisi QR expired tetapi order aktif. |

Ukur waktu tugas, bantuan, kesalahan dan kemudahan dengan prosedur pada [skenario evaluasi](.agents/skills/access-qris-ux/references/usability-scenarios.md). Target numerik dan baseline peserta belum ditetapkan; tidak ada angka peningkatan yang dapat dilaporkan.

## 4. Scope dan deliverables

**In scope:** pencarian fixture, checkout, QRIS demo, akses ulang, verifikasi, tiket demo, bantuan, pemulihan, UI responsif dengan struktur mobile. Source, tes, changelog, enam spesifikasi dan skill proyek termasuk paket pengumpulan.

**Out of scope:** autentikasi riil, data penumpang asli, backend KAI/provider, inventori kursi nyata, pembayaran/refund, deeplink bank nyata, sinkronisasi akun lintas perangkat, dan mobile sebelum website disetujui.

Fitur pendukung KAIpay, layanan lain, Promo dan Akun hanya konteks prototipe. Kontrol yang di luar cakupan harus menjelaskan batasannya; tidak boleh mengaku melakukan layanan nyata.

## 5. Functional dan nonfunctional requirements

FR-01–FR-12 serta NFR selengkapnya ada di [README bagian 6–9](README.md#6-kebutuhan-fungsional-dan-kriteria-penerimaan). Kelompok utamanya:

- FR-01–03: pencarian valid, checkout konsisten dan pembuatan satu pesanan melalui ulasan.
- FR-04–05: akses QR yang sama dan informasi deadline/nominal.
- FR-06–08: state verifying, cek status dengan pemulihan, tiket setelah sukses.
- FR-09–12: pembatalan, pembaruan QR demo, bantuan, dan validasi penyimpanan.

NFR mencakup responsivitas, label dan fokus aksesibel, bahasa Indonesia/IDR/WIB, data sintetis, persistensi lokal, serta kejelasan simulasi. Tidak ada target performa terukur yang sudah diuji; audit lintas browser dan aksesibilitas penuh masih terbuka.

## 6. Business rules

1. Satu order memiliki identitas tetap. Buka ulang/refresh/download tidak mengulang pemesanan atau mengubah deadline.
2. Deadline order contoh 15 menit dan QR contoh 9 menit merupakan asumsi simulasi. QR tidak boleh melewati deadline order.
3. Pending dapat dibayar hanya jika QR aktif, dibatalkan dengan konfirmasi, atau menjadi expired menurut waktu absolut.
4. QR expired dengan order pending dapat diperbarui melalui usulan pemeriksaan demo. Versi QR naik; ID/deadline order tetap.
5. Verifying tidak dapat dibayar ulang, dibatalkan, atau dianggap gagal hanya karena timer pending berlalu. Hasil cek tertunda/gangguan mempertahankan ketidakpastian.
6. Paid menampilkan tiket demo dan tidak kembali pending. Expired/cancelled tidak menerima pembayaran.
7. State disimpan pada browser/origin; tidak ada jaminan konsistensi finansial produksi atau lintas perangkat.

## 7. User stories

| ID | Sebagai pengguna, saya ingin… | Agar… | Kebutuhan |
|---|---|---|---|
| US-01 | Memilih rute/tanggal dan memeriksa rincian sebelum membuat pesanan. | Perjalanan dan nominal sesuai pilihan. | FR-01–03. |
| US-02 | Menemukan Lanjutkan pembayaran dari Tiket Saya/detail. | Bisa kembali ke QR order aktif tanpa booking ulang. | UN-01; FR-04. |
| US-03 | Melihat nominal dan dua masa berlaku. | Bisa membedakan QR tidak aktif dari order yang berakhir. | UN-04; FR-05, FR-10. |
| US-04 | Mendapat informasi ketika status belum pasti dan bisa cek ulang. | Tidak terdorong membayar lagi. | UN-03; FR-06–07, FR-11. |
| US-05 | Menemukan tiket setelah verifikasi sukses. | Bisa memastikan hasil pemesanan simulasi. | UN-05; FR-08. |
| US-06 | Membatalkan pending dengan konfirmasi. | Menghindari perubahan pesanan tanpa sengaja. | FR-09. |
| US-07 | Kembali setelah refresh dengan state tersimpan. | Tidak kehilangan kelanjutan alur. | FR-04, FR-12. |

## 8. Asumsi, dependencies dan risiko

Browser modern dengan ES modules dan localStorage diperlukan; Node dipakai untuk server/tes lokal. Profil, jadwal dan kursi merupakan fixture. Tanggal demo tetap 23 November 2026; validasi tanggal memeriksa format dan kalender, bukan ketersediaan perjalanan masa depan.

Integrasi produksi kelak membutuhkan provider resmi, API status, invalidasi QR, idempotensi, autentikasi dan inventori. Itu bukan dependency yang diam-diam sudah tersedia. Risiko klaim finansial, privasi bukti HP dan generalisasi riset ditangani dengan label demo, data sintetis, dan batas bukti yang eksplisit.

## 9. Product acceptance dan status

Kriteria Given/When/Then, prioritas serta hasil yang tersedia ada di [ACCEPTANCE-CRITERIA.md](ACCEPTANCE-CRITERIA.md). Kelulusan domain bukan kelulusan semua aspek UI atau usability. Penerimaan akhir website dan pengujian peserta belum diberikan; mobile belum dimulai.

Repository khusus [teguhsetia-commits/access-qris-prd-ux-skill](https://github.com/teguhsetia-commits/access-qris-prd-ux-skill) dibuat private melalui akun browser yang diverifikasi. Deployment website pengumpulan belum dilakukan. Pengguna memilih mode lokal dan menghentikan server; unggah source bukan izin hosting atau menjalankan server kembali.

## 10. Peta spesifikasi

| Dokumen | Tanggung jawab |
|---|---|
| [README.md](README.md), PRD.md | Kebutuhan produk, cakupan, user needs/stories dan status pengumpulan. |
| [UX-SPEC.md](UX-SPEC.md) | IA, halaman, flow, state kosong dan kebutuhan pengalaman. |
| [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md) | Warna, font, layout dan komponen; terkait token runtime di DESIGN.md/CSS. |
| [INTERACTION-SPEC.md](INTERACTION-SPEC.md) | Trigger, validasi, transisi, feedback, dialog dan pemulihan. |
| [ACCEPTANCE-CRITERIA.md](ACCEPTANCE-CRITERIA.md) | Kriteria dapat diuji dan laporan status penerimaan. |
| [AGENTS.md](AGENTS.md), [agent.md](agent.md) | Instruksi agen, pembatasan operasi dan jalur ke skill. |
