# Ringkasan bukti UX

## Sumber dan tingkat kepastian

Ringkasan ini berasal dari delapan worksheet Teguh Setia (202310370311061) yang telah dibaca dalam pengerjaan. Dokumen asli dan bukti HP tetap di workspace privat. Ringkasan bukan transkrip wawancara lengkap dan bukan bukti pengujian solusi yang baru.

| Sumber | Isi relevan | Dipakai untuk |
|---|---|---|
| WS1 — UX Detective | Dokumentasi alur QRIS dan hambatan kembali ke pembayaran setelah halaman ditinggalkan. | Akses ulang di Tiket Saya/detail. |
| WS2 — Design Challenge | Pesanan aktif, countdown berjalan, akses melanjutkan QRIS tidak terlihat jelas. Penyebab masih dugaan. | Menjaga kontinuitas satu pesanan; membatasi klaim sebab. |
| WS3 — User & Stakeholder | Konteks penumpang dan pihak yang terkait penyelesaian transaksi. | Fokus pada tujuan penumpang; prototipe tidak mengklaim mewakili sistem internal KAI/provider. |
| WS4 — UX Research Plan | Rencana navigasi, kursi dan timeout pembayaran antarkota; lima peserta direncanakan. | Referensi rencana; bukan lima peserta yang telah diuji. |
| WS5 — User Interview | Tiga transkrip R1–R3: screenshot/galeri, perpindahan aplikasi, waktu dan kepastian hasil/tiket. | Mengurangi beban langkah; feedback status dan pemulihan. |
| WS6 — Empathy Map & Persona | Raka berbasis R2: rutin Surabaya–Malang, 2–3 kali/bulan, pembayaran di ponsel yang sama. | Persona desain yang sadar waktu dan ingin kepastian; demografi tambahan tidak diasumsikan. |
| WS7 — User Journey | Pemesanan, membawa QR ke aplikasi pembayaran, membayar, kembali memeriksa, mendapatkan tiket. | Keutuhan perjalanan dan state setelah kembali. |
| WS8 — UX Requirements | Status transparan, akses tiket, perpindahan ringkas, nominal/waktu terlihat, bantuan saat tertunda. | Prioritas fitur dan kriteria penerimaan PRD. |

## Sintesis yang dipakai

**Masalah utama:** ketika pesanan masih aktif, pengguna yang keluar dari QRIS memerlukan jalan kembali yang jelas. **Masalah terkait:** langkah manual antar aplikasi dan hasil pembayaran yang belum jelas menambah tekanan, sehingga pengguna memerlukan petunjuk aman dan akses tiket.

**Persona:** Raka merupakan sintesis R2, bukan akun nyata. Tujuannya mendapat tiket sesuai jadwal/kursi, membayar praktis, dan memahami hasil transaksi. Jangan mengarang usia, profesi, perangkat, literasi digital, atau tingkat kecemasan terukur yang tidak ada di bukti.

**Hipotesis solusi:** akses Lanjutkan pembayaran pada pesanan sama serta pembedaan status/deadline membuat kelanjutan tugas lebih jelas. Belum terbukti meningkatkan keberhasilan atau menurunkan waktu tugas melalui studi pembanding.

## Walkthrough aplikasi asli

Pada 23 November 2026 dilakukan satu booking uji yang diizinkan sampai QRIS **tanpa membayar**. Perjalanan lokal Supas 454 Waru–Wonokromo menjadi fixture contoh. Kursi diberikan otomatis; layanan tambahan pada jalur itu tidak tersedia. QR terlihat saat awal; akses kembali ke QR tidak terlihat pada dua jalur detail yang diperiksa. QR dan pesanan memperlihatkan batas waktu berbeda. Sebab teknis dan versi aplikasi belum dipastikan.

Walkthrough ini menginformasikan struktur UI dan memperkuat kebutuhan pemeriksaan akses ulang, tetapi tidak membuktikan seluruh pengguna atau versi mengalami bug yang sama. Angka 15 menit pesanan/9 menit QR dipilih sebagai parameter demo, bukan durasi produksi yang diturunkan dari satu rekaman.

## Pembedaan bukti dan usulan

| Pernyataan | Status |
|---|---|
| Ada kesulitan menemukan akses QR pada alur yang didokumentasikan. | Bukti observasi terbatas. |
| Responden menyebut langkah manual dan ketidakpastian hasil. | Temuan wawancara yang dilaporkan worksheet. |
| Menambahkan tombol resume mempertahankan satu pesanan di prototipe. | Keputusan implementasi yang diuji secara teknis. |
| Pembaruan QR dengan pemeriksaan status akan didukung provider. | Belum diketahui; hanya simulasi/usulan. |
| Solusi meningkatkan konversi atau mencegah semua pembayaran ganda. | Belum diukur; jangan diklaim. |

## Privasi dan publikasi

Repositori pengumpulan memuat sintesis ini, source sintetis dan hasil teknis. Jangan mengunggah PDF mentah, identitas responden, screenshot booking aktif, saldo atau QR HP asli tanpa keputusan tersendiri yang sesuai. Kode QR website bertanda DEMO dan tidak dapat digunakan membayar atau check-in.
