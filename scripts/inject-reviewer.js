// Post-build: attach a named medical reviewer to a blog post.
//
// Writes two things, both idempotent:
//   1. a visible note ("Medically reviewed by X, MD — title, hospital")
//   2. "reviewedBy" + "dateReviewed" on the Article JSON-LD node
//
// Works for both .md output (blog/<slug>/index.html) and hand-written pages
// (blog/<slug>.html). Data lives in _data/reviewers.js.
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SITE_ROOT = process.env.REVIEWER_SITE_ROOT || path.join(ROOT, '_site');
const CONFIG = require(path.join(ROOT, '_data', 'reviewers.js'));

const MARKER = 'reviewer-note';

const esc = (s) =>
  String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

function locate(slug) {
  const dirForm = path.join(SITE_ROOT, 'blog', slug, 'index.html');
  if (fs.existsSync(dirForm)) return dirForm;
  const flat = path.join(SITE_ROOT, 'blog', slug + '.html');
  if (fs.existsSync(flat)) return flat;
  return null;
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

function run() {
  const people = CONFIG.people || {};
  const pages = CONFIG.pages || {};
  const entries = Object.entries(pages);
  if (entries.length === 0) {
    console.log('inject-reviewer: no pages configured, skip');
    return;
  }

  let done = 0;
  const problems = [];

  for (const [slug, cfg] of entries) {
    const person = people[cfg.person];
    if (!person || !person.name) {
      problems.push(`${slug}: unknown reviewer "${cfg.person}"`);
      continue;
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(cfg.date || ''))) {
      problems.push(`${slug}: date must be YYYY-MM-DD`);
      continue;
    }
    const file = locate(slug);
    if (!file) {
      problems.push(`${slug}: page not found in _site`);
      continue;
    }

    let html = fs.readFileSync(file, 'utf8');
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

    fs.writeFileSync(file, html);
    done++;
  }

  console.log(`inject-reviewer: ${done} page(s) tagged`);
  for (const p of problems) console.log('  ! ' + p);
}

run();
