// Remove the AdSense page-level loader from the legacy hand-written HTML pages.
//
// Why this exists: 64 pages carry the `adsbygoogle.js` loader, and they are exactly
// the pages nobody rebuilt as .njk — the older blog posts plus /terms, /privacy,
// /story pages, /ivf, /orthopedics, /checklist, /resources, /cancer,
// /cost-comparison. There are no <ins class="adsbygoogle"> units anywhere, so the
// loader is only enabling Google Auto Ads: Google decides where to put them.
//
// The conflict is not aesthetic. These same pages tell the visitor "we are
// independent, we take no hospital commission" and then hand a chunk of a cancer
// article to an ad auction. On a YMYL page the trust cost is far higher than the
// AdSense revenue at medical-traffic CPMs.
//
// Usage:
//   node scripts/strip-adsense.js            # dry run, prints what it would change
//   node scripts/strip-adsense.js --apply    # rewrite the files in place
//
// Source files only — the build copies these verbatim, so there is nothing to fix
// in _site/. A few files carry the loader twice (/terms, /privacy, /checklist);
// the loop removes every occurrence.

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const APPLY = process.argv.includes('--apply');

const SKIP_DIRS = new Set(['node_modules', '_site', '.git']);

// Tolerate attributes split across lines — some of these tags are wrapped.
const PATTERNS = [
  // 1. the loader <script> itself
  /[ \t]*<script\b[^>]*\badsbygoogle\.js[^>]*>\s*<\/script>\s*/gi,
  // 2. the "<!-- Google AdSense -->" comment that always sits right above it
  /[ \t]*<!--\s*Google AdSense\s*-->\s*/gi,
  // 3. manual ad units, should any be added later
  /[ \t]*<ins\b[^>]*\badsbygoogle\b[^>]*>[\s\S]*?<\/ins>\s*/gi,
  // 4. the per-unit push call
  /[ \t]*<script\b[^>]*>\s*\(\s*adsbygoogle\s*=[^<]*?\.push\([\s\S]*?<\/script>\s*/gi,
];

function walk(dir, acc) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) walk(path.join(dir, entry.name), acc);
    } else if (/\.(html|njk)$/i.test(entry.name)) {
      acc.push(path.join(dir, entry.name));
    }
  }
  return acc;
}

const files = walk(ROOT, []).filter((f) => fs.readFileSync(f, 'utf8').includes('adsbygoogle'));
let changed = 0;
let removed = 0;

for (const file of files) {
  const before = fs.readFileSync(file, 'utf8');
  let after = before;
  let hits = 0;
  for (const re of PATTERNS) {
    after = after.replace(re, () => {
      hits++;
      return '';
    });
  }
  if (after === before) {
    console.log(`  ! ${path.relative(ROOT, file)} — matched 'adsbygoogle' but no known pattern; left alone`);
    continue;
  }
  // Guard: never ship a page that still references the loader.
  if (/adsbygoogle/i.test(after)) {
    console.log(`  ! ${path.relative(ROOT, file)} — residual 'adsbygoogle' after strip; left alone`);
    continue;
  }
  changed++;
  removed += hits;
  console.log(`  ${APPLY ? 'stripped' : 'would strip'} ${hits}x  ${path.relative(ROOT, file)}`);
  if (APPLY) fs.writeFileSync(file, after);
}

console.log(
  `\n${APPLY ? 'Stripped' : 'Dry run'}: ${removed} tag(s) across ${changed} file(s)` +
    (APPLY ? '' : '\nRe-run with --apply to write the changes.')
);
