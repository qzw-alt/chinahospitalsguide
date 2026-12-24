const CONFIG = require('../../../_data/reviewers.js');
const { createBlogUrlResolver } = require('../../urls');

const MARKER = 'reviewer-note';

const esc = (s) =>
  String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

function locate(site, slug) {
  const href = createBlogUrlResolver({
    exists: (rel) => site.exists(`blog/${rel}`),
    read: (rel) => site.read(`blog/${rel}`),
  }).href(slug);
  if (!href) return null;
  return href.endsWith('/') ? `blog/${slug}/index.html` : `blog/${slug}.html`;
}

function noteHtml(person, date) {
  const where = [person.title, person.hospital].filter(Boolean).map(esc).join(', ');
  return (
    `\n    <div class="${MARKER}" style="max-width:820px;margin:28px auto 0;padding:16px 20px;` +
    `border:1px solid #e5eaf1;border-left:4px solid #1a3a6b;border-radius:10px;background:#f7f9fc;` +
    `font-size:0.86rem;color:#4b5565;line-height:1.65;">\n` +
    `        <p style="margin:0;"><strong>Medically reviewed by ${esc(person.name)}` +
    (person.credential ? `, ${esc(person.credential)}` : '') +
    `</strong>${where ? ' &mdash; ' + where : ''}. Reviewed ${esc(date)}.</p>\n` +
    `        <p style="margin:6px 0 0;">Review covers the medical content only. Prices, availability and visa rules are compiled by the editorial team and are outside the reviewer's sign-off.</p>\n` +
    `    </div>\n`
  );
}

function addReviewedBy(html, person, date) {
  const re = /(<script[^>]+type=["']application\/ld\+json["'][^>]*>)([\s\S]*?)(<\/script>)/i;
  return html.replace(re, (full, open, body, close) => {
    let data;
    try {
      data = JSON.parse(body);
    } catch {
      return full;
    }
    const nodes = Array.isArray(data) ? data : [data];
    let touched = false;
    for (const node of nodes) {
      if (!node || typeof node !== 'object') continue;
      if (!String(node['@type'] || '').includes('Article')) continue;
      if (node.reviewedBy) continue;
      node.reviewedBy = {
        '@type': 'Person',
        name: person.name,
        ...(person.credential ? { honorificSuffix: person.credential } : {}),
        ...(person.title ? { jobTitle: person.title } : {}),
        ...(person.hospital
          ? { affiliation: { '@type': 'Organization', name: person.hospital } }
          : {}),
      };
      node.dateReviewed = date;
      touched = true;
    }
    if (!touched) return full;
    return open + '\n' + JSON.stringify(nodes, null, 2) + '\n' + close;
  });
}

module.exports = {
  name: 'inject-reviewer',
  kind: 'site',

  run(ctx) {
    const site = ctx.site;
    const people = CONFIG.people || {};
    const pages = CONFIG.pages || {};
    const entries = Object.entries(pages);
    if (entries.length === 0) return;

    for (const [slug, cfg] of entries) {
      const person = people[cfg.person];
      if (!person || !person.name) {
        ctx.log(`  ! inject-reviewer: ${slug}: unknown reviewer "${cfg.person}"`);
        continue;
      }
      if (!/^\d{4}-\d{2}-\d{2}$/.test(String(cfg.date || ''))) {
        ctx.log(`  ! inject-reviewer: ${slug}: date must be YYYY-MM-DD`);
        continue;
      }
      const rel = locate(site, slug);
      if (!rel) {
        ctx.log(`  ! inject-reviewer: ${slug}: page not found in _site`);
        continue;
      }

      const before = site.read(rel);
      let html = before;
      if (!html.includes(`class="${MARKER}"`)) {
        const block = noteHtml(person, cfg.date);
        const anchor =
          html.indexOf('<div class="article-sources"') > -1
            ? html.indexOf('<div class="article-sources"')
            : html.indexOf('<div class="eaat-footer"');
        html = anchor > -1 ? html.slice(0, anchor) + block + html.slice(anchor)
                           : html.replace('</body>', block + '</body>');
      }
      html = addReviewedBy(html, person, cfg.date);

      if (html !== before) site.write(rel, html);
    }
  },
};
