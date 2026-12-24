// Page dates for the sitemap: the date a page declares about itself, looked up
// from its source file(s) rather than from git history (a shallow clone has none).
const fs = require('fs');
const path = require('path');

// Pages produced by a paginated template have no source file of their own.
// Date them off the template plus the data that feeds it.
const FAMILY_SOURCES = [
  { prefix: '/hospitals/',   sources: ['hospital.njk', 'api/v1/hospitals.json'] },
  { prefix: '/treatments/',  sources: ['treatment.njk'] },
  { prefix: '/conditions/',  sources: ['condition.njk', '_data/conditions.js', '_data/conditionGroups.js'] },
  { prefix: '/specialties/', sources: ['specialty.njk', '_data/specialties.js'] },
  { prefix: '/cost-guides/', sources: ['cost-guide.njk', '_data/costGuides.js'] },
];

// Candidate source paths for a built page, most specific first.
function sourceCandidates(sitePath, permalinkIndex) {
  const rel = sitePath.replace(/^\//, '');
  const out = [];
  if (rel.endsWith('/index.html')) {
    const dir = rel.slice(0, -'/index.html'.length);
    out.push(`${dir}/index.html`, `${dir}.md`, `${dir}.njk`, `${dir}.html`);
  } else {
    out.push(rel, rel.replace(/\.html$/, '.njk'), rel.replace(/\.html$/, '.md'));
  }
  for (const fam of FAMILY_SOURCES) {
    if (sitePath.startsWith(fam.prefix)) out.push(...fam.sources);
  }
  if (permalinkIndex && permalinkIndex[sitePath]) out.push(permalinkIndex[sitePath]);
  return out;
}

// Map built site paths to the root source file that declares them via `permalink`,
// for pages whose filename does not match the URL (contact-new.njk -> /contact.html).
function buildPermalinkIndex(repoRoot) {
  const index = {};
  for (const name of fs.readdirSync(repoRoot)) {
    if (!/\.(njk|md)$/.test(name)) continue;
    let text;
    try { text = fs.readFileSync(path.join(repoRoot, name), 'utf8'); } catch { continue; }
    if (!text.startsWith('---')) continue;
    const end = text.indexOf('\n---', 3);
    if (end < 0) continue;
    const m = text.slice(0, end).match(/^permalink:\s*(.+?)\s*$/m);
    if (!m) continue;
    const permalink = m[1].replace(/^["']|["']$/g, '').replace(/^\//, '');
    index['/' + permalink] = name;
  }
  return index;
}

// A date the page itself declares: front matter (updated, date, lastUpdated),
// then JSON-LD (dateModified before datePublished — several legacy pages were
// seeded with a placeholder datePublished), then a "Last updated: Month D, YYYY" line.
function parseDeclaredDate(text) {
  const head = text;

  if (head.startsWith('---')) {
    const end = head.indexOf('\n---', 3);
    const fm = end > 0 && end < 4000 ? head.slice(0, end) : head.slice(0, 2000);
    const m = fm.match(/^updated:\s*"?(\d{4}-\d{2}-\d{2})/m)
           || fm.match(/^date:\s*"?(\d{4}-\d{2}-\d{2})/m)
           || fm.match(/^lastUpdated:\s*"?(\d{4}-\d{2}-\d{2})/m);
    if (m) return m[1];
  }

  const dm = head.match(/"dateModified"\s*:\s*"(\d{4}-\d{2}-\d{2})/);
  if (dm) return dm[1];

  const dp = head.match(/"datePublished"\s*:\s*"(\d{4}-\d{2}-\d{2})/);
  if (dp) return dp[1];

  const lu = head.match(/Last updated:\s*([A-Z][a-z]+)\s+(\d{1,2}),?\s+(\d{4})/);
  if (lu) {
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
                    'August', 'September', 'October', 'November', 'December'];
    const mi = months.indexOf(lu[1]);
    if (mi >= 0) return `${lu[3]}-${String(mi + 1).padStart(2, '0')}-${lu[2].padStart(2, '0')}`;
  }

  return null;
}

function declaredDate(file) {
  let text;
  try { text = fs.readFileSync(file, 'utf8'); } catch { return null; }
  return parseDeclaredDate(text);
}

// Template-generated pages have no date of their own; their content comes from a
// data file plus a template. Hosts that build from a shallow clone cannot read
// that file's history, and stamping all of them with the build date is the exact
// signal this script exists to avoid, so each family carries its last real edit.
// Bump the date when the data behind the family changes.
const DEFAULT_PAGE_DATE = '2026-10-01';

const CLUSTER_DATES = [
  { prefix: '/hospitals/',   date: '2026-10-18' },
  { prefix: '/conditions/',  date: '2026-10-01' },
  { prefix: '/specialties/', date: '2026-10-01' },
  { prefix: '/treatments/',  date: '2026-10-06' },
  { prefix: '/cost-guides/', date: '2026-10-01' },
];

function clusterDate(sitePath) {
  for (const c of CLUSTER_DATES) {
    if (sitePath.startsWith(c.prefix)) return c.date;
  }
  return null;
}

function lastmodFor(sitePath, permalinkIndex) {
  for (const src of sourceCandidates(sitePath, permalinkIndex)) {
    const d = declaredDate(src);
    if (d) return d;
  }

  const cluster = clusterDate(sitePath);
  if (cluster) return cluster;

  // Never fall back to mtime: on a fresh checkout that is the build date for
  // every file, which is the whole problem. Most of the loose static pages last
  // changed in the 2026-10-01 pass; a slightly stale date beats a fake fresh one.
  return DEFAULT_PAGE_DATE;
}

module.exports = {
  sourceCandidates,
  buildPermalinkIndex,
  parseDeclaredDate,
  declaredDate,
  lastmodFor,
  DEFAULT_PAGE_DATE,
};
