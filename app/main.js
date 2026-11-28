// Dompet Keluarga: router hash, state transaksi, dan semua interaksi.
// Tidak ada request jaringan: data dari app/data.js, grafik dari app/charts.js.
import { CATEGORIES, TRANSACTIONS } from './data.js';
import { drawCategoryBars, drawDonut, drawTrend } from './charts.js';
import { catById, dateID, rupiah, spentByCat, totalSpent, viewBudget, viewDashboard, viewReport, viewSavings, viewTransactions, txTable } from './views.js';
import { GOALS, MONTHS } from './data.js';

const state = { transactions: TRANSACTIONS.map((t) => ({ ...t })) };
let nextId = Math.max(...state.transactions.map((t) => t.id)) + 1;

const NAV = [
  ['#/', 'Ringkasan'],
  ['#/transaksi', 'Transaksi'],
  ['#/anggaran', 'Anggaran'],
  ['#/tabungan', 'Tabungan'],
  ['#/laporan', 'Laporan'],
];

const viewEl = document.getElementById('view');

function navHtml(active) {
  return NAV.map(([href, label]) => `<a href="${href}" class="${href === active ? 'active' : ''}">${label}</a>`).join('');
}

function route() {
  const hash = location.hash || '#/';
  const active = NAV.some(([h]) => h === hash) ? hash : '#/';
  document.getElementById('nav').innerHTML = navHtml(active);
  if (active === '#/transaksi') {
    viewEl.innerHTML = viewTransactions(state);
    wireTransactions();
  } else if (active === '#/anggaran') {
    viewEl.innerHTML = viewBudget(state);
  } else if (active === '#/tabungan') {
    viewEl.innerHTML = viewSavings();
    wireSavings();
  } else if (active === '#/laporan') {
    viewEl.innerHTML = viewReport(state);
    drawTrend(document.getElementById('chart-trend'), MONTHS);
    const rows = CATEGORIES.map((c) => ({
      label: c.label, value: spentByCat(state.transactions, c.id), color: c.color,
    })).filter((r) => r.value > 0).sort((a, b) => b.value - a.value);
    drawDonut(document.getElementById('chart-donut'), rows);
  } else {
    viewEl.innerHTML = viewDashboard(state);
    const rows = CATEGORIES.map((c) => ({
      label: c.label, value: spentByCat(state.transactions, c.id), color: c.color,
      over: spentByCat(state.transactions, c.id) > c.limit,
    })).sort((a, b) => b.value - a.value);
    drawCategoryBars(document.getElementById('chart-categories'), rows);
  }
  window.scrollTo(0, 0);
}

function currentFilter() {
  const cat = document.getElementById('filter-cat').value;
  const kind = document.getElementById('filter-kind').value;
  const sort = document.getElementById('filter-sort').value;
  let list = state.transactions.filter((t) => (!cat || t.category === cat) && (!kind || t.kind === kind));
  if (sort === 'date-asc') list = [...list].sort((a, b) => a.date.localeCompare(b.date) || a.id - b.id);
  else if (sort === 'amount-desc') list = [...list].sort((a, b) => b.amount - a.amount);
  else if (sort === 'amount-asc') list = [...list].sort((a, b) => a.amount - b.amount);
  else list = [...list].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);
  return list;
}

function renderTxList() {
  const list = currentFilter();
  document.getElementById('tx-list').innerHTML = txTable(list);
  document.getElementById('tx-count').textContent = `(${list.length} dari ${state.transactions.length} transaksi)`;
}

function wireTransactions() {
  renderTxList();
  ['filter-cat', 'filter-kind', 'filter-sort'].forEach((id) => {
    document.getElementById(id).addEventListener('change', renderTxList);
  });
  document.getElementById('add-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const amount = Number(form.get('amount'));
    const label = String(form.get('label')).trim();
    if (!label || !(amount > 0)) return;
    const tx = {
      id: nextId++,
      date: String(form.get('date')),
      kind: String(form.get('kind')),
      category: String(form.get('category')),
      label,
      amount,
    };
    state.transactions.push(tx);
    const note = document.getElementById('add-note');
    const sign = tx.kind === 'income' ? 'Pemasukan' : 'Pengeluaran';
    note.textContent = `${sign} ${rupiah(amount)} — “${label}” (${catById(tx.category).label}, ${dateID(tx.date)}) sudah masuk. Total pengeluaran bulan ini sekarang ${rupiah(totalSpent(state.transactions))}.`;
    e.target.reset();
    e.target.querySelector('[name="date"]').value = '2026-11-28';
    renderTxList();
  });
}

function wireSavings() {
  document.querySelectorAll('[data-goal-input]').forEach((input) => {
    input.addEventListener('input', () => {
      const goal = GOALS.find((g) => g.id === input.dataset.goalInput);
      const monthly = Math.max(50000, Number(input.value) || 50000);
      const months = Math.ceil((goal.target - goal.saved) / monthly);
      const out = document.querySelector(`[data-goal-months="${goal.id}"]`);
      if (out) out.textContent = `${months} bulan`;
    });
  });
}

window.addEventListener('hashchange', route);
route();
