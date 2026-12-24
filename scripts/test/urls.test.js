const test = require('node:test');
const assert = require('node:assert/strict');
const {
  toPublicPath,
  slugFromBlogHref,
  requestPathCandidates,
  redirectOutputRel,
  createBlogUrlResolver,
} = require('../urls');

test('toPublicPath strips .html and turns /index.html into a folder URL', () => {
  assert.equal(toPublicPath('/blog/foo.html'), '/blog/foo');
  assert.equal(toPublicPath('/blog/foo/index.html'), '/blog/foo/');
  assert.equal(toPublicPath('index.html'), '/');
  assert.equal(toPublicPath('blog/foo.html'), '/blog/foo');
  assert.equal(toPublicPath('/already-clean'), '/already-clean');
});

test('slugFromBlogHref strips path, extension, trailing slash and date prefix', () => {
  assert.equal(slugFromBlogHref('foo.html'), 'foo');
  assert.equal(slugFromBlogHref('./foo/'), 'foo');
  assert.equal(slugFromBlogHref('/foo.html'), 'foo');
  assert.equal(slugFromBlogHref('2026-08-13-some-post/'), 'some-post');
  assert.equal(slugFromBlogHref('foo'), 'foo');
});

test('requestPathCandidates tries suffixless, .html and folder index forms', () => {
  assert.deepEqual(requestPathCandidates('/foo'), [
    '/foo', '/foo/index.html', '/foo.html', '/foo.html/index.html',
  ]);
  assert.deepEqual(requestPathCandidates('/foo/'), [
    '/foo/index.html', '/foo/index.html/index.html',
  ]);
});

test('redirectOutputRel maps _redirects source paths to output files', () => {
  assert.equal(redirectOutputRel('/foo/bar.html'), 'foo/bar.html');
  assert.equal(redirectOutputRel('/foo/bar/'), 'foo/bar/index.html');
  assert.equal(redirectOutputRel('/foo/bar'), 'foo/bar/index.html');
  assert.equal(redirectOutputRel('/'), null);
});

test('source resolver: .md emits a folder URL, .njk emits a flat URL, .md wins over .njk', () => {
  const exists = (files) => (rel) => files.includes(rel);
  assert.equal(createBlogUrlResolver({ exists: exists(['a.md']) }).href('a'), '/blog/a/');
  assert.equal(createBlogUrlResolver({ exists: exists(['a.njk']) }).href('a'), '/blog/a');
  assert.equal(createBlogUrlResolver({ exists: exists(['a.njk', 'a.md']) }).href('a'), '/blog/a/');
  assert.equal(createBlogUrlResolver({ exists: exists(['a.html']) }).href('a'), '/blog/a');
  assert.equal(createBlogUrlResolver({ exists: exists([]) }).href('a'), null);
});

test('site resolver: prefers real pages over redirect shells', () => {
  const redirect = { 'a/index.html': '<meta http-equiv="refresh" content="0;url=/x">' };
  const real = { 'a/index.html': '<html>real</html>' };
  const mk = (files, contents = {}) => createBlogUrlResolver({
    exists: (rel) => Object.prototype.hasOwnProperty.call(files, rel),
    read: (rel) => (contents[rel] ?? files[rel]),
  });

  assert.equal(mk({ ...real }).href('a'), '/blog/a/');
  assert.equal(mk({ ...redirect, 'a.html': '<html>real</html>' }).href('a'), '/blog/a');
  assert.equal(mk({ ...real, 'a.html': '<html>real</html>' }).href('a'), '/blog/a/');
  assert.equal(mk({ ...redirect, 'a.html': '<meta http-equiv="refresh" content="0;url=/x">' }).href('a'), '/blog/a/');
  assert.equal(mk({ 'a.html': '<html>real</html>' }).href('a'), '/blog/a');
  assert.equal(mk({}).href('a'), null);
});
