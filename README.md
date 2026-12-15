# Ruang Kerja Proyek — Dashboard Admin AI Chatbot UD Pulung

Ruang kerja terstruktur untuk pengembangan dan pengujian lokal **Prototype Dashboard Admin AI Chatbot UD Pulung** berdasarkan PRD (`docs/prd_dashboard_admin_ud_pulung_d58adc.md`) dan Design System *Tinted Stone & Crimson Stamp* (`docs/ud_pulung_admin_design_system.md`).

## Struktur Direktori

```text
stitch_markdown_project_execution/
├── index.html                          # Prototype Flow Hub & Launcher (Entry Point)
├── README.md                           # Dokumentasi ruang kerja & panduan pengujian
├── docs/
│   ├── prd_dashboard_admin_ud_pulung_d58adc.md
│   ├── ud_pulung_admin_design_system.md
│   └── PROTOTYPE_FLOW.md               # Peta alur 17 layar & keterlacakan PRD
├── prototype/
│   ├── index.html                      # Redirect ke auth/login.html
│   ├── assets/
│   │   ├── css/prototype.css           # Utilitas gaya bersama, toast, & modal
│   │   ├── js/tailwind-config.js       # Konfigurasi token warna & tipografi Tailwind
│   │   └── js/prototype-flow.js        # Router alur, session guard, CRUD mock, filter & CSV
│   └── pages/
│       ├── auth/login.html
│       ├── dashboard/overview.html
│       ├── percakapan/index.html
│       ├── knowledge-base/{index.html, form.html}
│       ├── layanan/{index.html, form.html}
│       ├── produk/{index.html, form.html}
│       ├── pesanan/{index.html, detail.html}
│       ├── faq/index.html
│       ├── analitik/index.html
│       ├── pengguna/index.html
│       ├── pengaturan/index.html
│       └── aktivitas/{index.html, detail.html}
├── stitch_exports/                     # Arsip asli 17 layar hasil ekspor Google Stitch
└── tests/
    ├── test_scenarios.json             # Matriks skenario uji terstruktur (PRD §12)
    ├── run_local_tests.ps1             # Runner pengujian lokal otomatis (HTTP & integritas)
    └── TEST_REPORT.md                  # Laporan hasil pengujian lokal & browser
```

## Cara Menjalankan Prototype Secara Lokal

1. **Via XAMPP (Apache):**
   Buka `http://localhost/udepulung/stitch_markdown_project_execution/` pada peramban.
2. **Via File Lokal Langsung:**
   Buka `index.html` atau `prototype/pages/auth/login.html` langsung di peramban (seluruh tautan menggunakan path relatif).
3. **Menjalankan Pengujian Lokal Terstruktur (PowerShell):**
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\tests\run_local_tests.ps1
   ```
   Skrip ini memverifikasi integritas berkas, tautan relatif, token desain, skrip alur, serta menjalankan server HTTP lokal sementara (`127.0.0.1`) untuk menguji seluruh rute prototype.
