const { url: BASE } = require('../../site-facts');

const ARTICLES_PER_PAGE = 30;

module.exports = {
  name: 'paginate-blog',
  kind: 'site',

  run(ctx) {
    const site = ctx.site;
    const indexPath = 'blog/index.html';
    if (!site.exists(indexPath)) return;

    const html = site.read(indexPath);

    const cards = [];
    const cardRegex = /<div class="blog-card">[\s\S]*?<\/div>\s*<\/div>/g;
    let match;
    while ((match = cardRegex.exec(html)) !== null) {
      cards.push(match[0]);
    }

    const totalCards = cards.length;
    if (totalCards === 0) {
      throw new Error('Paginate: no blog cards found — refusing to emit broken pages');
    }

    const totalPages = Math.ceil(totalCards / ARTICLES_PER_PAGE);
    if (totalPages <= 1) return;

    const gridMatch = html.match(/<div\b[^>]*class="blog-grid"[^>]*>/);
    if (!gridMatch) {
      throw new Error('Paginate: <div class="blog-grid"> not found — refusing to emit broken pages');
    }
    const gridStart = gridMatch.index;
    const gridOpenTag = gridMatch[0];

    const backLinkIdx = html.indexOf('<a href="/" class="back-link">');
    if (backLinkIdx === -1) {
      throw new Error('Paginate: <a href="/" class="back-link"> not found — refusing to emit broken pages');
    }
    const gridEnd = html.lastIndexOf('</div>', backLinkIdx);

    const beforeGrid = html.substring(0, gridStart);
    const afterGrid = html.substring(gridEnd + '</div>'.length);

    function paginationNav(page) {
      let nav = '<nav class="blog-pagination" style="display:flex;justify-content:center;align-items:center;gap:12px;margin:40px 0;flex-wrap:wrap;" aria-label="Blog pagination">';
      if (page > 1) {
        const prevUrl = page === 2 ? '/blog/' : `/blog/${page - 1}/`;
        nav += `<a href="${prevUrl}" style="padding:10px 20px;background:#1e3c72;color:white;border-radius:25px;text-decoration:none;font-weight:500;">← Previous</a>`;
      }
      for (let i = 1; i <= totalPages; i++) {
        const pageUrl = i === 1 ? '/blog/' : `/blog/${i}/`;
        if (i === page) {
          nav += `<span style="padding:10px 16px;background:#ff6b6b;color:white;border-radius:25px;font-weight:700;">${i}</span>`;
        } else {
          nav += `<a href="${pageUrl}" style="padding:10px 16px;background:#f0f0f0;color:#1e3c72;border-radius:25px;text-decoration:none;font-weight:500;">${i}</a>`;
        }
      }
      if (page < totalPages) {
        nav += `<a href="/blog/${page + 1}/" style="padding:10px 20px;background:#1e3c72;color:white;border-radius:25px;text-decoration:none;font-weight:500;">Next →</a>`;
      }
      nav += '</nav>';
      return nav;
    }

    function updateFilterCount(h, count) {
      return h.replace(/All \(\d+\)/, `All (${count})`);
    }

    function getHeading(page) {
      if (page === 1) return 'Latest Articles';
      return `Latest Articles — Page ${page}`;
    }

    function rebaseRelativeUrls(h) {
      return h.replace(/\b(href|src)="([^"]*)"/g, function (whole, attr, url) {
        if (!url || /^(?:[a-z][a-z0-9+.-]*:|\/\/|\/|#)/i.test(url)) return whole;
        return attr + '="../' + url + '"';
      });
    }

    function updateHeadMeta(h, page) {
      const pageUrl = page === 1 ? `${BASE}/blog/` : `${BASE}/blog/${page}/`;
      const canonicalTag = `\n    <link rel="canonical" href="${pageUrl}">`;
      const pageTitle = page === 1
        ? 'China Hospitals Guide Blog - Guides, Costs & Patient Stories'
        : `China Hospitals Guide Blog — Page ${page}`;

      h = h.replace(/<title>[^<]*<\/title>/, `<title>${pageTitle}</title>`);
      h = h.replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${pageTitle}">`);
      h = h.replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${pageUrl}">`);

      if (h.includes('rel="canonical"')) {
        h = h.replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${pageUrl}">`);
      } else {
        h = h.replace('</head>', canonicalTag + '\n</head>');
      }

      let seoLinks = '';
      if (page > 1) {
        const prevUrl = page === 2 ? `${BASE}/blog/` : `${BASE}/blog/${page - 1}/`;
        seoLinks += `\n    <link rel="prev" href="${prevUrl}">`;
      }
      if (page < totalPages) {
        seoLinks += `\n    <link rel="next" href="${BASE}/blog/${page + 1}/">`;
      }
      if (page > 1) {
        h = h.replace(/\s*<meta\s+name=["']robots["'][^>]*>/gi, '');
        seoLinks += `\n    <meta name="robots" content="noindex,follow">`;
      }
      h = h.replace('</head>', seoLinks + '\n</head>');

      return h;
    }

    for (let p = 1; p <= totalPages; p++) {
      const startIdx = (p - 1) * ARTICLES_PER_PAGE;
      const pageCards = cards.slice(startIdx, startIdx + ARTICLES_PER_PAGE);

      let pageHtml = beforeGrid + gridOpenTag + '\n';
      pageHtml += pageCards.join('\n');
      pageHtml += '\n</div>';
      pageHtml += paginationNav(p);
      pageHtml += afterGrid;

      pageHtml = updateFilterCount(pageHtml, totalCards);

      pageHtml = pageHtml.replace(
        /<h2 id="latest-articles"[^>]*>[^<]*<\/h2>/,
        `<h2 id="latest-articles" style="color: #1e3c72; margin-bottom: 30px; font-size: 2em;">${getHeading(p)}</h2>`
      );

      pageHtml = updateHeadMeta(pageHtml, p);

      if (p === 1) {
        site.write(indexPath, pageHtml);
      } else {
        pageHtml = rebaseRelativeUrls(pageHtml);
        site.write(`blog/${p}/index.html`, pageHtml);
      }
    }

    const staleDirs = new Set();
    for (const rel of site.listFiles()) {
      const m = /^blog\/(\d+)\//.exec(rel);
      if (m) staleDirs.add(parseInt(m[1], 10));
    }
    for (const pageNum of staleDirs) {
      if (pageNum > totalPages) {
        site.remove(`blog/${pageNum}`);
      }
    }
  },
};
