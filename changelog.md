# Changelog

Catatan ini disusun pada 24 November 2026 dari hasil kerja dan riwayat source yang tersedia. Entri 23 November merupakan rekonstruksi perubahan yang terdokumentasi, bukan klaim bahwa changelog atau UX Skill lokal sudah tersedia sejak awal. Versi di bawah adalah label dokumentasi proyek, bukan Git tag/release yang telah diterbitkan.

## 1.1.1 — 2026-12-14

- Menerbitkan prototipe di [Vercel](https://access-qris-worksheet13.vercel.app/) dan memeriksa akses publik serta alur T1–T3.
- Menambahkan perbandingan implementasi dengan baseline PRD Only dan instrumen pengujian Worksheet 13.

## 1.1.0 — 2026-11-24

- Membuat repo private khusus `teguhsetia-commits/access-qris-prd-ux-skill` melalui akun browser yang diverifikasi, sesuai permintaan pengguna. Unggah source terpisah dari deployment website; server tetap berhenti.

- Membaca ZIP contoh: enam dokumen Word bernama Markdown dan presentasi PRD Overview; memakai struktur, bukan kebutuhan produk kalender.
- Menambahkan PRD.md, UX-SPEC.md, DESIGN-SYSTEM.md, INTERACTION-SPEC.md dan ACCEPTANCE-CRITERIA.md; melengkapi AGENTS.md serta rujukan agent/skill.
- Mempertahankan PRD utama di README sesuai ketentuan awal, menambahkan user needs/stories, page spec, flow, token, perilaku dan 26 kriteria penerimaan dengan status yang dibatasi bukti.
- Tidak mengubah kode website, menyalakan server, membuat studi/hasil eksperimen palsu, atau menerbitkan deployment baru.
- Menambahkan helper ekspor paket pengumpulan berbasis allowlist, ZIP terverifikasi dan manifest hash; arsip tidak membawa `.git`, `.openai`, screenshot/PDF pribadi atau cache dependency.
- Memvalidasi skill dengan validator resmi, memeriksa target tautan 17 dokumen, dan memeriksa ekspor uji 36 berkas. Tidak ada klaim semua kriteria browser atau studi usability sudah lulus.

## 1.0.0 — 2026-11-24

### Dokumentasi pengumpulan

- Menetapkan jalur **PRD Only + UX Skill** dan akun GitHub tujuan `teguhsetia-commits` sesuai pilihan pengguna.
- Mengembangkan README menjadi PRD: masalah, bukti, persona, tujuan, cakupan, kebutuhan FR-01–FR-12, kriteria penerimaan, state, risiko dan status pengumpulan.
- Menambahkan `agent.md`, pengarah `AGENTS.md`, serta UX Skill `access-qris-ux` dengan referensi riset, keterlacakan dan skenario evaluasi.
- Menyiapkan source untuk unggah terpisah tanpa linkage hosting lama dan bukti privat. Repo GitHub belum dibuat atau diisi melalui akun tujuan.
- Mempertahankan mode lokal tanpa menyalakan server atau melakukan deployment baru.

### Verifikasi

- Hasil tes paket pengumpulan dan validator skill dicatat dalam `QA.md` setelah pemeriksaan dijalankan.
- Tes domain pada 24 November: 12 lulus; verifier token/aset lulus.
- Tidak ada klaim pengujian pengguna independen, kesamaan piksel dengan aplikasi asli, atau integrasi pembayaran produksi.

## 0.2.0 — 2026-11-23

### Perubahan berdasarkan walkthrough HP

- Mengganti UI awal dengan struktur mobile yang mendekati aplikasi asli: beranda, layanan, navigasi bawah, booking bertahap, Tiket Saya dan detail.
- Menyediakan akses Lanjutkan pembayaran dari kartu dan detail pesanan.
- Memisahkan deadline QR dan pesanan, mempertahankan identitas saat akses ulang, serta menambahkan usulan pembaruan QR pada pesanan sama.
- Memakai kursi otomatis untuk fixture lokal Supas dan pilihan manual untuk fixture antarkota.
- Menyediakan skenario aktif, QR expired, verifikasi tertunda, gangguan cek status, pesanan expired dan daftar kosong.
- Memperbaiki pembacaan ID jadwal pada tombol lanjutkan, tanggal deadline, offset banner sticky, dan posisi toast pada QRIS.

### Verifikasi dan operasional

- Dua belas tes domain dan pemeriksaan token/aset lulus; alur browser pada viewport sempit serta desktop diperiksa. Batas pemeriksaan ada di `QA.md`.
- Source revisi tercatat pada commit `cb252226b692395ba41a9ca7c9d771f3bb44872e` di repositori Sites sebelumnya.
- Pengguna kemudian memilih localhost dan meminta server dihentikan. Port 4173 dikonfirmasi tidak memiliki listener pada akhir sesi penghentian. Status hosting lama tidak disamakan dengan server lokal.

## 0.1.0 — 2026-11-23

- Menyusun prototipe website awal dari Worksheet 1–8: pencarian, pemesanan, QRIS demo, status, tiket dan bantuan.
- Memakai data sintetis di browser, deadline absolut dan transisi status terpusat.
- Menyusun `PRODUCT.md`, `DESIGN.md`, `UX-CONTRACT.md` serta pemeriksaan awal.
- Snapshot awal tersedia sebagai commit `24ee2848f0c3611110f4727cb1a5acb42ac0dd4f` pada source Sites terdahulu. Ini bukan baseline eksperimen PRD Only.
