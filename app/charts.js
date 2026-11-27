// charts.js — small canvas chart helpers. No libraries, no network.
// Every chart is drawn with plain Canvas 2D from the numbers in data.js.

const INK = '#123b3e';
const MUTED = '#5d6b6a';
const TEAL = '#0e7a6d';
const AMBER = '#d98a1f';
const GRID = '#dfe6e3';

function setupCanvas(canvas, height) {
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || canvas.parentElement.clientWidth || 640;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  canvas.style.height = height + 'px';
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, width, height);
  return { ctx, width, height };
}

function niceMax(max) {
  const pow = 10 ** Math.floor(Math.log10(max));
  const n = max / pow;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10;
  return step * pow;
}

function drawAxes(ctx, plot, min, max, yLabel) {
  ctx.strokeStyle = GRID;
  ctx.fillStyle = MUTED;
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  const steps = 4;
  for (let i = 0; i <= steps; i++) {
    const v = min + ((max - min) * i) / steps;
    const y = plot.y + plot.h - (plot.h * i) / steps;
    ctx.beginPath();
    ctx.moveTo(plot.x, y);
    ctx.lineTo(plot.x + plot.w, y);
    ctx.stroke();
    ctx.fillText(yLabel(v), plot.x - 8, y);
  }
}

export function drawLineChart(canvas, series, opts = {}) {
  const height = opts.height || 260;
  const { ctx, width, height: h } = setupCanvas(canvas, height);
  const plot = { x: 56, y: 14, w: width - 70, h: h - 52 };
  const values = series.map((p) => p.value);
  let min = Math.min(...values, 0);
  let max = Math.max(...values);
  if (min > 0) min = 0;
  max = niceMax(max);
  const yFor = (v) => plot.y + plot.h - ((v - min) / (max - min)) * plot.h;
  const xFor = (i) => plot.x + (plot.w * i) / (series.length - 1 || 1);
  drawAxes(ctx, plot, min, max, (v) => (opts.formatY ? opts.formatY(v) : v.toFixed(0)));
  ctx.strokeStyle = TEAL;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  series.forEach((p, i) => {
    if (i === 0) ctx.moveTo(xFor(i), yFor(p.value));
    else ctx.lineTo(xFor(i), yFor(p.value));
  });
  ctx.stroke();
  ctx.fillStyle = TEAL;
  series.forEach((p, i) => {
    ctx.beginPath();
    ctx.arc(xFor(i), yFor(p.value), 3.5, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = INK;
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  series.forEach((p, i) => {
    const lx = Math.max(50, Math.min(width - 64, xFor(i)));
    ctx.fillText(String(p.year), lx, plot.y + plot.h + 8);
    ctx.fillText(opts.formatValue ? opts.formatValue(p.value) : String(p.value), lx, yFor(p.value) - 18);
  });
}

export function drawBarChart(canvas, series, opts = {}) {
  const height = opts.height || 260;
  const { ctx, width, height: h } = setupCanvas(canvas, height);
  const plot = { x: 56, y: 14, w: width - 70, h: h - 52 };
  const values = series.map((p) => p.value);
  let min = Math.min(...values, 0);
  let max = Math.max(...values);
  if (min > 0) min = 0;
  max = niceMax(max);
  const yFor = (v) => plot.y + plot.h - ((v - min) / (max - min)) * plot.h;
  drawAxes(ctx, plot, min, max, (v) => (opts.formatY ? opts.formatY(v) : v.toFixed(0)));
  const slot = plot.w / series.length;
  const barW = Math.min(46, slot * 0.62);
  series.forEach((p, i) => {
    const x = plot.x + slot * i + (slot - barW) / 2;
    const y = yFor(p.value);
    const base = yFor(0);
    ctx.fillStyle = p.value < 0 ? '#b3402e' : (opts.color || TEAL);
    ctx.fillRect(x, Math.min(y, base), barW, Math.abs(base - y));
    ctx.fillStyle = INK;
    ctx.font = '11px system-ui, sans-serif';
    ctx.textAlign = 'center';
    if (p.value < 0) {
      ctx.textBaseline = 'bottom';
      ctx.fillText(opts.formatValue ? opts.formatValue(p.value) : String(p.value), x + barW / 2, base - 5);
    } else {
      ctx.textBaseline = 'bottom';
      ctx.fillText(opts.formatValue ? opts.formatValue(p.value) : String(p.value), x + barW / 2, y - 5);
    }
    ctx.textBaseline = 'top';
    ctx.fillText(String(p.year), x + barW / 2, plot.y + plot.h + 8);
  });
}

export function drawHorizontalBars(canvas, items, opts = {}) {
  const rowH = 34;
  const height = items.length * rowH + 30;
  const { ctx, width, height: h } = setupCanvas(canvas, height);
  const max = niceMax(Math.max(...items.map((i) => i.value)));
  const labelW = opts.labelWidth || 190;
  const plot = { x: labelW, y: 8, w: width - labelW - 56, h: h - 30 };
  ctx.font = '12px system-ui, sans-serif';
  items.forEach((item, i) => {
    const y = plot.y + i * rowH + 6;
    ctx.fillStyle = INK;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(item.name, plot.x - 10, y + 9);
    ctx.fillStyle = opts.color || AMBER;
    const bw = (plot.w * item.value) / max;
    ctx.fillRect(plot.x, y, bw, 18);
    ctx.fillStyle = INK;
    ctx.textAlign = 'left';
    ctx.fillText((opts.formatValue ? opts.formatValue(item.value) : String(item.value)), plot.x + bw + 8, y + 9);
  });
}
