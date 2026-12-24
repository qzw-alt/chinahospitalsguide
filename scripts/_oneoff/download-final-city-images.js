// One-off: pull the shortlisted city photos at card resolution and record attribution.
// Sources are Wikimedia Commons (free licences) except Qionghai, which reuses an
// in-repo image because Commons has nothing usable for that city.
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const { email } = require('../site-facts');
const PROXY = 'http://127.0.0.1:7897';
const UA = `CHG-ImageLookup/1.0 (${email})`;
const CARD_W = 1600;
const CARD_H = 1067; // 3:2, matches the existing city images
const OUT_DIR = path.join(__dirname, '..', '..', 'images', 'hospitals');

// slug -> Commons file title
// guangzhou: the sunset shot carried a visible 500px watermark, swapped for the CC0 night view.
// nanjing: the Xuanwu Lake pano is 8112x1664 — cropping to 3:2 threw away the subject.
const PICKS = {
  beijing: 'Beijing CBD sunset - Flickr.jpg',
  shanghai: 'Shanghai skyline waterfront pudong 5166168 69 70.jpg',
  guangzhou: 'Guangzhou at night - 2017.jpg',
  shenzhen: '20201112 The skyline at Shenzhen Bay.jpg',
  hangzhou: '20201012从钱塘江江面上空观看钱江新城 2.jpg',
  xian: "Xi'an Bell Tower - 54075117224.jpg",
  chengdu: '在成都遥望雪山 Chengdu skyline with a view of Mount Siguniang.jpg',
  tianjin: '炫彩津门11Tianjin Eye and Haihe River.jpg',
  jinan: 'China_Jinan_Panorama-20150520-RM-105038.jpg',
  nanjing: 'Zifeng Tower, Nanjing.jpg',
  foshan: 'Foshan Zu Miao 2012.11.20 15-41-28.jpg',
};

// Default 'attention' crops toward busy areas, which pushed Chengdu's snow peaks out of frame.
const POSITION = { chengdu: 'north' };

// Optional: node ... chengdu,nanjing  → only rebuild those slugs.
const ONLY = process.argv[2] ? process.argv[2].split(',') : null;

function api(params) {
  const qs = new URLSearchParams(params).toString();
  const url = `https://commons.wikimedia.org/w/api.php?${qs}`;
  return JSON.parse(
    execSync(`curl -sL --max-time 30 -x ${PROXY} -A "${UA}" "${url}"`, {
      encoding: 'utf8',
      maxBuffer: 40 * 1024 * 1024,
    })
  );
}

function meta(title) {
  const r = api({
    action: 'query',
    format: 'json',
    titles: `File:${title}`,
    prop: 'imageinfo',
    iiprop: 'url|size|extmetadata',
    iiurlwidth: '2000',
  });
  const page = Object.values((r.query && r.query.pages) || {})[0];
  const ii = page && page.imageinfo && page.imageinfo[0];
  if (!ii) return null;
  const em = ii.extmetadata || {};
  const g = (k) => (em[k] && em[k].value) || '';
  return {
    // Artist often carries HTML; strip tags for a plain credit line.
    artist: g('Artist').replace(/<[^>]*>/g, '').trim() || 'Unknown',
    license: g('LicenseShortName') || 'Unknown',
    licenseUrl: g('LicenseUrl') || '',
    descriptionUrl: ii.descriptionurl || '',
    downloadUrl: ii.thumburl || ii.url,
    origW: ii.width,
    origH: ii.height,
  };
}

(async () => {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const creditsPath = path.join(__dirname, '..', '..', '_scratch-city-credits.json');
  // Merge so a partial re-run only updates the slugs it rebuilt.
  const credits = fs.existsSync(creditsPath) ? JSON.parse(fs.readFileSync(creditsPath, 'utf8')) : {};

  for (const [slug, title] of Object.entries(PICKS)) {
    if (ONLY && !ONLY.includes(slug)) continue;
    const m = meta(title);
    if (!m) {
      console.error(`! metadata missing for ${slug}: ${title}`);
      continue;
    }
    const tmp = path.join(OUT_DIR, `.tmp-${slug}`);
    execSync(
      `curl -sL --max-time 90 -x ${PROXY} -A "${UA}" -o "${tmp}" "${`https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(title)}?width=2000`}"`,
      { stdio: 'ignore' }
    );
    if (!fs.existsSync(tmp) || fs.statSync(tmp).size < 5000) {
      console.error(`! download failed for ${slug}`);
      continue;
    }
    const dest = path.join(OUT_DIR, `${slug}-city.jpg`);
    await sharp(tmp)
      .resize(CARD_W, CARD_H, { fit: 'cover', position: POSITION[slug] || 'attention' })
      .jpeg({ quality: 82 })
      .toFile(dest);
    fs.unlinkSync(tmp);
    const kb = (fs.statSync(dest).size / 1024).toFixed(0);
    credits[slug] = {
      file: `${slug}-city.jpg`,
      title,
      author: m.artist,
      license: m.license,
      licenseUrl: m.licenseUrl,
      source: m.descriptionUrl,
    };
    console.log(`${slug.padEnd(10)} ${m.license.padEnd(14)} ${kb}KB  src ${m.origW}x${m.origH}  — ${m.artist.slice(0, 42)}`);
  }

  credits.qionghai = {
    file: 'hainan-beach.jpg',
    title: 'Hainan beach at sunset',
    author: 'China Hospitals Guide',
    license: 'In-house',
    licenseUrl: '',
    source: '',
  };

  fs.writeFileSync(creditsPath, JSON.stringify(credits, null, 2));
  console.log(`\ncredits -> ${creditsPath}  (${Object.keys(credits).length} entries)`);
})();
