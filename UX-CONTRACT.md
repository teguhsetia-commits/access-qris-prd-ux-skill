# UX contract

Business source: `PRODUCT.md`; visual source: `DESIGN.md`. No production payment, permissions, legal claims or external side effects. State rules below are prototype decisions, not assertions about KAI APIs.

## Canonical UI Map
| Capability | Canonical owner | Source of truth | Allowed variants | Verification |
|---|---|---|---|---|
| Select/Listbox | nativeField() in app.js, native select | DESIGN.md | native OS popup | Browser keyboard/popup |
| Date | nativeField() native input date | PRODUCT.md | native OS popup | Browser validation |
| Form | searchForm() and validateSearch() | PRODUCT.md | search | verify.mjs and browser |
| Scrollbar | styles.css global baseline | DESIGN.md | standard | static/browser |
| Toast | notify() and #toast | this contract | polite | browser |
| CRUD | domain.mjs transition() + persist() | PRODUCT.md | create/cancel/read | domain.test.mjs |
| Dialog | openDialog() native dialog | this contract | payment/cancel/demo | keyboard/browser |

## Shared state and flow
Hash routes: home, search, checkout/trip, tickets, payment/id, ticket/id, help. Unknown route shows owned recovery page. Browser Back works. Search values are committed into the hash query. Trip details exist in a bounded fixture list; unknown IDs show a recoverable empty state.

Operation -> feedback -> destination:
- Search -> validation or short loading -> search results.
- Book -> single local order, no charge -> payment detail.
- Resume -> same ID/QR/deadline -> payment detail.
- Simulate payment -> verifying, never another pending transaction -> payment detail.
- Check status -> bounded busy period, preserve state on demo failure -> verifying or ticket active.
- Cancel -> confirmation, only pending -> cancelled detail/ticket list.

Pending expiration uses absolute timestamp, including when page hidden. A payment already verifying cannot expire on the pending timer. No pay/retry action while verifying; a clear instruction discourages duplicate payment. A successful payment demo issues one ticket, independently of check-button duplicate activation.

## Recovery
Local-only state is labelled. Corrupt storage is recovered into a new labelled demo fixture, never executing arbitrary data. Storage unavailable keeps the app usable in memory and displays a persistent limitation. Multi-tab storage updates re-render current data. Offline affects explanatory banner and state checks, not local navigation. Explicit demo controls exercise delayed verification, one failed status check, expiry, reset and empty list; no controls pretend to contact a bank.

## Lists
Small bounded fixtures: three journeys and at most ten local orders, render all. Status filters include empty state and reset. No unbounded table or pagination. No real-user search or PII.

## Forms, focus and overlays
All forms novalidate. Inline error IDs, aria-invalid and first invalid focus. Native station select and date controls accept platform popup geometry/locale. No custom calendar. No textareas. Shared dialog uses native showModal for focus trap/inert background and Escape; restore initiating control or main heading when route changed. Cancel initially focuses safe action. Navigation focuses h1; timer updates are not live-announced each second.

## Locale/accessibility
id-ID, IDR, schedule WIB, date-only ISO. Semantic headings, links, buttons, details and status live region. 44px targets; visible focus; document scroll with stable scrollbar. Reduced motion and forced colors. No authentication or permissions in this academic prototype.

## Deletion/billing/privacy
No hard delete, refund, external messaging or financial operation. Demo reset/clear require confirmation and only discard synthetic browser data. No secrets or genuine identity collected. No backend or sharing of browser data.


## Revisi UI native dan QR lifecycle
Canonical owner tetap domain.mjs untuk semua status, deadline, seat dan identitas QR; komponen bersama tercantum di DESIGN.md. Routes baru: train, results, checkout/trip/passengers|seat|services|review, method/id, instructions/id, qris/id, detail/id, waiting, account dan promos. Alias payment/id dipertahankan untuk detail. QR Back kembali Home, seperti jalur yang diamati; Lanjutkan pembayaran tersedia di Tiket Saya dan detail untuk kode yang sama.

Checkout draft disimpan dalam memori per trip/date/passenger, tidak memuat PII. Profile contoh wajib dipilih; ringkasan wajib dicentang. Create mencegah duplikasi dengan mencari pesanan aktif trip/date/jumlah penumpang yang sama. Order dibuat satu kali setelah review; pembayaran tetap simulasi.

QR expiry berbeda dari order expiry. PAY diblokir setelah QR tidak aktif. RENEW_QR hanya saat QR expired dan order pending; QR identity baru pada order ID yang sama; deadline order tidak berubah. Pemeriksaan renewal memakai busy guard dan pengecekan state terbaru setelah jeda simulasi. Production invariants dan batas bukti ada di PRODUCT.md.

Small bounded list sekarang maksimal enam fixture (lima tampil; satu legacy untuk kompatibilitas) dan sepuluh orders. Hasil mendukung filter jenis, sort waktu/harga, tanggal dan empty state. Cari kode pesanan memakai clear button dan invalid state lokal, tidak mengirim data ke layanan.

Versi antarmuka kedua meminta rekonstruksi visual dari aplikasi asli; label bahasa default tetap Indonesia. Native date/select menerima tampilan popup dan locale OS/browser. Font lokal variabel, backdrop native dialog, forced-colors dan reduced-motion tetap diperlukan. Fixed bottom actions harus menyisakan ruang untuk konten dan tidak menutup field.
