const fs = require('fs');
const path = require('path');

const { url: BASE, publishedSurface } = require('./site-facts');
const { toPublicPath } = require('./urls');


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
function sourceCandidates(sitePath) {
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
  return out;
}

// A date the page itself declares. This is the most portable source: the file is
// in the checkout no matter how the host builds the site, and it means "when the
// content changed" rather than "when the repo was touched".
function declaredDate(file) {
  let text;
  try { text = fs.readFileSync(file, 'utf8'); } catch { return null; }
  const head = text;

  if (head.startsWith('---')) {
    const end = head.indexOf('\n---', 3);
    const fm = end > 0 && end < 4000 ? head.slice(0, end) : head.slice(0, 2000);
    const m = fm.match(/^updated:\s*"?(\d{4}-\d{2}-\d{2})/m)
           || fm.match(/^date:\s*"?(\d{4}-\d{2}-\d{2})/m);
    if (m) return m[1];
  }

  // Hand-written legacy posts carry JSON-LD instead of front matter. Several
  // were seeded with a placeholder datePublished of 2026-01-01, so dateModified
  // is the honest field to read first.
  const dm = head.match(/"dateModified"\s*:\s*"(\d{4}-\d{2}-\d{2})/);
  if (dm) return dm[1];

  const dp = head.match(/"datePublished"\s*:\s*"(\d{4}-\d{2}-\d{2})/);
  if (dp) return dp[1];

  const lu = head.match(/Last updated:\s*([A-Z][a-z]+)\s+(\d{1,2}),?\s+(\d{4})/);
  if (lu) {
    const months = ['January','February','March','April','May','June','July',
                    'August','September','October','November','December'];
    const mi = months.indexOf(lu[1]);
    if (mi >= 0) return `${lu[3]}-${String(mi + 1).padStart(2, '0')}-${lu[2].padStart(2, '0')}`;
  }

  return null;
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

const lastmodSource = { declared: 0, git: 0, cluster: 0, default: 0 };

function lastmodFor(sitePath, fallback) {
  const sources = sourceCandidates(sitePath);

  for (const src of sources) {
    const d = declaredDate(src);
    if (d) { lastmodSource.declared++; return d; }
  }

  const cluster = clusterDate(sitePath);
  if (cluster) { lastmodSource.cluster++; return cluster; }

  // Never fall back to mtime: on a fresh checkout that is the build date for
  // every file, which is the whole problem. Most of the loose static pages last
  // changed in the 2026-10-01 pass; a slightly stale date beats a fake fresh one.
  lastmodSource.default++;
  return DEFAULT_PAGE_DATE;
}

// Top-level directories and files that are internal, dead, or otherwise
// non-indexable — sourced from the shared published surface.
const SKIP_DIRS = new Set(publishedSurface.sitemapSkipDirs);
const SKIP_FILES_EXACT = new Set(publishedSurface.sitemapSkipFilesExact);
const SKIP_FILES_PATTERN = publishedSurface.sitemapSkipFilesPattern;

function walk(dir, base = '') {
  const results = [];
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch (e) {
    return results;
  }
  for (const e of entries) {
    if (e.name.startsWith('_') || e.name.startsWith('.')) continue;
    if (SKIP_DIRS.has(e.name)) continue;
    const full = path.join(dir, e.name);
    const rel = base + '/' + e.name;
    if (e.isDirectory()) {
      results.push(...walk(full, rel));
    } else if (e.name.endsWith('.html')) {
      results.push({ file: full, path: rel, mtime: fs.statSync(full).mtime });
    }
  }
  return results;
}

function hasNoindex(file) {
  try {
    const head = fs.readFileSync(file, 'utf8').slice(0, 3000);
    return /<meta[^>]+name=["']robots["'][^>]+content=["'][^"']*noindex/.test(head)
        || /<meta[^>]+content=["'][^"']*noindex[^"']*["'][^>]+name=["']robots["']/.test(head);
  } catch (e) {
    return false;
  }
}

function getPriority(url) {
  if (url === '/' || url === '/index.html') return '1.0';
  if (url === '/hospitals.html') return '0.95';
  if (url === '/pricing.html' || url === '/contact.html') return '0.9';
  if (url === '/services.html' || url === '/contact.html' || url === '/how-it-works.html') return '0.85';
  if (url.startsWith('/blog/') && url !== '/blog/') return '0.7';
  if (url.startsWith('/news/') && url !== '/news/') return '0.6';

  if (url.startsWith('/stories/') && url !== '/stories/') return '0.5';
  return '0.8';
}

function getChangefreq(url) {
  if (url === '/' || url === '/index.html') return 'daily';
  if (url.startsWith('/news/')) return 'weekly';
  if (url.startsWith('/blog/')) return 'weekly';
  if (url === '/hospitals.html' || url === '/pricing.html') return 'weekly';
  return 'monthly';
}

function skipFile(filePath) {
  const basename = path.basename(filePath);
  if (SKIP_FILES_EXACT.has(basename)) return true;
  return SKIP_FILES_PATTERN.some(pattern => basename.includes(pattern));
}

// 1. Walk _site and normalize to public URLs
const rawPages = walk('_site');
const candidates = [];
for (const p of rawPages) {
  let url = p.path;
  if (url.endsWith('/index.html')) url = url.replace(/\/index\.html$/, '/');

  if (url === '/404.html') continue;
  if (skipFile(p.path)) continue;
  if (hasNoindex(p.file)) continue;
  // pagination pages live at /blog/<n>/ — thin duplicates, never index
  if (/^\/blog\/\d+\/$/.test(url)) continue;
  // The blog index list is noindexed in inject-robots-meta.js, which runs after
  // this script — so hasNoindex() above can't see it yet. Exclude it explicitly:
  // listing a noindex page in the sitemap is a contradictory signal.
  if (url === '/blog/') continue;

  candidates.push({ url, lastmod: lastmodFor(p.path, p.mtime) });
}

// 2. Dedupe: when both foo.html and foo/ exist (old .html + new trailing-slash),
//    keep the trailing-slash version (canonical) and drop the .html.
const slashUrls = new Set(candidates.filter(c => c.url.endsWith('/')).map(c => c.url));
const urls = candidates.filter(c => {
  if (c.url.endsWith('.html')) {
    const slashEq = c.url.replace(/\.html$/, '/');
    if (slashUrls.has(slashEq)) return false;
  }
  return true;
}).sort((a, b) => a.url.localeCompare(b.url));

let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';

for (const { url, lastmod } of urls) {
  // Cloudflare Pages 用 /foo 提供 foo.html 的内容，并且会把 .html 形式 308 掉。
  // sitemap 里直接写无后缀版本，Google 抓取时就不必先吃一次重定向。
  // 只在输出这一步转换：上面的去重和 priority/changefreq 判断都依赖原始的 .html 形式。
  const locUrl = toPublicPath(url);
  xml += '  <url>\n';
  xml += `    <loc>${BASE}${locUrl}</loc>\n`;
  xml += `    <lastmod>${lastmod}</lastmod>\n`;
  xml += `    <changefreq>${getChangefreq(url)}</changefreq>\n`;
  xml += `    <priority>${getPriority(url)}</priority>\n`;
  xml += '  </url>\n';
}

xml += '</urlset>\n';

// Only the site output is written; the build never modifies the source tree.
fs.writeFileSync('_site/sitemap.xml', xml);

console.log(`Generated sitemap.xml with ${urls.length} URLs (${candidates.length} before dedupe)`);
