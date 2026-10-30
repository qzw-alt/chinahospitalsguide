const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const BASE = 'https://chinahospitalsguide.com';

// ── lastmod ──────────────────────────────────────────────────────────────
// A <lastmod> of the build date tells Google nothing: every URL changes at
// once on every deploy. Use the last commit that touched the page's SOURCE
// instead. One `git log` call builds the whole map — per-file `git log`
// would be ~300 subprocesses.
function buildGitDates() {
  const map = new Map();
  let out;
  try {
    out = execSync('git log --pretty=format:COMMIT:%cI --name-only --no-merges', {
      encoding: 'utf8',
      maxBuffer: 128 * 1024 * 1024,
      stdio: ['ignore', 'pipe', 'ignore'],
    });
  } catch (e) {
    console.warn('sitemap: git history unavailable, lastmod falls back to file mtime');
    return null;
  }
  let cur = null;
  for (const line of out.split('\n')) {
    if (line.startsWith('COMMIT:')) { cur = line.slice(7, 17); continue; }  // YYYY-MM-DD
    const p = line.trim();
    if (!p || !cur) continue;
    if (!map.has(p)) map.set(p, cur);   // newest commit first, so first wins
  }
  return map;
}

// Cloudflare Pages builds from a checkout without usable git history, so the
// git path above fails there and every URL would get the build date. Fall back to
// a map committed to the repo, refreshed whenever a build runs with git available.
const DATE_CACHE = path.join(__dirname, 'lastmod-dates.json');

function readDateCache() {
  try {
    const raw = JSON.parse(fs.readFileSync(DATE_CACHE, 'utf8'));
    return new Map(Object.entries(raw));
  } catch {
    return null;
  }
}

function writeDateCache(map) {
  try {
    fs.writeFileSync(DATE_CACHE, JSON.stringify(Object.fromEntries(map), null, 0));
  } catch {
    // A read-only checkout is fine — the cache is an optimisation, not a dependency.
  }
}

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
    out.push(`${dir}/index.html`, `${dir}.njk`, `${dir}.md`, `${dir}.html`);
  } else {
    out.push(rel, rel.replace(/\.html$/, '.njk'), rel.replace(/\.html$/, '.md'));
  }
  for (const fam of FAMILY_SOURCES) {
    if (sitePath.startsWith(fam.prefix)) out.push(...fam.sources);
  }
  return out;
}

// Cloudflare clones shallow, so `git log` succeeds there but returns a single
// commit — every file it does not know about would fall back to the build date,
// which is exactly the problem this cache exists to avoid. Merge instead of
// choosing: the committed map carries real history, and any newer date git can
// see wins.
const cachedDates = readDateCache();
const freshDates = buildGitDates();
let gitDates = cachedDates;

if (freshDates) {
  if (!gitDates) gitDates = new Map();
  for (const [file, date] of freshDates) {
    const prev = gitDates.get(file);
    if (!prev || date > prev) gitDates.set(file, date);
  }
  writeDateCache(gitDates);
}

if (gitDates) {
  console.log(
    `sitemap: ${gitDates.size} source dates ` +
    `(${cachedDates ? 'committed map' : 'git only'}${freshDates ? ' + git' : ''})`
  );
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

  if (gitDates) {
    let best = null;
    for (const src of sources) {
      const d = gitDates.get(src);
      if (d && (!best || d > best)) best = d;
    }
    if (best) { lastmodSource.git++; return best; }
  }

  const cluster = clusterDate(sitePath);
  if (cluster) { lastmodSource.cluster++; return cluster; }

  // Never fall back to mtime: on a fresh checkout that is the build date for
  // every file, which is the whole problem. Most of the loose static pages last
  // changed in the 2026-10-01 pass; a slightly stale date beats a fake fresh one.
  lastmodSource.default++;
  return DEFAULT_PAGE_DATE;
}

// Top-level directories that are internal, dead, or otherwise non-indexable.
// Nothing under these belongs in the public sitemap. Checked at every level.
const SKIP_DIRS = new Set([
  // build artifacts / duplicate-content sources / assets
  'blog-articles', 'blog-export', 'docs', '06-Local-Ops',
  'references', 'course', '_', 'assets', 'reports', 'data',
  'images', 'scripts',
  // internal & planning docs that must never be indexed
  'planning', 'internal-research-notes', 'BLOG-PUBLISHING-SOP', 'templates', 'api',
  // dead/legacy: deleted from source (CTR cleanup); only stale HTML remains
  'news',
]);

// Files to skip by exact name (404, noindex/utility pages)
const SKIP_FILES_EXACT = new Set([
  '404.html',
  'panel.html',            // internal ops panel (robots noindex)
  'stories.html',          // meta-refresh redirect to /stories/
  'template-news-article.html',
  'course.html',           // deleted from source; stale HTML only
  // 已 301 的旧版页面（90 天零曝光）。列在 sitemap 里等于自相矛盾：
  // sitemap 说"来收录我"，_redirects 说"跳走"。
  // ivf-fertility-treatment-china.html 已改为删源方式处理（门禁改由 hasNoindex 兜底），
  // 条目移除；dental-tourism-china-guide.html 源文件仍在，必须保留这条。
  'dental-tourism-china-guide.html',
]);

// Files to skip by name substring (customer reports with variable suffixes)
const SKIP_FILES_PATTERN = [
  'report-carlos-mendoza',
];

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
xml += `<!-- lastmod sources: declared=${lastmodSource.declared} git=${lastmodSource.git} cluster=${lastmodSource.cluster} default=${lastmodSource.default} -->\n`;
xml += `<!-- diag mapSize=${gitDates ? gitDates.size : 'null'} hospital.njk=${gitDates ? gitDates.get('hospital.njk') : '-'} hospitals.json=${gitDates ? gitDates.get('api/v1/hospitals.json') : '-'} condition.njk=${gitDates ? gitDates.get('condition.njk') : '-'} -->\n`;
xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';

for (const { url, lastmod } of urls) {
  // Cloudflare Pages 用 /foo 提供 foo.html 的内容，并且会把 .html 形式 308 掉。
  // sitemap 里直接写无后缀版本，Google 抓取时就不必先吃一次重定向。
  // 只在输出这一步转换：上面的去重和 priority/changefreq 判断都依赖原始的 .html 形式。
  const locUrl = url.endsWith('.html') ? url.slice(0, -'.html'.length) : url;
  xml += '  <url>\n';
  xml += `    <loc>${BASE}${locUrl}</loc>\n`;
  xml += `    <lastmod>${lastmod}</lastmod>\n`;
  xml += `    <changefreq>${getChangefreq(url)}</changefreq>\n`;
  xml += `    <priority>${getPriority(url)}</priority>\n`;
  xml += '  </url>\n';
}

xml += '</urlset>\n';

fs.writeFileSync('sitemap.xml', xml);
fs.writeFileSync('_site/sitemap.xml', xml);

console.log(`Generated sitemap.xml with ${urls.length} URLs (${candidates.length} before dedupe)`);
