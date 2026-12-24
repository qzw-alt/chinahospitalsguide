const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {
  parseDeclaredDate,
  sourceCandidates,
  buildPermalinkIndex,
  lastmodFor,
} = require('../page-dates');

test('parseDeclaredDate prefers front matter updated, then date, then lastUpdated', () => {
  assert.equal(parseDeclaredDate('---\nupdated: 2026-08-01\ndate: 2026-01-02\n---\n'), '2026-08-01');
  assert.equal(parseDeclaredDate('---\ndate: 2026-01-02\n---\n'), '2026-01-02');
  assert.equal(parseDeclaredDate('---\nlastUpdated: "2026-09-26"\n---\n'), '2026-09-26');
});

test('parseDeclaredDate falls back to JSON-LD (dateModified before datePublished)', () => {
  assert.equal(parseDeclaredDate('{"dateModified":"2026-05-02","datePublished":"2026-01-01"}'), '2026-05-02');
  assert.equal(parseDeclaredDate('{"datePublished":"2026-01-01"}'), '2026-01-01');
});

test('parseDeclaredDate reads a "Last updated: Month D, YYYY" line', () => {
  assert.equal(parseDeclaredDate('<p>Last updated: March 3, 2026</p>'), '2026-03-03');
  assert.equal(parseDeclaredDate('<p>Last updated: 18 October 2026</p>'), null);
  assert.equal(parseDeclaredDate('<p>nothing here</p>'), null);
});

test('sourceCandidates appends permalink-mapped sources and family sources', () => {
  const index = { '/contact.html': 'contact-new.njk' };
  assert.ok(sourceCandidates('/contact.html', index).includes('contact-new.njk'));
  assert.ok(sourceCandidates('/hospitals/foo/index.html', index).includes('hospital.njk'));
  assert.deepEqual(sourceCandidates('/blog/foo.html', index), [
    '/blog/foo.html'.slice(1), 'blog/foo.njk', 'blog/foo.md',
  ]);
});

test('buildPermalinkIndex maps declared permalinks to root source files', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'chsg-dates-'));
  try {
    fs.writeFileSync(path.join(dir, 'contact-new.njk'), '---\npermalink: contact.html\n---\nhi');
    fs.writeFileSync(path.join(dir, 'stats.njk'), '---\npermalink: "stats/index.html"\n---\nhi');
    fs.writeFileSync(path.join(dir, 'plain.njk'), '---\ntitle: x\n---\nhi');
    const index = buildPermalinkIndex(dir);
    assert.deepEqual(index, {
      '/contact.html': 'contact-new.njk',
      '/stats/index.html': 'stats.njk',
    });
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('lastmodFor falls back to cluster dates and the default page date', () => {
  assert.equal(lastmodFor('/hospitals/example/index.html', {}), '2026-10-18');
  assert.equal(lastmodFor('/treatments/example/index.html', {}), '2026-10-06');
  assert.equal(lastmodFor('/no-such-page/', {}), '2026-10-01');
});
