// Generate the favicon set from the existing brand mark.
// Run once from the repo root: node scripts/make-favicon.js
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const SRC = path.join(__dirname, '..', 'assets', 'logo', 'logo-earth-cross-circle.svg');
const OUT = path.join(__dirname, '..');

async function main() {
  const svg = fs.readFileSync(SRC);

  // 1. Modern vector icon (crisp at every size, ~5 KB)
  fs.writeFileSync(path.join(OUT, 'favicon.svg'), svg);

  // 2. Raster fallbacks. 32 px is the classic tab size, 180 px is what iOS asks for.
  const png32 = await sharp(svg, { density: 720 }).resize(32, 32).png({ compressionLevel: 9 }).toBuffer();
  const png180 = await sharp(svg, { density: 720 }).resize(180, 180).png({ compressionLevel: 9 }).toBuffer();
  fs.writeFileSync(path.join(OUT, 'favicon-32.png'), png32);
  fs.writeFileSync(path.join(OUT, 'apple-touch-icon.png'), png180);

  // 3. A real /favicon.ico. Browsers and link checkers request it even when a
  //    <link rel="icon"> is present, and it was returning 404. The ICO container
  //    is a 6-byte header + one 16-byte directory entry + the PNG payload
  //    (PNG-in-ICO is supported by every browser since IE11).
  const w = 32;
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(1, 4); // image count

  const entry = Buffer.alloc(16);
  entry.writeUInt8(w, 0); // width (0 means 256)
  entry.writeUInt8(w, 1); // height
  entry.writeUInt8(0, 2); // palette size
  entry.writeUInt8(0, 3); // reserved
  entry.writeUInt16LE(1, 4); // colour planes
  entry.writeUInt16LE(32, 6); // bits per pixel
  entry.writeUInt32LE(png32.length, 8); // payload size
  entry.writeUInt32LE(6 + 16, 12); // payload offset

  fs.writeFileSync(path.join(OUT, 'favicon.ico'), Buffer.concat([header, entry, png32]));

  for (const f of ['favicon.svg', 'favicon-32.png', 'apple-touch-icon.png', 'favicon.ico']) {
    console.log(`${f}: ${fs.statSync(path.join(OUT, f)).size} bytes`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
