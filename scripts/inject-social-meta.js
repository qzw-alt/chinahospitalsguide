// Post-build: complete og:/twitter: meta on hand-written HTML pages.
//
// Pages rendered through _includes/head.njk already carry the full set. The gaps
// are the passthrough HTML files (blog/*.html, stories/, zh/, repo root) which
// never pass through a layout, so whatever og tags they were authored with is all
// they ever get — and several have none at all.
//
// Only missing tags are added; anything the page already declares is left alone.
// Redirect shells are skipped, and so is /api/ (disallowed in robots.txt).
const fs = require('fs');
const path = require('path');

const SITE = 'https://chinahospitalsguide.com';
const DEFAULT_IMAGE = SITE + '/og-image.webp';

const attr = s => String(s).replace(/"/g, '&quot;');
const prop = (p, c) => `    <meta property="${p}" content="${attr(c)}">`;
const named = (n, c) => `    <meta name="${n}" content="${attr(c)}">`;

const extract = (html, re) => {
  const m = html.match(re);
  return m ? m[1].trim() : null;
};
const has = (html, re) => re.test(html);

function processDir(dir) {
  let touched = 0;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (!e.name.startsWith('_') && !e.name.startsWith('.')) touched += processDir(full);
      continue;
    }
    if (!e.name.endsWith('.html')) continue;

    let html = fs.readFileSync(full, 'utf8');
    if (html.includes('http-equiv="refresh"')) continue;      // redirect shell
    if (!html.includes('</head>')) continue;
    if (path.relative('_site', full).split(path.sep)[0] === 'api') continue;

    const title = extract(html, /<title[^>]*>([\s\S]*?)<\/title>/i);
    const desc = extract(html, /<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i);
    const canonical = extract(html, /<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']*)["']/i);

    const rel = path.relative('_site', full).replace(/\\/g, '/');
    const url = canonical || SITE + '/' + rel.replace(/(^|\/)index\.html$/, '$1');

    const add = [];
    if (title && !has(html, /<meta[^>]+property=["']og:title["']/i)) add.push(prop('og:title', title));
    if (desc && !has(html, /<meta[^>]+property=["']og:description["']/i)) add.push(prop('og:description', desc));
    if (!has(html, /<meta[^>]+property=["']og:type["']/i)) add.push(prop('og:type', 'website'));
    if (!has(html, /<meta[^>]+property=["']og:url["']/i)) add.push(prop('og:url', url));
    if (!has(html, /<meta[^>]+property=["']og:image["']/i)) add.push(prop('og:image', DEFAULT_IMAGE));
    if (!has(html, /<meta[^>]+property=["']og:site_name["']/i)) add.push(prop('og:site_name', 'China Hospitals Guide'));
    if (!has(html, /<meta[^>]+name=["']twitter:card["']/i)) add.push(named('twitter:card', 'summary_large_image'));
    if (title && !has(html, /<meta[^>]+name=["']twitter:title["']/i)) add.push(named('twitter:title', title));
    if (desc && !has(html, /<meta[^>]+name=["']twitter:description["']/i)) add.push(named('twitter:description', desc));
    if (!has(html, /<meta[^>]+name=["']twitter:image["']/i)) add.push(named('twitter:image', DEFAULT_IMAGE));

    if (!add.length) continue;
    fs.writeFileSync(full, html.replace('</head>', add.join('\n') + '\n</head>'));
    touched++;
  }
  return touched;
}

console.log(`Social meta injection done: ${processDir('_site')} page(s) completed.`);
