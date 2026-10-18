const credits = require('./cityImageCredits.json');

const map = {};
for (const [slug, c] of Object.entries(credits)) {
  const entry = {
    slug,
    file: c.file.replace(/\.jpg$/, ''),
    author: c.author,
    license: c.license,
    licenseUrl: c.licenseUrl,
    source: c.source,
  };
  map[c.city] = entry;
  // Hospital records use the short city name ("Qionghai"), while the credit
  // file carries the fuller label ("Qionghai / Boao, Hainan").
  const short = c.city.split(/[/ (]/)[0].trim();
  if (short && !map[short]) map[short] = entry;
}

module.exports = map;
