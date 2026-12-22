const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { createSiteSession } = require('../site-session');

function makeSite(files) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'chsg-site-'));
  for (const [rel, content] of Object.entries(files)) {
    const abs = path.join(root, ...rel.split('/'));
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, content);
  }
  return root;
}

test('site session lists files and skips internal directories', () => {
  const root = makeSite({
    'index.html': '<html></html>',
    'blog/post.html': '<html></html>',
    'blog/note.txt': 'hi',
    'blog/_hidden/x.html': '<html></html>',
    'blog/.draft/y.html': '<html></html>',
  });
  try {
    const site = createSiteSession(root);
    assert.deepEqual(site.listHtml().sort(), ['blog/post.html', 'index.html']);
    assert.ok(site.listFiles().includes('blog/note.txt'));
    assert.ok(!site.listFiles().some((f) => f.includes('_hidden') || f.includes('.draft')));
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('site session reads, writes, checks and removes', () => {
  const root = makeSite({ 'index.html': 'old' });
  try {
    const site = createSiteSession(root);
    assert.equal(site.read('index.html'), 'old');
    assert.equal(site.exists('index.html'), true);
    assert.equal(site.exists('missing.html'), false);

    site.write('nested/dir/page.html', 'new');
    assert.equal(site.exists('nested/dir/page.html'), true);
    assert.equal(site.read('nested/dir/page.html'), 'new');

    site.remove('nested');
    assert.equal(site.exists('nested'), false);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
