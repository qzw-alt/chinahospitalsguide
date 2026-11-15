// Submit every URL in the built sitemap to IndexNow (Bing, Yandex, Seznam, Naver).
// Run AFTER the site is deployed: npm run indexnow
import fs from 'fs';

const HOST = 'chinahospitalsguide.com';
const KEY = 'e388e11c4583bd4f567a6505860eeb3e';
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const sitemapPath = new URL('../_site/sitemap.xml', import.meta.url);

if (!fs.existsSync(sitemapPath)) {
  console.error('No _site/sitemap.xml — build first (npm run build).');
  process.exit(1);
}
const urls = [...fs.readFileSync(sitemapPath, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
if (!urls.length) { console.error('Sitemap has no URLs.'); process.exit(1); }

// Verify the deployed key file before submitting, otherwise the API rejects the batch.
const keyCheck = await fetch(`https://${HOST}/${KEY}.txt`).catch(() => null);
if (!keyCheck || !keyCheck.ok) {
  console.error(`Key file not reachable at https://${HOST}/${KEY}.txt — deploy first.`);
  process.exit(1);
}
const served = (await keyCheck.text()).trim();
if (served !== KEY) { console.error(`Key file content mismatch: got "${served.slice(0, 40)}"`); process.exit(1); }

const batchSize = 10000;
let submitted = 0;
for (let i = 0; i < urls.length; i += batchSize) {
  const batch = urls.slice(i, i + batchSize);
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: `https://${HOST}/${KEY}.txt`,
      urlList: batch,
    }),
  });
  const body = await res.text();
  console.log(`batch ${i / batchSize + 1}: HTTP ${res.status}${body ? ' ' + body.slice(0, 200) : ''}`);
  if (res.ok) submitted += batch.length;
  await new Promise(r => setTimeout(r, 500));
}
console.log(`submitted ${submitted} of ${urls.length} URLs`);
