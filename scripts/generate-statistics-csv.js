// Write the market-statistics dataset as a CSV at build time.
//
// This file travels away from the page that explains it — into a journalist's
// spreadsheet, a researcher's notes, an LLM's context. So the "what it counts" and
// "evidence" columns are not optional extras: without them the figures become
// exactly the decontextualised numbers this dataset exists to correct. The
// sourceUrl column is what lets a reader check us.
//
// Written from the same _data/marketStats.js the page renders, so the two can
// never disagree. Goes to /downloads/ — deliberately NOT /data/, which robots.txt
// disallows.
const fs = require('fs');
const path = require('path');
const stats = require('../_data/marketStats.js');

const OUT_DIR = path.join('_site', 'downloads');
const OUT_FILE = path.join(OUT_DIR, 'china-medical-tourism-statistics-2026.csv');

// RFC 4180: quote every field, double any embedded quote.
const cell = (v) => `"${String(v == null ? '' : v).replace(/"/g, '""')}"`;

const TIER_LABEL = {
  official: 'Official government figure',
  reported: 'Attributed to a named body, not retrievable',
  estimate: 'Industry estimate, not a statistic',
};

const COLUMNS = [
  ['metric', 'Metric'],
  ['scope', 'Scope'],
  ['value', 'Figure'],
  ['year', 'Year'],
  ['counts', 'What it counts'],
  ['change', 'Change reported'],
  ['tier', 'Evidence'],
  ['source', 'Source'],
  ['sourceDate', 'Source date'],
  ['sourceUrl', 'Source URL'],
];

const lines = [COLUMNS.map(([, header]) => cell(header)).join(',')];
for (const f of stats.figures) {
  lines.push(
    COLUMNS.map(([key]) => cell(key === 'tier' ? TIER_LABEL[f.tier] || f.tier : f[key])).join(',')
  );
}

// The gaps ride along. A dataset that lists only what exists invites the reader to
// assume the list is complete, which is the opposite of the point here.
lines.push('');
lines.push(cell('WHAT THE PUBLISHED RECORD DOES NOT CONTAIN'));
for (const g of stats.gaps) {
  lines.push(
    [
      cell(g.label),
      cell('Not published'),
      cell('—'),
      cell(''),
      cell(g.detail),
      cell(''),
      cell('Data gap'),
      cell(''),
      cell(''),
      cell(''),
    ].join(',')
  );
}

if (!fs.existsSync(path.join('_site'))) {
  console.log('No _site/ — run after the eleventy build.');
  process.exit(0);
}

fs.mkdirSync(OUT_DIR, { recursive: true });
// CRLF + BOM so the file opens correctly in Excel, which is what most recipients
// will actually use.
fs.writeFileSync(OUT_FILE, '﻿' + lines.join('\r\n') + '\r\n');

console.log(
  `Statistics CSV: ${stats.figures.length} figures + ${stats.gaps.length} gaps → ${OUT_FILE.replace(/\\/g, '/')}`
);
