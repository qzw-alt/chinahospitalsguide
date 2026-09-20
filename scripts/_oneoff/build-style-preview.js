// One-off: render three card-image treatments side by side so the trade-off is visible.
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const W = 420;
const H = 280;
const ROWS = ['Beijing', 'Shanghai', 'Guangzhou', 'Chengdu', 'Nanjing'];
const THUMBS = path.join(__dirname, '..', '..', '_scratch-city-thumbs');

// The best-scoring candidate index we picked out of each contact sheet.
const PICK = { Beijing: 0, Shanghai: 1, Guangzhou: 1, Chengdu: 2, Nanjing: 3 };

function label(text, sub) {
  return Buffer.from(
    `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
      <text x="18" y="${H - 34}" font-family="Arial,Helvetica,sans-serif" font-size="27" font-weight="bold" fill="#ffffff">${text}</text>
      <text x="18" y="${H - 12}" font-family="Microsoft YaHei,Arial,sans-serif" font-size="13" fill="#ffffff" opacity="0.8">${sub}</text>
    </svg>`
  );
}

// Treatment B: photo, unified brand scrim, city label.
function scrimPhoto() {
  return Buffer.from(
    `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="s" x1="0" y1="0" x2="0" y2="1">
          <stop offset="35%" stop-color="#0c1830" stop-opacity="0.05"/>
          <stop offset="100%" stop-color="#0c1830" stop-opacity="0.88"/>
        </linearGradient>
      </defs>
      <rect width="${W}" height="${H}" fill="url(#s)"/>
    </svg>`
  );
}

// Treatment A: no photo at all — brand gradient + one shared skyline silhouette.
function designed() {
  const sky = 'M0,280 L0,205 L38,205 L38,168 L72,168 L72,192 L112,192 L112,142 L152,142 L152,170 L188,170 L188,118 L226,118 L226,152 L262,152 L262,178 L300,178 L300,148 L338,148 L338,188 L378,188 L378,162 L420,162 L420,280 Z';
  return Buffer.from(
    `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="d" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#2f5fa8"/>
          <stop offset="55%" stop-color="#1e3c72"/>
          <stop offset="100%" stop-color="#0c1830"/>
        </linearGradient>
      </defs>
      <rect width="${W}" height="${H}" fill="url(#d)"/>
      <path d="${sky}" fill="#ffffff" opacity="0.13"/>
    </svg>`
  );
}

(async () => {
  const cols = [];
  for (const city of ROWS) {
    const f = path.join(THUMBS, `${city}-${PICK[city]}.jpg`);
    if (!fs.existsSync(f)) {
      console.error(`missing thumb: ${f}`);
      continue;
    }
    const base = await sharp(f).resize(W, H, { fit: 'cover' }).jpeg({ quality: 88 }).toBuffer();

    // Column 1 — what the site does today: raw photo, no treatment, no label.
    cols.push({ buf: base, kind: 'raw' });

    // Column 2 — photo + unified scrim + city label.
    const b = await sharp(base)
      .composite([{ input: scrimPhoto() }, { input: label(city, '照片 + 统一蒙版') }])
      .jpeg({ quality: 88 })
      .toBuffer();
    cols.push({ buf: b, kind: 'scrim' });

    // Column 3 — designed card, no photo.
    const a = await sharp({
      create: { width: W, height: H, channels: 3, background: '#1e3c72' },
    })
      .composite([{ input: designed() }, { input: label(city, '纯设计，无照片') }])
      .jpeg({ quality: 88 })
      .toBuffer();
    cols.push({ buf: a, kind: 'design' });
  }

  const sheetW = W * 3;
  const sheetH = H * ROWS.length;
  const comps = cols.map((c, i) => ({
    input: c.buf,
    left: (i % 3) * W,
    top: Math.floor(i / 3) * H,
  }));

  await sharp({ create: { width: sheetW, height: sheetH, channels: 3, background: '#111' } })
    .composite(comps)
    .jpeg({ quality: 85 })
    .toFile(path.join(__dirname, '..', '..', '_scratch-style-preview.jpg'));

  console.error(`preview -> _scratch-style-preview.jpg  (${cols.length} tiles, ${ROWS.length} rows x 3 cols)`);
  console.error('columns: [1] today=raw photo  [2] photo+scrim+label  [3] designed, no photo');
})();
