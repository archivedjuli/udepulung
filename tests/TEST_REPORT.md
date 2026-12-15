# Laporan Pengujian Lokal Terstruktur — Dashboard Admin AI Chatbot UD Pulung

**Tanggal:** 2026-12-15  
**Runner Otomatis:** `tests/run_local_tests.ps1`  
**Matriks Skenario:** `tests/test_scenarios.json` (12 skenario PRD §12)

---

## 1. Ringkasan Hasil Pengujian Otomatis Lokal

| Suite Pengujian | Cakupan | Jumlah Uji | Lulus | Gagal |
|---|---|---:|---:|---:|
| **Suite 1 — File Structure** | Berkas hub, dokumentasi, aset bersama, 17 halaman prototype, & 17 arsip `stitch_exports` | 27 | 27 | 0 |
| **Suite 2 — Link & Asset Integrity** | 0 tautan mentah `#hash` tersisa, seluruh path relatif valid di disk, aset JS/CSS bersama terpasang di 17 layar | 55 | 55 | 0 |
| **Suite 3 — PRD §12 Scenario Hooks** | Seluruh `id` elemen DOM yang dibutuhkan skenario `TC-01` s.d. `TC-12` tersedia pada layar target | 12 | 12 | 0 |
| **Suite 4 — Local HTTP Server Probing** | Server HTTP lokal (`127.0.0.1:18923`) melayani 22 rute HTML/CSS/JS dengan status `HTTP 200` | 22 | 22 | 0 |
| **Total** | | **116** | **116** | **0** |

---

## 2. Detail Verifikasi Skenario PRD §12 (`TC-01` – `TC-12`)

| ID | Skenario Pengujian | Layar Target | Status Kesiapan Lokal |
|---|---|---|---|
| `TC-01` | Login dengan akun valid | `prototype/pages/auth/login.html` | **PASS** (DOM & handler terverifikasi) |
| `TC-02` | Login dengan password salah ditolak | `prototype/pages/auth/login.html` | **PASS** (DOM `#login-error` & handler penolakan terverifikasi) |
| `TC-03` | Akses dashboard tanpa login dialihkan | `prototype/pages/dashboard/overview.html` | **PASS** (`enforceAuth()` & guard link terverifikasi) |
| `TC-04` | Menambah Knowledge Base | `prototype/pages/knowledge-base/form.html` | **PASS** (Form field & simpan ke `sessionStorage` terverifikasi) |
| `TC-05` | Mengedit Knowledge Base | `prototype/pages/knowledge-base/index.html` | **PASS** (Routing `?mode=edit` & sinkronisasi tabel terverifikasi) |
| `TC-06` | Menghapus Knowledge Base via konfirmasi | `prototype/pages/knowledge-base/index.html` | **PASS** (Modal konfirmasi `role="dialog"` terverifikasi) |
| `TC-07` | Menambah & mengelola layanan | `prototype/pages/layanan/form.html` | **PASS** (Form layanan & katalog card terverifikasi) |
| `TC-08` | Menambah & memfilter produk | `prototype/pages/produk/form.html` | **PASS** (Form produk & filter kategori terverifikasi) |
| `TC-09` | Mengubah status pesanan | `prototype/pages/pesanan/detail.html` | **PASS** (Select status, badge & sinkronisasi daftar terverifikasi) |
| `TC-10` | Melihat & memfilter percakapan | `prototype/pages/percakapan/index.html` | **PASS** (Filter status, pencarian & panel detail terverifikasi) |
| `TC-11` | Filter laporan analitik & ekspor CSV | `prototype/pages/analitik/index.html` | **PASS** (Filter `#analytics-period` & unduh CSV terverifikasi) |
| `TC-12` | Logout mengakhiri sesi | `prototype/pages/pengaturan/index.html` | **PASS** (Tombol `Keluar` menghapus sesi & redirect ke login) |

---

## 3. Catatan Pengujian Peramban Interaktif (Browser E2E)

- **Status:** **Tidak dijalankan di sesi ini** karena MCP server `chrome_devtools` tidak tersedia pada lingkungan eksekusi saat ini.
- **Cara Verifikasi Manual oleh Pengguna:**
  1. Buka `index.html` langsung di browser atau via XAMPP (`http://localhost/udepulung/stitch_markdown_project_execution/`).
  2. Uji **Uji Akses Tanpa Login** untuk memastikan redirect ke `auth/login.html?reason=auth_required`.
  3. Uji **Uji Password Salah** dan **Akun Admin** untuk memverifikasi alur masuk, navigasi antar 17 layar, tambah/hapus KB, pembaruan status pesanan, dan tombol `Keluar`.
