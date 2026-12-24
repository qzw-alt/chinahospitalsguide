// One-off: collect city-image candidates from Wikimedia Commons for hospital cards.
// Unsplash and Pexels both sit behind bot challenges now; Commons has a public API,
// per-file licence metadata, and real coverage of second-tier Chinese cities.
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const { email } = require('../site-facts');
const PROXY = 'http://127.0.0.1:7897';
const UA = `CHG-ImageLookup/1.0 (${email})`;

const CITIES = {
  Jinan: ['Jinan China panorama city', 'Jinan Grand Theater', 'Jinan Quancheng Road', 'Jinan skyline city view'],
};

function api(params) {
  const qs = new URLSearchParams(params).toString();
  const url = `https://commons.wikimedia.org/w/api.php?${qs}`;
  const raw = execSync(
    `curl -sL --max-time 30 -x ${PROXY} -A "${UA}" "${url}"`,
    { encoding: 'utf8', maxBuffer: 40 * 1024 * 1024 }
  );
  return JSON.parse(raw);
}

const out = {};
let total = 0;

for (const [city, queries] of Object.entries(CITIES)) {
  const seen = new Set();
  const items = [];
  for (const q of queries) {
    let r;
    try {
      r = api({
        action: 'query',
        format: 'json',
        generator: 'search',
        gsrsearch: `filetype:bitmap ${q}`,
        gsrlimit: '8',
        gsrnamespace: '6',
        prop: 'imageinfo',
        iiprop: 'url|size|extmetadata',
        iiurlwidth: '1600',
      });
    } catch (e) {
      console.error(`  ! ${city} / "${q}" failed: ${e.message}`);
      continue;
    }
    const pages = (r && r.query && r.query.pages) || {};
    for (const p of Object.values(pages)) {
      const ii = p.imageinfo && p.imageinfo[0];
      if (!ii) continue;
      const title = p.title.replace(/^File:/, '');
      if (seen.has(title)) continue;
      seen.add(title);
      items.push({
        title,
        license: (ii.extmetadata && ii.extmetadata.LicenseShortName && ii.extmetadata.LicenseShortName.value) || '?',
        w: ii.width,
        h: ii.height,
        url: ii.thumburl || ii.url,
        page: `https://commons.wikimedia.org/wiki/${encodeURIComponent(p.title)}`,
      });
    }
  }
  out[city] = items;
  total += items.length;
  console.error(`${city}: ${items.length} 候选`);
}

const dest = path.join(__dirname, '..', '..', '_scratch-city-candidates.json');
// Merge, so a partial re-run (a few城市 with better keywords) does not drop the rest.
const existing = fs.existsSync(dest) ? JSON.parse(fs.readFileSync(dest, 'utf8')) : {};
Object.assign(existing, out);
fs.writeFileSync(dest, JSON.stringify(existing, null, 1));
console.error(`\n本轮 ${total} 条候选 -> ${dest}（合并后 ${Object.keys(existing).length} 个城市）`);
