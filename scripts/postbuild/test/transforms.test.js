const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { createSiteSession } = require('../site-session');

const hints = require('../transforms/inject-hints');
const consent = require('../transforms/gate-tracking-consent');
const robots = require('../transforms/inject-robots-meta');
const eaat = require('../transforms/inject-eaat-html');
const normalize = require('../transforms/normalize-urls');

test('inject-hints adds hints and icons once and is idempotent', () => {
  const input = '<head><title>T</title></head><body></body>';
  const once = hints.apply(input, { relPath: 'about.html' });
  assert.match(once, /rel="preload" href="\/styles\.css" as="style"/);
  assert.match(once, /rel="icon" href="\/favicon\.ico"/);
  assert.match(once, /rel="apple-touch-icon"/);
  assert.equal(hints.apply(once, { relPath: 'about.html' }), once);
});

test('inject-hints adds the hero preload only on index.html', () => {
  const index = hints.apply('<head><title>Home</title></head>', { relPath: 'index.html' });
  assert.match(index, /rel="preload" as="image" href="\/images\/china-hospital\.webp"/);
  const other = hints.apply('<head><title>About</title></head>', { relPath: 'about.html' });
  assert.doesNotMatch(other, /as="image"/);
});

test('gate-tracking-consent gates gtag and is idempotent', () => {
  const html = '<head><script async src="https://www.googletagmanager.com/gtag/js?id=G-X"></script></head>';
  const out = consent.apply(html);
  assert.match(out, /type="text\/plain" data-consent="analytics"/);
  assert.equal(consent.apply(out), null);
});

test('inject-robots-meta: blog index noindex, others index, existing and 404 skipped', () => {
  const base = '<head><meta charset="UTF-8"><title>x</title></head>';
  const blog = robots.apply(base, { relPath: 'blog/index.html' });
  assert.match(blog, /name="robots" content="noindex, follow"/);
  const page = robots.apply(base, { relPath: 'about.html' });
  assert.match(page, /name="robots" content="index, follow, max-snippet:-1, max-image-preview:large"/);

  const withRobots = '<html><head><meta name="robots" content="noindex"></head></html>';
  assert.equal(robots.apply(withRobots, { relPath: 'about.html' }), null);
  assert.equal(robots.apply(base, { relPath: '404.html' }), null);
});

test('inject-eaat-html injects once and reads the declared date', () => {
  const ctx = { relPath: 'blog/post.html', repoRoot: path.resolve(__dirname, '..', '..', '..') };
  const html = '<html><body><p>Last updated: March 3, 2026</p></body></html>';
  const out = eaat.apply(html, ctx);
  assert.match(out, /eaat-footer/);
  assert.match(out, /Last verified:<\/strong> March 3, 2026/);
  assert.equal(eaat.apply(out, ctx), null);
  const noDate = eaat.apply('<html><body>x</body></html>', ctx);
  assert.match(noDate, /Last verified:<\/strong> 2026/);
});

test('inject-eaat-html skips pages already migrated to a .njk template', () => {
  const repo = fs.mkdtempSync(path.join(os.tmpdir(), 'chsg-repo-'));
  try {
    fs.mkdirSync(path.join(repo, 'blog'), { recursive: true });
    fs.writeFileSync(path.join(repo, 'blog', 'post.njk'), '');
    const ctx = { relPath: 'blog/post.html', repoRoot: repo };
    assert.equal(eaat.apply('<html><body>x</body></html>', ctx), null);
  } finally {
    fs.rmSync(repo, { recursive: true, force: true });
  }
});

test('normalize-urls strips .html and adds suffixless redirect twins', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'chsg-site-'));
  try {
    const files = {
      'index.html': '<a href="/about.html">about</a>',
      'about.html': '<title>about</title>',
      'blog/post.html': '<a href="pricing.html">p</a>',
      'blog/pricing.html': '<title>p</title>',
      '_redirects': '/old.html /about.html 301',
    };
    for (const [rel, content] of Object.entries(files)) {
      const abs = path.join(root, ...rel.split('/'));
      fs.mkdirSync(path.dirname(abs), { recursive: true });
      fs.writeFileSync(abs, content);
    }

    const site = createSiteSession(root);
    normalize.run({ site, repoRoot: root, log: () => {} });

    assert.equal(site.read('index.html'), '<a href="/about">about</a>');
    assert.equal(site.read('blog/post.html'), '<a href="/blog/pricing">p</a>');
    assert.equal(site.read('_redirects'), '/old.html /about 301\n/old /about 301');
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
