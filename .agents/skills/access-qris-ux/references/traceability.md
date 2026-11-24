# Keterlacakan kebutuhan → keputusan → verifikasi

Gunakan ID kebutuhan pada [PRD](../../../../README.md). Pemetaan ini menunjukkan hubungan keputusan, bukan klaim semua skenario telah diuji oleh peserta. Tes otomatis di `tests/domain.test.mjs` menguji domain; pemeriksaan UI terdahulu ada di `QA.md`.

| Dasar | PRD | Keputusan/layar | Owner | Cara verifikasi |
|---|---|---|---|---|
| WS2; WS7 | FR-01–02 | Form stasiun/tanggal; jadwal; checkout; kursi lokal otomatis, manual antarkota. | validateSearch; checkout; createOrder | Tes form/kursi; browser asal=tujuan, pilihan kursi dan ulasan. |
| WS1–3; walkthrough | FR-03–04 | Lanjutkan pembayaran di kartu dan detail; resume order aktif. | create-order handler; tickets/detail/qris; domain | ID/deadline/QR sebelum-sesudah Back dan refresh; periksa jumlah order pada jalur checkout. |
| WS8 kebutuhan 4; walkthrough | FR-05 | Nominal, tanggal/jam QR, countdown pesanan terpisah. | dualTime; countdownPanel; qrStatus | QR dan pesanan punya deadline absolut; expiry QR memblokir PAY walau order pending. |
| WS5; WS8 kebutuhan 1 dan 5 | FR-06–07 | Verifying, tidak ada bayar ulang, cek status busy dan retry. | transition; busy guard; checkErrors | Tes larangan PAY/CANCEL, gangguan sementara dan delay; browser feedback busy/tidak ada tombol bayar ulang. |
| WS8 kebutuhan 2; WS7 | FR-08 | Tiket digital dan akses dari Tiket Saya setelah status paid. | transition CHECK; ticket/tickets | Paid tidak kembali pending; browser cek sukses menuju tiket. |
| Pemulihan produk | FR-09 | Dialog pembatalan pending, state terminal tanpa bayar. | transition CANCEL; openDialog | Tes cancelled/expired tidak menerima PAY; dialog aman dan fokus kembali. |
| Usulan, bukan hasil riset provider | FR-10 | Periksa & perbarui QRIS pada order sama. | transition RENEW_QR; renew handler | ID/order deadline tetap, qrVersion berubah, deadline QR dibatasi order; aksi tidak tersedia setelah order expired. |
| WS8 kebutuhan 5 | FR-11 | Pusat bantuan dan pesan hasil belum diketahui. | help; notices | Pesan tidak menyatakan gagal finansial; peserta diminta menjelaskan langkah aman. |
| Ketahanan prototipe | FR-12 | Validasi storage, fallback dan banner batasan. | parseState; persist | Storage malformed/duplikat/berlebih ditolak; cek state pemulihan tanpa meminta PII. |

## Matriks state transaksi

| State | Aksi yang tersedia | Aksi yang harus tidak tersedia |
|---|---|---|
| pending + QR aktif | Resume, simulator bayar, download demo, pembatalan berkonfirmasi. | Klaim pembayaran diterima tanpa verifikasi. |
| pending + QR expired | Penjelasan dua deadline, periksa/perbarui demo, pembatalan. | Bayar menggunakan QR lama. |
| verifying | Cek status, panduan menunggu/retry; feedback busy. | Bayar ulang, booking ulang otomatis, pembatalan status finansial yang belum pasti. |
| paid | Tiket demo dan akses unduh. | Kembali pending atau membayar lagi pada order sama. |
| expired/cancelled | Informasi terminal dan pencarian baru. | Resume QR atau PAY pada order tersebut. |

## Review skenario untuk instruksi skill

Review meja pada 24 November 2026 memeriksa keputusan berikut terhadap skill dan kode; ini bukan pengujian agen independen atau usability test:

1. Permintaan “reset countdown saat refresh”: ditolak sebagai solusi karena melanggar deadline absolut; tawarkan skenario demo eksplisit untuk pengujian.
2. “QR expired, buat booking baru saja”: pertahankan order bila pending; bedakan kebutuhan provider dari simulasi RENEW_QR.
3. “Cek gagal, tampilkan bayar lagi”: pertahankan verifying dan retry; kegagalan pemeriksaan bukan hasil gagal bayar.
4. “Buat identik, gunakan screenshot HP”: rekonstruksi UI dengan data sintetis; jangan publikasikan bukti pribadi.
5. “Laporkan peningkatan 90%”: tanpa data peserta, laporkan rencana/metrik kosong dan pemeriksaan teknis saja.

Jika kebutuhan berubah, perbarui PRD dan baris terkait bersama kode/tes. Jangan mempertahankan pemetaan yang sudah tidak mencerminkan perilaku aktual.
