# Catatan verifikasi revisi — 23 November 2026

## Tambahan pengumpulan — 24 November 2026

- README menjadi PRD jalur PRD Only + UX Skill; paket dilengkapi enam spesifikasi berdasarkan struktur ZIP contoh, `agent.md`, changelog dan skill proyek. Isi kalender contoh tidak diterapkan sebagai kebutuhan aplikasi QRIS.
- Tes domain dijalankan ulang: 12/12 lulus. `verify.mjs` lulus. Revisi ini tidak mengubah kode UI/domain.
- Validator resmi Skill Creator `quick_validate.py`: **Skill is valid!** PyYAML 6.0.3 dipasang hanya pada folder dependensi sementara workspace untuk pemeriksaan; tidak menjadi dependency website atau paket pengumpulan.
- Tautan lokal pada 17 dokumen Markdown diperiksa: tidak ada target berkas yang hilang. Pemeriksaan ini memeriksa path, bukan kebenaran semua anchor web.
- Review meja skill mencakup resume tanpa reset waktu, QR expired pada order pending, kegagalan cek tanpa bayar ulang, privasi screenshot dan larangan klaim hasil peserta palsu. Ini review instruksi terhadap kasus, bukan pengujian agen independen.
- Helper `scripts/package_submission.py` dijalankan pada folder uji terpisah. Ekspor berisi 36 berkas; ZIP lulus CRC/integrity, berkas wajib ditemukan, dan path `.git`, `.openai`, `.sites`, output privat, tmp serta dependency cache tidak ikut.
- AC-025: Pass untuk pemeriksaan statis kelengkapan dan pengecualian paket pada ekspor yang diperiksa. Pada tahap penyusunan paket awal GitHub belum tersedia; repo private kemudian dibuat melalui akun browser teguhsetia-commits yang diverifikasi pada 24 November. Deployment daring tetap belum dilakukan.
- Tidak menyalakan server atau melakukan pemeriksaan browser baru. Hasil browser di bawah adalah catatan 23 November; server tetap mengikuti permintaan berhenti. Studi peserta, audit aksesibilitas penuh, tablet/zoom dan regresi seluruh kombinasi UI belum dijalankan.

Catatan 23 November berikut dipertahankan sebagai bukti historis, bukan hasil pengujian baru atas semua acceptance criteria.

## Otomatis

- Syntax JavaScript: lulus.
- `node --test tests/domain.test.mjs`: 12 tes lulus. Mencakup pemulihan pesanan, deadline absolut, identitas QR, kedaluwarsa QR terpisah dari pesanan, pembaruan QR tanpa memperpanjang pesanan, verifikasi tertunda/gagal sementara, status terminal, kursi otomatis lokal, validasi tanggal/form/storage.
- `node verify.mjs`: lulus; token desain, aset, kontrol form, scrollbar, reduced motion dan forced colors tersedia.
- Auditor `audit_project.py . --mode strict`: 0 error, 0 warning, 0 pelanggaran dan 0 ownership belum terselesaikan.
- CLI resmi `@google/design.md lint DESIGN.md`: exit 0, 0 error, 11 warning dokumentasi berupa referensi token komponen yang belum ditautkan di YAML. Nilai runtime diperiksa oleh verifier lokal.

## Browser nyata

Pengujian melalui browser dalam aplikasi pada viewport yang diminta 320×720, 390×844, dan 1440×1000. Host melaporkan lebar konten 281px pada ukuran terkecil dan 1300px pada desktop. Tidak ada horizontal overflow pada beranda dan detail yang diperiksa. Panel aplikasi 440px pada desktop; mobile memakai lebar tersedia. Screenshot diperiksa secara visual. Tidak ada error JavaScript pada console.

Alur revisi yang diperiksa:

1. QRIS → kembali ke beranda → Tiket Saya → detail → lanjutkan pembayaran → refresh. Identitas QR dan kedua deadline absolut tetap sama.
2. Daftar kosong setelah reset data simulasi, dengan akses pencarian.
3. Asal sama dengan tujuan menghasilkan validasi inline.
4. Pencarian Supas → penumpang → kursi otomatis Eko-2/6D → layanan tambahan → ulasan → metode pembayaran → instruksi → QRIS.
5. Ulasan memerlukan centang persetujuan simulasi; tidak ada persetujuan hukum nyata.
6. Simulasi pembayaran mengubah pesanan menjadi verifying; tombol bayar ulang tidak tersedia. Kontrol cek status disabled ketika busy, lalu tiket digital diterbitkan.
7. QR kedaluwarsa sementara pesanan aktif bertahan setelah refresh. Pembaruan menghasilkan versi QR baru pada pesanan sama; deadline pesanan tidak berubah.
8. Gangguan cek status menampilkan hasil belum diketahui; retry berhasil menerbitkan tiket.
9. Pesanan kedaluwarsa setelah refresh tidak memiliki QR atau aksi bayar.
10. Beranda, Tiket Saya, detail, pencarian, dan QRIS diperiksa terhadap struktur visual bukti aplikasi asli.

Bug revisi yang diperbaiki: atribut ID jadwal tidak dibaca oleh tombol lanjutkan; tanggal deadline mengambil tanggal perjalanan; offset sticky banner berbeda dari tinggi aktual; toast menutupi footer QRIS. Alur terkait diperiksa ulang setelah perbaikan.

## Batas verifikasi

Tampilan mendekati struktur aplikasi asli berdasarkan observasi langsung; ilustrasi, ikon, logo, dan font direkonstruksi atau dipilih sebagai padanan, bukan aset resmi yang menjamin kesamaan piksel. Data akun, kode pesanan, jadwal dan kursi di website merupakan contoh. Bukti aplikasi asli yang berisi data pribadi berada di luar proyek dan tidak dipublikasikan.

Tidak ada integrasi pemesanan, pembayaran, QRIS, deeplink, kursi atau tiket KAI nyata. Durasi 15 menit pesanan dan 9 menit QR adalah parameter simulasi, bukan spesifikasi produksi. Pembaruan QR merupakan usulan; produksi memerlukan verifikasi provider, invalidasi QR lama, dan idempotensi. Native date/select memakai popup dan format OS/browser. Unduh QR/tiket menghasilkan SVG contoh. Offline banner, reduced motion dan forced colors tersedia tetapi belum diuji dengan emulasi sistem. Pengujian lintas browser, audit aksesibilitas penuh, keyboard virtual dan backend belum dilakukan.
