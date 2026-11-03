// Post-build: give legacy hand-written blog/*.html posts the same cover card that
// .md posts get from _layouts/blog-post.njk, and point their og:image at it.
// Covers are produced by scripts/generate-covers.js into images/covers/.
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SITE = 'https://chinahospitalsguide.com';
const COVERS = path.join(ROOT, 'images', 'covers');
const dir = path.join(ROOT, '_site', 'blog');
if (!fs.existsSync(dir)) { console.log('inject-article-covers: _site/blog not found, skip'); process.exit(0); }

const heroDir = path.join(COVERS, 'hero');
const available = new Set(
  fs.existsSync(heroDir)
    ? fs.readdirSync(heroDir).filter((f) => f.endsWith('.webp')).map((f) => f.replace(/\.webp$/, ''))
    : []
);

const escapeAttr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');

let inserted = 0;
let retagged = 0;
let skipped = 0;

for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.html') && f !== 'index.html')) {
  const slug = f.replace(/\.html$/, '');
  if (!available.has(slug)) { skipped++; continue; }

  const full = path.join(dir, f);
  let html = fs.readFileSync(full, 'utf8');
  const coverUrl = `${SITE}/images/covers/${slug}.webp`;

  // og:image: replace whatever the page declares, so shares use the article's own card.
  const ogRe = /<meta[^>]+property=["']og:image["'][^>]*>/i;
  if (ogRe.test(html)) {
    if (!html.includes(coverUrl)) {
      html = html.replace(ogRe, `<meta property="og:image" content="${coverUrl}">`);
    }
  } else {
    html = html.replace('</head>', `    <meta property="og:image" content="${coverUrl}">\n</head>`);
  }
  html = html.replace(
    /<meta[^>]+name=["']twitter:image["'][^>]*>/i,
    `<meta name="twitter:image" content="${coverUrl}">`
  );

  if (!html.includes('class="article-cover')) {
    const titleMatch = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
    const alt = titleMatch ? titleMatch[1].replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim() : '';
    // Legacy posts carry their own inline <style> and never load styles.css,
    // so the .article-cover rules in the stylesheet do not reach them.
    const figure = (wrapStyle) =>
      `<figure class="article-cover" style="${wrapStyle}">` +
      `<img src="/images/covers/hero/${slug}.webp" alt="${escapeAttr(alt)}" ` +
      `width="1200" height="460" decoding="async" fetchpriority="high" ` +
      `style="display:block;width:100%;height:auto;aspect-ratio:1200/460;object-fit:cover;"></figure>`;
    const FLUSH_STYLE = 'margin:0 0 30px;border-radius:12px;overflow:hidden;line-height:0;background:#1a3a6b;';

    // Legacy posts were authored in four different shapes. The padded card is the
    // only one that wants the cover to bleed to its edges; everything else gets a
    // flush block placed just above the title block.
    const cardRe = /<(?:div|article) class="article-card">/;
    if (cardRe.test(html)) {
      html = html.replace(cardRe, (tag) => `${tag}\n        ${figure(FLUSH_STYLE)}`);
      inserted++;
    } else {
      const h1 = html.indexOf('<h1');
      let at = h1 === -1 ? -1 : h1;
      if (h1 !== -1) {
        const head = html.slice(0, h1);
        const points = [
          /<div class="header"[^>]*>/g,
          /<header[^>]*>/g,
          /<div class="article-hero"[^>]*>/g,
        ];
        for (const re of points) {
          let m;
          let last = -1;
          while ((m = re.exec(head)) !== null) last = m.index;
          if (last > -1 && (at === h1 || last > at)) at = last;
        }
      }
      if (at > -1) {
        html = html.slice(0, at) + figure(FLUSH_STYLE) + '\n' + html.slice(at);
        inserted++;
      }
    }
  }
  retagged++;
  fs.writeFileSync(full, html);
}

console.log(`inject-article-covers: ${inserted} covers inserted, ${retagged} og:image updated, ${skipped} without a cover`);
