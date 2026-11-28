// SPDX-License-Identifier: MIT
// Dompet Keluarga — situs anggaran rumah tangga (Node 22, standard library
// only). Situsnya adalah folder app/ di sini: file statis yang dibuka browser
// di app/index.html (ES modules, CSS, tanpa build step), isinya di file-file
// sendiri: tidak ada yang dijalankan, diberi gaya, atau ditampilkan yang
// dimuat lewat jaringan. Program ini menyerahkannya: menyalin app/ dan
// screenshots/ dari samping file ini ke /output dan menulis
// /output/dossier.json, ringkasan yang dibaca juri (screenshot, file dan
// byte load pertama, dan sumbernya), dengan library make.fun yang
// di-vendor. Biarkan vendor/makefun-frontend.ts apa adanya: scorer menuntut
// dossier.json sama persis byte demi byte dengan yang ditulis salinannya.
//
// Di luar container grader, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

if (!existsSync(join(here, 'app'))) {
  throw new Error('app/ tidak ditemukan di samping main.ts — situs belum dibangun');
}
if (!existsSync(join(here, 'vendor', 'makefun-frontend.ts'))) {
  throw new Error('vendor/makefun-frontend.ts hilang — dossier tidak bisa dibangun');
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// Batas scorer sendiri (reference/gate.json): hanya text_max_bytes yang
// membentuk byte; sisanya menolak entri yang scorer tolak (lebih dari 4
// screenshot atau satu di atas 256 KiB; lebih dari 993 file dan direktori di
// app/ atau 16 MiB file app/: app/ dihitung di samping batas 1000 entri
// /output sendiri, screenshots/ dan dossier.json-nya).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);
