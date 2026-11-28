// Halaman-halaman Dompet Keluarga: tiap fungsi mengembalikan HTML untuk satu
// rute hash. Angka dihitung dari data (app/data.js) dan state transaksi yang
// sedang berjalan, jadi tambah transaksi langsung mengubah semua halaman.
import { CATEGORIES, GOALS, INCOME, MONTHS } from './data.js';

export const rupiah = (n) => 'Rp ' + Math.round(n).toLocaleString('id-ID');
const MONTH_ID = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
export const dateID = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTH_ID[m - 1]} ${y}`;
};

export const catById = (id) => CATEGORIES.find((c) => c.id === id) || { label: id, color: '#8a8d7a' };
export const totalIncome = () => INCOME.reduce((s, i) => s + i.amount, 0);
export const totalSpent = (txs) => txs.filter((t) => t.kind === 'expense').reduce((s, t) => s + t.amount, 0);
export const spentByCat = (txs, id) => txs.filter((t) => t.kind === 'expense' && t.category === id).reduce((s, t) => s + t.amount, 0);
export const savedThisMonth = () => GOALS.reduce((s, g) => s + g.monthly, 0);

function statCard(label, value, sub, tone) {
  return `<div class="card stat ${tone || ''}"><div class="stat-label">${label}</div><div class="stat-value">${value}</div><div class="stat-sub">${sub}</div></div>`;
}

function progressBar(pct, over) {
  const capped = Math.min(pct, 100);
  const cls = over ? 'over' : pct >= 85 ? 'warn' : '';
  return `<div class="bar"><div class="bar-fill ${cls}" style="width:${capped}%"></div></div>`;
}

export function viewDashboard(state) {
  const income = totalIncome();
  const spent = totalSpent(state.transactions);
  const saved = savedThisMonth();
  const rest = income - spent - saved;
  const rows = CATEGORIES.map((c) => ({
    label: c.label, value: spentByCat(state.transactions, c.id), color: c.color,
    over: spentByCat(state.transactions, c.id) > c.limit,
  })).sort((a, b) => b.value - a.value);
  const recent = [...state.transactions].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id).slice(0, 5);
  const topBudgets = CATEGORIES.map((c) => {
    const used = spentByCat(state.transactions, c.id);
    return { ...c, used, pct: (used / c.limit) * 100 };
  }).sort((a, b) => b.pct - a.pct).slice(0, 4);
  return `
  <section class="hero">
    <div>
      <h1>Uang keluarga, terlihat semua.</h1>
      <p class="lede">Ringkasan ${'November 2026'} untuk Keluarga Prasetyo — pemasukan Rp 17,35 jt,
      pengeluaran Rp 11,97 jt, dan Rp 2 jt masuk tabungan. Satu halaman untuk tahu
      ke mana perginya setiap rupiah.</p>
    </div>
    <div class="hero-note"><strong>Sisa bebas bulan ini</strong><span>${rupiah(rest)}</span>setelah belanja &amp; tabungan</div>
  </section>
  <section class="grid-4">
    ${statCard('Pemasukan', rupiah(income), 'Gaji + usaha sampingan + lainnya', 'good')}
    ${statCard('Pengeluaran', rupiah(spent), `${state.transactions.filter((t) => t.kind === 'expense').length} transaksi tercatat`, '')}
    ${statCard('Ditabung', rupiah(saved), '4 target jalan bulan ini', 'good')}
    ${statCard('Sisa bebas', rupiah(rest), 'Belum dialokasikan', rest < 0 ? 'bad' : '')}
  </section>
  <section class="grid-2">
    <div class="card">
      <h2>Belanja per kategori</h2>
      <p class="muted">Batang merah berarti melewati batas bulanannya.</p>
      <canvas id="chart-categories" height="280" aria-label="Grafik batang belanja per kategori"></canvas>
    </div>
    <div class="card">
      <h2>Anggaran paling ketat</h2>
      ${topBudgets.map((c) => `
        <div class="budget-row">
          <div class="budget-head"><span><span class="dot" style="background:${c.color}"></span>${c.label}</span><span>${Math.round(c.pct)}% · ${rupiah(c.used)} / ${rupiah(c.limit)}</span></div>
          ${progressBar(c.pct, c.used > c.limit)}
        </div>`).join('')}
      <p class="muted">Belanja Harian melewati batas Rp 51.000 — pasar 27 Nov yang besar.
      <a href="#/anggaran">Lihat semua anggaran →</a></p>
    </div>
  </section>
  <section class="card">
    <h2>Transaksi terbaru</h2>
    <table class="tx-table">
      <thead><tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th class="num">Jumlah</th></tr></thead>
      <tbody>${recent.map((t) => `
        <tr><td>${dateID(t.date)}</td><td>${t.label}</td><td>${catById(t.category).label}</td><td class="num">− ${rupiah(t.amount)}</td></tr>`).join('')}
      </tbody>
    </table>
    <p><a href="#/transaksi">Semua ${state.transactions.length} transaksi →</a></p>
  </section>`;
}

export function viewTransactions(state) {
  const cats = state.transactions;
  return `
  <section class="page-head">
    <h1>Transaksi</h1>
    <p class="lede">Semua pemasukan dan pengeluaran November 2026. Saring, urutkan, atau
    tambah yang baru — angkanya langsung masuk ke ringkasan, anggaran, dan laporan.</p>
  </section>
  <section class="card">
    <h2>Tambah transaksi</h2>
    <form id="add-form" class="form-grid">
      <label>Tanggal<input type="date" name="date" value="2026-11-28" required></label>
      <label>Keterangan<input type="text" name="label" placeholder="cth. Belanja sayur" required></label>
      <label>Kategori
        <select name="category">${CATEGORIES.map((c) => `<option value="${c.id}">${c.label}</option>`).join('')}</select>
      </label>
      <label>Jenis
        <select name="kind"><option value="expense">Pengeluaran</option><option value="income">Pemasukan</option></select>
      </label>
      <label>Jumlah (Rp)<input type="number" name="amount" min="1000" step="1000" placeholder="150000" required></label>
      <button type="submit" class="btn">+ Tambah</button>
    </form>
    <p id="add-note" class="muted" role="status"></p>
  </section>
  <section class="card">
    <h2>Daftar transaksi <span class="muted" id="tx-count"></span></h2>
    <div class="filters">
      <label>Kategori
        <select id="filter-cat"><option value="">Semua kategori</option>${CATEGORIES.map((c) => `<option value="${c.id}">${c.label}</option>`).join('')}</select>
      </label>
      <label>Jenis
        <select id="filter-kind"><option value="">Semua</option><option value="expense">Pengeluaran</option><option value="income">Pemasukan</option></select>
      </label>
      <label>Urutkan
        <select id="filter-sort"><option value="date-desc">Tanggal terbaru</option><option value="date-asc">Tanggal terlama</option><option value="amount-desc">Jumlah terbesar</option><option value="amount-asc">Jumlah terkecil</option></select>
      </label>
    </div>
    <div id="tx-list"></div>
  </section>`;
}

export function txTable(txs) {
  if (!txs.length) return '<p class="muted">Tidak ada transaksi yang cocok dengan saringan ini.</p>';
  return `<table class="tx-table">
    <thead><tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th class="num">Jumlah</th></tr></thead>
    <tbody>${txs.map((t) => `
      <tr><td>${dateID(t.date)}</td><td>${t.label}</td><td>${catById(t.category).label}</td>
      <td class="num ${t.kind === 'income' ? 'in' : ''}">${t.kind === 'income' ? '+' : '−'} ${rupiah(t.amount)}</td></tr>`).join('')}
    </tbody>
    <tfoot><tr><td colspan="3">Total tampil</td><td class="num">${rupiah(txs.reduce((s, t) => s + (t.kind === 'income' ? t.amount : -t.amount), 0))}</td></tr></tfoot>
  </table>`;
}

export function viewBudget(state) {
  const rows = CATEGORIES.map((c) => {
    const used = spentByCat(state.transactions, c.id);
    return { ...c, used, left: c.limit - used, pct: (used / c.limit) * 100 };
  });
  const over = rows.filter((r) => r.used > r.limit);
  const totalLimit = rows.reduce((s, r) => s + r.limit, 0);
  const totalUsed = rows.reduce((s, r) => s + r.used, 0);
  return `
  <section class="page-head">
    <h1>Anggaran</h1>
    <p class="lede">Batas bulanan tiap kategori, November 2026. Total batas Rp 15,35 jt dari
    pemasukan Rp 17,35 jt — sisanya Rp 2 jt memang dijatah untuk tabungan.</p>
  </section>
  ${over.length ? `<div class="alert">⚠ ${over.map((r) => `${r.label} melewati batas ${rupiah(r.used - r.limit)}`).join('; ')}.
    Pindahkan dari Sisa bebas atau potong belanja minggu terakhir.</div>` : ''}
  <section class="grid-2">
    ${rows.map((c) => `
    <div class="card">
      <div class="budget-head"><span><span class="dot" style="background:${c.color}"></span><strong>${c.label}</strong></span>
      <span>${Math.round(c.pct)}%</span></div>
      <p class="muted">${c.hint}</p>
      ${progressBar(c.pct, c.used > c.limit)}
      <div class="budget-nums"><span>Terpakai <strong>${rupiah(c.used)}</strong></span><span>Batas ${rupiah(c.limit)}</span>
      <span class="${c.left < 0 ? 'bad-text' : ''}">${c.left < 0 ? 'Lewat ' + rupiah(-c.left) : 'Sisa ' + rupiah(c.left)}</span></div>
    </div>`).join('')}
  </section>
  <section class="card">
    <h2>Total anggaran</h2>
    <p>Terpakai <strong>${rupiah(totalUsed)}</strong> dari batas <strong>${rupiah(totalLimit)}</strong>
    (${Math.round((totalUsed / totalLimit) * 100)}%). Sisa anggaran keseluruhan
    <strong>${rupiah(totalLimit - totalUsed)}</strong>.</p>
  </section>`;
}

export function viewSavings() {
  return `
  <section class="page-head">
    <h1>Tabungan</h1>
    <p class="lede">Empat target keluarga. Bulan ini Rp 2 jt masuk tabungan — Rp 700 rb dana
    darurat, Rp 500 rb liburan, Rp 400 rb DP motor, Rp 400 rb pendidikan anak.</p>
  </section>
  <section class="grid-2">
    ${GOALS.map((g) => {
      const pct = (g.saved / g.target) * 100;
      const months = Math.ceil((g.target - g.saved) / g.monthly);
      return `<div class="card">
        <div class="budget-head"><strong>${g.label}</strong><span>${Math.round(pct)}%</span></div>
        <p class="muted">${g.note}</p>
        ${progressBar(pct, false)}
        <div class="budget-nums"><span>Terkumpul <strong>${rupiah(g.saved)}</strong></span><span>Target ${rupiah(g.target)}</span>
        <span>Kurang ${rupiah(g.target - g.saved)}</span></div>
        <p>Setoran <strong>${rupiah(g.monthly)}/bulan</strong> → selesai dalam
        <strong data-goal-months="${g.id}">${months} bulan</strong>.</p>
        <label class="calc">Coba setoran lain (Rp/bulan)
          <input type="number" data-goal-input="${g.id}" value="${g.monthly}" min="50000" step="50000">
        </label>
      </div>`;
    }).join('')}
  </section>
  <section class="card">
    <h2>Kenapa menabung dulu?</h2>
    <p>Keluarga Prasetyo memakai aturan "bayar diri sendiri dulu": begitu gaji masuk
    tanggal 1, Rp 2 jt langsung pindah ke rekening tabungan sebelum belanja apa pun.
    Dana darurat ditargetkan 6x pengeluaran bulanan (Rp 30 jt) — sekarang sudah
    62% dan jadi bantalan kalau ada yang sakit atau motor mogok.</p>
  </section>`;
}

export function viewReport(state) {
  const income = totalIncome();
  const spent = totalSpent(state.transactions);
  const saved = savedThisMonth();
  const rate = ((saved / income) * 100).toFixed(1);
  const rows = CATEGORIES.map((c) => ({
    label: c.label, value: spentByCat(state.transactions, c.id), color: c.color,
  })).filter((r) => r.value > 0).sort((a, b) => b.value - a.value);
  const biggest = rows[0];
  const byDay = {};
  state.transactions.forEach((t) => {
    if (t.kind === 'expense') byDay[t.date] = (byDay[t.date] || 0) + t.amount;
  });
  const busiest = Object.entries(byDay).sort((a, b) => b[1] - a[1])[0];
  const avgDay = Math.round(spent / 28);
  return `
  <section class="page-head">
    <h1>Laporan</h1>
    <p class="lede">November 2026 dalam angka: tren setengah tahun terakhir, pembagian
    belanja, dan tiga rasio yang paling menjelaskan bulan ini.</p>
  </section>
  <section class="grid-4">
    ${statCard('Tingkat tabungan', rate + '%', 'dari pemasukan masuk tabungan', 'good')}
    ${statCard('Kategori terbesar', biggest.label, rupiah(biggest.value) + ' · ' + Math.round((biggest.value / spent) * 100) + '% belanja', '')}
    ${statCard('Hari belanja tersibuk', dateID(busiest[0]), rupiah(busiest[1]) + ' dalam sehari', '')}
    ${statCard('Rata-rata belanja harian', rupiah(avgDay), 'dari 28 hari tercatat', '')}
  </section>
  <section class="grid-2">
    <div class="card">
      <h2>Tren 6 bulan</h2>
      <p class="muted">Pemasukan stabil di Rp 17 jt-an; pengeluaran November paling hemat
      sejak Agustus.</p>
      <canvas id="chart-trend" height="250" aria-label="Grafik tren pemasukan dan pengeluaran 6 bulan"></canvas>
    </div>
    <div class="card">
      <h2>Pembagian belanja</h2>
      <p class="muted">Belanja Harian makan porsi terbesar — hampir 4 dari 10 rupiah.</p>
      <canvas id="chart-donut" height="260" aria-label="Diagram donat pembagian belanja per kategori"></canvas>
    </div>
  </section>
  <section class="card">
    <h2>Perbandingan bulanan</h2>
    <table class="tx-table">
      <thead><tr><th>Bulan</th><th class="num">Pemasukan</th><th class="num">Pengeluaran</th><th class="num">Selisih</th></tr></thead>
      <tbody>${MONTHS.map((m) => `
        <tr><td>${m.month} 2026</td><td class="num">Rp ${m.income.toFixed(2).replace('.', ',')} jt</td>
        <td class="num">Rp ${m.spent.toFixed(2).replace('.', ',')} jt</td>
        <td class="num in">+ Rp ${(m.income - m.spent).toFixed(2).replace('.', ',')} jt</td></tr>`).join('')}
      </tbody>
    </table>
    <p class="muted">Selisih rata-rata 6 bulan: Rp 4,96 jt/bulan — cukup untuk tabungan
    Rp 2 jt plus bantalan darurat.</p>
  </section>`;
}
