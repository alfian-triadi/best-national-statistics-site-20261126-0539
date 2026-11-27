# DataNusa — Statistik Indonesia

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/alfian-triadi/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/alfian-triadi/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

DataNusa adalah portal statistik Indonesia: populasi, ekonomi, perdagangan, dan ketenagakerjaan — dari data publik resmi (BPS, Bank Dunia, IMF), disajikan dengan grafik interaktif dan sumber yang tercantum di setiap angka.

## Yang ada di situs

- **Beranda** — angka utama Indonesia (populasi 283,5 juta jiwa, PDB US$ 1.396 miliar, pertumbuhan 5,03% pada 2024), grafik pertumbuhan, dan rilis terbaru.
- **Populasi** — tren sensus 2010–2024 dan tabel provinsi terbesar yang bisa diurutkan.
- **Ekonomi** — pertumbuhan PDB (grafik batang/garis, pilih periode), PDB per kapita, sektor penyumbang PDB, dan inflasi.
- **Perdagangan** — ekspor US$ 264,7 miliar vs impor US$ 233,7 miliar (2024), produk dan mitra dagang terbesar.
- **Ketenagakerjaan** — angkatan kerja, penduduk bekerja, dan tren pengangguran 2021–2025.
- **Tentang** — metodologi, daftar sumber, dan unduhan CSV.

## Cara menjalankan

Situs ini berkas statis tanpa build step dan tanpa permintaan jaringan:

```sh
node serve.ts
# buka http://localhost:8080
```

atau buka `app/index.html` langsung dari berkas. `main.ts` (Node 22) menyalin `app/` dan `screenshots/` ke direktori output dan menulis `dossier.json`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Sumber data

Badan Pusat Statistik (BPS) · Bank Dunia (World Development Indicators) · IMF World Economic Outlook Oktober 2025 · CEPII BACI. Tahun data tercantum di setiap angka di situs.

## Lisensi

MIT — lihat [LICENSE](LICENSE).
