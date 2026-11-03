// Which blog posts have a generated cover card in images/covers/.
// A slug counts only when both files exist: the full card (og:image, blog index)
// and the textless hero band used inside the article. Anything half-generated is
// left out so the template never emits a broken <img>.
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '..', 'images', 'covers');
const heroDir = path.join(dir, 'hero');

module.exports = () => {
  const set = new Set();
  if (!fs.existsSync(dir) || !fs.existsSync(heroDir)) return set;
  const heroes = new Set(fs.readdirSync(heroDir).filter((f) => f.endsWith('.webp')));
  for (const f of fs.readdirSync(dir)) {
    if (!f.endsWith('.webp')) continue;
    if (heroes.has(f)) set.add(f.replace(/\.webp$/, ''));
  }
  return set;
};
