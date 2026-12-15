---
name: "UD Pulung Admin — Tinted Stone & Crimson Stamp"
description: "Sistem desain minimalis, modern, dan profesional untuk Dashboard Admin AI Chatbot UD Pulung dengan palet batu hangat, aksen crimson tegas, dan tipografi tabular yang bersih."
---

## Overview

Sistem desain ini dirancang untuk **Dashboard Admin AI Chatbot UD Pulung** di Yogyakarta, sebuah usaha percetakan, fotokopi, pembuatan modul, serta penjualan ATK dan furnitur. Antarmuka harus terasa **modern, minimalis, profesional, bersih, dan berorientasi pada pengelolaan data** sehingga admin dan pemilik usaha dapat memantau percakapan chatbot, memperbarui Knowledge Base, serta mengelola layanan, produk, dan pesanan dengan cepat tanpa kelelahan visual.

Gaya visual memadukan pendekatan **Corporate / Modern** dengan **Low-contrast outlines** dan **Tonal layers**: permukaan putih bersih di atas kanvas batu lembut (*tinted stone*), dipadukan dengan warna primer *Crimson Stamp* yang berwibawa dan aksen biru kobalt untuk elemen interaktif sekunder.

## Colors

Palet warna berpusat pada tema terang (*light mode*) yang bersih untuk pekerjaan operasional harian, dengan dukungan penuh tema gelap (*dark mode*) yang terkalibrasi.

- **Primary (`#9F1239` / `#780026`):** Warna *Crimson Stamp* yang merepresentasikan identitas UD Pulung yang tegas dan dapat diandalkan; digunakan pada tombol aksi utama, indikator menu aktif, dan penanda fokus.
- **Secondary (`#0051D5`):** Biru kobalt untuk tautan, status informasional, dan grafik seri sekunder.
- **Tertiary / Success (`#004231` / `#1B6A52`):** Hijau hutan dalam untuk status chatbot aktif, pesan terjawab, dan pesanan selesai.
- **Error / Warning (`#BA1A1A` / `#B45309`):** Merah dan amber semantik khusus untuk pertanyaan yang membutuhkan bantuan admin, status menunggu, dan aksi destruktif.

```yaml
colors:
  success: "#15654B"
  on-success: "#FFFFFF"
  success-container: "#D1FAE5"
  on-success-container: "#064E3B"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  warning-container: "#FEF3C7"
  on-warning-container: "#78350F"
  light:
    primary: "#9F1239"
    on-primary: "#FFFFFF"
    primary-container: "#FFD9DC"
    on-primary-container: "#400010"
    secondary: "#0051D5"
    on-secondary: "#FFFFFF"
    secondary-container: "#DBE1FF"
    on-secondary-container: "#00174B"
    tertiary: "#004231"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#A6F2D3"
    on-tertiary-container: "#002116"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#410002"
    background: "#F9F7F7"
    on-background: "#251819"
    surface: "#F9F7F7"
    surface-dim: "#E8E2E2"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F4F0F0"
    surface-container: "#EDE8E8"
    surface-container-high: "#E5DFDF"
    surface-container-highest: "#DDD6D6"
    on-surface: "#251819"
    surface-variant: "#EDE5E6"
    on-surface-variant: "#594143"
    outline: "#8C7072"
    outline-variant: "#DFD4D5"
    inverse-surface: "#3C2C2E"
    inverse-on-surface: "#FFECED"
    inverse-primary: "#FFB2BA"
  dark:
    primary: "#FFB2BA"
    on-primary: "#670020"
    primary-container: "#9F1239"
    on-primary-container: "#FFD9DC"
    secondary: "#B4C5FF"
    on-secondary: "#002A78"
    secondary-container: "#0053DB"
    on-secondary-container: "#DBE1FF"
    tertiary: "#8BD5B8"
    on-tertiary: "#003829"
    tertiary-container: "#005C45"
    on-tertiary-container: "#A6F2D3"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#1D1011"
    on-background: "#F6DDDE"
    surface: "#1D1011"
    surface-dim: "#170B0C"
    surface-bright: "#453536"
    surface-container-lowest: "#170B0C"
    surface-container-low: "#251819"
    surface-container: "#2A1C1D"
    surface-container-high: "#352627"
    surface-container-highest: "#413132"
    on-surface: "#F6DDDE"
    surface-variant: "#594143"
    on-surface-variant: "#E0BEC1"
    outline: "#A8898C"
    outline-variant: "#594143"
    inverse-surface: "#F6DDDE"
    inverse-on-surface: "#3C2C2E"
    inverse-primary: "#B32446"
```

## Typography

Sistem tipografi memadukan **Manrope** untuk judul dan angka metrik agar terlihat modern dan tegas, **Instrument Sans** untuk teks antarmuka dan tabel agar sangat mudah dibaca pada kepadatan data tinggi, serta **Source Code Pro** untuk ID percakapan, kode pesanan, dan token teknis. Seluruh angka metrik, harga (Rp), dan waktu menggunakan `tabular-nums`.

```yaml
typography:
  display-lg:
    fontFamily: "Manrope"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Manrope"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Manrope"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Manrope"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.15px
  headline-sm:
    fontFamily: "Manrope"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.3px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

Dashboard menggunakan **Sidebar Tetap (256px)** pada layar desktop (`>=1024px`) yang dapat diciutkan menjadi drawer pada tablet dan mobile, dipadukan dengan **Top Header (64px)** dan area konten utama berbasis **12-column Fluid Grid** dengan jarak antar-blok yang lega (*airy editorial dashboard*: `28px` antar seksi, `20px` padding kartu). Skala spasi berbasis kelipatan `4px` / `8px`.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 20px
  gutter-xl: 28px
  section: 32px
  page-margin: 28px
```

## Elevation & Depth

Menggunakan **Flat Tonal Layering & Low-Contrast Outlines** tanpa bayangan berat (*drop shadow* minimal atau nol). Hierarki kedalaman dibentuk melalui perbedaan tingkat permukaan (`surface` `#F9F7F7` sebagai kanvas utama, `surface-container-lowest` `#FFFFFF` untuk kartu dan tabel, serta `surface-container-low` `#F4F0F0` untuk sidebar dan area sekunder) yang dibatasi garis tipis `1px` menggunakan `outline-variant`.

## Shapes

Sudut membulat yang tegas dan terstruktur (`8px`–`12px`) untuk menjaga kesan profesional dan rapi pada tabel maupun kartu metrik. Kartu utama menggunakan `rounded-md` (`12px`), tombol dan input menggunakan `rounded` (`8px`), dan badge status menggunakan `rounded-full`.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Transisi cepat, fungsional, dan tidak berlebihan. Perubahan status hover tombol atau baris tabel merespons dalam `120ms`, sedangkan panel atau drawer masuk dengan kurva deselerasi `220ms`. Seluruh animasi menghormati `prefers-reduced-motion` dan hanya menganimasikan `transform`, `opacity`, dan warna.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Nada bicara:** Profesional, ringkas, ramah operasional, dan berbahasa Indonesia baku yang mudah dipahami staf toko.
- **Kapitalisasi:** *Sentence case* untuk judul seksi dan pesan status; *Title Case* singkat untuk label menu navigasi dan nama modul.
- **Label aksi:** Gunakan kata kerja spesifik (contoh: `Tambah Informasi`, `Kelola Percakapan`, `Sinkronkan KB`), bukan label generik seperti `OK` atau `Submit`.
- **Angka & waktu:** Format mata uang `Rp250`, pemisah ribuan titik (`1.248`), persentase dengan satu desimal jika perlu (`92,4%`), dan waktu 24 jam (`08.00–16.00 WIB`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
