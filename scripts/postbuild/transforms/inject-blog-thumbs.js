const fs = require('fs');
const path = require('path');

const imageBlock = /<div class="blog-image"[^>]*>[\s\S]*?<\/div>/g;

module.exports = {
  name: 'inject-blog-thumbs',
  kind: 'file',
  match: (rel) => rel === 'blog/index.html',

  apply(html, ctx) {
    const covers = path.join(ctx.repoRoot, 'images', 'covers');
    const available = new Set(
      fs.existsSync(covers)
        ? fs.readdirSync(covers).filter((f) => f.endsWith('.webp')).map((f) => f.replace(/\.webp$/, ''))
        : []
    );

    let replaced = 0;

    const out = html.replace(imageBlock, (block, offset) => {
      const after = html.slice(offset, offset + 4000);
      const link = after.match(/<a href="([^"]+)"[^>]*class="read-more"/) ||
                   after.match(/<a[^>]*class="read-more"[^>]*href="([^"]+)"/);
      if (!link) return block;
      const slug = link[1]
        .replace(/^\.?\//, '')
        .replace(/\/$/, '')
        .replace(/\.html$/, '')
        .replace(/^\d{4}-\d{2}-\d{2}-/, '');
      if (!available.has(slug)) return block;
      const titleM = after.match(/<h3 class="blog-title"[^>]*>([\s\S]*?)<\/h3>/);
      const alt = titleM ? titleM[1].replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim() : '';
      const file = fs.existsSync(path.join(covers, 'thumbs', slug + '.webp'))
        ? `/images/covers/thumbs/${slug}.webp`
        : `/images/covers/${slug}.webp`;
      replaced++;
      return (
        `<img class="blog-image" src="${file}" ` +
        `alt="${alt.replace(/&/g, '&amp;').replace(/"/g, '&quot;')}" ` +
        `width="1200" height="675" loading="lazy" decoding="async" ` +
        `style="width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;display:block;">`
      );
    });

    if (replaced === 0) return null;

    return out.replace(
      '</style>',
      `img.blog-image{border-radius:0;}\n</style>`
    );
  },
};
