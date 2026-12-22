const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { createSiteSession } = require('../site-session');
const { runPipeline } = require('../runner');
const registry = require('../registry');

function makeSite(files) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'chsg-site-'));
  for (const [rel, content] of Object.entries(files)) {
    const abs = path.join(root, ...rel.split('/'));
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, content);
  }
  return root;
}

const makeCtx = (root) => ({ site: createSiteSession(root), repoRoot: root, log: () => {} });

test('file transform only runs on matching files and skips unchanged output', () => {
  const root = makeSite({
    'a.html': 'hello',
    'b.html': 'hello',
    'style.css': 'hello',
  });
  try {
    const seen = [];
    runPipeline([
      {
        name: 'upper-a',
        kind: 'file',
        match: (rel) => rel === 'a.html',
        apply(html, ctx) {
          seen.push(ctx.relPath);
          return html.toUpperCase();
        },
      },
      {
        name: 'noop',
        kind: 'file',
        apply() { return null; },
      },
    ], makeCtx(root));

    const site = createSiteSession(root);
    assert.deepEqual(seen, ['a.html']);
    assert.equal(site.read('a.html'), 'HELLO');
    assert.equal(site.read('b.html'), 'hello');
    assert.equal(site.read('style.css'), 'hello');
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('site transform runs through the site session and steps run in order', () => {
  const root = makeSite({ 'index.html': 'x', 'blog/p.html': 'y' });
  try {
    const calls = [];
    runPipeline([
      { name: 'site', kind: 'site', run(ctx) { calls.push('site:' + ctx.site.listHtml().length); } },
      { name: 'step', kind: 'step', run(ctx) { calls.push('step:' + (typeof ctx.repoRoot)); } },
    ], makeCtx(root));
    assert.deepEqual(calls, ['site:2', 'step:string']);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('runner rejects invalid steps and unknown kinds', () => {
  const root = makeSite({ 'index.html': 'x' });
  try {
    assert.throws(() => runPipeline([{ kind: 'file' }], makeCtx(root)), /invalid step/);
    assert.throws(() => runPipeline([{ name: 'x', kind: 'mystery' }], makeCtx(root)), /unknown step kind/);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('registry is one ordered list of transforms and opaque steps', () => {
  assert.deepEqual(registry.map((s) => s.name), [
    'inject-hints',
    'fix-webp',
    'inject-enhancements',
    'gate-tracking-consent',
    'inject-robots-meta',
    'inject-social-meta',
    'fix-duplicate-schema',
    'inject-schema',
    'inject-crosslinks',
    'inject-blog-thumbs',
    'inject-article-covers',
    'paginate-blog',
    'inject-eaat-html',
    'inject-article-sources',
    'inject-reviewer',
    'fix-author-identity',
    'inject-nav',
    'cleancss',
    'minify-html',
    'generate-redirects',
    'normalize-urls',
  ]);

  for (const step of registry) {
    assert.ok(['file', 'site', 'step'].includes(step.kind), `${step.name} kind`);
    if (step.kind === 'file') assert.equal(typeof step.apply, 'function', `${step.name} apply`);
    else assert.equal(typeof step.run, 'function', `${step.name} run`);
  }
});
