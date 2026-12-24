const path = require('path');
const { url } = require('../../site-facts');

const HOST = url.replace(/\./g, '\\.');

const URL_RE = new RegExp(
  '(?<![A-Za-z0-9\\-/])' +
    '(' + HOST + ')?' +
    '(/(?!/)[A-Za-z0-9_\\-./]*?)\\.html' +
    '(?=[^A-Za-z0-9_\\-./]|$)',
  'gm'
);

function toClean(_match, host, p) {
  const prefix = host || '';
  if (p.endsWith('/index')) return prefix + p.slice(0, -'index'.length);
  return prefix + p;
}

const TEXT_EXT = ['.html', '.txt', '.xml'];

const REL_RE = /\b(href|src|action|formaction)="([A-Za-z0-9_][A-Za-z0-9_\-./]*)\.html"/g;

function cleanRelative(site, relFile, original) {
  const dir = path.posix.dirname(relFile);
  let count = 0;
  const out = original.replace(REL_RE, (match, attr, p) => {
    if (p.startsWith('/') || p.includes(':')) return match;
    const candidate = path.posix.join(dir, p + '.html');
    if (candidate.startsWith('..') || !site.exists(candidate)) return match;
    let url;
    if (candidate === 'index.html') url = '/';
    else if (candidate.endsWith('/index.html')) url = '/' + candidate.slice(0, -'index.html'.length);
    else url = '/' + candidate.slice(0, -'.html'.length);
    count++;
    return `${attr}="${url}"`;
  });
  return { out, count };
}

const stripHtml = (p) =>
  p.endsWith('/index.html') ? p.slice(0, -'index.html'.length) : p.slice(0, -'.html'.length);

module.exports = {
  name: 'normalize-urls',
  kind: 'site',

  run(ctx) {
    const site = ctx.site;

    for (const rel of site.listFiles()) {
      if (!TEXT_EXT.some((ext) => rel.endsWith(ext))) continue;

      const original = site.read(rel);
      let count = 0;
      let out = original.replace(URL_RE, (...args) => {
        const [match, host, p] = args;
        const next = toClean(match, host, p);
        if (next !== match) count++;
        return next;
      });
      if (rel.endsWith('.html')) {
        const relResult = cleanRelative(site, rel, out);
        out = relResult.out;
        count += relResult.count;
      }
      if (count > 0) site.write(rel, out);
    }

    const redirectsPath = '_redirects';
    if (site.exists(redirectsPath)) {
      const isRealPage = (p) => {
        const s = p.startsWith('/') ? p.slice(1) : p;
        const files = s.endsWith('/')
          ? [`${s}index.html`]
          : [`${s}.html`, `${s}/index.html`];
        return files.some((f) => {
          if (!site.exists(f)) return false;
          return !/http-equiv=["']refresh/i.test(site.read(f).slice(0, 600));
        });
      };

      const lines = site.read(redirectsPath).split('\n');
      const existingSources = new Set();
      for (const line of lines) {
        const t = line.trim();
        if (!t || t.startsWith('#')) continue;
        const p = line.split(/\s+/);
        if (p.length >= 2) existingSources.add(p[0]);
      }

      const out = [];
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) { out.push(line); continue; }
        const parts = line.split(/\s+/);
        if (parts.length < 2) { out.push(line); continue; }

        const src = parts[0];
        const dest = parts[1];
        const newDest = /\.html$/.test(dest) ? stripHtml(dest) : dest;
        out.push([src, newDest, ...parts.slice(2)].join(' '));

        if (/\.html$/.test(src)) {
          const twin = stripHtml(src);
          if (!existingSources.has(twin) && !isRealPage(twin)) {
            out.push([twin, newDest, ...parts.slice(2)].join(' '));
            existingSources.add(twin);
          }
        }
      }
      site.write(redirectsPath, out.join('\n'));
    }
  },
};
