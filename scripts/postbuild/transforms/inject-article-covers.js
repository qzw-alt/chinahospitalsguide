const fs = require('fs');
const path = require('path');

const { url: SITE } = require('../../site-facts');
const heroSets = new Map();

function availableHeroes(repoRoot) {
  if (!heroSets.has(repoRoot)) {
    const heroDir = path.join(repoRoot, 'images', 'covers', 'hero');
    const set = new Set(
      fs.existsSync(heroDir)
        ? fs.readdirSync(heroDir).filter((f) => f.endsWith('.webp')).map((f) => f.replace(/\.webp$/, ''))
        : []
    );
    heroSets.set(repoRoot, set);
  }
  return heroSets.get(repoRoot);
}

const escapeAttr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');

module.exports = {
  name: 'inject-article-covers',
  kind: 'file',
  match: (rel) => /^blog\/[^/]+\.html$/.test(rel) && rel !== 'blog/index.html',

  apply(html, ctx) {
    const slug = path.posix.basename(ctx.relPath, '.html');
    if (!availableHeroes(ctx.repoRoot).has(slug)) return null;

    let out = html;
    const coverUrl = `${SITE}/images/covers/${slug}.webp`;

    const ogRe = /<meta[^>]+property=["']og:image["'][^>]*>/i;
    if (ogRe.test(out)) {
      if (!out.includes(coverUrl)) {
        out = out.replace(ogRe, `<meta property="og:image" content="${coverUrl}">`);
      }
    } else {
      out = out.replace('</head>', `    <meta property="og:image" content="${coverUrl}">\n</head>`);
    }
    out = out.replace(
      /<meta[^>]+name=["']twitter:image["'][^>]*>/i,
      `<meta name="twitter:image" content="${coverUrl}">`
    );

    if (!out.includes('class="article-cover')) {
      const titleMatch = out.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
      const alt = titleMatch ? titleMatch[1].replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim() : '';
      const figure = (wrapStyle) =>
        `<figure class="article-cover" style="${wrapStyle}">` +
        `<img src="/images/covers/hero/${slug}.webp" alt="${escapeAttr(alt)}" ` +
        `width="1200" height="460" decoding="async" fetchpriority="high" ` +
        `style="display:block;width:100%;height:auto;aspect-ratio:1200/460;object-fit:cover;"></figure>`;
      const FLUSH_STYLE = 'margin:0 0 30px;border-radius:12px;overflow:hidden;line-height:0;background:#1a3a6b;';

      const cardRe = /<(?:div|article) class="article-card">/;
      if (cardRe.test(out)) {
        out = out.replace(cardRe, (tag) => `${tag}\n        ${figure(FLUSH_STYLE)}`);
      } else {
        const h1 = out.indexOf('<h1');
        let at = h1 === -1 ? -1 : h1;
        if (h1 !== -1) {
          const head = out.slice(0, h1);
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
          out = out.slice(0, at) + figure(FLUSH_STYLE) + '\n' + out.slice(at);
        }
      }
    }

    return out;
  },
};
