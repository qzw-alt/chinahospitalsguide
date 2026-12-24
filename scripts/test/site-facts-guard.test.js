const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..', '..');

function walk(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, acc);
    else if (entry.isFile()) acc.push(full);
  }
  return acc;
}

function stripFrontmatter(source) {
  if (!source.startsWith('---')) return source;
  const m = source.slice(3).match(/\n---\s*\n/);
  if (!m) return source;
  return source.slice(3 + m.index + m[0].length);
}

const BANNED = [
  ['domain', /chinahospitalsguide\.com/i],
  ['GA4 ID', /G-RVYZENK472/],
  ['Clarity ID', /xg5cmwdl4y/],
  ['legal name', /Oriental Voyage Gateway Limited/],
  ['company number', /81378050/],
  ['editorial team', /China Hospitals Guide Editorial Team/],
];

function scanSource(source) {
  return source.split('\n').flatMap((line, i) =>
    BANNED.filter(([, re]) => re.test(line)).map(([name]) => `${i + 1}: [${name}] ${line.trim()}`)
  );
}

function scriptFiles() {
  return walk(path.join(ROOT, 'scripts'))
    .filter((f) => f.endsWith('.js'))
    .filter((f) => {
      const rel = path.relative(ROOT, f).replace(/\\/g, '/');
      return !rel.startsWith('scripts/postbuild/test/') && !rel.startsWith('scripts/test/');
    });
}

function templateFiles() {
  return [
    ...fs.readdirSync(ROOT).filter((f) => f.endsWith('.njk')).map((f) => path.join(ROOT, f)),
    ...walk(path.join(ROOT, '_includes')).filter((f) => f.endsWith('.njk')),
    ...walk(path.join(ROOT, '_layouts')).filter((f) => f.endsWith('.njk')),
  ];
}

test('no hardcoded site facts in scripts', () => {
  const violations = [];
  for (const file of scriptFiles()) {
    const rel = path.relative(ROOT, file).replace(/\\/g, '/');
    for (const hit of scanSource(fs.readFileSync(file, 'utf8'))) violations.push(`${rel}:${hit}`);
  }
  assert.deepEqual(violations, []);
});

test('no hardcoded site facts in template bodies (frontmatter excluded)', () => {
  const violations = [];
  for (const file of templateFiles()) {
    const rel = path.relative(ROOT, file).replace(/\\/g, '/');
    const source = fs.readFileSync(file, 'utf8');
    const body = path.dirname(file) === ROOT ? stripFrontmatter(source) : source;
    for (const hit of scanSource(body)) violations.push(`${rel}:${hit}`);
  }
  assert.deepEqual(violations, []);
});

test('site-facts exposes the shared facts and published surface', () => {
  const site = require('../../_data/site.json');
  const facts = require('../site-facts');
  assert.equal(facts.url, site.url);
  assert.equal(facts.host, site.url.replace(/^https?:\/\//, ''));
  assert.equal(facts.gaId, site.gaId);
  assert.equal(facts.clarityId, site.clarityId);
  assert.equal(facts.legalName, site.legalName);
  assert.equal(facts.companyNumber, site.companyNumber);
  assert.equal(facts.editorialTeam, site.editorialTeam);
  assert.equal(facts.email, site.email);
  assert.equal(facts.phone, site.phone);
  assert.equal(facts.company.legalName, site.legalName);
  assert.equal(facts.company.identifier.value, site.companyNumber);
  assert.deepEqual(facts.company.address, { '@type': 'PostalAddress', ...site.registeredAddressParts });
  assert.ok(Array.isArray(facts.publishedSurface.eleventyIgnores));
  assert.ok(Array.isArray(facts.publishedSurface.sitemapSkipDirs));
  assert.ok(Array.isArray(facts.publishedSurface.navSkipPaths));
});
