# budget-site-01

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/tiarnoap05/budget-site-01/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/tiarnoap05/budget-site-01/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

# Dompet Keluarga — Anggaran Rumah Tangga

Situs anggaran rumah tangga untuk Keluarga Prasetyo, November 2026. File
statis tanpa build step dan tanpa request jaringan. Buka `app/index.html` di
browser (atau serve folder `app/` dengan server statis apa pun) dan jelajahi
lima halaman, masing-masing lewat tautan: Ringkasan, Transaksi, Anggaran,
Tabungan, dan Laporan.

## Yang ditampilkan

- **Ringkasan** — empat kartu utama (pemasukan, pengeluaran, sisa, ditabung),
  grafik batang belanja per kategori, progres anggaran, dan transaksi terbaru.
- **Transaksi** — seluruh pemasukan dan pengeluaran November 2026, bisa
  difilter per kategori dan jenis, diurutkan per tanggal atau jumlah, plus
  formulir tambah transaksi yang langsung mengubah semua angka di situs.
- **Anggaran** — delapan kategori dengan batas bulanan, pemakaian berjalan,
  dan sisa anggaran; bilah progres berubah warna saat mendekati batas.
- **Tabungan** — empat target (dana darurat, liburan, DP motor, pendidikan
  anak) dengan progres, perkiraan bulan selesai, dan kalkulator "berapa yang
  harus disisihkan per bulan".
- **Laporan** — tren enam bulan (pemasukan vs pengeluaran), donat pembagian
  belanja, dan ringkasan rasio: tingkat tabungan, kategori terbesar, dan hari
  belanja tersibuk.

Semua angka dihitung dari data di `app/data.js`. Tidak ada yang diambil dari
jaringan; semua grafik digambar tangan di Canvas 2D.

## Cara menjalankan

```sh
# serve app/ lalu buka http://localhost:8080
python3 -m http.server 8080 --directory app
```

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=310ssgcx&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
