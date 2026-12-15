# Peta Alur Prototype — Dashboard Admin AI Chatbot UD Pulung

Dokumen ini memetakan seluruh layar hasil desain Stitch (`stitch_exports/`) ke dalam struktur berkas alur prototype interaktif (`prototype/`) serta menghubungkannya dengan skenario pengujian pada [prd_dashboard_admin_ud_pulung_d58adc.md](./prd_dashboard_admin_ud_pulung_d58adc.md) dan token desain pada [ud_pulung_admin_design_system.md](./ud_pulung_admin_design_system.md).

---

## 1. Peta Pemetaan Berkas (Stitch Export → Prototype Flow)

| No. | Modul / Layar | Sumber Stitch (`stitch_exports/`) | Berkas Prototype (`prototype/pages/`) | Peran dalam Alur |
|---|---|---|---|---|
| 0 | Hub Prototype | *(Entry Hub)* | `../../index.html` | Pusat navigasi alur, diagram flow, & launcher |
| 1 | Login Admin | `login_admin_ud_pulung/code.html` | `auth/login.html` | Gerbang autentikasi & validasi sesi |
| 2 | Dashboard Overview | `dashboard_overview_ud_pulung/code.html` | `dashboard/overview.html` | Ringkasan metrik, grafik, aktivitas, & status chatbot |
| 3 | Manajemen Percakapan | `manajemen_percakapan_ud_pulung/code.html` | `percakapan/index.html` | Daftar sesi, riwayat chat, filter status, catatan admin |
| 4 | Manajemen Knowledge Base | `manajemen_knowledge_base_ud_pulung/code.html` | `knowledge-base/index.html` | Daftar KB, filter kategori, sinkronisasi KB, hapus |
| 5 | Tambah/Edit Knowledge Base | `tambah_edit_knowledge_base_ud_pulung/code.html` | `knowledge-base/form.html` | Form tambah & ubah informasi KB (`?mode=create\|edit`) |
| 6 | Manajemen Layanan | `manajemen_layanan_ud_pulung/code.html` | `layanan/index.html` | Daftar layanan (Fotokopi, Printing, Modul) & aksi CRUD |
| 7 | Tambah/Edit Layanan | `tambah_edit_layanan_ud_pulung/code.html` | `layanan/form.html` | Form tambah & ubah layanan (`?mode=create\|edit`) |
| 8 | Manajemen Produk | `manajemen_produk_ud_pulung/code.html` | `produk/index.html` | Katalog produk ATK & furnitur, filter kategori |
| 9 | Tambah/Edit Produk | `tambah_edit_produk_ud_pulung/code.html` | `produk/form.html` | Form tambah & ubah produk (`?mode=create\|edit`) |
| 10 | Manajemen Pesanan | `manajemen_pesanan_ud_pulung/code.html` | `pesanan/index.html` | Daftar pesanan, filter status, pencarian, tambah pesanan |
| 11 | Detail Pesanan | `detail_pesanan_ud_pulung/code.html` | `pesanan/detail.html` | Detail item pesanan & pembaruan status (`?id=ORD-0165`) |
| 12 | Manajemen FAQ | `manajemen_faq_ud_pulung/code.html` | `faq/index.html` | Daftar FAQ, modal tambah/edit, hapus dengan konfirmasi |
| 13 | Laporan & Analitik | `laporan_analitik_ud_pulung/code.html` | `analitik/index.html` | Evaluasi chatbot, filter periode, ekspor CSV |
| 14 | Manajemen Pengguna | `manajemen_pengguna_ud_pulung/code.html` | `pengguna/index.html` | Kelola akun Admin & Super Admin, ubah role, aktivasi |
| 15 | Pengaturan Sistem | `pengaturan_sistem_ud_pulung/code.html` | `pengaturan/index.html` | Profil usaha, jam operasional, status chatbot & WA |
| 16 | Riwayat Log Aktivitas | `riwayat_log_aktivitas_ud_pulung/code.html` | `aktivitas/index.html` | Audit trail admin & sistem, filter modul/status, ekspor CSV |
| 17 | Detail Eksekusi Aktivitas | `detail_eksekusi_aktivitas_ud_pulung/code.html` | `aktivitas/detail.html` | Detail payload & sinkronisasi ulang log (`?id=LOG-2407`) |

---

## 2. Diagram Alur Navigasi Utama

```
[index.html (Prototype Hub)]
       │
       ▼
[auth/login.html] ──(Login Gagal)──► Alert Error (#login-error)
       │
  (Login Valid)
       ▼
[dashboard/overview.html] ◄─────── Sidebar 10 Menu Utama ────────┐
   ├──► [percakapan/index.html] (Tinjau / Badge 5)                │
   ├──► [knowledge-base/index.html] ◄──► [knowledge-base/form.html]
   ├──► [layanan/index.html]        ◄──► [layanan/form.html]       │
   ├──► [produk/index.html]         ◄──► [produk/form.html]        │
   ├──► [pesanan/index.html]        ◄──► [pesanan/detail.html]     │
   ├──► [faq/index.html]                                           │
   ├──► [analitik/index.html]                                      │
   ├──► [pengguna/index.html]                                      │
   ├──► [pengaturan/index.html]                                    │
   └──► [aktivitas/index.html]      ◄──► [aktivitas/detail.html]   │
                                                                   │
   (Tombol Keluar / Logout) ──► Hapus Session ──► [auth/login.html]
```

---

## 3. Alur End-to-End Terstruktur (PRD §5 & §12)

1. **Alur Autentikasi & Penjagaan Akses (PRD §5.1, Skenario #1, #2, #3, #12):**
   - Akses halaman dashboard tanpa sesi aktif otomatis dialihkan ke `auth/login.html?reason=auth_required` (dapat diuji langsung lewat tombol **Uji Akses Tanpa Login** pada Hub, atau mode `?demo=1` untuk pratinjau cepat).
   - Login dengan kredensial kosong atau kata sandi uji salah (`salah`) ditolak dan menampilkan pesan kesalahan.
   - Login valid (`rina.admin@udpulung.id` / `ahmad.super@udpulung.id`) menyimpan sesi pada `sessionStorage`, mencatat entri audit pada log sesi, dan mengarahkan ke `dashboard/overview.html`.
   - Tombol `Keluar` di top header menghapus sesi dan mengarahkan kembali ke `auth/login.html`.
2. **Alur Pengelolaan Knowledge Base (PRD §5.2, Skenario #4, #5, #6):**
   - Dari Overview (`Tambah Informasi KB`) atau menu `Knowledge Base` (`Tambah Informasi` / `Edit`) membuka `knowledge-base/form.html`.
   - Menyimpan form menyimpan perubahan ke state prototype lokal, menampilkan notifikasi toast, dan kembali ke `knowledge-base/index.html`.
   - Tombol `Hapus` membuka modal konfirmasi (`role="dialog"`) sebelum menghapus baris.
3. **Alur Penanganan Percakapan (PRD §5.3, Skenario #10):**
   - Memilih item percakapan di panel daftar memperbarui panel detail riwayat pesan, filter status (`Menunggu Admin`, `Sedang Ditangani`, `Selesai`), dan `Simpan Catatan & Status` memperbarui badge & notifikasi toast.
4. **Alur Pengelolaan Pesanan (PRD §5.4, Skenario #9):**
   - Filter chip status & pencarian ID/nama pelanggan menyaring baris tabel secara real-time.
   - Tombol `Detail` membuka `pesanan/detail.html?id=...`, memperbarui status pesanan dan catatan admin.
5. **Alur Audit & Ekspor Laporan (PRD §4.9 & §10, Skenario #11):**
   - Filter periode di `analitik/index.html` dan filter modul/status di `aktivitas/index.html` berjalan interaktif; tombol `Ekspor Laporan CSV` / `Ekspor CSV` menghasilkan unduhan file `.csv` nyata.
   - Klik baris log di `aktivitas/index.html` membuka `aktivitas/detail.html?id=...`.
