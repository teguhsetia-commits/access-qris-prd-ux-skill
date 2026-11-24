# Acceptance Criteria — Access QRIS

Versi 1.1 · 24 November 2026 · Acuan [PRD](PRD.md), [UX-SPEC](UX-SPEC.md), [DESIGN-SYSTEM](DESIGN-SYSTEM.md), [INTERACTION-SPEC](INTERACTION-SPEC.md).

## 1. Konvensi

**Must** wajib untuk penerimaan prototipe, **Should** perbaikan yang penting, **Could** tambahan bila waktu tersedia. Given adalah kondisi awal, When adalah aksi, Then adalah hasil yang dapat diamati. Metode: **A** tes otomatis domain, **M** browser/manual, **V** inspeksi visual, **S** inspeksi source/statis. S tidak menggantikan M/V, dan seluruh metode ini tidak menggantikan usability test peserta.

Status laporan: **Pass**, **Fail**, **Blocked**, **Not Tested**. Bila hanya sebagian metode dilakukan, catat tiap bagian dan jangan memberikan Pass menyeluruh. Semua nilai uang, akun, QR dan tiket adalah data sintetis.

## 2. Functional criteria

| ID / requirement | Prioritas / metode | Given → When → Then |
|---|---|---|
| AC-001 / FR-01: pencarian valid | Must · A,M | Given field stasiun/tanggal/1–4 penumpang valid; When submit; Then tampilkan hasil yang sesuai fixture atau empty state, dengan konteks pencarian. |
| AC-002 / FR-01: validasi | Must · A,M | Given asal=tujuan, tanggal invalid atau jumlah di luar rentang; When submit; Then tolak, tampilkan error dekat field, pertahankan nilai lain dan fokus field invalid pertama. |
| AC-003 / FR-02: kursi | Must · A,M | Given fixture lokal/antarkota; When checkout dan memilih kursi jika manual; Then lokal memakai kursi otomatis dan pilihan antarkota konsisten di ulasan/order. |
| AC-004 / FR-03: ulasan dan satu order | Must · M | Given ulasan belum dicentang; When lanjut; Then jangan membuat order. Setelah dicentang, buat satu order atau buka order aktif trip/tanggal/jumlah penumpang sama; klik berulang tidak menambah order pada jalur itu. |
| AC-005 / FR-04: resume dan refresh | Must · A,M | Given pending dengan QR aktif; When keluar ke Beranda/Tiket Saya/detail, resume lalu refresh; Then ID, versi/identitas QR dan kedua deadline tetap, nominal tetap sesuai order. |
| AC-006 / FR-05: QR expired | Must · A,M | Given now melewati qrDeadline tetapi belum deadline order; When membuka QR atau mencoba PAY; Then QR tidak aktif, PAY ditolak, order tetap pending dan dua masa berlaku dijelaskan. |
| AC-007 / FR-10: pembaruan QR | Should · A,M | Given QR expired dan order pending; When periksa/perbarui demo; Then ID/order deadline tetap, qrVersion naik, qrDeadline tidak melebihi deadline order; busy mencegah aksi bersamaan. |
| AC-008 / FR-05,09: order expired | Must · A,M | Given now melewati deadline pending; When membuka ulang/refresh; Then status derived expired, QR/aksi bayar/cancel tidak tersedia dan ada pencarian baru. |
| AC-009 / FR-06: masuk verifying | Must · A,M | Given pending + QR aktif; When konfirmasi simulator; Then verifying, tidak ada bayar ulang/cancel dan label simulasi tetap terlihat. |
| AC-010 / FR-06: larangan duplikasi | Must · A,M | Given verifying atau paid; When PAY/CANCEL atau timer pending berakhir; Then status tidak kembali pending atau menjadi gagal karena timer tersebut. |
| AC-011 / FR-07: cek/retry | Must · A,M | Given verifying dengan gangguan cek sementara; When cek pertama lalu retry; Then hasil pertama tetap belum pasti, retry dapat meneruskan; busy/disabled memberi feedback tanpa pembayaran baru. |
| AC-012 / FR-07: verifikasi tertunda | Must · A,M | Given delayed demo; When cek ke-1/2/3; Then tetap verifying pada dua awal, paid pada ke-3, tanpa akses bayar ulang. |
| AC-013 / FR-08: tiket | Must · A,M | Given verifikasi demo sukses; When membuka hasil dan Tiket Saya; Then tiket demo dapat ditemukan, status paid stabil dan tidak ada klaim tiket KAI nyata. |
| AC-014 / FR-09: pembatalan | Must · A,M | Given pending; When membuka konfirmasi lalu membatalkan dialog; Then order tetap. Jika mengonfirmasi saat masih pending, status cancelled dan PAY ditolak. |
| AC-015 / FR-11: bantuan | Must · M | Given hasil belum pasti; When membuka bantuan; Then instruksi jelas untuk cek/menunggu/retry tanpa menyatakan finansial gagal atau menawarkan bayar ulang. |
| AC-016 / FR-12: persistensi | Must · A,M | Given order valid disimpan; When refresh; Then data order dipulihkan. Given storage rusak/tidak tersedia; When baca/simpan; Then fallback demo/peringatan sesi memori terlihat tanpa meminta identitas asli. |

## 3. UX, design dan nonfunctional criteria

| ID | Prioritas / metode | Given → When → Then |
|---|---|---|
| AC-017: navigasi dan empty | Must · M,V | Given tiap rute utama/daftar kosong/ID tidak dikenal; When navigasi; Then ada tujuan yang benar atau pemulihan; tab aktif jelas dan data order tidak hilang. |
| AC-018: konsistensi visual | Must · S,V | Given halaman utama dan transaksi; When dibandingkan dengan DESIGN-SYSTEM dan referensi; Then warna, komponen dan hierarki konsisten; aset padanan tidak diklaim pixel-identical. |
| AC-019: responsif | Must · M,V | Given viewport kecil dan desktop; When membuka form, detail, QR dan dialog; Then tidak ada overflow horizontal yang mengganggu, teks utama terbaca dan footer tidak menutup konten/fokus. |
| AC-020: keyboard dan fokus | Should · M | Given pengguna keyboard; When menavigasi, memvalidasi atau membuka/menutup dialog; Then label/fokus terlihat, Escape berfungsi dan fokus kembali; timer tidak mengganggu live announcement. |
| AC-021: privasi dan simulasi | Must · S,M | Given paket source dan website; When diperiksa; Then tidak ada identitas/QR asli, PIN/OTP, transaksi luar atau klaim tiket nyata; label simulasi tersedia. |
| AC-022: unduh/clipboard | Should · M | Given browser mendukung aksi; When unduh/copy; Then SVG contoh atau teks benar dihasilkan, kegagalan memberi feedback; tidak mengaku berhasil tanpa hasil. |
| AC-023: offline dan lintas tab | Should · M | Given tab lain atau koneksi berubah; When nilai storage valid baru diterima/offline; Then state/banner sesuai implementasi, tanpa klaim sinkronisasi akun atau pembayaran bank. |
| AC-024: reduced motion/forced colors | Should · S,M | Given preferensi sistem tersebut; When UI dibuka; Then animasi berkurang dan kontrol/status tetap dapat dikenali. |
| AC-025: paket pengumpulan | Must · S | Given paket ekspor; When diinspeksi; Then README PRD, changelog, enam spesifikasi, agent.md, UX Skill lengkap dan source tersedia, tanpa linkage hosting/data privat. |
| AC-026: usability | Should · studi peserta | Given rencana tugas U-01–U-08 dan peserta berizin; When pengujian dilakukan; Then laporkan hasil aktual, bantuan, waktu/kesalahan dan keterbatasan; tidak mengarang angka sebelum studi. |

## 4. Test execution report

Tes domain dijalankan ulang pada 24 November 2026: **12/12 lulus**, `verify.mjs` lulus. Browser pada 23 November dicatat di [QA.md](QA.md); belum ada pemeriksaan browser baru sesudah spesifikasi ini dibuat karena server tetap dimatikan. Tidak ada perubahan kode UI/domain pada revisi dokumentasi ini.

| Kelompok AC | Bukti yang tersedia | Status yang dapat disimpulkan |
|---|---|---|
| AC-002,003 | Tes form/kursi otomatis-manual; browser checkout terdahulu. | A: Pass. M: sebagian historis; bukan regresi baru. |
| AC-005,006,008 | Tes restore/identity/deadline, QR expiry dan order expiry; browser resume+refresh/expired terdahulu. | A: Pass. M: historis pada alur yang tercatat. |
| AC-007 | Tes RENEW_QR menjaga order/deadline; browser renewal terdahulu. | A: Pass. M: historis; concurrency UI belum diuji penuh. |
| AC-009–013 | Tes PAY/CHECK, retry/delay, terminal paid; browser simulator, retry dan tiket terdahulu. | A: Pass untuk domain. M: historis; seluruh kombinasi UI belum diuji. |
| AC-014 | Tes cancelled tidak menerima PAY; pembatalan browser pada versi awal. | A: Pass. M dialog versi revisi: Not Tested khusus pembatalan. |
| AC-016 | Tes storage malformed/duplikat/batas dan restore; refresh browser terdahulu. | A: Pass. M storage-unavailable/corrupt recovery: Not Tested penuh. |
| AC-018,021,024 | Verifier token/aset/media; review source dan label. | S: Pass pada pemeriksaan yang disebut; V/M audit penuh: Not Tested. |
| AC-019 | Screenshot/cek overflow historis pada layar sempit dan desktop. | M/V: bukti historis sebagian; semua rute/tablet/zoom: Not Tested. |
| AC-001,004,015,017 | Browser terdahulu mencakup search, ulasan, empty dan detail; inspeksi handler. | Sebagian historis; kombinasi lengkap: Not Tested. |
| AC-020,022,023 | Dukungan ada di source; beberapa dialog keyboard awal diperiksa. | M menyeluruh pada versi revisi: Not Tested. |
| AC-025 | Ekspor uji 36 berkas, CRC ZIP, inspeksi daftar berkas wajib dan pengecualian path privat; catatan QA 24 November. | S: Pass untuk paket yang diperiksa; repo private tersedia, deployment website belum dilakukan. |
| AC-026 | Rencana usability tersedia, belum ada sesi peserta. | Not Tested. |

Untuk pemeriksaan berikutnya catat: ID, tanggal/versi, metode, Pass/Fail/Blocked/Not Tested, bukti, bug dan catatan. Jangan mengubah status hanya karena kontrol terlihat di source.

## 5. Release acceptance dan sign-off

Versi prototipe dapat direkomendasikan untuk review ketika seluruh Must yang relevan diuji pada versi yang sama, tidak ada blocker pada alur utama, dan keterbatasan dilaporkan. Saat ini belum ada sign-off penerimaan final dan seluruh matriks M/V belum ditutup. Repo khusus PRD + UX tersedia private pada akun teguhsetia-commits; deployment website pengumpulan belum dilakukan.

Kelulusan prototipe tidak memberi izin produksi, pembayaran nyata atau pengembangan mobile otomatis. Simpan persetujuan website dan keputusan hosting berikutnya secara eksplisit.
