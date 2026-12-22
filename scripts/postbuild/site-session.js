const fs = require('fs');
const path = require('path');

const isInternalDir = (name) => name.startsWith('_') || name.startsWith('.');

function createSiteSession(siteRoot) {
  const root = path.resolve(siteRoot);

  const toRel = (absPath) => path.relative(root, absPath).split(path.sep).join('/');
  const toAbs = (relPath) => path.join(root, ...relPath.split('/'));

  function walk(dir, acc) {
    if (!fs.existsSync(dir)) return acc;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (!isInternalDir(entry.name)) walk(full, acc);
      } else if (entry.isFile()) {
        acc.push(full);
      }
    }
    return acc;
  }

  return {
    root,

    listFiles() {
      return walk(root, []).map(toRel);
    },

    listHtml() {
      return walk(root, []).map(toRel).filter((rel) => rel.endsWith('.html'));
    },

    exists(relPath) {
      return fs.existsSync(toAbs(relPath));
    },

    read(relPath) {
      return fs.readFileSync(toAbs(relPath), 'utf8');
    },

    write(relPath, content) {
      const abs = toAbs(relPath);
      fs.mkdirSync(path.dirname(abs), { recursive: true });
      fs.writeFileSync(abs, content);
    },

    remove(relPath) {
      fs.rmSync(toAbs(relPath), { recursive: true, force: true });
    },
  };
}

module.exports = { createSiteSession };
