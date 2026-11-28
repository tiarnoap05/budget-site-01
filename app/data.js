// Data Dompet Keluarga: angka rumah tangga Keluarga Prasetyo, November 2026.
// Semua total di halaman dihitung dari data ini (lihat main.js), bukan
// ditulis tangan, supaya tambah transaksi langsung mengubah seluruh situs.
export const HOUSEHOLD = {
  name: 'Keluarga Prasetyo',
  members: 'Budi & Sari + 2 anak',
  city: 'Bandung',
  month: 'November 2026',
  currency: 'IDR',
};

export const INCOME = [
  { source: 'Gaji bulanan (Budi)', amount: 12000000, note: 'Diterima 1 Nov' },
  { source: 'Usaha sampingan (warung online Sari)', amount: 4500000, note: 'Akumulasi 1–27 Nov' },
  { source: 'Lainnya (cashback & hadiah)', amount: 850000, note: 'Cashback bank + THR kecil' },
];

// Batas bulanan per kategori. Jumlah batas (15.350.000) + target tabungan
// (2.000.000) sama persis dengan total pemasukan (17.350.000).
export const CATEGORIES = [
  { id: 'belanja', label: 'Belanja Harian', limit: 4500000, color: '#2e7d4f', hint: 'Pasar, supermarket, kebutuhan dapur' },
  { id: 'makan', label: 'Makan & Jajan', limit: 2400000, color: '#d98e1f', hint: 'Warung, pesan antar, jajan anak' },
  { id: 'transport', label: 'Transport', limit: 1750000, color: '#3a6ea5', hint: 'Bensin, ojek, tol, parkir, servis' },
  { id: 'tagihan', label: 'Tagihan & Listrik', limit: 2200000, color: '#6a4c93', hint: 'Listrik, air, internet, iuran RT' },
  { id: 'pendidikan', label: 'Pendidikan', limit: 2000000, color: '#c94f6d', hint: 'SPP, buku, les, seragam' },
  { id: 'kesehatan', label: 'Kesehatan', limit: 1000000, color: '#2a9d8f', hint: 'Obat, dokter, vitamin' },
  { id: 'hiburan', label: 'Hiburan', limit: 700000, color: '#e07a5f', hint: 'Streaming, bioskop, mainan' },
  { id: 'lainnya', label: 'Lainnya', limit: 800000, color: '#8a8d7a', hint: 'Hadiah, perbaikan rumah' },
];

// Pengeluaran November 2026. Total: Rp 11.970.000.
// Belanja Harian sengaja melewati batas Rp 51.000 — itu cerita bulan ini.
export const TRANSACTIONS = [
  { id: 1, date: '2026-11-01', kind: 'expense', category: 'transport', label: 'Bensin motor', amount: 150000 },
  { id: 2, date: '2026-11-02', kind: 'expense', category: 'belanja', label: 'Pasar tradisional — sayur & buah', amount: 285000 },
  { id: 3, date: '2026-11-03', kind: 'expense', category: 'makan', label: 'Warung makan siang', amount: 145000 },
  { id: 4, date: '2026-11-03', kind: 'expense', category: 'pendidikan', label: 'SPP sekolah anak', amount: 750000 },
  { id: 5, date: '2026-11-05', kind: 'expense', category: 'belanja', label: 'Supermarket — beras 10 kg, minyak', amount: 642000 },
  { id: 6, date: '2026-11-05', kind: 'expense', category: 'tagihan', label: 'Listrik PLN', amount: 486000 },
  { id: 7, date: '2026-11-05', kind: 'expense', category: 'tagihan', label: 'Air PDAM', amount: 132000 },
  { id: 8, date: '2026-11-06', kind: 'expense', category: 'tagihan', label: 'Internet rumah', amount: 349000 },
  { id: 9, date: '2026-11-06', kind: 'expense', category: 'lainnya', label: 'Hadiah ulang tahun ibu', amount: 250000 },
  { id: 10, date: '2026-11-07', kind: 'expense', category: 'tagihan', label: 'Iuran RT & kebersihan', amount: 150000 },
  { id: 11, date: '2026-11-07', kind: 'expense', category: 'makan', label: 'Kopi & roti', amount: 86000 },
  { id: 12, date: '2026-11-08', kind: 'expense', category: 'transport', label: 'Bensin motor', amount: 150000 },
  { id: 13, date: '2026-11-08', kind: 'expense', category: 'kesehatan', label: 'Obat & vitamin', amount: 185000 },
  { id: 14, date: '2026-11-09', kind: 'expense', category: 'belanja', label: 'Pasar tradisional', amount: 312000 },
  { id: 15, date: '2026-11-10', kind: 'expense', category: 'pendidikan', label: 'Buku & alat tulis', amount: 285000 },
  { id: 16, date: '2026-11-10', kind: 'expense', category: 'transport', label: 'Ojek online', amount: 96000 },
  { id: 17, date: '2026-11-11', kind: 'expense', category: 'makan', label: 'Makan malam keluarga', amount: 320000 },
  { id: 18, date: '2026-11-12', kind: 'expense', category: 'tagihan', label: 'Pulsa & paket data', amount: 220000 },
  { id: 19, date: '2026-11-13', kind: 'expense', category: 'belanja', label: 'Supermarket mingguan', amount: 598000 },
  { id: 20, date: '2026-11-14', kind: 'expense', category: 'hiburan', label: 'Langganan streaming', amount: 149000 },
  { id: 21, date: '2026-11-15', kind: 'expense', category: 'transport', label: 'Bensin motor', amount: 150000 },
  { id: 22, date: '2026-11-15', kind: 'expense', category: 'makan', label: 'Jajan anak sekolah', amount: 120000 },
  { id: 23, date: '2026-11-16', kind: 'expense', category: 'belanja', label: 'Pasar tradisional', amount: 276000 },
  { id: 24, date: '2026-11-16', kind: 'expense', category: 'kesehatan', label: 'Periksa gigi', amount: 350000 },
  { id: 25, date: '2026-11-17', kind: 'expense', category: 'pendidikan', label: 'Les bahasa Inggris', amount: 450000 },
  { id: 26, date: '2026-11-18', kind: 'expense', category: 'transport', label: 'Tol & parkir', amount: 210000 },
  { id: 27, date: '2026-11-19', kind: 'expense', category: 'makan', label: 'Pesan antar makan malam', amount: 212000 },
  { id: 28, date: '2026-11-19', kind: 'expense', category: 'lainnya', label: 'Perbaiki kran bocor', amount: 180000 },
  { id: 29, date: '2026-11-20', kind: 'expense', category: 'belanja', label: 'Supermarket — deterjen, sabun', amount: 554000 },
  { id: 30, date: '2026-11-20', kind: 'expense', category: 'tagihan', label: 'Gas LPG 3 kg', amount: 96000 },
  { id: 31, date: '2026-11-21', kind: 'expense', category: 'kesehatan', label: 'Masker & antiseptik', amount: 64000 },
  { id: 32, date: '2026-11-22', kind: 'expense', category: 'transport', label: 'Bensin motor', amount: 150000 },
  { id: 33, date: '2026-11-22', kind: 'expense', category: 'hiburan', label: 'Nonton bioskop keluarga', amount: 240000 },
  { id: 34, date: '2026-11-23', kind: 'expense', category: 'belanja', label: 'Pasar tradisional', amount: 298000 },
  { id: 35, date: '2026-11-24', kind: 'expense', category: 'pendidikan', label: 'Seragam olahraga', amount: 320000 },
  { id: 36, date: '2026-11-24', kind: 'expense', category: 'makan', label: 'Makan malam keluarga', amount: 385000 },
  { id: 37, date: '2026-11-25', kind: 'expense', category: 'transport', label: 'Servis motor ringan', amount: 320000 },
  { id: 38, date: '2026-11-26', kind: 'expense', category: 'makan', label: 'Kopi & camilan', amount: 94000 },
  { id: 39, date: '2026-11-27', kind: 'expense', category: 'belanja', label: 'Supermarket bulanan', amount: 1586000 },
  { id: 40, date: '2026-11-28', kind: 'expense', category: 'hiburan', label: 'Mainan anak', amount: 175000 },
];

// Target tabungan. Setoran bulan ini total Rp 2.000.000 — tepat target.
export const GOALS = [
  { id: 'darurat', label: 'Dana Darurat', target: 30000000, saved: 18500000, monthly: 700000, note: '6x pengeluaran bulanan, aman' },
  { id: 'liburan', label: 'Liburan Keluarga', target: 12000000, saved: 7200000, monthly: 500000, note: 'Pantai Pangandaran, libur sekolah' },
  { id: 'motor', label: 'DP Motor Baru', target: 8000000, saved: 5600000, monthly: 400000, note: 'Ganti motor lama yang sering mogok' },
  { id: 'sekolah', label: 'Pendidikan Anak', target: 25000000, saved: 9800000, monthly: 400000, note: 'Tabungan masuk SMP tahun depan' },
];

// Tren 6 bulan (juta rupiah): pemasukan vs pengeluaran.
export const MONTHS = [
  { month: 'Jun', income: 16.8, spent: 12.4 },
  { month: 'Jul', income: 17.1, spent: 12.9 },
  { month: 'Agu', income: 16.9, spent: 11.8 },
  { month: 'Sep', income: 17.2, spent: 12.1 },
  { month: 'Okt', income: 17.0, spent: 12.6 },
  { month: 'Nov', income: 17.35, spent: 11.97 },
];
