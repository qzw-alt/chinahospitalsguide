// Write the hospital-access-report dataset as a CSV at build time.
//
// The download is the point of the report: a journalist, researcher or LLM that
// wants "Chinese hospitals with published rankings and accreditation" needs to be
// able to take the rows, not retype a table. It is written from the same
// _data/accessReport.js the page renders, so the two can never disagree.
//
// Goes to /downloads/ — deliberately NOT /data/, which robots.txt disallows.
const fs = require('fs');
const path = require('path');
const report = require('../_data/accessReport.js');

const OUT_DIR = path.join('_site', 'downloads');
const OUT_FILE = path.join(OUT_DIR, 'china-top-hospitals-2026.csv');

// RFC 4180: quote every field, double any embedded quote.
const cell = (v) => `"${String(v == null ? '' : v).replace(/"/g, '""')}"`;

const COLUMNS = [
  ['name', 'Hospital'],
  ['nameZh', 'Hospital (Chinese)'],
  ['city', 'City'],
  ['district', 'District'],
  ['rank', 'Position (as recorded)'],
  ['specialties', 'Specialties'],
  ['grade3a', 'Grade 3A'],
  // No accreditation column. The jci flag in the source data is an unverified note
  // from the open web, not an accreditation register, and this file travels away
  // from the page that explains that. See the report's "What we deliberately leave
  // out" section before adding any accreditation claim back here.
  ['international', 'International Department'],
  ['website', 'Website'],
  ['lastRecorded', 'As Recorded'],
];

const lines = [COLUMNS.map(([, header]) => cell(header)).join(',')];
for (const row of report.rows) {
  lines.push(COLUMNS.map(([key]) => cell(row[key])).join(','));
}

if (!fs.existsSync(path.join('_site'))) {
  console.log('No _site/ — run after the eleventy build.');
  process.exit(0);
}

fs.mkdirSync(OUT_DIR, { recursive: true });
// CRLF + BOM so the file opens correctly in Excel, which is what most recipients
// will actually use.
fs.writeFileSync(OUT_FILE, '﻿' + lines.join('\r\n') + '\r\n');

console.log(`Hospital CSV: ${report.rows.length} rows → ${OUT_FILE.replace(/\\/g, '/')}`);
