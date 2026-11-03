// Editorial cover cards for blog posts.
// Renders an HTML card per post and screenshots it with headless Edge, then
// converts to WebP. Kept as HTML (not SVG) so the bundled woff2 fonts and
// multi-line text wrapping behave the same as the rest of the site.
//
// Usage:
//   node scripts/generate-covers.js --sample 3
//   node scripts/generate-covers.js --all
//   node scripts/generate-covers.js --only slug1,slug2

const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const sharp = require('sharp');

const ROOT = path.join(__dirname, '..');
const BLOG = path.join(ROOT, 'blog');
const OUT = path.join(ROOT, 'images', 'covers');
const HERO = path.join(OUT, 'hero');
const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const W = 1200;
const H = 675;
const HH = 460;

// ---------- post discovery ----------

function parseFrontMatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return {};
  const fm = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (!kv) continue;
    let v = kv[2].trim();
    if (!v) continue;
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
      v = v.slice(1, -1);
    }
    fm[kv[1]] = v.replace(/\\"/g, '"');
  }
  return fm;
}

function decodeEntities(s) {
  return String(s)
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&mdash;/g, '\u2014')
    .replace(/&ndash;/g, '\u2013')
    .replace(/&rsquo;/g, '\u2019')
    .replace(/&#(\d+);/g, (_, d) => String.fromCharCode(Number(d)));
}

function stripTags(s) {
  return decodeEntities(String(s).replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();
}

function readMarkdownPosts() {
  const posts = [];
  for (const f of fs.readdirSync(BLOG).filter((f) => f.endsWith('.md'))) {
    const text = fs.readFileSync(path.join(BLOG, f), 'utf8');
    const fm = parseFrontMatter(text);
    if (!fm.title) continue;
    const slug = f.replace(/\.md$/, '').replace(/^\d{4}-\d{2}-\d{2}-/, '');
    posts.push({
      slug,
      source: 'md',
      file: f,
      title: fm.title,
      kicker: fm.kicker || '',
      dek: fm.description || fm.subtitle || '',
      date: fm.date || '',
    });
  }
  return posts;
}

function readHtmlPosts() {
  const posts = [];
  for (const f of fs.readdirSync(BLOG).filter((f) => f.endsWith('.html') && f !== 'index.html')) {
    const text = fs.readFileSync(path.join(BLOG, f), 'utf8');
    const h1 = text.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
    if (!h1) continue;
    const kicker = text.match(/<div class="kicker"[^>]*>([\s\S]*?)<\/div>/);
    const date = text.match(/Updated\s+([A-Za-z]+\s+\d{1,2},?\s+\d{4})/);
    const desc = text.match(/<meta\s+name="description"\s+content="([^"]*)"/);
    const heroP = text.match(/<div class="article-hero">[\s\S]*?<p[^>]*>([\s\S]*?)<\/p>/);
    posts.push({
      slug: f.replace(/\.html$/, ''),
      source: 'html',
      file: f,
      title: stripTags(h1[1]),
      kicker: kicker ? stripTags(kicker[1]) : '',
      dek: desc ? decodeEntities(desc[1]) : heroP ? stripTags(heroP[1]) : '',
      date: date ? date[1] : '',
    });
  }
  return posts;
}

// ---------- visual language ----------

const GROUPS = [
  { key: 'cancer', match: /cancer|oncolog|car-t|tumor|tumour|pluvicto|lupus|lymphoma|leukemia|carcinoma|melanoma|chemo|immunotherap/, label: 'Oncology', icon: 'cells' },
  { key: 'eye', match: /lasik|eye|ophthalm|cataract|smile|sgm|retina|cornea|glaucoma/, label: 'Ophthalmology', icon: 'eye' },
  { key: 'cardiac', match: /cardiac|heart|fuwai|stent|valve|bypass|arrhythm|hypertens/, label: 'Cardiology', icon: 'heart' },
  { key: 'ortho', match: /orthop|spine|knee|hip|joint|bone|fracture|sports-medicine/, label: 'Orthopedics', icon: 'bone' },
  { key: 'dental', match: /dental|tooth|implant.*dent|all-on-four|orthodont/, label: 'Dental', icon: 'tooth' },
  { key: 'kidney', match: /kidney|dialysis|nephro|renal|urolog/, label: 'Nephrology', icon: 'droplet' },
  { key: 'tcm', match: /\btcm\b|acupunct|herbal|qigong|baduanjin|tuina|moxibustion/, label: 'Traditional Chinese Medicine', icon: 'leaf' },
  { key: 'hair', match: /hair-transplant|hair-restor|hair-loss|fue\b|dhi\b/, label: 'Hair Restoration', icon: 'profile' },
  { key: 'plastic', match: /plastic|cosmetic|rhinoplast|liposuction|breast-augment|facelift|bariatric|weight-loss/, label: 'Plastic & Bariatric Surgery', icon: 'profile' },
  { key: 'ivf', match: /\bivf\b|fertility|reproductive|surrogacy/, label: 'Fertility', icon: 'circle' },
  { key: 'neuro', match: /neuro|brain|stroke|epilep|parkinson|alzheimer|spinal-cord/, label: 'Neurology', icon: 'head-wave' },
  { key: 'stem', match: /stem-cell|regenerative|cartilage/, label: 'Regenerative Medicine', icon: 'cells' },
  { key: 'visa', match: /visa|travel|flight|insurance|payment|paying|app|guide-for-foreign|arriv/, label: 'Practical Guide', icon: 'compass' },
  { key: 'hospital', match: /hospital|doctor|medical-tourism|health-system|rankings/, label: 'Hospitals & Access', icon: 'building' },
];

function groupFor(post) {
  const hay = (post.slug + ' ' + post.title + ' ' + post.kicker).toLowerCase();
  for (const g of GROUPS) if (g.match.test(hay)) return g;
  return { key: 'general', label: 'Medical Guide', icon: 'cross' };
}

// Legacy post titles sometimes open with an emoji ("🫘 Kidney Dialysis in China").
// Playfair has no glyph for it, so headless Chrome falls back to a colour emoji
// that looks pasted-on in the cover card.
function cleanText(s) {
  return String(s || '')
    .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}\u{2B00}-\u{2BFF}]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Line-art glyphs, drawn on a 100x100 grid in the right half of the card.
const ICONS = {
  ribbon: '<path d="M50 16c-9 0-15 6-15 14 0 6 3 9 6 13l9 11 9-11c3-4 6-7 6-13 0-8-6-14-15-14z"/><path d="M44 56l6 26 6-26"/><path d="M50 82l-12 8M50 82l12 8"/>',
  eye: '<path d="M12 50c12-16 24-24 38-24s26 8 38 24c-12 16-24 24-38 24S24 66 12 50z"/><circle cx="50" cy="50" r="13"/><path d="M50 37v-8M63 50h8M37 50h-8M50 63v8"/>',
  heart: '<path d="M50 84S16 62 16 40a16 16 0 0116-16c8 0 14 5 18 11 4-6 10-11 18-11a16 16 0 0116 16c0 22-34 44-34 44z"/><path d="M30 50h10l5-9 6 18 5-9h14"/>',
  joint: '<path d="M34 18v24c0 8 6 14 14 14h4c8 0 14 6 14 14v28"/><circle cx="34" cy="16" r="6"/><circle cx="66" cy="84" r="6"/><path d="M22 46h24M54 62h24"/>',
  tooth: '<path d="M35 16c8 0 10 4 15 4s7-4 15-4c9 0 14 8 14 18 0 12-4 18-6 28-2 9-4 22-10 22-7 0-7-16-13-16s-6 16-13 16c-6 0-8-13-10-22-2-10-6-16-6-28 0-10 5-18 14-18z"/>',
  kidney: '<path d="M38 16c14 0 24 10 24 22 0 8-4 13-4 20s5 12 5 20c0 12-9 22-22 22-16 0-27-12-27-30 0-16 8-24 12-32 3-7 4-22 12-22z"/><path d="M50 40c8 0 12 6 12 12s-5 10-5 16"/>',
  leaf: '<path d="M50 84V38"/><path d="M50 60c-16 0-26-10-26-24 14 0 26 8 26 24z"/><path d="M50 46c14 0 24-10 24-24-13 0-24 8-24 24z"/>',
  profile: '<circle cx="50" cy="34" r="16"/><path d="M20 84c0-16 13-27 30-27s30 11 30 27z"/>',
  circle: '<circle cx="50" cy="50" r="30"/><circle cx="50" cy="50" r="12"/><path d="M50 8v10M50 82v10M8 50h10M82 50h10"/>',
  bone: '<path d="M38 62l24-24"/><circle cx="33" cy="67" r="9"/><circle cx="67" cy="33" r="9"/><path d="M38 62a9 9 0 1012 12"/><path d="M62 38a9 9 0 10-12-12"/>',
  droplet: '<path d="M50 14c15 19 25 30 25 41a25 25 0 01-50 0c0-11 10-22 25-41z"/>',
  'head-wave': '<path d="M64 18a26 26 0 11-14 47v11a6 6 0 01-6 6H32"/><path d="M34 40c5 0 5 8 10 8s5-8 10-8"/><path d="M34 56h14"/>',
  cells: '<circle cx="34" cy="36" r="14"/><circle cx="66" cy="36" r="14"/><circle cx="50" cy="66" r="14"/><circle cx="34" cy="36" r="5"/><circle cx="66" cy="36" r="5"/><circle cx="50" cy="66" r="5"/>',
  compass: '<circle cx="50" cy="50" r="32"/><path d="M63 37L44 44l-7 19 19-7z"/>',
  building: '<path d="M22 84V26l28-10 28 10v58z"/><path d="M34 40h8M34 54h8M34 68h8M58 40h8M58 54h8M58 68h8"/><path d="M44 84V70h12v14"/>',
  cross: '<path d="M42 16h16v26h26v16H58v26H42V58H16V42h26z"/>',
};

function wrapTitle(title) {
  // Playfair averages ~0.53em per character. Pick the largest size whose line
  // count still fits the card, rather than guessing from character count.
  const AVAIL = 742;
  for (const [size, maxLines] of [[62, 2], [54, 3], [46, 4], [40, 5], [34, 6]]) {
    const perLine = Math.floor(AVAIL / (size * 0.53));
    const lines = breakLines(title, perLine);
    if (lines.length <= maxLines) return { size, lines };
  }
  const perLine = Math.floor(AVAIL / (34 * 0.53));
  return { size: 34, lines: breakLines(title, perLine) };
}

function breakLines(text, perLine) {
  const words = text.split(/\s+/);
  const lines = [];
  let cur = '';
  for (const w of words) {
    if (!cur) cur = w;
    else if ((cur + ' ' + w).length <= perLine) cur += ' ' + w;
    else {
      lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

function shorten(s, max) {
  s = String(s || '').trim();
  if (!s) return '';
  if (s.length <= max) return s;
  const cut = s.slice(0, max);
  const at = cut.lastIndexOf(' ');
  return (at > max * 0.6 ? cut.slice(0, at) : cut).replace(/[\s,;:.—-]+$/, '') + '…';
}

function cardHtml(post, group) {
  const { size, lines } = wrapTitle(post.title);
  const lineHtml = lines
    .map((l, i) => `<span class="ln" style="--i:${i}">${esc(l)}</span>`)
    .join('');
  const kicker = (post.kicker || group.label).toUpperCase();
  const icon = ICONS[group.icon] || ICONS.cross;
  const dek = lines.length >= 4 ? '' : shorten(post.dek, 118);
  return `
  <section class="cover" data-slug="${esc(post.slug)}">
    <div class="bg"></div>
    <div class="rings"></div>
    <svg class="glyph" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.6"
         stroke-linecap="round" stroke-linejoin="round">${icon}</svg>
    <div class="content">
      <div class="kicker">${esc(kicker)}</div>
      <h1 class="title" style="font-size:${size}px">${lineHtml}</h1>
      ${dek ? `<p class="dek">${esc(dek)}</p>` : ''}
      <div class="rule"></div>
      <div class="brand">China Hospitals Guide</div>
    </div>
  </section>`;
}

// Textless band used as the in-article header. The full card repeats the H1,
// which reads as a duplicate on a phone; this keeps the colour and the glyph
// and leaves the words to the page itself.
function heroHtml(post, group) {
  const icon = ICONS[group.icon] || ICONS.cross;
  return `
  <section class="hero-band" data-slug="${esc(post.slug)}">
    <div class="bg"></div>
    <div class="rings"></div>
    <svg class="glyph" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.6"
         stroke-linecap="round" stroke-linejoin="round">${icon}</svg>
    <div class="rule"></div>
  </section>`;
}

function pageHtml(cards) {
  const fontBase = 'file:///' + path.join(ROOT, 'assets', 'fonts').replace(/\\/g, '/');
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
  @font-face{font-family:Inter;src:url('${fontBase}/inter.woff2') format('woff2');font-weight:100 900;}
  @font-face{font-family:Playfair;src:url('${fontBase}/playfair-display.woff2') format('woff2');font-weight:400 900;}
  *{margin:0;padding:0;box-sizing:border-box;}
  html,body{background:#000;}
  .cover{position:relative;width:${W}px;height:${H}px;overflow:hidden;
    background:linear-gradient(135deg,#101f3d 0%,#1a3a6b 46%,#2a5298 100%);
    font-family:Inter,sans-serif;color:#fff;}
  .bg{position:absolute;inset:0;
    background:
      radial-gradient(760px 520px at 84% 22%, rgba(232,93,93,.20), transparent 62%),
      radial-gradient(620px 620px at 96% 96%, rgba(42,82,152,.55), transparent 70%);}
  .rings{position:absolute;right:-120px;top:-90px;width:620px;height:620px;border-radius:50%;
    border:1px solid rgba(255,255,255,.10);box-shadow:0 0 0 90px rgba(255,255,255,.028),0 0 0 190px rgba(255,255,255,.02);}
  .glyph{position:absolute;right:74px;bottom:56px;width:236px;height:236px;color:rgba(255,255,255,.34);}
  .content{position:absolute;left:78px;top:84px;right:380px;bottom:76px;display:flex;flex-direction:column;}
  .kicker{font-size:15px;font-weight:700;letter-spacing:.18em;color:#ff9d9d;margin-bottom:22px;
    text-transform:uppercase;}
  .title{font-family:Playfair,Georgia,serif;font-weight:700;line-height:1.14;letter-spacing:-.01em;
    display:flex;flex-direction:column;}
  .ln{display:block;}
  .dek{font-size:18px;line-height:1.58;color:rgba(255,255,255,.72);margin-top:24px;max-width:560px;}
  .rule{width:64px;height:3px;background:#e85d5d;margin-top:auto;}
  .brand{margin-top:18px;font-size:15px;font-weight:600;letter-spacing:.06em;color:rgba(255,255,255,.72);}
  .hero-band{position:relative;width:${W}px;height:${HH}px;overflow:hidden;
    background:linear-gradient(135deg,#101f3d 0%,#1a3a6b 46%,#2a5298 100%);}
  .hero-band .rings{right:-90px;top:-150px;width:560px;height:560px;}
  .hero-band .glyph{right:96px;bottom:64px;width:260px;height:260px;}
  .hero-band .rule{position:absolute;left:78px;bottom:72px;width:64px;height:3px;background:#e85d5d;}
  </style></head><body>${cards.join('')}</body></html>`;
}

// ---------- rendering ----------

function shoot(htmlFile, outPng, height) {
  execFileSync(
    EDGE,
    [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--default-background-color=00000000',
      '--force-device-scale-factor=1',
      `--window-size=${W},${height}`,
      `--screenshot=${outPng}`,
      `file:///${htmlFile.replace(/\\/g, '/')}`,
    ],
    { stdio: 'ignore', timeout: 120000 }
  );
}

async function renderBatch(posts, groups, tmpDir, batchIndex) {
  const htmlFile = path.join(tmpDir, `batch-${batchIndex}.html`);
  const sections = [];
  const plan = [];
  posts.forEach((p, i) => {
    sections.push(cardHtml(p, groups[i]));
    plan.push({ slug: p.slug, height: H, dir: OUT });
    sections.push(heroHtml(p, groups[i]));
    plan.push({ slug: p.slug, height: HH, dir: HERO });
  });

  fs.writeFileSync(htmlFile, pageHtml(sections), 'utf8');
  const png = path.join(tmpDir, `batch-${batchIndex}.png`);
  const total = plan.reduce((s, x) => s + x.height, 0);
  shoot(htmlFile, png, total);
  const meta = await sharp(png).metadata();
  if (meta.height < total - 2) {
    throw new Error(`screenshot height ${meta.height} < expected ${total}`);
  }

  let top = 0;
  for (const item of plan) {
    const buf = await sharp(png)
      .extract({ left: 0, top, width: W, height: item.height })
      .webp({ quality: 82 })
      .toBuffer();
    fs.writeFileSync(path.join(item.dir, item.slug + '.webp'), buf);
    top += item.height;
  }
}

// ---------- main ----------

(async function main() {
  const args = process.argv.slice(2);
  const all = readMarkdownPosts().concat(readHtmlPosts());
  const seen = new Set();
  let posts = all
    .filter((p) => (seen.has(p.slug) ? false : seen.add(p.slug)))
    .map((p) => ({
      ...p,
      title: cleanText(p.title),
      dek: cleanText(p.dek),
      kicker: cleanText(p.kicker),
    }));

  const onlyIdx = args.indexOf('--only');
  const sampleIdx = args.indexOf('--sample');
  if (onlyIdx !== -1) {
    const want = new Set(args[onlyIdx + 1].split(',').map((s) => s.trim()));
    posts = posts.filter((p) => want.has(p.slug));
  } else if (sampleIdx !== -1) {
    posts = posts.slice(0, Number(args[sampleIdx + 1] || 3));
  } else if (args.indexOf('--all') === -1) {
    console.error('Pass --sample N, --all, or --only slug1,slug2');
    process.exit(1);
  }

  fs.mkdirSync(OUT, { recursive: true });
  fs.mkdirSync(HERO, { recursive: true });
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'covers-'));
  const groups = posts.map(groupFor);
  const BATCH = 8;
  let n = 0;
  for (let i = 0; i < posts.length; i += BATCH) {
    const slice = posts.slice(i, i + BATCH);
    const gslice = groups.slice(i, i + BATCH);
    await renderBatch(slice, gslice, tmpDir, Math.floor(i / BATCH));
    n += slice.length;
    console.log(`  ${n}/${posts.length}`);
  }
  fs.rmSync(tmpDir, { recursive: true, force: true });
  console.log(`generate-covers: wrote ${n} covers to images/covers/`);
})();
