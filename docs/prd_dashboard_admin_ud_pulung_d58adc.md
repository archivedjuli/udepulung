# PRODUCT REQUIREMENTS DOCUMENT (PRD)
# DASHBOARD ADMIN AI CHATBOT UD PULUNG

**Versi:** 1.0  
**Status:** Draft  
**Produk:** Sistem Informasi dan AI Chatbot UD Pulung  
**Modul:** Dashboard Admin  
**Platform:** Web Application  
**Lokasi Bisnis:** Kelurahan Tegalpanggung, Kecamatan Danurejan, Kota Yogyakarta

---

# 1. PENDAHULUAN

## 1.1 Latar Belakang

UD Pulung merupakan usaha yang menyediakan layanan fotokopi, pencetakan dokumen, pembuatan modul, serta penjualan berbagai perlengkapan alat tulis kantor dan furnitur.

Dalam kegiatan operasionalnya, pelanggan sering membutuhkan informasi mengenai harga layanan, jenis produk, jam operasional, prosedur pemesanan, dan informasi lainnya.

Pertanyaan yang berulang dapat menambah beban admin, terutama ketika pertanyaan masuk di luar jam operasional.

Oleh karena itu, dikembangkan sistem AI Chatbot UD Pulung yang dilengkapi Dashboard Admin. Dashboard Admin digunakan untuk mengelola informasi bisnis, memantau percakapan pelanggan, mengelola data layanan dan produk, serta memantau aktivitas sistem chatbot.

## 1.2 Tujuan Produk

Dashboard Admin dikembangkan untuk:

1. Mempermudah admin mengelola informasi UD Pulung.
2. Memudahkan pembaruan data layanan dan produk.
3. Menyediakan pengelolaan Knowledge Base sebagai sumber jawaban chatbot.
4. Memantau percakapan antara pelanggan dan chatbot.
5. Membantu admin menangani pertanyaan yang tidak dapat dijawab chatbot.
6. Memantau data pesanan pelanggan.
7. Menyediakan ringkasan aktivitas chatbot dan layanan.

## 1.3 Target Pengguna

- **Admin:** Mengelola informasi, percakapan, produk, layanan, dan pesanan.
- **Pemilik usaha:** Memantau aktivitas bisnis dan performa chatbot.
- **Super Admin (opsional):** Mengelola akun dan hak akses pengguna dashboard.

---

# 2. RUANG LINGKUP PRODUK

Dashboard Admin memiliki beberapa modul utama:

1. Dashboard Overview
2. Manajemen Percakapan
3. Manajemen Knowledge Base
4. Manajemen Layanan
5. Manajemen Produk
6. Manajemen Pesanan
7. Manajemen FAQ
8. Laporan dan Analitik
9. Manajemen Pengguna
10. Pengaturan Sistem

## 2.1 Batasan Sistem

Pada pengembangan tahap pertama:

- Dashboard Admin berbasis website.
- Chatbot website menjadi kanal interaksi utama.
- Data dikelola melalui database.
- Admin dapat memperbarui informasi yang digunakan chatbot.
- Integrasi WhatsApp otomatis merupakan pengembangan lanjutan dan tidak dianggap aktif sebelum integrasi teknis selesai.
- Informasi harga, stok, dan estimasi pengerjaan hanya ditampilkan apabila sudah dikonfirmasi oleh pihak UD Pulung.

---

# 3. STRUKTUR NAVIGASI DASHBOARD

Dashboard menggunakan sidebar sebagai navigasi utama.

Menu yang tersedia:

1. Overview
2. Percakapan
3. Knowledge Base
4. Layanan
5. Produk
6. Pesanan
7. FAQ
8. Analitik
9. Pengguna
10. Pengaturan

Pada bagian atas dashboard terdapat:

- Nama halaman.
- Kolom pencarian (jika relevan).
- Notifikasi.
- Profil admin.
- Tombol logout.

---

# 4. KEBUTUHAN FUNGSIONAL

## 4.1 Login dan Autentikasi

**Tujuan:** Membatasi akses dashboard hanya untuk pengguna yang memiliki akun.

Fitur:

- Login menggunakan email atau username dan password.
- Validasi akun.
- Menampilkan pesan kesalahan apabila login gagal.
- Logout.
- Session management.
- Pembatasan akses halaman dashboard bagi pengguna yang belum login.

Kriteria penerimaan:

- Admin dapat masuk menggunakan akun yang valid.
- Admin tidak dapat mengakses dashboard tanpa autentikasi.
- Session berakhir setelah logout.

## 4.2 Dashboard Overview

**Tujuan:** Menampilkan ringkasan aktivitas sistem dalam satu halaman.

Komponen:

### A. Summary Cards

Menampilkan:

- Total percakapan.
- Total pertanyaan pelanggan.
- Total layanan.
- Total produk.
- Total pesanan.
- Pertanyaan yang membutuhkan bantuan admin.

### B. Grafik Aktivitas

Menampilkan:

- Jumlah percakapan berdasarkan waktu.
- Jumlah pertanyaan pelanggan.
- Aktivitas chatbot.
- Perbandingan pertanyaan yang berhasil dijawab dan yang membutuhkan bantuan admin.

### C. Aktivitas Terbaru

Menampilkan:

- Percakapan terbaru.
- Pesanan terbaru.
- Perubahan Knowledge Base.
- Aktivitas admin.

### D. Status Chatbot

Menampilkan:

- Status chatbot aktif atau tidak aktif.
- Status layanan chatbot.
- Jumlah percakapan yang sedang berlangsung.
- Jumlah pertanyaan yang belum ditangani.

Kriteria penerimaan:

- Data dashboard diambil dari database.
- Angka yang ditampilkan sesuai dengan data aktual.
- Grafik diperbarui berdasarkan data yang tersedia.
- Dashboard menampilkan kondisi kosong apabila belum ada data.

## 4.3 Manajemen Percakapan

**Tujuan:** Membantu admin memantau dan menangani percakapan pelanggan.

Fitur:

### A. Daftar Percakapan

Menampilkan:

- ID percakapan.
- Nama pelanggan atau identitas sesi.
- Kanal percakapan.
- Pesan terakhir.
- Waktu percakapan.
- Status percakapan.

### B. Detail Percakapan

Admin dapat:

- Membaca riwayat percakapan.
- Melihat pesan pelanggan.
- Melihat jawaban chatbot.
- Melihat waktu setiap pesan.
- Melihat status penanganan percakapan.

### C. Status Percakapan

Status:

- Baru.
- Sedang ditangani.
- Menunggu admin.
- Selesai.

### D. Penanganan Admin

Admin dapat:

- Menandai percakapan yang membutuhkan bantuan.
- Mengubah status percakapan.
- Memberikan catatan internal.
- Mengirim balasan manual apabila fitur live chat sudah diimplementasikan.

Kriteria penerimaan:

- Riwayat percakapan tersimpan.
- Admin dapat mencari percakapan.
- Admin dapat memfilter berdasarkan status.
- Perubahan status tersimpan ke database.

Catatan: Pengiriman balasan manual harus benar-benar terhubung dengan sistem komunikasi pelanggan. Jika belum tersedia, fitur hanya digunakan untuk pemantauan dan pencatatan.

## 4.4 Manajemen Knowledge Base

**Tujuan:** Mengelola sumber informasi yang digunakan chatbot untuk menjawab pertanyaan pelanggan.

Fitur:

### A. Daftar Knowledge Base

Menampilkan:

- Judul informasi.
- Kategori.
- Isi informasi.
- Status publikasi.
- Tanggal terakhir diperbarui.

### B. Tambah Informasi

Admin dapat menambahkan:

- Judul informasi.
- Kategori.
- Isi atau deskripsi.
- Kata kunci.
- Status aktif atau nonaktif.

### C. Edit Informasi

Admin dapat:

- Mengubah judul.
- Mengubah isi informasi.
- Mengubah kategori.
- Memperbarui kata kunci.
- Mengubah status publikasi.

### D. Hapus Informasi

Admin dapat menghapus informasi yang sudah tidak digunakan melalui konfirmasi penghapusan.

### E. Kategori Knowledge Base

Kategori awal:

- Profil UD Pulung.
- Jam operasional.
- Harga layanan.
- Layanan.
- Produk.
- Pemesanan.
- Pembayaran.
- Pengambilan pesanan.
- Kebijakan layanan.

Kriteria penerimaan:

- Informasi dapat ditambah, dilihat, diubah, dan dihapus.
- Data tersimpan dalam database.
- Chatbot hanya menggunakan informasi yang berstatus aktif.
- Perubahan informasi dapat digunakan oleh chatbot setelah proses sinkronisasi atau pemuatan ulang sumber pengetahuan.

## 4.5 Manajemen Layanan

**Tujuan:** Mengelola daftar layanan yang disediakan UD Pulung.

Data layanan:

- Nama layanan.
- Kategori layanan.
- Deskripsi.
- Harga.
- Satuan harga.
- Status layanan.
- Gambar atau ilustrasi (opsional).

Data layanan awal:

1. Fotokopi.
2. Printing.
3. Pembuatan modul.

Informasi harga awal yang diketahui:

- Fotokopi: Rp250 per halaman.
- Printing: Rp300–500 per halaman.

Admin dapat:

- Menambah layanan.
- Mengubah informasi layanan.
- Menghapus layanan.
- Mengaktifkan atau menonaktifkan layanan.

Kriteria penerimaan:

- Data layanan dapat dikelola melalui dashboard.
- Perubahan data tersimpan ke database.
- Informasi layanan aktif dapat ditampilkan kepada pelanggan dan digunakan chatbot.

## 4.6 Manajemen Produk

**Tujuan:** Mengelola daftar produk yang dijual UD Pulung.

Kategori produk awal:

- Alat tulis kantor (ATK).
- Kertas.
- Meja.
- Kursi.
- Lemari.
- Filling cabinet.

Data produk:

- Nama produk.
- Kategori.
- Deskripsi.
- Harga (jika tersedia).
- Stok (jika tersedia).
- Foto produk.
- Status produk.

Fitur:

- Tambah produk.
- Edit produk.
- Hapus produk.
- Unggah foto.
- Mengatur kategori.
- Mengubah status produk.

Kriteria penerimaan:

- Admin dapat mengelola data produk.
- Produk dapat ditampilkan berdasarkan kategori.
- Data produk yang tidak aktif tidak ditampilkan kepada pelanggan.
- Informasi harga dan stok tidak boleh dibuat secara otomatis tanpa data yang valid.

## 4.7 Manajemen Pesanan

**Tujuan:** Membantu admin mencatat dan memantau permintaan pesanan pelanggan.

Data pesanan:

- ID pesanan.
- Nama pelanggan.
- Nomor kontak.
- Jenis layanan atau produk.
- Detail pesanan.
- Jumlah.
- Tanggal pesanan.
- Catatan pelanggan.
- Status pesanan.

Status pesanan:

- Menunggu konfirmasi.
- Diproses.
- Siap diambil.
- Selesai.
- Dibatalkan.

Fitur:

- Melihat daftar pesanan.
- Melihat detail pesanan.
- Menambahkan pesanan.
- Mengubah status pesanan.
- Mencari pesanan berdasarkan ID atau nama pelanggan.
- Memfilter pesanan berdasarkan status.

Kriteria penerimaan:

- Setiap pesanan memiliki ID unik.
- Perubahan status tersimpan.
- Admin dapat melihat riwayat pesanan.
- Pesanan yang masuk melalui chatbot dapat dicatat apabila alur pemesanan sudah terintegrasi.

## 4.8 Manajemen FAQ

**Tujuan:** Mengelola pertanyaan yang sering diajukan pelanggan.

Contoh FAQ awal:

1. Berapa harga fotokopi?
2. Berapa harga printing?
3. Apa saja layanan yang tersedia?
4. Apa saja produk yang dijual?
5. Kapan jam operasional UD Pulung?
6. Bagaimana cara mengambil pesanan?
7. Apakah bisa mengambil pesanan melalui Grab Mart?
8. Apakah bisa mencetak ulang apabila terjadi kesalahan?

Admin dapat:

- Menambah pertanyaan.
- Menambah jawaban.
- Mengedit FAQ.
- Menghapus FAQ.
- Mengaktifkan atau menonaktifkan FAQ.

Kriteria penerimaan:

- FAQ dapat dikelola melalui dashboard.
- FAQ aktif dapat ditampilkan kepada pelanggan.
- Jawaban FAQ harus sesuai dengan informasi resmi UD Pulung.

## 4.9 Laporan dan Analitik

**Tujuan:** Menyediakan informasi untuk mengevaluasi penggunaan chatbot.

Data yang ditampilkan:

- Total percakapan.
- Total pertanyaan.
- Pertanyaan paling sering muncul.
- Jumlah pertanyaan terjawab.
- Jumlah pertanyaan yang belum terjawab.
- Jumlah percakapan yang membutuhkan admin.
- Aktivitas berdasarkan periode.

Fitur:

- Filter tanggal.
- Filter periode.
- Grafik aktivitas.
- Daftar pertanyaan populer.
- Ekspor laporan CSV (opsional).

Kriteria penerimaan:

- Laporan berdasarkan data percakapan yang tersimpan.
- Admin dapat menentukan rentang waktu.
- Data kosong ditampilkan dengan informasi yang sesuai.

## 4.10 Manajemen Pengguna

**Tujuan:** Mengatur akun yang dapat mengakses dashboard.

Data pengguna:

- Nama.
- Email atau username.
- Password terenkripsi.
- Role.
- Status akun.
- Tanggal dibuat.

Role:

**Admin**

- Mengelola Knowledge Base.
- Mengelola layanan.
- Mengelola produk.
- Mengelola pesanan.
- Memantau percakapan.

**Super Admin**

- Memiliki seluruh hak akses Admin.
- Mengelola akun pengguna.
- Mengatur hak akses.
- Mengelola konfigurasi sistem.

Kriteria penerimaan:

- Super Admin dapat menambahkan pengguna.
- Super Admin dapat mengubah role.
- Password disimpan menggunakan hashing.
- Pengguna nonaktif tidak dapat login.

## 4.11 Pengaturan Sistem

**Tujuan:** Mengelola konfigurasi dasar sistem.

Pengaturan:

- Nama usaha.
- Deskripsi usaha.
- Alamat usaha.
- Jam operasional.
- Nomor WhatsApp.
- Status chatbot.
- Pesan sambutan chatbot.
- Pesan ketika chatbot tidak dapat menjawab.
- Pengaturan kanal komunikasi.

Informasi awal:

- Nama usaha: UD Pulung.
- Lokasi: Kelurahan Tegalpanggung, Kecamatan Danurejan, Kota Yogyakarta.
- Jam operasional admin: 08.00–16.00.
- Nomor WhatsApp: 082220119553.

Catatan: Nomor WhatsApp tersebut saat ini masih digunakan pada WhatsApp biasa. Integrasi WhatsApp Bot belum aktif dan harus dilakukan pada tahap pengembangan tersendiri setelah kesiapan nomor dan persetujuan pemilik usaha dikonfirmasi.

---

# 5. ALUR PENGGUNAAN DASHBOARD

## 5.1 Alur Login

1. Admin membuka halaman dashboard.
2. Sistem menampilkan halaman login.
3. Admin memasukkan username/email dan password.
4. Sistem memvalidasi akun.
5. Jika valid, admin masuk ke halaman Overview.
6. Jika tidak valid, sistem menampilkan pesan kesalahan.

## 5.2 Alur Mengelola Knowledge Base

1. Admin membuka menu Knowledge Base.
2. Sistem menampilkan daftar informasi.
3. Admin memilih Tambah Informasi.
4. Admin mengisi judul, kategori, isi, dan kata kunci.
5. Admin menyimpan informasi.
6. Sistem memvalidasi data.
7. Informasi tersimpan ke database.
8. Informasi aktif dapat digunakan sebagai sumber jawaban chatbot.

## 5.3 Alur Menangani Percakapan

1. Admin membuka menu Percakapan.
2. Sistem menampilkan daftar percakapan.
3. Admin memilih salah satu percakapan.
4. Sistem menampilkan riwayat pesan.
5. Admin memeriksa apakah pelanggan membutuhkan bantuan.
6. Admin memperbarui status percakapan.
7. Sistem menyimpan perubahan.

## 5.4 Alur Mengelola Pesanan

1. Admin membuka menu Pesanan.
2. Sistem menampilkan daftar pesanan.
3. Admin memilih pesanan.
4. Sistem menampilkan detail pesanan.
5. Admin memeriksa detail pesanan.
6. Admin memperbarui status.
7. Sistem menyimpan perubahan.

---

# 6. KEBUTUHAN NONFUNGSIONAL

## 6.1 Keamanan

- Password wajib menggunakan hashing.
- Sistem menggunakan session untuk autentikasi.
- Halaman dashboard hanya dapat diakses pengguna terautentikasi.
- Hak akses dibedakan berdasarkan role.
- Input pengguna harus divalidasi.
- Menggunakan prepared statements untuk query database.
- Melindungi aplikasi dari SQL Injection dan XSS.
- Aktivitas penting admin dicatat.

## 6.2 Kinerja

- Halaman dashboard harus dapat dimuat dengan waktu yang wajar.
- Data tabel menggunakan pagination apabila jumlah data besar.
- Pencarian dan filter tidak boleh membebani sistem secara berlebihan.

## 6.3 Kemudahan Penggunaan

- Tampilan sederhana dan konsisten.
- Navigasi mudah dipahami.
- Form memiliki label yang jelas.
- Tersedia notifikasi berhasil atau gagal.
- Tersedia konfirmasi sebelum penghapusan data.
- Dashboard responsif untuk desktop, tablet, dan perangkat mobile.

## 6.4 Keandalan

- Data tersimpan secara konsisten.
- Sistem menampilkan pesan kesalahan yang mudah dipahami.
- Penghapusan data penting harus melalui konfirmasi.
- Database perlu memiliki mekanisme pencadangan.

---

# 7. KEBUTUHAN ANTARMUKA (UI/UX)

## 7.1 Konsep Desain

Dashboard menggunakan konsep:

- Modern.
- Minimalis.
- Profesional.
- Bersih dan mudah dibaca.
- Berorientasi pada pengelolaan data.

## 7.2 Komponen Visual

- Sidebar navigasi.
- Header dashboard.
- Summary cards.
- Grafik.
- Tabel data.
- Form input.
- Modal konfirmasi.
- Badge status.
- Search bar.
- Filter.
- Pagination.
- Toast notification.

## 7.3 Struktur Halaman

1. Login Admin.
2. Overview.
3. Percakapan.
4. Detail Percakapan.
5. Knowledge Base.
6. Tambah/Edit Knowledge Base.
7. Layanan.
8. Tambah/Edit Layanan.
9. Produk.
10. Tambah/Edit Produk.
11. Pesanan.
12. Detail Pesanan.
13. FAQ.
14. Analitik.
15. Pengguna.
16. Pengaturan.

---

# 8. RANCANGAN DATABASE

Database menggunakan MySQL.

Tabel utama yang dibutuhkan:

| Nama Tabel | Fungsi |
|---|---|
| users | Menyimpan akun admin |
| conversations | Menyimpan data percakapan |
| messages | Menyimpan pesan pelanggan dan chatbot |
| knowledge_base | Menyimpan sumber informasi chatbot |
| knowledge_categories | Menyimpan kategori informasi |
| services | Menyimpan data layanan |
| products | Menyimpan data produk |
| product_categories | Menyimpan kategori produk |
| orders | Menyimpan data pesanan |
| order_items | Menyimpan detail produk atau layanan dalam pesanan |
| faqs | Menyimpan pertanyaan dan jawaban |
| chatbot_settings | Menyimpan pengaturan chatbot |
| activity_logs | Mencatat aktivitas admin |

Relasi utama:

- Satu percakapan memiliki banyak pesan.
- Satu kategori Knowledge Base memiliki banyak informasi.
- Satu kategori produk memiliki banyak produk.
- Satu pesanan memiliki banyak detail pesanan.
- Satu pengguna dapat memiliki banyak catatan aktivitas.

Rancangan akhir struktur tabel dan tipe data ditentukan saat implementasi setelah kebutuhan setiap fitur diperiksa.

---

# 9. TEKNOLOGI PENGEMBANGAN

Teknologi yang direncanakan:

| Komponen | Teknologi |
|---|---|
| Desain UI | Google Stitch |
| Pengembangan | Antigravity |
| Frontend | HTML, CSS, JavaScript |
| Backend | PHP Native |
| Database | MySQL |
| Database Management | phpMyAdmin |
| Local Server | XAMPP |
| Koneksi Database | PHP PDO |

Catatan: Teknologi frontend hasil export Stitch harus diperiksa terlebih dahulu. Jika hasil export menggunakan framework tertentu, struktur dan teknologi yang sudah ada perlu dipertahankan atau disesuaikan secara terencana, bukan langsung diganti.

---

# 10. PRIORITAS PENGEMBANGAN

## Prioritas 1 — Fitur Wajib

- Login Admin.
- Dashboard Overview.
- Manajemen Knowledge Base.
- Manajemen Layanan.
- Manajemen Produk.
- Manajemen FAQ.
- Database MySQL.
- Pengelolaan akun admin dasar.

## Prioritas 2 — Fitur Pendukung

- Manajemen Percakapan.
- Manajemen Pesanan.
- Detail percakapan.
- Laporan dan Analitik.
- Activity Logs.

## Prioritas 3 — Pengembangan Lanjutan

- Integrasi WhatsApp Bot.
- Balasan manual melalui dashboard.
- Notifikasi real-time.
- Ekspor laporan.
- Analisis pertanyaan pelanggan lebih lanjut.

---

# 11. KRITERIA KEBERHASILAN

Dashboard Admin dinyatakan memenuhi kebutuhan apabila:

1. Admin berhasil login dan logout.
2. Admin dapat melihat ringkasan aktivitas sistem.
3. Admin dapat menambah, mengubah, melihat, dan menghapus data Knowledge Base.
4. Admin dapat mengelola layanan dan produk.
5. Admin dapat mengelola FAQ.
6. Admin dapat melihat riwayat percakapan.
7. Admin dapat memantau dan memperbarui status pesanan.
8. Admin dapat melihat laporan aktivitas chatbot.
9. Data tersimpan dan dapat diambil kembali dari database.
10. Hak akses pengguna berjalan sesuai role.
11. Informasi yang diperbarui dapat digunakan oleh chatbot sesuai mekanisme sinkronisasi.

---

# 12. SKENARIO PENGUJIAN

| No. | Pengujian | Hasil yang Diharapkan |
|---|---|---|
| 1 | Login dengan akun valid | Berhasil masuk |
| 2 | Login dengan password salah | Ditolak |
| 3 | Mengakses dashboard tanpa login | Dialihkan ke login |
| 4 | Menambah Knowledge Base | Data tersimpan |
| 5 | Mengedit Knowledge Base | Data diperbarui |
| 6 | Menghapus Knowledge Base | Data terhapus setelah konfirmasi |
| 7 | Menambah layanan | Layanan muncul di daftar |
| 8 | Menambah produk | Produk muncul di daftar |
| 9 | Mengubah status pesanan | Status diperbarui |
| 10 | Melihat percakapan | Riwayat pesan tampil |
| 11 | Menggunakan filter laporan | Data sesuai filter |
| 12 | Logout | Session berakhir |

---

# 13. RISIKO DAN MITIGASI

| Risiko | Mitigasi |
|---|---|
| Informasi Knowledge Base tidak akurat | Admin memverifikasi informasi sebelum publikasi |
| Chatbot memberikan jawaban tidak sesuai | Jawaban dibatasi pada sumber informasi yang tersedia |
| Data pesanan tidak lengkap | Form pesanan menggunakan validasi |
| Akses dashboard tidak aman | Autentikasi, hashing password, dan pembatasan role |
| Integrasi WhatsApp belum tersedia | WhatsApp dijadikan tahap pengembangan lanjutan |
| Data produk dan stok belum tersedia | Tidak menampilkan informasi yang belum dikonfirmasi |

---

# 14. ASUMSI DAN HAL YANG PERLU DIKONFIRMASI

Informasi berikut belum boleh dianggap sebagai data final:

1. Harga seluruh produk.
2. Stok produk.
3. Metode pembayaran yang tersedia.
4. Estimasi pengerjaan setiap layanan.
5. Ketentuan pengiriman dan pengambilan selain informasi yang sudah diketahui.
6. Jumlah admin yang akan menggunakan dashboard.
7. Hak akses khusus pemilik usaha.
8. Kesiapan integrasi WhatsApp Bot.

Informasi yang sudah diketahui:

- Fotokopi Rp250 per halaman.
- Printing Rp300–500 per halaman.
- Jam operasional admin 08.00–16.00.
- Pelanggan dapat mengambil pesanan langsung atau melalui Grab Mart.
- Jika kesalahan cetak berasal dari pihak toko, pelanggan dapat melakukan cetak ulang tanpa biaya.

---

# 15. PENUTUP

Dashboard Admin AI Chatbot UD Pulung dirancang sebagai pusat pengelolaan informasi dan aktivitas layanan pelanggan. Sistem ini diharapkan membantu admin dalam memperbarui informasi, memantau percakapan, mengelola pesanan, serta mengevaluasi kinerja chatbot.

Pengembangan dilakukan secara bertahap dengan mengutamakan fungsi utama, keamanan data, kemudahan penggunaan, dan kesesuaian dengan kebutuhan operasional UD Pulung.
