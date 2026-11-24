# PRD — Access QRIS: Kelanjutan Pembayaran dan Kepastian Tiket

| Identitas | Keterangan |
|---|---|
| Mahasiswa | Teguh Setia |
| NIM | 202310370311061 |
| Mata kuliah | Rekayasa Interaksi |
| Jalur pengumpulan | **PRD Only + UX Skill** |
| Produk yang dievaluasi | Access by KAI |
| Bentuk implementasi | Website prototipe sebelum tahap mobile |
| Versi dokumen | 1.1 — 24 November 2026 |
| Status | Prototipe lokal; repositori khusus PRD + UX Skill tersedia |
| Pemilik GitHub tujuan | [teguhsetia-commits](https://github.com/teguhsetia-commits) |
| Repositori GitHub | [teguhsetia-commits/access-qris-prd-ux-skill](https://github.com/teguhsetia-commits/access-qris-prd-ux-skill) — private |

Dokumen README ini adalah **Product Requirements Document (PRD)** sekaligus pintu masuk pengumpulan. Website merupakan prototipe akademik; seluruh transaksi disimulasikan dan tidak berafiliasi dengan KAI. Versi ini memakai pendekatan UX dan bukan hasil eksperimen PRD Only. Jangan menganggap dua salinan kode yang sama sebagai pembandingan kedua pendekatan.

Format disesuaikan dengan contoh ZIP dari pengguna: [PRD.md](PRD.md), [UX-SPEC.md](UX-SPEC.md), [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md), [INTERACTION-SPEC.md](INTERACTION-SPEC.md), [ACCEPTANCE-CRITERIA.md](ACCEPTANCE-CRITERIA.md), dan [AGENTS.md](AGENTS.md). README tetap memuat PRD lengkap sesuai ketentuan pengumpulan. Dokumen contoh kalender dipakai sebagai struktur, bukan sebagai kebutuhan Access QRIS. Presentasi contoh menerangkan metode eksperimen; belum ada permintaan membuat presentasi baru.

## 1. Ringkasan produk

Pengguna yang meninggalkan halaman QRIS perlu bisa kembali ke pembayaran pada pesanan aktif yang sama. Setelah membayar melalui aplikasi lain, pengguna membutuhkan status yang jelas dan akses ke tiket tanpa terdorong membayar ulang. Prototipe mempertahankan struktur visual aplikasi yang diamati, menambahkan akses **Lanjutkan pembayaran**, serta memisahkan masa berlaku QR dari batas pembayaran pesanan.

Website dipakai untuk menilai alur dan tampilan dengan biaya revisi lebih rendah sebelum pengembangan mobile. Jadwal, tarif, penumpang, kursi, kode dan QR di website adalah data contoh.

## 2. Masalah dan dasar riset

| Sumber | Temuan yang dipakai | Batas kesimpulan |
|---|---|---|
| Worksheet 1–3 | Pesanan masih aktif, tetapi akses kembali ke QRIS tidak terlihat jelas setelah halaman ditinggalkan. | Observasi pada alur yang didokumentasikan, bukan klaim semua versi aplikasi. |
| Worksheet 4 | Rencana evaluasi navigasi, pemilihan kursi, dan konfirmasi pembayaran antarkota. | Rencana lima peserta; tidak dianggap sebagai hasil pengujian yang sudah dilaksanakan. |
| Worksheet 5 | Tiga transkrip wawancara: langkah screenshot/galeri, tekanan waktu, penundaan status dan kepastian tiket. | Sampel kualitatif kecil; tidak mewakili seluruh pengguna. |
| Worksheet 6–7 | Persona Raka berbasis R2 dan perjalanan pembayaran pada ponsel yang sama. | Persona sintesis, bukan identitas atau demografi seluruh pengguna. |
| Worksheet 8 | Prioritas transparansi status, akses tiket, perpindahan pembayaran, nominal/waktu, dan bantuan. | Kebutuhan desain; manfaat solusi masih perlu diuji. |
| Walkthrough HP, 23 November 2026 | Satu booking uji Supas tanpa pembayaran; QR awal terlihat, akses ulang tidak terlihat pada dua jalur detail yang diperiksa; kursi lokal otomatis. | Walkthrough satu sesi, bukan usability test dengan peserta independen. Versi aplikasi belum diverifikasi. |

Ringkasan bukti yang aman dibagikan ada di [referensi riset UX](.agents/skills/access-qris-ux/references/research.md). PDF asli dan screenshot HP yang memuat informasi pribadi tidak dimasukkan ke repositori pengumpulan.

## 3. Pengguna dan tujuan

Pengguna utama adalah penumpang yang memilih QRIS dan aplikasi pembayaran pada ponsel yang sama. Persona desain **Raka** mewakili pengguna rutin rute Surabaya–Malang, sekitar 2–3 kali per bulan, berdasarkan R2. Fixture walkthrough Waru–Wonokromo melengkapi skenario lokal; jangan menyamakan kedua rute sebagai bukti yang identik.

Tujuan pengguna:

1. Menemukan kembali pembayaran pada pesanan aktif tanpa memesan ulang.
2. Memeriksa nominal serta masa berlaku sebelum membayar.
3. Memahami perbedaan menunggu pembayaran, verifikasi, dan tiket aktif.
4. Menemukan tiket setelah pembayaran terverifikasi.

## 4. Tujuan produk dan evaluasi

| Sasaran | Kriteria prototipe | Rencana ukur berikutnya |
|---|---|---|
| Kontinuitas pembayaran | Buka ulang dan refresh mempertahankan ID pesanan, versi QR aktif dan deadline. | Peserta berhasil kembali ke QR tanpa booking baru atau bantuan moderator. |
| Kejelasan status | Saat verifying, tombol bayar ulang tidak tersedia dan tersedia cek status/bantuan. | Peserta dapat menjelaskan langkah aman saat status tertunda. |
| Akses tiket | Hasil verifikasi sukses menyediakan tiket digital dan akses dari Tiket Saya. | Peserta menemukan tiket aktif setelah skenario pembayaran. |
| Informasi waktu | Deadline QR dan pesanan ditampilkan terpisah, dengan nominal konsisten. | Peserta dapat membedakan kedua batas waktu. |

Ukuran evaluasi mencakup keberhasilan tugas, waktu tugas, kebutuhan bantuan, kesalahan, serta penilaian kemudahan. Belum ada angka peningkatan, baseline pengguna, SUS atau hasil usability test independen. Target numerik ditetapkan sebelum pengujian berikutnya dan dilaporkan terpisah dari hasil aktual.

## 5. Ruang lingkup

**Termasuk:** beranda, pencarian fixture lokal/antarkota, daftar jadwal, penumpang contoh, kursi lokal otomatis atau pilihan kursi antarkota, ulasan, metode/instruksi QRIS, QR demo, Tiket Saya, detail, status verifikasi, tiket digital, bantuan, dan skenario uji.

**Di luar tahap ini:** autentikasi asli, jadwal/inventori real-time, booking KAI, payment gateway, deeplink bank nyata, refund, notifikasi ke petugas, data pribadi asli, dan aplikasi mobile. Pengembangan mobile menunggu persetujuan website. Tidak ada penghapusan atau pembayaran terhadap pesanan HP asli.

## 6. Kebutuhan fungsional dan kriteria penerimaan

| ID | Prioritas | Kebutuhan dan kriteria penerimaan |
|---|---|---|
| FR-01 | Tinggi | Pencarian memvalidasi stasiun berbeda, tanggal kalender valid, dan jumlah penumpang. Kesalahan ditampilkan dekat field; nilai tidak hilang. |
| FR-02 | Tinggi | Checkout menampilkan jadwal, nominal, penumpang dan kursi. Lokal Supas memakai kursi otomatis; pilihan manual antarkota tercermin pada ulasan. |
| FR-03 | Tinggi | Pembuatan pesanan dilakukan setelah ulasan simulasi; pesanan aktif perjalanan/tanggal/jumlah penumpang yang sama tidak dibuat ulang melalui jalur ini. |
| FR-04 | Tinggi | Tiket Saya dan detail menyediakan Lanjutkan pembayaran untuk pesanan pending. Membuka ulang QR aktif mempertahankan ID, QR, nominal dan kedua deadline. |
| FR-05 | Tinggi | QR demo menampilkan nominal serta tanggal/jam berlaku. QR tidak dapat dipakai setelah kedaluwarsa; refresh tidak memperpanjang waktunya. |
| FR-06 | Tinggi | Simulasi bayar mengubah pending menjadi verifying. Selama verifying, bayar ulang dan pembatalan diblokir; deadline pending tidak menetapkan gagal bayar. |
| FR-07 | Tinggi | Cek status memberi feedback busy, mencegah pemanggilan bersamaan, dan mempertahankan ketidakpastian jika pemeriksaan demo gagal. Retry tersedia. |
| FR-08 | Tinggi | Verifikasi sukses menerbitkan satu tiket demo dan menampilkan akses tiket. Status paid tidak kembali ke pending. |
| FR-09 | Menengah | Pending dapat dibatalkan melalui dialog konfirmasi. Pesanan cancelled/expired tidak menampilkan aksi bayar. |
| FR-10 | Menengah | QR expired dengan pesanan masih pending dapat diperbarui melalui pemeriksaan simulasi; ID/deadline pesanan tetap, versi QR meningkat. Ini usulan desain, bukan kemampuan API KAI yang terverifikasi. |
| FR-11 | Menengah | Bantuan menjelaskan status tertunda dan mengarahkan cek status sebelum mencoba pembayaran lagi. Tidak mengklaim saldo sungguhan terpotong atau diterima. |
| FR-12 | Menengah | Penyimpanan lokal divalidasi. Data rusak dipulihkan sebagai data demo dengan pemberitahuan; kegagalan penyimpanan memberi batasan yang terlihat. |

## 7. Aturan status dan waktu

```mermaid
stateDiagram-v2
  [*] --> pending
  pending --> verifying: simulasi bayar dengan QR aktif
  pending --> expired: deadline pesanan terlewati
  pending --> cancelled: konfirmasi pembatalan
  verifying --> verifying: cek tertunda atau gangguan sementara
  verifying --> paid: hasil verifikasi demo sukses
  paid --> [*]
  expired --> [*]
  cancelled --> [*]
```

- Deadline pesanan absolut contoh: 15 menit dari pembuatan; QR contoh: 9 menit, maksimal sampai deadline pesanan. Keduanya parameter simulasi, bukan SLA KAI.
- QR aktif yang dibuka ulang tidak dibuat ulang. Download, perpindahan halaman dan refresh tidak mereset waktu.
- QR dapat expired sebelum pesanan. RENEW_QR mengganti identitas QR pada pesanan sama dan tidak memperpanjang pesanan.
- Produksi membutuhkan pemeriksaan pembayaran aktual, invalidasi kode lama, idempotensi, dan aturan provider yang terverifikasi. Local storage tidak menjamin pembayaran produksi aman atau sinkron lintas perangkat.
- State verifying menyatakan hasil belum pasti. Gangguan pengecekan tidak otomatis berarti pembayaran gagal.

Sumber aturan implementasi: [PRODUCT.md](PRODUCT.md) dan [dist/domain.mjs](dist/domain.mjs).

## 8. Alur utama dan perilaku UX

**Pemesanan:** Beranda → Lokal/Antarkota → Pencarian → Jadwal → Penumpang → Kursi → Layanan lain → Ulasan → Metode → Instruksi → QRIS.

**Akses ulang:** QRIS → Beranda → Tiket Saya → Detail → Lanjutkan pembayaran → QR yang sama jika masih aktif.

**Verifikasi:** QRIS → simulator pembayaran → verifying → cek status → tiket digital. Jika hasil cek belum diketahui, tampilkan pesan pemulihan dan retry; jangan menawarkan pembayaran ulang.

**QR kedaluwarsa:** pesanan pending → jelaskan QR tidak aktif → periksa & perbarui QR → QR versi baru pada pesanan sama. Jika pesanan juga expired, arahkan ke pencarian baru.

Struktur UI mendekati aplikasi asli: header ungu-magenta, kartu tiket, ikon layanan, lima navigasi bawah, tahapan booking, dan aksi transaksi tetap. Font/ilustrasi/ikon merupakan padanan atau rekonstruksi; kesamaan piksel tidak dijamin. Perbaikan UX tetap dipertahankan meski tidak ada pada referensi asli.

## 9. Kebutuhan nonfungsional

| Aspek | Kebutuhan |
|---|---|
| Responsif | Panel maksimal 440px di desktop; mobile mengisi lebar tersedia; tidak ada overflow horizontal pada layar yang diperiksa. |
| Aksesibilitas | Label form terkait input, pesan invalid, fokus terlihat, navigasi keyboard, dialog dengan pemulihan fokus, status berbasis teks, reduced motion dan forced colors. Audit aksesibilitas penuh masih diperlukan. |
| Bahasa | Indonesia, format id-ID dan IDR, jam jadwal WIB. Native date/select mengikuti OS/browser. |
| Privasi | Hanya data sintetis; tanpa NIK, PIN, OTP, rekening, QR pembayaran nyata, telemetry atau SDK eksternal. |
| Ketahanan | Deadline berdasarkan timestamp, data lokal divalidasi, empty/error/busy/expired states dapat dicoba. |
| Teknologi | HTML/CSS/JavaScript ES modules, Node.js untuk server dan tes; tanpa dependensi aplikasi atau build. |

## 10. UX Skill dan instruksi agen

Skill proyek: **[access-qris-ux](.agents/skills/access-qris-ux/SKILL.md)**. Paket berisi:

- `SKILL.md`: kapan digunakan, sumber aturan, alur kerja dan batas keputusan.
- `references/research.md`: dasar persona, problem dan batas bukti Worksheet 1–8.
- `references/traceability.md`: hubungan kebutuhan, keputusan, layar dan verifikasi.
- `references/usability-scenarios.md`: skenario evaluasi serta pencatatan hasil.
- `agents/openai.yaml`: metadata pemilihan skill.

Spesifikasi produk pada enam dokumen root melengkapi skill yang dapat ditemukan agen. `PRD.md` menambahkan user needs/stories dan asumsi; `UX-SPEC.md` menjabarkan IA/halaman/flow; `DESIGN-SYSTEM.md` merangkum sistem visual; `INTERACTION-SPEC.md` merinci perilaku; `ACCEPTANCE-CRITERIA.md` memuat Given/When/Then dan status uji. `AGENTS.md` mengarahkan proses kerja lewat `agent.md`. Isi contoh bukan instruksi yang membatalkan pilihan lokal atau batas simulasi pengguna.

Instruksi proyek berada di **[agent.md](agent.md)**. `AGENTS.md` meneruskannya agar terbaca oleh agen yang mengenali nama tersebut. Skill lokal dibuat pada 24 November 2026 untuk memformalkan dan melanjutkan pekerjaan UX; tidak diklaim telah dipakai dengan nama ini pada implementasi 23 November. Panduan frontend/UX eksternal juga digunakan dalam pengerjaan sebelumnya; paket proyek ini tidak menyalin isi plugin tersebut.

## 11. Source code dan menjalankan lokal

```text
dist/                 halaman dan aset website
tests/                tes aturan domain
.agents/skills/       UX Skill proyek
agent.md              instruksi proyek untuk agen
AGENTS.md             pengarah instruksi yang dapat ditemukan agen
README.md             PRD ini
changelog.md          riwayat perubahan yang terdokumentasi
DESIGN.md             sistem visual
PRD.md                susunan PRD pendamping dan user stories
UX-SPEC.md            IA, halaman, journey dan user flows
DESIGN-SYSTEM.md      spesifikasi visual sesuai format contoh
INTERACTION-SPEC.md   trigger, validasi, status dan pemulihan
ACCEPTANCE-CRITERIA.md kriteria Given/When/Then dan status uji
UX-CONTRACT.md        perilaku lintas layar
PRODUCT.md            aturan produk dan batas bukti
QA.md                 hasil pemeriksaan serta keterbatasannya
server.mjs            server lokal port 4173
scripts/              ekspor paket pengumpulan tanpa bukti privat
```

Memerlukan Node.js dengan dukungan `node --test` dan ES modules; Node 22 atau lebih baru dapat digunakan. Tanpa instalasi dependency aplikasi:

```sh
npm start
```

Buka **http://127.0.0.1:4173/**. Hentikan dari terminal dengan **Ctrl+C**. Data simulasi tersimpan pada browser/origin tersebut; data browser hosting lama tidak otomatis berpindah. Gunakan Skenario uji untuk reset.

Paket source dapat diekspor ulang dengan `python scripts/package_submission.py --output <folder-kosong-di-workspace>`. Helper hanya memakai pustaka standar Python, tidak menjalankan server, mengecualikan konfigurasi hosting dan bukti privat, serta membuat ZIP dan manifest hash. Pilih folder baru untuk ekspor berikutnya agar paket yang sudah direview tidak tertimpa.

Mulai 23 November 2026, pengguna memilih pengerjaan lokal. **Jangan mengaktifkan server, menerbitkan ke hosting atau membuka port jaringan tanpa permintaan berikutnya.** Server tidak dijalankan saat pengumpulan. Pada 24 November pengguna mengizinkan pembuatan dan pengisian repo baru PRD + UX melalui akun yang login di browser. Penyimpanan source di GitHub bukan deployment website; tidak ada deployment baru untuk pengumpulan ini.

## 12. Validasi dan status pengumpulan

```sh
npm test
npm run verify
```

Dua belas tes domain mencakup identitas/deadline, masa QR, pembaruan kode, verifikasi, larangan bayar ulang, retry, pembatalan, pilihan kursi, form dan storage. Hasil browser terdahulu serta batas validasi ada di [QA.md](QA.md). Skenario usability baru belum dijalankan dengan peserta.

| Ketentuan jalur PRD + UX Skill | Bukti lokal | Status |
|---|---|---|
| Repo GitHub terpisah dari PRD Only | [teguhsetia-commits/access-qris-prd-ux-skill](https://github.com/teguhsetia-commits/access-qris-prd-ux-skill) | Repo khusus jalur ini; private. |
| PRD dalam README | Dokumen ini | Siap lokal. |
| changelog.md | [changelog.md](changelog.md) | Siap lokal; tidak mengarang riwayat commit. |
| UX Skill lengkap | [.agents/skills/access-qris-ux/](.agents/skills/access-qris-ux/SKILL.md) | Siap lokal; validator format dan review skenario dicatat terpisah. |
| Enam spesifikasi mengikuti contoh | PRD, UX-SPEC, DESIGN-SYSTEM, INTERACTION-SPEC, ACCEPTANCE-CRITERIA, AGENTS | Tersedia dalam Markdown; status penerimaan tidak diasumsikan lulus seluruhnya. |
| agent.md | [agent.md](agent.md) | Siap lokal. |
| Source code | `dist/`, `tests/`, `server.mjs`, `verify.mjs` | Tersedia. |
| Deployment daring | Belum disiapkan untuk akun tujuan | Menunggu permintaan; saat ini mode lokal. |

## 13. Risiko dan langkah berikutnya

Risiko utama adalah menyamakan perilaku demo dengan transaksi nyata, menyalin data pribadi dari bukti HP, atau mengklaim peningkatan UX sebelum pengukuran. Simulasi selalu dilabeli, bukti asli tetap privat, dan klaim dibatasi pada pemeriksaan yang tercatat.

Langkah berikutnya: review berkas dan riwayat pada repo ini. Repo private memerlukan akses yang sesuai bila akan dibagikan kepada dosen; perubahan visibilitas atau undangan dilakukan atas permintaan pengguna. Setelah website disetujui, lakukan pengujian pengguna dan tetapkan rencana mobile. Bila memerlukan deployment daring, pilih hosting dan izin publikasi sesuai instruksi berikutnya.
