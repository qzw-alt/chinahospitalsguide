// Post-build: replace the coloured initial blocks on the blog index with the
// article's cover card. Must run before scripts/paginate-blog.js, which copies
// each .blog-card block verbatim onto the paginated pages.
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const COVERS = path.join(ROOT, 'images', 'covers');
const indexPath = path.join(ROOT, '_site', 'blog', 'index.html');
if (!fs.existsSync(indexPath)) { console.log('inject-blog-thumbs: index not found, skip'); process.exit(0); }

const available = new Set(
  fs.existsSync(COVERS)
    ? fs.readdirSync(COVERS).filter((f) => f.endsWith('.webp')).map((f) => f.replace(/\.webp$/, ''))
    : []
);

let html = fs.readFileSync(indexPath, 'utf8');
let replaced = 0;
let missing = 0;

const imageBlock = /<div class="blog-image"[^>]*>[\s\S]*?<\/div>/g;

html = html.replace(imageBlock, (block, offset) => {
  const after = html.slice(offset, offset + 4000);
  const link = after.match(/<a href="([^"]+)"[^>]*class="read-more"/) ||
               after.match(/<a[^>]*class="read-more"[^>]*href="([^"]+)"/);
  if (!link) return block;
  // Dated posts keep the "YYYY-MM-DD-" prefix in their URL but the cover file is
  // named without it (same convention as _layouts/blog-post.njk's page.fileSlug).
  const slug = link[1]
    .replace(/^\.?\//, '')
    .replace(/\/$/, '')
    .replace(/\.html$/, '')
    .replace(/^\d{4}-\d{2}-\d{2}-/, '');
  if (!available.has(slug)) { missing++; return block; }
  const titleM = after.match(/<h3 class="blog-title"[^>]*>([\s\S]*?)<\/h3>/);
  const alt = titleM ? titleM[1].replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim() : '';
  // Cards render ~360px wide; the 600px thumb is enough for 2x displays.
  const file = fs.existsSync(path.join(COVERS, 'thumbs', slug + '.webp'))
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

if (replaced > 0) {
  // .blog-image was authored as a flex box; an <img> needs its own rule.
  html = html.replace(
    '</style>',
    `img.blog-image{border-radius:0;}\n</style>`
  );
  fs.writeFileSync(indexPath, html);
}

console.log(`inject-blog-thumbs: ${replaced} thumbnails, ${missing} cards without a cover`);
