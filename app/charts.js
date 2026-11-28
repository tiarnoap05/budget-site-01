// Grafik Canvas 2D untuk Dompet Keluarga — digambar tangan, tanpa library.
// Semua fungsi menerima canvas + data, dan menggambar ulang dari nol.
const FONT = '12px system-ui, sans-serif';
const MUTED = '#6b7568';

function setup(canvas, height) {
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || 600;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, width, height);
  return { ctx, width, height };
}

function fmtShort(n) {
  if (n >= 1000000) return 'Rp ' + (n / 1000000).toFixed(n % 1000000 === 0 ? 0 : 1) + ' jt';
  return 'Rp ' + Math.round(n / 1000) + ' rb';
}

// Batang horizontal: belanja per kategori, terurut terbesar dulu.
export function drawCategoryBars(canvas, rows) {
  const rowH = 34;
  const height = rows.length * rowH + 16;
  const { ctx, width } = setup(canvas, height);
  const max = Math.max(...rows.map((r) => r.value), 1);
  const labelW = 118;
  const barX = labelW + 8;
  const barW = width - barX - 74;
  ctx.font = FONT;
  rows.forEach((row, i) => {
    const y = 10 + i * rowH;
    ctx.fillStyle = '#233026';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(row.label, labelW, y + 11);
    const w = Math.max(2, (row.value / max) * barW);
    ctx.fillStyle = row.over ? '#c0392b' : row.color;
    roundBar(ctx, barX, y, w, 22, 5);
    ctx.fillStyle = '#233026';
    ctx.textAlign = 'left';
    ctx.fillText(fmtShort(row.value), barX + w + 8, y + 11);
  });
}

function roundBar(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
  ctx.fill();
}

// Donat: pembagian belanja per kategori, dengan legenda di bawah.
export function drawDonut(canvas, rows) {
  const height = 260;
  const { ctx, width } = setup(canvas, height);
  const total = rows.reduce((s, r) => s + r.value, 0);
  const cx = width / 2;
  const cy = 108;
  const radius = 82;
  let angle = -Math.PI / 2;
  rows.forEach((row) => {
    const sweep = (row.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, angle, angle + sweep);
    ctx.closePath();
    ctx.fillStyle = row.color;
    ctx.fill();
    angle += sweep;
  });
  ctx.beginPath();
  ctx.arc(cx, cy, 46, 0, Math.PI * 2);
  ctx.fillStyle = '#fffdf8';
  ctx.fill();
  ctx.fillStyle = '#233026';
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(fmtShort(total), cx, cy - 8);
  ctx.font = FONT;
  ctx.fillStyle = MUTED;
  ctx.fillText('total belanja', cx, cy + 12);
  // Legenda dua kolom.
  ctx.font = FONT;
  ctx.textAlign = 'left';
  const half = Math.ceil(rows.length / 2);
  rows.forEach((row, i) => {
    const col = i < half ? 0 : 1;
    const r = i % half;
    const x = 8 + col * (width / 2);
    const y = 216 + r * 20;
    ctx.fillStyle = row.color;
    ctx.fillRect(x, y - 6, 10, 10);
    ctx.fillStyle = '#233026';
    const pct = Math.round((row.value / total) * 100);
    ctx.fillText(`${row.label} ${pct}%`, x + 16, y + 2);
  });
}

// Batang berkelompok: pemasukan vs pengeluaran 6 bulan terakhir.
export function drawTrend(canvas, months) {
  const height = 250;
  const { ctx, width } = setup(canvas, height);
  const padL = 44;
  const padB = 30;
  const padT = 14;
  const chartW = width - padL - 12;
  const chartH = height - padT - padB;
  const max = 18;
  const n = months.length;
  const groupW = chartW / n;
  const barW = Math.min(26, (groupW - 18) / 2);
  ctx.font = FONT;
  ctx.strokeStyle = '#e3dcc9';
  ctx.fillStyle = MUTED;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (let v = 0; v <= 18; v += 6) {
    const y = padT + chartH - (v / max) * chartH;
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(width - 12, y);
    ctx.stroke();
    ctx.fillText(v + ' jt', padL - 8, y);
  }
  months.forEach((m, i) => {
    const gx = padL + i * groupW;
    const inH = (m.income / max) * chartH;
    const outH = (m.spent / max) * chartH;
    ctx.fillStyle = '#2e7d4f';
    ctx.fillRect(gx + (groupW - barW * 2 - 6) / 2, padT + chartH - inH, barW, inH);
    ctx.fillStyle = '#d98e1f';
    ctx.fillRect(gx + (groupW - barW * 2 - 6) / 2 + barW + 6, padT + chartH - outH, barW, outH);
    ctx.fillStyle = '#233026';
    ctx.textAlign = 'center';
    ctx.fillText(m.month, gx + groupW / 2, height - 12);
  });
  // Legenda.
  ctx.textAlign = 'left';
  ctx.fillStyle = '#2e7d4f';
  ctx.fillRect(padL, 2, 10, 10);
  ctx.fillStyle = '#233026';
  ctx.fillText('Pemasukan', padL + 16, 7);
  ctx.fillStyle = '#d98e1f';
  ctx.fillRect(padL + 104, 2, 10, 10);
  ctx.fillStyle = '#233026';
  ctx.fillText('Pengeluaran', padL + 120, 7);
}
