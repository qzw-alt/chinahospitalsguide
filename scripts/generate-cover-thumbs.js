// Half-size copies of the cover cards for the blog index (cards render at
// ~360-400px wide; serving the 1200px hero there wasted ~900KB per page).
// Reads images/covers/*.webp, writes images/covers/thumbs/*.webp.
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const SRC = path.join(__dirname, '..', 'images', 'covers');
const OUT = path.join(SRC, 'thumbs');

(async function main() {
  if (!fs.existsSync(SRC)) { console.log('generate-cover-thumbs: no covers, skip'); return; }
  fs.mkdirSync(OUT, { recursive: true });
  const files = fs.readdirSync(SRC).filter((f) => f.endsWith('.webp'));
  let n = 0;
  for (const f of files) {
    const out = path.join(OUT, f);
    const src = path.join(SRC, f);
    if (fs.existsSync(out) && fs.statSync(out).mtimeMs >= fs.statSync(src).mtimeMs) continue;
    await sharp(src).resize({ width: 600 }).webp({ quality: 78 }).toFile(out);
    n++;
  }
  console.log(`generate-cover-thumbs: ${n} written, ${files.length} total`);
})();
