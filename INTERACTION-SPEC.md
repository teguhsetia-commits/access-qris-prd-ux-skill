# Interaction Specification — Access QRIS

Versi 1.1 · 24 November 2026 · Acuan [PRD](PRD.md), [UX-SPEC](UX-SPEC.md), [DESIGN-SYSTEM](DESIGN-SYSTEM.md).

Dokumen ini merinci perilaku implementasi demo. [UX-CONTRACT.md](UX-CONTRACT.md) tetap acuan owner lintas layar; aturan status/waktu berada di `dist/domain.mjs`. Efek jaringan pembayaran tidak disimulasikan sebagai kejadian nyata.

## 1. Global interaction behavior

Navigasi menggunakan hash route. Tab aktif memiliki indikator; pergantian rute menutup dialog dan memfokuskan heading utama bila tersedia. Browser Back mengikuti riwayat; tombol kembali memiliki tujuan konteks tertentu. Khusus QRIS, tombol kembali menuju Beranda seperti alur HP yang diamati. Navigasi dan refresh tidak mengubah timestamp pesanan.

`payment/id` tetap alias detail. Unknown route, trip atau order harus mendapat pemulihan yang dimiliki aplikasi. Navigasi layanan di luar fixture dapat berakhir pada hasil kosong atau dialog batasan yang jelas, bukan layanan riil.

## 2. Search, results dan validation

| Trigger | Validasi/proses | Feedback dan tujuan |
|---|---|---|
| Mengubah asal, tujuan, tanggal, penumpang | Tangkap nilai draft pencarian. | Nilai tetap saat validasi atau pengurutan. |
| Tukar stasiun | Tukar asal/tujuan yang dipilih. | Form mencerminkan nilai baru. |
| Submit pencarian | Stasiun harus dikenal dan berbeda; tanggal valid secara kalender; 1–4 penumpang. | Invalid: pesan terkait field, aria-invalid, fokus field pertama; nilai lain tetap. |
| Submit valid | Simulasikan loading singkat; simpan nilai dalam query hash. | Hasil fixture atau empty state. |
| Filter/sort/tanggal hasil | Gunakan query saat ini. | Hasil dan penanda aktif konsisten, konteks pencarian terjaga. |
| Cari kode pesanan | Trim dan uppercase; cari pada order lokal. | Ditemukan: detail; tidak ditemukan: error inline dan fokus input. |
| Hapus isian kode | Kosongkan input dan error. | Kontrol clear hanya muncul saat ada isian. |

Tanggal default fixture tetap 23 November 2026. Tidak ada validasi ketersediaan atau penolakan tanggal lampau berbasis API. Jangan menambahkan klaim tersebut dalam pengujian.

## 3. Checkout dan pembuatan order

Penumpang → Kursi → Layanan → Ulasan merupakan tahapan draft dalam memori per trip/tanggal/jumlah penumpang. Memuat ulang draft checkout dapat mengembalikan pilihan awal; persistensi penuh draft belum termasuk requirement. Order yang sudah dibuat berbeda: ia disimpan lokal.

Profil contoh harus dipilih. Lokal Supas menggunakan kursi otomatis `6D`, ditampilkan sebagai Eko-2/6D; antarkota menyediakan kursi contoh yang dapat dipilih. Informasi layanan tidak tersedia dijelaskan sebelum ulasan. Pilihan kursi harus konsisten di ulasan/tiket.

Submit ulasan memerlukan centang bahwa rincian **simulasi** telah diperiksa. Ini bukan penerimaan kontrak/tiket asli. Handler memeriksa batas daftar dan mencari order pending/verifying trip/tanggal/jumlah penumpang yang sama sebelum membuat order. Jika ditemukan, gunakan kembali order itu; jangan menyebut logika browser ini sebagai idempotensi server produksi.

## 4. Payment dan QR interaction

| State/kondisi | Aksi | Perilaku |
|---|---|---|
| pending + QR active | Buka QR dari order | Render QR identity `${id}-Q${qrVersion}` yang sama; waktu tidak direset. |
| pending + QR active | Buka aplikasi pembayaran / Saya sudah membayar | Buka modal simulator, tanpa deeplink atau transaksi luar. |
| Modal simulator | Pilih aplikasi contoh | aria-pressed memperbarui pilihan; nominal tetap sama. |
| Modal simulator | Simulasikan pembayaran | Cek state terbaru; PAY hanya jika pending dan QR active; menjadi verifying. |
| pending + QR expired | Periksa & perbarui QRIS | Tampilkan busy/disabled, simulasi pemeriksaan, cek state terbaru, lalu RENEW_QR bila masih memenuhi syarat. |
| QR tidak lagi aktif saat modal terbuka | Timer/lifecycle | Tutup modal pembayaran dan jelaskan QR tidak lagi aktif. |
| Order expired/cancelled | Akses route QR langsung | Tampilkan detail terminal; tanpa QR bayar. |

Unduh QR menghasilkan SVG DEMO. Jika download/clipboard dibatasi browser, tampilkan feedback yang sesuai dan jangan mengaku file/teks tersimpan bila gagal. Akses clipboard/download lintas browser perlu diperiksa pada lingkungan target.

## 5. Domain status dan deadline

| Event | Prasyarat | Hasil |
|---|---|---|
| PAY | pending, QR aktif | verifying, waktu simulasi bayar dicatat. |
| CANCEL | pending dan konfirmasi | cancelled. |
| RENEW_QR | pending, QR expired | qrVersion +1; qrDeadline = minimum(now + masa QR, deadline order); ID/order deadline tetap. |
| CHECK normal | verifying | Tambah checks; sukses demo menjadi paid. |
| CHECK tertunda | verifying, delayed | Tetap verifying sampai pemeriksaan demo ke-3. |
| CHECK gangguan pertama | verifying, failNext | Tetap verifying; hapus flag gangguan tanpa menaikkan checks. |
| Waktu order berlalu | status tersimpan pending | `statusOf` menghitung expired; tidak harus menulis status expired ke storage. |
| Event tidak sah/terminal | Prasyarat tidak terpenuhi | Order tidak berubah. |

QR expiry dihitung terpisah. Verifying tidak otomatis expired berdasarkan deadline pending. Timer menghitung selisih timestamp absolut, memperbarui teks, dan mengecek lagi ketika halaman kembali terlihat. Timer tidak menambah waktu atau memberi hasil verifikasi sungguhan.

## 6. Verification, retry dan ticket

Cek status menggunakan busy guard per order. Tombol disabled dan aria-busy selama jeda demo. Baca state terbaru sebelum hasil diterapkan. Gangguan menampilkan informasi hasil belum dapat diperbarui dan retry; status tetap verifying. Tidak ada tombol bayar ulang atau pembatalan pada state ini.

Setelah hasil paid, tampilkan Tiket Digital dan akses dari Tiket Saya. QR tiket juga DEMO, tidak untuk check-in. Unduh tiket menghasilkan SVG contoh. Tidak ada email atau pesan ke pihak lain.

## 7. Pembatalan, dialog dan fokus

Pembatalan hanya pending: buka konfirmasi → Kembali/tutup/Escape tidak mengubah order → konfirmasi menerapkan CANCEL jika masih pending. Modal menggunakan native dialog dengan latar inert; fokus kembali ke pemicu atau heading bila route telah berubah. Untuk aksi berisiko pada data demo, fokus awal berada pada kontrol tutup/aman.

Skenario reset dan kosongkan data memerlukan konfirmasi dan hanya memengaruhi data sintetis di browser. Skenario expiry/delay/gangguan mengubah fixture secara eksplisit; bukan kejadian provider yang dideteksi aplikasi.

## 8. Storage, offline dan consistency

Key aktif `access-ux-demo-v2`; key v1 tidak otomatis ditimpa atau dibaca UI sebagai key aktif. Parser menerima struktur versi 1/2 untuk kompatibilitas, memvalidasi field, ID unik dan maksimum sepuluh order. Kegagalan parse memulihkan data demo dengan pemberitahuan; kegagalan persist memberi banner bahwa data hanya tersimpan dalam sesi memori.

Event storage dari tab lain yang membawa nilai baru valid memutakhirkan state. Tidak ada autentikasi, isolasi akun atau sinkronisasi perangkat. Penghapusan key secara eksternal/lintas tab dan konflik simultan belum diuji penuh; jangan menyamakan local storage dengan database transaksi.

Offline menampilkan banner; navigasi lokal tetap dapat dipakai, sedangkan cek status memerlukan koneksi menurut handler demo. Tidak ada request bank ketika online kembali. Aplikasi tidak menjamin cache offline untuk halaman yang belum pernah dimuat.

## 9. Feedback, empty dan responsive interaction

Feedback menggunakan error inline, notice tetap, busy atau toast sesuai pentingnya pesan. Toast sekitar 4,5 detik bukan satu-satunya lokasi informasi kritis. Empty states memberi aksi pencarian/perbaikan filter. Tidak menggunakan native alert/confirm/prompt.

Footer transaksi/bottom nav tidak boleh menutupi informasi atau fokus. Form tetap satu kolom; native select/date mengikuti OS. Reduced motion dan forced colors tersedia. Validasi keyboard, pembaca layar, zoom dan keyboard virtual menyeluruh belum dilakukan.

## 10. Completion rules

Interaksi selesai bila state berubah sesuai prasyarat atau ditolak dengan alasan yang jelas, tampilan konsisten, feedback tersedia, dan pengguna tahu langkah berikutnya. Pass teknis/domain tidak berarti peserta memahami alurnya. Periksa [kriteria penerimaan](ACCEPTANCE-CRITERIA.md) dan catat batas hasil pada QA.
