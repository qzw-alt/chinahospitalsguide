// One-off: render the shortlist per city so each pick can be eyeballed before download.
// Commons search returns junk (Pittsburgh for Tianjin, Kaohsiung for Shenzhen, hotel
// interiors for Hangzhou), so every candidate here was pre-filtered by filename.
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const { email } = require('../site-facts');
const PROXY = 'http://127.0.0.1:7897';
const UA = `CHG-ImageLookup/1.0 (${email})`;
const TILE_W = 400;
const TILE_H = 267;

// Substring matched against the Commons file title; first match wins.
const PICKS = {
  Beijing: [
    'Beijing CBD Skyline (20190104160952)',
    'Beijing CBD sunset - Flickr',
    'Skyline of Beijing CBD from the southeast (20210907094201)',
  ],
  Shanghai: [
    'Shanghai skyline waterfront pudong 5166168',
    'Shanghai skyline from the bund',
    'Pudong Shanghai November 2017 panorama',
  ],
  Guangzhou: [
    'Zhujiang New Town at sunset',
    'Guangzhou at night - 2017',
    'City Skyline, Shot on Xinhua Kuaisulu, Guangzhou',
  ],
  Shenzhen: [
    '20201112 The skyline at Shenzhen Bay',
    'Skyline of Futian District in 2018.5',
    'Rapidly rising skyline of Houhai, Shenzhen',
  ],
  Qionghai: ['HN QH Boao Jade Belt beach', 'Qionghai in 2015 - 02', 'Qionghai 03'],
  Hangzhou: ['20201012', 'Light show in Qianjiang New City 01'],
  "Xi'an": ["Xi'an Bell Tower 2024.10", "Xi'an Bell Tower - 54075117224", "City wall of Xi'an 51550"],
  Chengdu: [
    'Central Chengdu skyline at dawn',
    '在成都遥望雪山 Chengdu skyline with a view of Mount Siguniang.jpg',
    'Chengdu skyline June 2017',
  ],
  Tianjin: ['天津天际线202511', '炫彩津门11', 'Tianjin Eye and Tianjin'],
  Jinan: ['China Jinan Panorama-20150520', 'Jinan Skyline from Spring City Square', 'Jinan Grand Theater-20150520-RM-170205'],
  Nanjing: ['Skyline in Nanjing (20250325)', 'Nanjing - Skyline from Xuanwu Lake', 'Zifeng Tower, Nanjing'],
  Foshan: ['Foshan Zu Miao 2012', 'Foshan Ancestral Temple 2', '39459-Foshan'],
};

// Titles that are known to be good but came back from an earlier query, not the last one.
const EXTRA = {
  'China Jinan Panorama-20150520': 'China_Jinan_Panorama-20150520-RM-105038.jpg',
};

const all = require('../../_scratch-city-candidates.json');
const flat = [];
for (const items of Object.values(all)) flat.push(...items);

function resolve(sub) {
  if (EXTRA[sub]) {
    const t = EXTRA[sub];
    return { title: t, url: `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(t)}?width=1400`, license: 'see page', page: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(t)}` };
  }
  const hit = flat.find((i) => i.title.toLowerCase().includes(sub.toLowerCase()));
  if (!hit) return null;
  return { title: hit.title, url: hit.url, license: hit.license, page: hit.page, w: hit.w, h: hit.h };
}

const workDir = path.join(__dirname, '..', '..', '_scratch-final-thumbs');
fs.mkdirSync(workDir, { recursive: true });

function download(url, dest) {
  execSync(`curl -sL --max-time 45 -x ${PROXY} -A "${UA}" -o "${dest}" "${url}"`, { stdio: 'ignore' });
  return fs.existsSync(dest) && fs.statSync(dest).size > 2000;
}

(async () => {
  const cities = Object.keys(PICKS);
  const composites = [];
  const report = [];

  for (let r = 0; r < cities.length; r++) {
    const city = cities[r];
    for (let col = 0; col < PICKS[city].length; col++) {
      const meta = resolve(PICKS[city][col]);
      if (!meta) {
        console.error(`  ! ${city} / "${PICKS[city][col]}" not found`);
        continue;
      }
      const safe = `${city.replace(/[^a-z0-9]/gi, '')}-${col}.jpg`;
      const dest = path.join(workDir, safe);
      const okFile = fs.existsSync(dest) ? fs.statSync(dest).size > 2000 : download(meta.url, dest);
      if (!okFile) {
        console.error(`  ! download failed: ${meta.title}`);
        continue;
      }
      const badge = Buffer.from(
        `<svg width="${TILE_W}" height="${TILE_H}" xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="150" height="24" fill="#000" opacity="0.66"/>
          <text x="7" y="17" font-family="Arial,sans-serif" font-size="14" font-weight="bold" fill="#fff">${city} #${col + 1}</text>
        </svg>`
      );
      try {
        const buf = await sharp(dest)
          .resize(TILE_W, TILE_H, { fit: 'cover' })
          .composite([{ input: badge }])
          .jpeg({ quality: 85 })
          .toBuffer();
        composites.push({ input: buf, left: col * TILE_W, top: r * TILE_H });
        report.push(`${city} #${col + 1}: ${meta.title} [${meta.license}]`);
      } catch {
        console.error(`  ! unreadable image: ${meta.title}`);
      }
    }
  }

  await sharp({
    create: { width: TILE_W * 3, height: TILE_H * cities.length, channels: 3, background: '#111' },
  })
    .composite(composites)
    .jpeg({ quality: 85 })
    .toFile(path.join(__dirname, '..', '..', '_scratch-final-picks.jpg'));

  console.error('\n-> _scratch-final-picks.jpg');
  report.forEach((l) => console.error('   ' + l));
})();
