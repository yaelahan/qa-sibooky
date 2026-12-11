// Menampilkan daftar test case dari file spec Cypress tanpa menjalankan test.
// Pemakaian: npm run list           -> tabel di terminal
//            npm run list -- --md   -> tabel Markdown (untuk laporan)
//            npm run list -- --csv  -> CSV (untuk Excel/Jira import)
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '..', 'cypress', 'e2e');
const rows = [];

for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.cy.js')).sort()) {
  const src = fs.readFileSync(path.join(dir, file), 'utf8');
  const fitur = (src.match(/describe\(\s*['"`]([^'"`]+)['"`]/) || [])[1] || file;
  const re = /\bit\(\s*(['"`])(TC-[A-Z]+-\d+)\s*\(([^)]+)\)\s*(.+?)\1\s*,/g;
  let m;
  while ((m = re.exec(src))) {
    const tipe = m[3].trim();
    rows.push({
      ID: m[2],
      Fitur: fitur.replace(/^Fitur\s+/, ''),
      Skenario: tipe === '+' ? 'Positif' : tipe === '-' ? 'Negatif' : tipe[0].toUpperCase() + tipe.slice(1),
      'Test Case': m[4].trim(),
      Metode: 'Otomatis',
      Spec: file,
    });
  }
}

const arg = process.argv[2];
if (arg === '--md') {
  const cols = Object.keys(rows[0]);
  console.log('| No | ' + cols.join(' | ') + ' |');
  console.log('|---|' + cols.map(() => '---').join('|') + '|');
  rows.forEach((r, i) => console.log(`| ${i + 1} | ` + cols.map((c) => r[c]).join(' | ') + ' |'));
} else if (arg === '--csv') {
  const cols = Object.keys(rows[0]);
  const q = (v) => `"${String(v).replace(/"/g, '""')}"`;
  console.log(cols.map(q).join(','));
  rows.forEach((r) => console.log(cols.map((c) => q(r[c])).join(',')));
} else {
  // Nomor mulai dari 1, urut sama seperti di Cypress (file spec urut nama, test urut di dalam file)
  console.table(Object.fromEntries(rows.map(({ Spec, ...r }, i) => [i + 1, r])));
  const n = (s) => rows.filter((r) => r.Skenario === s).length;
  const jenis = ['Positif', 'Negatif', 'Batas'].filter((s) => n(s)).map((s) => `${s}: ${n(s)}`);
  console.log([`Total: ${rows.length} test case`, ...jenis].join(' | '));
}
