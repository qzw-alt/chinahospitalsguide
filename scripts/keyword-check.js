#!/usr/bin/env node
// Pre-publish check: does this query cluster already have a page?
// Usage: node scripts/keyword-check.js "dental implant" [--strict]

const fs = require('fs');
const path = require('path');

const REPO = path.resolve(__dirname, '..');
const MAP = path.join(REPO, 'references', 'keyword-map.csv');
const STOP = new Set(['the', 'a', 'an', 'of', 'in', 'for', 'to', 'and', 'with', 'is', 'does', 'do', 'have', 'what', 'how', 'much', 'can', 'i', 'my', 'on', 'at', 'by']);
const GENERIC = new Set(['implant', 'implants', 'surgery', 'treatment', 'care', 'hospital', 'hospitals', 'china', 'chinese', 'cost', 'costs', 'price', 'prices']);

function parseCsv(text) {
  const rows = [];
  let row = [], field = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n') { row.push(field); rows.push(row); row = []; field = ''; }
    else if (c !== '\r') field += c;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  return rows;
}

function norm(s) {
  return s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

function tokens(s) {
  return norm(s).split(' ').filter(t => t && !STOP.has(t));
}

function loadMap() {
  if (!fs.existsSync(MAP)) throw new Error('Missing ' + MAP);
  const rows = parseCsv(fs.readFileSync(MAP, 'utf8'));
  const head = rows.shift();
  return rows.filter(r => r.length > 1).map(r => {
    const o = {};
    head.forEach((h, i) => o[h.trim()] = (r[i] || '').trim());
    return o;
  });
}

function pageTitle(file) {
  const s = fs.readFileSync(path.join(REPO, file), 'utf8').slice(0, 4000);
  const m = s.match(/^title:\s*"([^"]*)"/m) || s.match(/<title>([^<]*)<\/title>/i);
  return m ? m[1] : '';
}

function fileToUrl(file) {
  const p = file.split(path.sep).join('/');
  if (p === 'blog/index.html') return '/blog';
  if (p.startsWith('blog/')) return '/blog/' + path.basename(p).replace(/\.(md|html)$/, '');
  return '/' + path.basename(p).replace(/\.(njk|html)$/, '');
}

function scanPages(phrase, meaningful) {
  const hits = [];
  const dirs = ['blog', '.'];
  for (const dir of dirs) {
    for (const f of fs.readdirSync(path.join(REPO, dir))) {
      if (dir === 'blog' && !/\.(md|html)$/.test(f)) continue;
      if (dir === '.' && !/\.(njk|html)$/.test(f)) continue;
      if (f === 'index.html' || f === '404.html') continue;
      const file = dir === '.' ? f : path.join(dir, f);
      const slug = f.toLowerCase().replace(/\.(md|html|njk)$/, '').replace(/[^a-z0-9]+/g, ' ');
      let title = '';
      try { title = pageTitle(file); } catch (_) {}
      const hay = norm(slug + ' ' + title);
      const match = meaningful.length
        ? meaningful.every(t => hay.includes(t))
        : hay.includes(phrase);
      if (match) hits.push({ url: fileToUrl(file), title });
    }
  }
  return hits;
}

function rowMatches(row, phrase, qTokens) {
  const hay = norm([row.cluster, row.primary_query, row.secondary_queries].join(' '));
  if (hay.includes(phrase)) return true;
  const rowTokens = new Set(tokens(hay));
  const overlap = qTokens.filter(t => rowTokens.has(t)).length;
  return qTokens.length > 0 && overlap / qTokens.length >= 0.6;
}

function main() {
  const args = process.argv.slice(2);
  const strict = args.includes('--strict');
  const query = args.filter(a => !a.startsWith('--')).join(' ').trim();
  if (!query) {
    console.error('Usage: node scripts/keyword-check.js "your primary query" [--strict]');
    process.exit(2);
  }
  const phrase = norm(query);
  const qTokens = tokens(query);
  const meaningful = qTokens.filter(t => !GENERIC.has(t));

  const rows = loadMap().filter(r => rowMatches(r, phrase, qTokens));
  const pages = scanPages(phrase, meaningful);

  console.log('查询: ' + query);
  console.log('');

  if (pages.length) {
    console.log('站内命中页面:');
    for (const p of pages.slice(0, 15)) console.log('  ' + p.url + (p.title ? '  —  ' + p.title : ''));
  } else {
    console.log('站内命中页面: 无');
  }

  console.log('');
  if (rows.length) {
    console.log('对照表中的簇:');
    for (const r of rows) {
      console.log('  [' + r.status + '] ' + r.cluster + ' — ' + r.primary_query);
      if (r.existing_urls) console.log('      ' + r.existing_urls);
      if (r.notes) console.log('      注: ' + r.notes);
    }
  } else {
    console.log('对照表中的簇: 无');
  }

  const covered = rows.some(r => r.status === 'covered' || r.status === 'consolidate');
  const verdict = covered || pages.length
    ? '判定: 已有覆盖。先考虑改写或合并现有页，不要新建同簇 URL。'
    : '判定: 未发现覆盖。可以进入选题，但主查询词必须来自真实查询数据。';

  console.log('');
  console.log(verdict);
  if (strict && (covered || pages.length)) process.exit(1);
}

main();
