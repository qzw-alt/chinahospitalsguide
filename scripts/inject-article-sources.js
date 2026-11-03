// Post-build: add a Sources block to legacy blog/*.html posts.
// .md posts declare sources in front matter and render them through
// _layouts/blog-post.njk; the hand-written posts have no such field, so the
// references live in _data/legacySources.js and are injected here.
//
// Runs after scripts/inject-eaat-html.js so the block lands above the E-E-A-T
// footer rather than after it.
const fs = require('fs');
const path = require('path');

const SOURCES = require('../_data/legacySources.js');

const dir = path.join(__dirname, '..', '_site', 'blog');
if (!fs.existsSync(dir)) { console.log('inject-article-sources: _site/blog not found, skip'); process.exit(0); }

const escapeHtml = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const MARKER = 'article-sources';
let injected = 0;
const missing = [];

for (const [slug, entry] of Object.entries(SOURCES)) {
  const list = Array.isArray(entry) ? entry : entry && entry.sources;
  if (!Array.isArray(list) || list.length === 0) continue;

  const full = path.join(dir, slug + '.html');
  if (!fs.existsSync(full)) { missing.push(slug); continue; }

  let html = fs.readFileSync(full, 'utf8');
  if (html.includes(`class="${MARKER}"`)) continue;

  const items = list
    .map((s) => `            <li style="margin-bottom:6px;"><a href="${escapeHtml(s.url)}" rel="noopener noreferrer" target="_blank">${escapeHtml(s.label)}</a></li>`)
    .join('\n');

  const block =
    `\n    <div class="${MARKER}" id="${MARKER}" style="max-width:820px;margin:32px auto 0;padding:22px 24px;background:#fff;border:1px solid #e5eaf1;border-radius:14px;font-size:0.86rem;color:#4b5565;line-height:1.7;">\n` +
    `        <p style="margin:0 0 10px;font-weight:700;color:#1a3a6b;">Sources</p>\n` +
    `        <ol style="margin:0;padding-left:20px;">\n${items}\n        </ol>\n` +
    `        <p style="margin:10px 0 0;">Figures that are not linked above are our own estimates, compiled from hospital price lists; final quotes come from the hospital.</p>\n` +
    `    </div>\n`;

  const footerAt = html.indexOf('<div class="eaat-footer"');
  if (footerAt > -1) {
    html = html.slice(0, footerAt) + block + html.slice(footerAt);
  } else {
    html = html.replace('</body>', block + '</body>');
  }

  fs.writeFileSync(full, html);
  injected++;
}

console.log(`inject-article-sources: ${injected} posts updated` + (missing.length ? `, ${missing.length} file(s) not found: ${missing.join(', ')}` : ''));
