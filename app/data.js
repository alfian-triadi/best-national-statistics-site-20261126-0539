// DataNusa data: every figure is a published public statistic.
// Sources are named beside each figure on the site; this file only holds the numbers.
export const COUNTRY = {
  name: 'Indonesia',
  capital: 'Jakarta',
  currency: 'Rupiah (IDR)',
  language: 'Bahasa Indonesia',
  areaKm2: 1904569,
  areaSource: 'World Bank WDI, 2024',
};

export const KPI = [
  { id: 'population', label: 'Populasi', value: '283,5 jt', note: 'jiwa, 2024', source: 'Bank Dunia (WDI), 2024', detail: 'Penduduk terbanyak ke-4 di dunia.' },
  { id: 'gdp', label: 'PDB nominal', value: 'US$ 1.396 T', note: '2024', source: 'Bank Dunia (WDI), 2024', detail: 'Ekonomi terbesar ke-16 di dunia.' },
  { id: 'growth', label: 'Pertumbuhan PDB', value: '5,03%', note: '2024 (riil, yoy)', source: 'BPS / Bank Dunia, 2024', detail: 'Tumbuh di atas 5% selama empat tahun beruntun.' },
  { id: 'gdp-capita', label: 'PDB per kapita', value: 'US$ 4.958', note: '2024', source: 'Bank Dunia (WDI), 2024', detail: 'Naik dari US$ 4.876 pada 2023.' },
  { id: 'inflation', label: 'Inflasi (IHK)', value: '1,57%', note: 'Des 2024, yoy', source: 'BPS, 2024', detail: 'Di bawah sasaran Bank Indonesia 2,5% ± 1%.' },
  { id: 'unemployment', label: 'Pengangguran terbuka', value: '4,82%', note: 'Feb 2024', source: 'BPS (Sakernas), 2024', detail: 'Turun menjadi 4,76% pada Februari 2025.' },
  { id: 'poverty', label: 'Penduduk miskin', value: '9,03%', note: 'Mar 2024', source: 'BPS, 2024', detail: 'Turun menjadi 8,47% pada Maret 2025.' },
  { id: 'hdi', label: 'Indeks Pembangunan Manusia', value: '75,02', note: '2024', source: 'BPS, 2024', detail: 'Kategori tinggi, naik dari 74,39 (2023).' },
];

// Real GDP growth, % per year. World Bank WDI; 2025 IMF WEO Oct 2025.
export const GDP_GROWTH = [
  { year: 2016, value: 5.03 }, { year: 2017, value: 5.07 },
  { year: 2018, value: 5.17 }, { year: 2019, value: 5.02 },
  { year: 2020, value: -2.07 }, { year: 2021, value: 3.70 },
  { year: 2022, value: 5.31 }, { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 }, { year: 2025, value: 5.11 },
];

// GDP per capita, current US$. World Bank WDI.
export const GDP_PER_CAPITA = [
  { year: 2020, value: 3871 }, { year: 2021, value: 4350 },
  { year: 2022, value: 4784 }, { year: 2023, value: 4876 },
  { year: 2024, value: 4958 },
];

// CPI inflation, December year-on-year, %. BPS.
export const INFLATION = [
  { year: 2020, value: 1.68 }, { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 }, { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

// Population, millions. 2010 and 2020 are census counts (BPS);
// 2024 is the World Bank WDI mid-year estimate.
export const POPULATION = [
  { year: 2010, value: 237.6, note: 'Sensus Penduduk 2010' },
  { year: 2020, value: 270.2, note: 'Sensus Penduduk 2020' },
  { year: 2024, value: 283.5, note: 'Estimasi pertengahan tahun' },
];

// Largest provinces by population, millions, BPS mid-year estimates 2024.
export const PROVINCES = [
  { name: 'Jawa Barat', pop: 49.94, share: 17.6 },
  { name: 'Jawa Timur', pop: 41.81, share: 14.7 },
  { name: 'Jawa Tengah', pop: 37.89, share: 13.4 },
  { name: 'Sumatera Utara', pop: 15.59, share: 5.5 },
  { name: 'Banten', pop: 12.43, share: 4.4 },
  { name: 'DKI Jakarta', pop: 10.56, share: 3.7 },
  { name: 'Sulawesi Selatan', pop: 9.36, share: 3.3 },
  { name: 'Lampung', pop: 9.22, share: 3.3 },
];

// GDP by sector, % of GDP, 2024, BPS (rounded).
export const SECTORS = [
  { name: 'Industri pengolahan', value: 18.7 },
  { name: 'Perdagangan', value: 12.8 },
  { name: 'Pertanian, kehutanan, perikanan', value: 12.5 },
  { name: 'Konstruksi', value: 10.0 },
  { name: 'Pertambangan & penggalian', value: 7.3 },
  { name: 'Sektor lainnya', value: 38.7 },
];

// Merchandise trade, 2024, BPS customs figures (current US$).
export const TRADE = {
  year: 2024,
  exports: 264.7,
  imports: 233.7,
  surplus: 31.0,
  source: 'BPS, 2024 (angka kepabeanan)',
};

// Top export product groups, % of goods exports, 2024, CEPII BACI.
export const EXPORT_PRODUCTS = [
  { name: 'Bahan bakar mineral & minyak', value: 20.8 },
  { name: 'Lemak & minyak nabati/hewani', value: 11.7 },
  { name: 'Besi & baja', value: 8.6 },
  { name: 'Produk lainnya', value: 58.9 },
];

// Largest export destinations, goods exports 2024, CEPII BACI.
export const TRADE_PARTNERS = [
  { name: 'Tiongkok', exports: 68.0, share: 22.5 },
  { name: 'Amerika Serikat', exports: 29.7, share: 9.8 },
  { name: 'Jepang', exports: 18.9, share: 6.2 },
  { name: 'India', exports: 16.4, share: 5.4 },
  { name: 'Singapura', exports: 12.9, share: 4.3 },
];

// Open unemployment rate (TPT), February, %. BPS Sakernas.
export const UNEMPLOYMENT = [
  { year: 2021, value: 6.26 }, { year: 2022, value: 5.83 },
  { year: 2023, value: 5.45 }, { year: 2024, value: 4.82 },
  { year: 2025, value: 4.76 },
];

export const JOBS = {
  labourForce: '153,05 jt',
  labourForceNote: 'angkatan kerja, Feb 2025 (BPS)',
  employed: '145,77 jt',
  employedNote: 'penduduk bekerja, Feb 2025 (BPS)',
  participation: '70,60%',
  participationNote: 'TPAK, Feb 2025 (BPS)',
};

export const RELEASES = [
  { date: 'Jul 2025', title: 'Kemiskinan Maret 2025: 8,47% dari penduduk', source: 'BPS' },
  { date: 'Mei 2025', title: 'Tingkat pengangguran Februari 2025: 4,76%', source: 'BPS' },
  { date: 'Feb 2025', title: 'Ekonomi 2024 tumbuh 5,03% (yoy)', source: 'BPS' },
  { date: 'Jan 2025', title: 'Inflasi 2024: 1,57% (yoy, Desember)', source: 'BPS' },
  { date: 'Jan 2025', title: 'Ekspor 2024: US$ 264,7 miliar; surplus US$ 31,0 miliar', source: 'BPS' },
];

export const SOURCES = [
  { name: 'Badan Pusat Statistik (BPS)', what: 'PDB, inflasi, pengangguran, kemiskinan, IPM, perdagangan, populasi provinsi', url: 'bps.go.id' },
  { name: 'Bank Dunia — World Development Indicators', what: 'Populasi, PDB nominal dan per kapita, pertumbuhan riil', url: 'data.worldbank.org' },
  { name: 'IMF — World Economic Outlook, Oktober 2025', what: 'Pertumbuhan PDB 2025, utang pemerintah 37,7% dari PDB (2024)', url: 'imf.org' },
  { name: 'CEPII BACI', what: 'Rincian produk dan mitra dagang ekspor barang 2024', url: 'cepii.fr' },
];

export function csvFor(seriesName, rows) {
  const head = 'series,year,value\n';
  return head + rows.map((r) => `${seriesName},${r.year},${r.value}`).join('\n') + '\n';
}
