const path = require('path');

const SOURCES = require('../../../_data/legacySources.js');

const escapeHtml = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const MARKER = 'article-sources';

module.exports = {
  name: 'inject-article-sources',
  kind: 'file',
  match: (rel) => /^blog\/[^/]+\.html$/.test(rel) && rel !== 'blog/index.html',

  apply(html, ctx) {
    const slug = path.posix.basename(ctx.relPath, '.html');
    const entry = SOURCES[slug];
    const list = Array.isArray(entry) ? entry : entry && entry.sources;
    if (!Array.isArray(list) || list.length === 0) return null;

    if (html.includes(`class="${MARKER}"`)) return null;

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
    let out;
    if (footerAt > -1) {
      out = html.slice(0, footerAt) + block + html.slice(footerAt);
    } else {
      out = html.replace('</body>', block + '</body>');
    }

    return out === html ? null : out;
  },
};
