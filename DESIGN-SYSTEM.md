# Design System — Access QRIS

Versi 1.1 · 24 November 2026 · Acuan [UX-SPEC](UX-SPEC.md).

Dokumen ini menyajikan sistem visual mengikuti format contoh. **[DESIGN.md](DESIGN.md)** tetap konteks desain yang dipelihara; **`dist/styles.css :root`** memiliki nilai token runtime dan `verify.mjs` memeriksa warna terhadap DESIGN.md. Ubah sumber terkait bersama-sama untuk menghindari drift.

## 1. Design direction

Tampilan mengikuti struktur Access by KAI dari observasi HP: gradasi ungu-magenta, wallet putih bertumpuk, layanan bulat, kartu tiket dan aksi biru. Gunakan bahasa Indonesia dan hierarki transaksi yang jelas. Aset SVG direkonstruksi dan Nunito Sans dipilih sebagai padanan; font/aset asli serta kesamaan piksel belum diverifikasi.

## 2. Color system

| Token CSS | Hex | Pemakaian |
|---|---|---|
| `--primary` | #1657EF | Aksi utama, tautan dan navigasi aktif. |
| `--primary-hover` | #1046CB | Hover aksi utama. |
| `--purple` | #6930DF | Identitas perjalanan, hero dan konteks. |
| `--magenta` | #B91DDB | Gradasi hero. |
| `--ink` | #15151A | Teks utama. |
| `--muted` | #74747D | Informasi sekunder. |
| `--background` | #ECEEF5 | Latar desktop. |
| `--surface` | #FFFFFF | Panel dan kartu. |
| `--line` | #E4E4E9 | Pemisah dan border. |
| `--lavender` | #F0EBFB | Konteks status netral/ungu. |
| `--orange` | #FF7A00 | Penanda pending dan perhatian waktu. |
| `--success` | #257B42 | Status sukses. |
| `--warning` | #C85723 | Informasi batas waktu/peringatan. |
| `--danger` | #BE1748 | Error dan aksi pembatalan. |

Status selalu menyertakan label, bukan warna saja. Countdown pending memakai gradasi cyan-biru-ungu; angka tabular pada kartu putih. Kontras belum diaudit menyeluruh, sehingga palet tidak diklaim otomatis memenuhi seluruh WCAG.

## 3. Typography

Font lokal `assets/nunito-variable.woff2`, alias CSS `Access`, fallback Segoe UI/sans-serif; rentang font yang dipakai 400–800. Lisensi OFL disertakan. Ukuran umum: body 16px, judul 18–25px, informasi transaksi 14–16px, metadata 12–13px. Nama dan beberapa label padat mengikuti referensi mobile; evaluasi keterbacaan tetap diperlukan pada ukuran terkecil. Angka waktu/nominal memakai lebar tabular bila sesuai.

## 4. Spacing, shape dan layout

| Aspek | Nilai/pola implementasi |
|---|---|
| Lebar panel | `--app-width:440px`; penuh bila layar lebih sempit. |
| Padding utama | Umumnya 18px; variasi padat 12–16px sesuai komponen. |
| Jarak kelompok | Umumnya 20–24px. |
| Radius | `--radius:10px`, `--radius-lg:20px`; tombol 9px, kartu 14–20px. |
| Header | Tinggi 65px; offset sticky mengikuti banner prototipe 36px. |
| Breakpoint | Penyesuaian padat ≤380px; label desktop mulai 800px. |
| Scroll | Scroll dokumen alami dan scrollbar yang terlihat; tidak ada scroll layar utama bersarang. |
| Footer | Fixed bottom nav atau action bar sesuai rute; konten harus memiliki ruang bawah. |

Nilai ini mendokumentasikan UI saat ini, bukan menyalin skala 4px/sidebar dari contoh kalender. Jangan mengubah semua spacing aplikasi hanya untuk menyamakan produk contoh.

## 5. Component specifications

| Komponen | Spesifikasi dan state | Owner |
|---|---|---|
| Button | Aksi utama minimum 48px, font 16px, radius 9px; secondary outline, ghost, danger; hover/focus/disabled/busy. | `button`, `.button`. |
| Icon button | Umumnya 40px, label aksesibel jika tanpa teks; variasi header padat didokumentasikan pada CSS. | `.icon-button`. |
| Field | Label di atas nilai, select/date native, error dekat field, fokus terlihat. | `nativeField`, `.native-field`. |
| Card perjalanan | Nama/nomor/kelas, timeline dua stasiun, waktu/tanggal; border ringan. | `tripCard`. |
| Card pesanan | Kode, status, waktu, nominal dan aksi sesuai state. | `pendingCard`. |
| Status badge | Label pendek dengan warna konsisten; pending/verifying/paid/terminal dibedakan teks. | `.badge`, `labels`. |
| Navigation | Lima tab ikon+label; active background dan aria-current. | `frame`. |
| Countdown | Kotak Jam/Menit/Detik; tanggal/jam absolut order; label masa QR terpisah. | `countdownPanel`, `dualTime`. |
| Dialog | Native dialog, latar inert, tombol tutup, Escape, fokus kembali; gaya putih bersudut. | `openDialog`, `closeDialog`. |
| Toast | Region tunggal, sekitar 4,5 detik; berada di atas bottom actions; informasi kritis juga inline. | `notify`, `#toast`. |
| QR/tiket | SVG DEMO, ukuran stabil, label aksesibel dan disclaimer tidak berlaku. | `qrSvg`, `qris`, `ticket`. |

Semua variasi berbagi owner. Hindari membuat gaya atau aturan status terpisah di setiap layar.

## 6. Iconography dan imagery

Ikon SVG dikelola di `dist/icons.mjs`. Hero stasiun, ilustrasi kereta, empty ticket dan mark KAI adalah rekonstruksi vektor, bukan screenshot akun asli. Ikon dekoratif tidak menambah pembacaan yang berulang; icon-only actions memerlukan nama aksesibel. Jangan memakai data/QR HP asli sebagai tekstur atau aset.

## 7. Motion dan responsive states

Motion terbatas pada transisi pendek dan spinner busy; reduced-motion mematikan animasi. Forced colors memakai warna/outline sistem. Native date/select mengikuti popup OS. Desktop menjaga panel mobile sesuai pilihan pengguna; tablet tidak memiliki sidebar terpisah.

## 8. Design acceptance

Periksa konsistensi button/card/form di semua rute, overflow pada lebar kecil, fokus yang tidak tertutup footer, keterbacaan waktu, dan status yang dapat dipahami tanpa warna. `verify.mjs` memeriksa token/aset dan dukungan media, bukan kualitas visual atau kontras penuh. Hasil visual historis dan batasnya ada pada [QA.md](QA.md); kriteria formal ada di [ACCEPTANCE-CRITERIA.md](ACCEPTANCE-CRITERIA.md).
