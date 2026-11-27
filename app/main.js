// main.js — router and page controls for DataNusa.
// Hash routes: #/overview #/population #/economy #/trade #/jobs #/about
import { drawLineChart, drawBarChart, drawHorizontalBars } from './charts.js';
import { VIEWS } from './views.js';
import {
  GDP_GROWTH, GDP_PER_CAPITA, INFLATION, POPULATION, PROVINCES,
  SECTORS, TRADE, EXPORT_PRODUCTS, UNEMPLOYMENT, csvFor,
} from './data.js';

const viewEl = document.getElementById('view');
let growthMode = 'bar';
let growthRange = 'all';

function growthSeries() {
  return growthRange === 'recent'
    ? GDP_GROWTH.filter((p) => p.year >= 2020)
    : GDP_GROWTH;
}

function drawGrowth() {
  const canvas = document.getElementById('chart-growth');
  if (!canvas) return;
  const series = growthSeries();
  const fmt = (v) => `${v.toFixed(2).replace('.', ',')}%`;
  const fmtY = (v) => `${v.toFixed(1).replace('.', ',')}%`;
  if (growthMode === 'bar') drawBarChart(canvas, series, { formatValue: fmt, formatY: fmtY });
  else drawLineChart(canvas, series, { formatValue: fmt, formatY: fmtY });
}

function wirePage(route) {
  if (route === 'overview') {
    drawGrowth();
    const search = document.getElementById('kpi-search');
    if (search) {
      search.addEventListener('input', () => {
        const q = search.value.trim().toLowerCase();
        document.querySelectorAll('[data-kpi]').forEach((card) => {
          card.style.display = !q || card.textContent.toLowerCase().includes(q) ? '' : 'none';
        });
      });
    }
  }
  if (route === 'population') {
    const canvas = document.getElementById('chart-pop');
    if (canvas) drawBarChart(canvas, POPULATION, { formatValue: (v) => `${v.toFixed(1)} jt`, formatY: (v) => `${v.toFixed(0)}` });
    const table = document.getElementById('province-table');
    if (table) {
      let asc = true;
      let lastKey = 'pop';
      table.querySelectorAll('button[data-sort]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const key = btn.dataset.sort;
          asc = key === lastKey ? !asc : key === 'name';
          lastKey = key;
          const rows = [...table.querySelectorAll('tbody tr')];
          rows.sort((a, b) => {
            const av = a.children[key === 'name' ? 0 : key === 'pop' ? 1 : 2].textContent;
            const bv = b.children[key === 'name' ? 0 : key === 'pop' ? 1 : 2].textContent;
            const cmp = key === 'name'
              ? av.localeCompare(bv, 'id')
              : parseFloat(av.replace(',', '.')) - parseFloat(bv.replace(',', '.'));
            return asc ? cmp : -cmp;
          });
          const tbody = table.querySelector('tbody');
          rows.forEach((r) => tbody.appendChild(r));
        });
      });
    }
  }
  if (route === 'economy') {
    drawGrowth();
    const barBtn = document.getElementById('chart-bar');
    const lineBtn = document.getElementById('chart-line');
    if (barBtn && lineBtn) {
      barBtn.addEventListener('click', () => { growthMode = 'bar'; barBtn.classList.add('active'); lineBtn.classList.remove('active'); drawGrowth(); });
      lineBtn.addEventListener('click', () => { growthMode = 'line'; lineBtn.classList.add('active'); barBtn.classList.remove('active'); drawGrowth(); });
    }
    const range = document.getElementById('growth-range');
    if (range) range.addEventListener('change', () => { growthRange = range.value; drawGrowth(); });
    const capita = document.getElementById('chart-capita');
    if (capita) drawLineChart(capita, GDP_PER_CAPITA, { formatValue: (v) => `$${v.toLocaleString('en-US')}`, formatY: (v) => `$${Math.round(v).toLocaleString('en-US')}` });
    const sectors = document.getElementById('chart-sectors');
    if (sectors) drawHorizontalBars(sectors, SECTORS, { formatValue: (v) => `${v.toFixed(1).replace('.', ',')}%` });
    const infl = document.getElementById('chart-inflation');
    if (infl) drawBarChart(infl, INFLATION, { formatValue: (v) => `${v.toFixed(2).replace('.', ',')}%`, formatY: (v) => `${v.toFixed(1).replace('.', ',')}%` });
  }
  if (route === 'trade') {
    const tradeCanvas = document.getElementById('chart-trade');
    if (tradeCanvas) {
      drawBarChart(tradeCanvas, [
        { year: 'Ekspor', value: TRADE.exports },
        { year: 'Impor', value: TRADE.imports },
      ], { formatValue: (v) => `US$ ${v.toFixed(1)} M`, formatY: (v) => `${v.toFixed(0)}` });
    }
    const prodCanvas = document.getElementById('chart-products');
    if (prodCanvas) drawHorizontalBars(prodCanvas, EXPORT_PRODUCTS, { formatValue: (v) => `${v.toFixed(1).replace('.', ',')}%` });
  }
  if (route === 'jobs') {
    const canvas = document.getElementById('chart-unemp');
    if (canvas) drawLineChart(canvas, UNEMPLOYMENT, { formatValue: (v) => `${v.toFixed(2).replace('.', ',')}%`, formatY: (v) => `${v.toFixed(1).replace('.', ',')}%` });
  }
  if (route === 'about') {
    const btn = document.getElementById('download-csv');
    if (btn) {
      btn.addEventListener('click', () => {
        const blob = new Blob([csvFor('gdp_growth_pct', GDP_GROWTH)], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'indonesia-gdp-growth.csv';
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
      });
    }
  }
}

function render() {
  const route = (location.hash.replace(/^#\/?/, '') || 'overview').split('?')[0];
  const view = VIEWS[route] || VIEWS.overview;
  const key = VIEWS[route] ? route : 'overview';
  viewEl.innerHTML = view();
  document.querySelectorAll('[data-nav]').forEach((a) => {
    a.classList.toggle('active', a.dataset.nav === key);
  });
  wirePage(key);
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
window.addEventListener('resize', () => {
  const route = (location.hash.replace(/^#\/?/, '') || 'overview').split('?')[0];
  wirePage(VIEWS[route] ? route : 'overview');
});

render();
