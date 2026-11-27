// Hand-drawn canvas charts for Nusantara Statistics. No chart library: every
// line, bar and label below is drawn with the canvas 2D API.

const INK = "#1d2b24";
const MUTED = "#5c6f66";
const GRID = "#e3ddd0";
const GREEN = "#0f5c3f";
const GREEN_LIGHT = "#3d8f6b";
const AMBER = "#d98a1f";
const TEAL = "#2a7f7f";
const RED = "#b3402e";

function setupCanvas(canvas, height) {
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  canvas.style.height = height + "px";
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, width, height };
}

function niceMax(v) {
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / p;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * p;
}

function axes(ctx, x0, y0, x1, y1, yTicks, yFmt) {
  ctx.strokeStyle = GRID;
  ctx.fillStyle = MUTED;
  ctx.font = "12px system-ui, sans-serif";
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  const lo = yTicks[0];
  const hi = yTicks[yTicks.length - 1];
  for (const t of yTicks) {
    const y = y0 - ((t - lo) / (hi - lo)) * (y0 - y1);
    ctx.beginPath();
    ctx.moveTo(x0, y);
    ctx.lineTo(x1, y);
    ctx.stroke();
    ctx.fillText(yFmt(t), x0 - 8, y);
  }
  ctx.strokeStyle = "#c9c2b2";
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y0);
  ctx.stroke();
}

// Line chart: points are {x: label, y: number}. Draws dots, value labels and
// a filled area under the line.
export function drawLineChart(canvas, points, opts = {}) {
  const { ctx, width, height } = setupCanvas(canvas, opts.height || 260);
  const padL = 52, padR = 14, padT = 26, padB = 30;
  const x0 = padL, x1 = width - padR, y0 = height - padB, y1 = padT;
  const max = opts.max ?? niceMax(Math.max(...points.map((p) => p.y)) * 1.08);
  const min = opts.min ?? 0;
  const ticks = [0, 1, 2, 3, 4].map((i) => min + ((max - min) * i) / 4);
  axes(ctx, x0, y0, x1, y1, ticks, (v) => opts.yFmt ? opts.yFmt(v) : v.toFixed(0));
  const px = (i) => x0 + (i / (points.length - 1)) * (x1 - x0);
  const py = (v) => y0 - ((v - min) / (max - min)) * (y0 - y1);
  // Area fill.
  ctx.beginPath();
  ctx.moveTo(px(0), y0);
  points.forEach((p, i) => ctx.lineTo(px(i), py(p.y)));
  ctx.lineTo(px(points.length - 1), y0);
  ctx.closePath();
  ctx.fillStyle = "rgba(15, 92, 63, 0.08)";
  ctx.fill();
  // Line and dots.
  ctx.beginPath();
  points.forEach((p, i) => (i === 0 ? ctx.moveTo(px(i), py(p.y)) : ctx.lineTo(px(i), py(p.y))));
  ctx.strokeStyle = opts.color || GREEN;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = "round";
  ctx.stroke();
  ctx.font = "12px system-ui, sans-serif";
  points.forEach((p, i) => {
    ctx.beginPath();
    ctx.arc(px(i), py(p.y), 4, 0, Math.PI * 2);
    ctx.fillStyle = "#fff";
    ctx.fill();
    ctx.strokeStyle = opts.color || GREEN;
    ctx.lineWidth = 2;
    ctx.stroke();
    // Keep the first and last value labels inside the canvas.
    ctx.textAlign = i === 0 ? "left" : i === points.length - 1 ? "right" : "center";
    const lx = i === 0 ? px(i) + 2 : i === points.length - 1 ? px(i) - 2 : px(i);
    ctx.fillStyle = INK;
    ctx.fillText(opts.labelFmt ? opts.labelFmt(p.y) : String(p.y), lx, py(p.y) - 14);
    ctx.fillStyle = MUTED;
    ctx.fillText(String(p.x), px(i), y0 + 18);
  });
}

// Vertical bar chart with value labels on top of each bar.
export function drawBarChart(canvas, bars, opts = {}) {
  const { ctx, width, height } = setupCanvas(canvas, opts.height || 260);
  const padL = 56, padR = 14, padT = 26, padB = 30;
  const x0 = padL, x1 = width - padR, y0 = height - padB, y1 = padT;
  const max = opts.max ?? niceMax(Math.max(...bars.map((b) => b.y)) * 1.08);
  const min = opts.min ?? 0;
  const ticks = [0, 1, 2, 3, 4].map((i) => min + ((max - min) * i) / 4);
  axes(ctx, x0, y0, x1, y1, ticks, (v) => opts.yFmt ? opts.yFmt(v) : v.toFixed(0));
  const slot = (x1 - x0) / bars.length;
  const bw = Math.min(64, slot * 0.6);
  ctx.font = "12px system-ui, sans-serif";
  ctx.textAlign = "center";
  bars.forEach((b, i) => {
    const cx = x0 + slot * (i + 0.5);
    const top = y0 - ((b.y - min) / (max - min)) * (y0 - y1);
    const base = y0 - ((0 - min) / (max - min)) * (y0 - y1);
    const yTop = Math.min(top, base);
    const h = Math.abs(base - top);
    ctx.fillStyle = b.color || (i === bars.length - 1 ? AMBER : GREEN);
    ctx.beginPath();
    ctx.roundRect(cx - bw / 2, yTop, bw, h, [4, 4, 0, 0]);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.fillText(opts.labelFmt ? opts.labelFmt(b.y) : String(b.y), cx, (b.y < 0 ? base + 16 : top - 10));
    ctx.fillStyle = MUTED;
    ctx.fillText(String(b.x), cx, y0 + 18);
  });
}

// Horizontal bar chart, sorted largest first. Used for provincial comparison.
export function drawHBarChart(canvas, rows, opts = {}) {
  const rowH = 34;
  const height = Math.max(200, rows.length * rowH + 46);
  const { ctx, width } = setupCanvas(canvas, height);
  const padL = 132, padR = 64, padT = 12, padB = 26;
  const x0 = padL, x1 = width - padR, y0 = height - padB;
  const max = niceMax(Math.max(...rows.map((r) => r.value)) * 1.05);
  ctx.font = "12px system-ui, sans-serif";
  ctx.textBaseline = "middle";
  rows.forEach((r, i) => {
    const y = padT + i * rowH + rowH / 2;
    const w = (r.value / max) * (x1 - x0);
    ctx.fillStyle = i < 3 ? AMBER : GREEN;
    ctx.beginPath();
    ctx.roundRect(x0, y - 10, Math.max(w, 2), 20, [0, 4, 4, 0]);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.textAlign = "right";
    ctx.fillText(r.label, x0 - 10, y);
    ctx.textAlign = "left";
    ctx.fillText(opts.valueFmt ? opts.valueFmt(r.value) : String(r.value), x0 + w + 8, y);
  });
  ctx.fillStyle = MUTED;
  ctx.textAlign = "center";
  ctx.fillText(opts.caption || "", (x0 + x1) / 2, y0 + 14);
}

// Donut chart as inline SVG markup (no canvas needed for a small share chart).
export function donutSVG(parts, size = 190) {
  const total = parts.reduce((s, p) => s + p.value, 0);
  const colors = [GREEN, AMBER, TEAL, "#7a9e8a", RED];
  const r = 70, cx = size / 2, cy = size / 2;
  const circ = 2 * Math.PI * r;
  let offset = 0;
  const rings = parts.map((p, i) => {
    const frac = p.value / total;
    const dash = `${(frac * circ).toFixed(1)} ${(circ - frac * circ).toFixed(1)}`;
    const el = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${colors[i % colors.length]}" stroke-width="34" stroke-dasharray="${dash}" stroke-dashoffset="${(-offset * circ).toFixed(1)}" />`;
    offset += frac;
    return el;
  }).join("");
  const biggest = parts.reduce((a, b) => (b.value > a.value ? b : a), parts[0]);
  const legend = parts.map((p, i) =>
    `<div class="legend-row"><span class="swatch" style="background:${colors[i % colors.length]}"></span>${p.label}<b>${p.value}%</b></div>`).join("");
  return `<div class="donut-wrap"><svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="Donut chart">${rings}<text x="${cx}" y="${cy - 4}" text-anchor="middle" class="donut-big">${biggest.value}%</text><text x="${cx}" y="${cy + 18}" text-anchor="middle" class="donut-small">${biggest.label}</text></svg><div class="legend">${legend}</div></div>`;
}
