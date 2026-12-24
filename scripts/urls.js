// Public-URL rules for the site.
//
// Cloudflare Pages serves /foo from foo.html and 308s /foo.html, so every
// site-relative URL this repo emits is suffixless. Blog posts come in two
// shapes: folder URLs (/blog/slug/, Eleventy output for *.md posts) and flat
// URLs (/blog/slug, hand-written *.njk/*.html posts with a flat permalink).
const path = require('path');

// '/blog/foo.html' -> '/blog/foo'; '/foo/index.html' -> '/foo/'; 'index.html' -> '/'.
function toPublicPath(p) {
  let s = p.startsWith('/') ? p : '/' + p;
  if (s.endsWith('/index.html')) s = s.slice(0, -'index.html'.length);
  else if (s.endsWith('.html')) s = s.slice(0, -'.html'.length);
  return s;
}

// Cover/asset slug from a blog card href: strips path, extension and any date prefix.
function slugFromBlogHref(href) {
  return href
    .replace(/^\.?\//, '')
    .replace(/\/$/, '')
    .replace(/\.html$/, '')
    .replace(/^\d{4}-\d{2}-\d{2}-/, '');
}

// Candidate files on disk for a site-absolute request path (suffixless links).
function requestPathCandidates(sitePath) {
  const asDir = sitePath.endsWith('/');
  const base = asDir ? [sitePath + 'index.html'] : [sitePath, sitePath + '.html'];
  const out = [];
  for (const candidate of base) {
    out.push(candidate);
    out.push(candidate.replace(/\/?$/, '/') + 'index.html');
  }
  return out;
}

// Output file path (relative to the site root) that materialises a _redirects
// source rule; null for "/".
function redirectOutputRel(source) {
  const s = source.startsWith('/') ? source.slice(1) : source;
  if (s === '') return null;
  if (s.endsWith('/')) return path.posix.join(s, 'index.html');
  if (path.posix.extname(s) !== '') return s;
  return path.posix.join(s, 'index.html');
}

// Resolve `slug` to its public blog URL, using an injected `{ exists, read }`
// over either the built site (redirect-aware) or the source `blog/` dir.
function createBlogUrlResolver(io) {
  const isRedirect = (rel) => {
    if (!io.read) return false;
    try {
      return /location\.replace\(|http-equiv=["']?refresh/i.test(io.read(rel));
    } catch {
      return false;
    }
  };

  return {
    href(slug) {
      const dirIndex = `${slug}/index.html`;
      if (io.exists(dirIndex) && !isRedirect(dirIndex)) return `/blog/${slug}/`;
      if (io.exists(`${slug}.md`)) return `/blog/${slug}/`;
      const flat = io.exists(`${slug}.njk`) ? `${slug}.njk` : (io.exists(`${slug}.html`) ? `${slug}.html` : null);
      if (flat && !isRedirect(flat)) return `/blog/${slug}`;
      if (io.exists(dirIndex)) return `/blog/${slug}/`;
      if (flat) return `/blog/${slug}`;
      return null;
    },
  };
}

module.exports = {
  toPublicPath,
  slugFromBlogHref,
  requestPathCandidates,
  redirectOutputRel,
  createBlogUrlResolver,
};
