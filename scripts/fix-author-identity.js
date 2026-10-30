// Point every article's schema.org author at the operator that actually answers
// for the content. "China Hospitals Guide" alone is a brand name with no legal
// person behind it; reviewers (and search engines) check for one. The company
// name shares no words with the domain, so the link has to be stated.
const fs = require('fs');
const path = require('path');

const OPERATOR = 'Oriental Voyage Gateway Limited';
const COMPANY_NO = '81378050';
const EDITORIAL = 'China Hospitals Guide Editorial Team';
const ABOUT = 'https://chinahospitalsguide.com/about';

const REPLACEMENT =
  `"author": { "@type": "Organization", "name": "${EDITORIAL}", ` +
  `"parentOrganization": { "@type": "Organization", "name": "${OPERATOR}", "identifier": "${COMPANY_NO}" }, ` +
  `"url": "${ABOUT}" }`;

// Matches the four spellings currently in the tree, with or without a trailing url.
const AUTHOR_RE = /"author"\s*:\s*\{\s*"@type"\s*:\s*"Organization"\s*,\s*"name"\s*:\s*"China Hospitals Guide[^"]*"(?:\s*,\s*"url"\s*:\s*"[^"]*")?\s*\}/g;

let changed = 0;
let untouched = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (/\.(html|njk|md)$/.test(entry.name)) fix(full);
  }
}

function fix(file) {
  const before = fs.readFileSync(file, 'utf8');
  const after = before.replace(AUTHOR_RE, REPLACEMENT);
  if (after === before) { untouched++; return; }
  fs.writeFileSync(file, after);
  changed++;
}

walk('_site');
// Keep the sources in step so a rebuild does not reintroduce the bare brand name.
walk('blog');
walk('_layouts');

console.log(`fix-author-identity: ${changed} file(s) updated, ${untouched} already correct`);
