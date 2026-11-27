// views.js — one render function per page. Each page links to the others
// through the header nav and in-page links, and every figure names its source.
import {
  COUNTRY, KPI, GDP_GROWTH, GDP_PER_CAPITA, INFLATION, POPULATION,
  PROVINCES, SECTORS, TRADE, EXPORT_PRODUCTS, TRADE_PARTNERS,
  UNEMPLOYMENT, JOBS, RELEASES, SOURCES,
} from './data.js';

export function sourceLine(text) {
  return `<p class="source">Sumber: ${text}</p>`;
}

function kpiCards(list) {
  return `<div class="kpi-grid">${list.map((k) => `
    <article class="kpi" data-kpi="${k.id}">
      <h3>${k.label}</h3>
      <p class="kpi-value">${k.value}</p>
      <p class="kpi-note">${k.note}</p>
      <p class="kpi-detail">${k.detail}</p>
      <p class="kpi-source">Sumber: ${k.source}</p>
    </article>`).join('')}</div>`;
}

function chartCard(id, title, caption, controlsHtml = '') {
  return `<section class="card chart-card">
    <div class="card-head"><h2>${title}</h2>${controlsHtml}</div>
    <canvas id="${id}" role="img" aria-label="${title}"></canvas>
    <p class="caption">${caption}</p>
  </section>`;
}

export function viewOverview() {
  return `
  <section class="hero">
    <p class="eyebrow">Portal statistik · ${COUNTRY.name}</p>
    <h1>Indonesia dalam angka</h1>
    <p class="lede">Populasi, ekonomi, perdagangan, dan ketenagakerjaan Indonesia — dari data publik resmi, diperbarui November 2026. Pilih topik di bawah atau lewat menu di atas.</p>
    <div class="hero-facts">
      <span>Ibu kota: <strong>${COUNTRY.capital}</strong></span>
      <span>Luas daratan: <strong>1.904.569 km²</strong></span>
      <span>Mata uang: <strong>${COUNTRY.currency}</strong></span>
      <span>Bahasa: <strong>${COUNTRY.language}</strong></span>
    </div>
    ${sourceLine(COUNTRY.areaSource)}
  </section>

  <section class="card">
    <div class="card-head"><h2>Angka utama</h2>
      <label class="search">Cari indikator
        <input id="kpi-search" type="search" placeholder="mis. inflasi, PDB, kemiskinan" aria-label="Cari indikator">
      </label>
    </div>
    ${kpiCards(KPI)}
    <p class="caption">Semua angka di atas memakai tahun data terbaru yang tersedia per indikator; sumber tercantum di tiap kartu.</p>
  </section>

  ${chartCard('chart-growth', 'Pertumbuhan ekonomi 2016–2025', 'PDB riil, perubahan tahunan (%). Tahun 2020 turun karena pandemi COVID-19. Sumber: Bank Dunia (WDI); 2025 IMF WEO Oktober 2025.')}

  <div class="two-col">
    <section class="card">
      <h2>Rilis terbaru</h2>
      <ul class="releases">
        ${RELEASES.map((r) => `<li><span class="rel-date">${r.date}</span><span>${r.title} <em>(${r.source})</em></span></li>`).join('')}
      </ul>
      <p><a class="btn" href="#/economy">Lihat halaman Ekonomi →</a></p>
    </section>
    <section class="card">
      <h2>Jelajahi berdasarkan topik</h2>
      <ul class="topic-list">
        <li><a href="#/population"><strong>Populasi</strong> — 283,5 juta jiwa dan provinsi terbesar</a></li>
        <li><a href="#/economy"><strong>Ekonomi</strong> — PDB, inflasi, dan sektor penyumbang</a></li>
        <li><a href="#/trade"><strong>Perdagangan</strong> — ekspor US$ 264,7 miliar pada 2024</a></li>
        <li><a href="#/jobs"><strong>Ketenagakerjaan</strong> — pengangguran 4,76% (Feb 2025)</a></li>
        <li><a href="#/about"><strong>Tentang &amp; sumber</strong> — metodologi dan daftar sumber</a></li>
      </ul>
    </section>
  </div>`;
}

export function viewPopulation() {
  const rows = PROVINCES.map((p) => `<tr><td>${p.name}</td><td class="num">${p.pop.toFixed(2)}</td><td class="num">${p.share.toFixed(1)}%</td></tr>`).join('');
  return `
  <section class="page-head">
    <p class="eyebrow">Topik · Populasi</p>
    <h1>Populasi Indonesia</h1>
    <p class="lede">283,5 juta jiwa pada 2024 — negara berpenduduk terbanyak keempat di dunia, dengan mayoritas tinggal di Pulau Jawa.</p>
  </section>
  ${chartCard('chart-pop', 'Populasi menurut sensus dan estimasi', 'Juta jiwa. 2010 dan 2020: Sensus Penduduk BPS. 2024: estimasi pertengahan tahun, Bank Dunia (WDI).')}
  <section class="card">
    <div class="card-head"><h2>Provinsi terbesar, 2024</h2>
      <p class="hint">Klik judul kolom untuk mengurutkan.</p></div>
    <div class="table-wrap"><table id="province-table">
      <thead><tr>
        <th><button data-sort="name" type="button">Provinsi ↕</button></th>
        <th><button data-sort="pop" type="button">Penduduk (juta) ↕</button></th>
        <th><button data-sort="share" type="button">Pangsa ↕</button></th>
      </tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
    ${sourceLine('BPS, estimasi pertengahan tahun 2024.')}
    <p class="caption">Jawa Barat, Jawa Timur, dan Jawa Tengah saja menampung 45,7% penduduk Indonesia. Kepadatan nasional 149 jiwa per km² (Bank Dunia, 2024). Harapan hidup saat lahir 2024: perempuan 73,4 tahun, laki-laki 69,2 tahun (Bank Dunia).</p>
  </section>
  <p><a class="btn" href="#/economy">Lanjut ke Ekonomi →</a></p>`;
}

export function viewEconomy() {
  const toggle = `<div class="toggle" role="group" aria-label="Jenis grafik">
    <button id="chart-bar" type="button" class="active">Batang</button>
    <button id="chart-line" type="button">Garis</button>
  </div>`;
  const range = `<label class="select">Periode
    <select id="growth-range">
      <option value="all">2016–2025</option>
      <option value="recent">2020–2025</option>
    </select></label>`;
  return `
  <section class="page-head">
    <p class="eyebrow">Topik · Ekonomi</p>
    <h1>Ekonomi Indonesia</h1>
    <p class="lede">PDB nominal US$ 1.396 miliar pada 2024 dengan pertumbuhan 5,03%. Industri pengolahan menjadi penyumbang terbesar PDB.</p>
  </section>
  ${chartCard('chart-growth', 'Pertumbuhan PDB riil, % per tahun', 'Sumber: Bank Dunia (WDI); 2025 IMF WEO Oktober 2025. Ubah jenis grafik atau periode di atas.', `${toggle} ${range}`)}
  ${chartCard('chart-capita', 'PDB per kapita, US$ berjalan', 'Sumber: Bank Dunia (WDI), 2020–2024.')}
  ${chartCard('chart-sectors', 'PDB menurut lapangan usaha, 2024 (% dari PDB)', 'Sumber: BPS, 2024 (dibulatkan). “Sektor lainnya” mencakup transportasi, keuangan, jasa, dan pemerintahan.')}
  ${chartCard('chart-inflation', 'Inflasi tahunan (IHK, Desember, % yoy)', 'Sumber: BPS, 2020–2024. Lonjakan 2022 dipicu penyesuaian harga BBM bersubsidi.')}
  <section class="card">
    <h2>Catatan</h2>
    <p>Utang pemerintah 37,7% dari PDB pada 2024 (IMF WEO). Cadangan devisa Bank Indonesia sekitar US$ 150 miliar pada akhir 2024. Nilai tukar rata-rata 2024 sekitar Rp 15.860 per dolar AS (Bank Dunia).</p>
    <p><a class="btn" href="#/trade">Lanjut ke Perdagangan →</a></p>
  </section>`;
}

export function viewTrade() {
  const partnerRows = TRADE_PARTNERS.map((p) => `<tr><td>${p.name}</td><td class="num">US$ ${p.exports.toFixed(1)} miliar</td><td class="num">${p.share.toFixed(1)}%</td></tr>`).join('');
  return `
  <section class="page-head">
    <p class="eyebrow">Topik · Perdagangan</p>
    <h1>Perdagangan Indonesia</h1>
    <p class="lede">Surplus perdagangan barang US$ 31,0 miliar pada 2024: ekspor US$ 264,7 miliar dan impor US$ 233,7 miliar.</p>
  </section>
  <div class="kpi-grid three">
    <article class="kpi"><h3>Ekspor barang</h3><p class="kpi-value">US$ 264,7 M</p><p class="kpi-note">2024</p><p class="kpi-source">Sumber: BPS, 2024</p></article>
    <article class="kpi"><h3>Impor barang</h3><p class="kpi-value">US$ 233,7 M</p><p class="kpi-note">2024</p><p class="kpi-source">Sumber: BPS, 2024</p></article>
    <article class="kpi"><h3>Surplus</h3><p class="kpi-value">US$ 31,0 M</p><p class="kpi-note">2024</p><p class="kpi-source">Sumber: BPS, 2024</p></article>
  </div>
  ${chartCard('chart-trade', 'Ekspor dan impor barang 2024 (US$ miliar)', 'Sumber: BPS, angka kepabeanan 2024.')}
  ${chartCard('chart-products', 'Kelompok produk ekspor terbesar, 2024 (% dari ekspor barang)', 'Sumber: CEPII BACI, 2024.')}
  <section class="card">
    <h2>Mitra dagang terbesar, 2024</h2>
    <div class="table-wrap"><table>
      <thead><tr><th>Negara tujuan</th><th>Ekspor barang</th><th>Pangsa</th></tr></thead>
      <tbody>${partnerRows}</tbody>
    </table></div>
    ${sourceLine('CEPII BACI, 2024 (angka rekonsiliasi).')}
    <p class="caption">Tiongkok menyerap 22,5% ekspor barang Indonesia; Amerika Serikat 9,8%. Ekspor barang dan jasa menurut neraca nasional mencapai US$ 311,5 miliar pada 2024 (Bank Dunia).</p>
  </section>
  <p><a class="btn" href="#/jobs">Lanjut ke Ketenagakerjaan →</a></p>`;
}

export function viewJobs() {
  return `
  <section class="page-head">
    <p class="eyebrow">Topik · Ketenagakerjaan</p>
    <h1>Ketenagakerjaan Indonesia</h1>
    <p class="lede">Angkatan kerja 153,05 juta orang pada Februari 2025; 145,77 juta di antaranya bekerja. Pengangguran terbuka terus turun sejak 2021.</p>
  </section>
  <div class="kpi-grid three">
    <article class="kpi"><h3>Angkatan kerja</h3><p class="kpi-value">${JOBS.labourForce}</p><p class="kpi-note">Feb 2025</p><p class="kpi-source">Sumber: BPS (Sakernas), 2025</p></article>
    <article class="kpi"><h3>Penduduk bekerja</h3><p class="kpi-value">${JOBS.employed}</p><p class="kpi-note">Feb 2025</p><p class="kpi-source">Sumber: BPS (Sakernas), 2025</p></article>
    <article class="kpi"><h3>Tingkat partisipasi</h3><p class="kpi-value">${JOBS.participation}</p><p class="kpi-note">TPAK, Feb 2025</p><p class="kpi-source">Sumber: BPS (Sakernas), 2025</p></article>
  </div>
  ${chartCard('chart-unemp', 'Tingkat pengangguran terbuka, Februari (% dari angkatan kerja)', 'Sumber: BPS (Sakernas), 2021–2025. Puncak 6,26% pada Februari 2021 terjadi pada masa pandemi.')}
  <section class="card">
    <h2>Cara membaca angka ini</h2>
    <p>Tingkat pengangguran terbuka (TPT) dihitung BPS lewat Survei Angkatan Kerja Nasional (Sakernas) dua kali setahun, pada Februari dan Agustus. Angka ini hanya menghitung orang yang tidak bekerja dan sedang mencari pekerjaan — pekerja informal dan setengah penganggur tidak tercakup.</p>
    <p><a class="btn" href="#/about">Metodologi &amp; sumber data →</a></p>
  </section>`;
}

export function viewAbout() {
  return `
  <section class="page-head">
    <p class="eyebrow">Tentang situs ini</p>
    <h1>Tentang DataNusa</h1>
    <p class="lede">DataNusa adalah situs statistik independen tentang Indonesia. Situs ini menyajikan angka publik resmi dalam bentuk yang mudah dibaca, dengan sumber dan tahun data di setiap angka.</p>
  </section>
  <section class="card">
    <h2>Sumber data</h2>
    <ul class="source-list">
      ${SOURCES.map((s) => `<li><strong>${s.name}</strong> — ${s.what} <span class="src-url">${s.url}</span></li>`).join('')}
    </ul>
  </section>
  <section class="card">
    <h2>Metodologi</h2>
    <ul class="bullets">
      <li>Angka memakai tahun data terbaru yang tersedia per indikator; tahun selalu dicantumkan.</li>
      <li>Nilai dibulatkan untuk keterbacaan (mis. populasi ke 0,1 juta). Pembulatan tidak mengubah urutan atau kesimpulan.</li>
      <li>Grafik digambar langsung dari angka di berkas data situs ini — tidak ada angka yang diambil dari layanan luar saat halaman dibuka.</li>
      <li>Situs ini berjalan sepenuhnya dari berkas statis, tanpa permintaan jaringan.</li>
    </ul>
    <p><button id="download-csv" type="button" class="btn">Unduh data pertumbuhan PDB (CSV)</button></p>
    <p class="caption">Berkas CSV dibuat dari data situs ini di peramban Anda; tidak ada unduhan dari server lain.</p>
  </section>
  <section class="card">
    <h2>Penafian</h2>
    <p>DataNusa bukan situs resmi Badan Pusat Statistik atau pemerintah Indonesia. Untuk angka resmi terbaru, kunjungi publikasi BPS. Bila menemukan kesalahan, periksa sumber yang tercantum — sumberlah yang menjadi rujukan.</p>
    <p><a class="btn" href="#/">Kembali ke Beranda →</a></p>
  </section>`;
}

export const VIEWS = {
  overview: viewOverview,
  population: viewPopulation,
  economy: viewEconomy,
  trade: viewTrade,
  jobs: viewJobs,
  about: viewAbout,
};
