// One-off: download Commons thumbnails and tile them into contact sheets for review.
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const { email } = require('../site-facts');
const PROXY = 'http://127.0.0.1:7897';
const UA = `CHG-ImageLookup/1.0 (${email})`;
const TILE_W = 420;
const TILE_H = 280;
const PER_ROW = 5;

const cands = require('../../_scratch-city-candidates.json');
const workDir = path.join(__dirname, '..', '..', '_scratch-city-thumbs');
fs.mkdirSync(workDir, { recursive: true });

const LICENSE_RANK = (l) => {
  l = (l || '').toLowerCase();
  if (l.includes('cc0') || l.includes('public domain')) return 0;
  if (l.startsWith('cc by ') || l === 'cc by') return 1;
  return 2;
};

// Commons thumb URLs are fragile to rewrite; Special:FilePath does the resizing server-side.
function fileUrl(title, width) {
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(title)}?width=${width}`;
}

function download(url, dest) {
  execSync(
    `curl -sL --max-time 40 -x ${PROXY} -A "${UA}" -o "${dest}" "${url}"`,
    { stdio: 'ignore' }
  );
  return fs.existsSync(dest) && fs.statSync(dest).size > 2000;
}

// Pick candidates per city: big enough, licence-friendly first, keep original order otherwise.
const picked = {};
for (const [city, items] of Object.entries(cands)) {
  picked[city] = items
    .filter((i) => i.w >= 1200 && i.h >= 800)
    .sort((a, b) => LICENSE_RANK(a.license) - LICENSE_RANK(b.license))
    .slice(0, PER_ROW);
}

const cities = Object.keys(picked);
const batchArg = process.argv[2] ? process.argv[2].split(',') : cities;
const batch = cities.filter((c) => batchArg.includes(c));

(async () => {
  const tiles = [];
  const labels = [];
  for (const city of batch) {
    for (let idx = 0; idx < picked[city].length; idx++) {
      const item = picked[city][idx];
      const f = path.join(workDir, `${city.replace(/[^a-z0-9]/gi, '')}-${idx}.jpg`);
      if (!fs.existsSync(f)) {
        if (!download(fileUrl(item.title, 420), f)) continue;
      }
      try {
        const badge = Buffer.from(
          `<svg width="${TILE_W}" height="${TILE_H}" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="34" height="26" fill="#000" opacity="0.62"/>
            <text x="9" y="19" font-family="Arial,sans-serif" font-size="17" font-weight="bold" fill="#fff">${idx + 1}</text>
          </svg>`
        );
        const buf = await sharp(f)
          .resize(TILE_W, TILE_H, { fit: 'cover' })
          .composite([{ input: badge }])
          .jpeg({ quality: 82 })
          .toBuffer();
        tiles.push({ city, idx, buf, item });
        labels.push(`${city} #${idx + 1}`);
      } catch {
        /* unreadable file, skip */
      }
    }
  }

  const rows = batch.length;
  const sheetH = rows * (TILE_H + 8);
  const sheetW = PER_ROW * TILE_W;
  const composites = [];
  tiles.forEach((t, i) => {
    const row = batch.indexOf(t.city);
    const col = t.idx;
    // Re-pack columns per city in case some tiles failed.
    composites.push({ input: t.buf, left: col * TILE_W, top: row * (TILE_H + 8) });
  });

  const outName = `_scratch-contact-${batch.join('-').slice(0, 60)}.jpg`;
  await sharp({
    create: { width: sheetW, height: sheetH, channels: 3, background: '#111' },
  })
    .composite(composites)
    .jpeg({ quality: 80 })
    .toFile(path.join(__dirname, '..', '..', outName));

  console.error(`contact sheet -> ${outName} (${tiles.length} tiles)`);
  batch.forEach((c) => console.error(`  ${c}: ${picked[c].map((i) => i.license).join(' | ')}`));
})();
