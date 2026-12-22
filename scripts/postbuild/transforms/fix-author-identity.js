const fs = require('fs');
const path = require('path');

const OPERATOR = 'Oriental Voyage Gateway Limited';
const COMPANY_NO = '81378050';
const EDITORIAL = 'China Hospitals Guide Editorial Team';
const ABOUT = 'https://chinahospitalsguide.com/about';

const REPLACEMENT =
  `"author": { "@type": "Organization", "name": "${EDITORIAL}", ` +
  `"parentOrganization": { "@type": "Organization", "name": "${OPERATOR}", "identifier": "${COMPANY_NO}" }, ` +
  `"url": "${ABOUT}" }`;

const AUTHOR_RE = /"author"\s*:\s*\{\s*"@type"\s*:\s*"Organization"\s*,\s*"name"\s*:\s*"China Hospitals Guide[^"]*"(?:\s*,\s*"url"\s*:\s*"[^"]*")?\s*\}/g;

function rewriteSourceDir(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) rewriteSourceDir(full);
    else if (/\.(html|njk|md)$/.test(entry.name)) {
      const before = fs.readFileSync(full, 'utf8');
      const after = before.replace(AUTHOR_RE, REPLACEMENT);
      if (after !== before) fs.writeFileSync(full, after);
    }
  }
}

module.exports = {
  name: 'fix-author-identity',
  kind: 'site',

  run(ctx) {
    const site = ctx.site;
    for (const rel of site.listFiles()) {
      if (!/\.(html|njk|md)$/.test(rel)) continue;
      const before = site.read(rel);
      const after = before.replace(AUTHOR_RE, REPLACEMENT);
      if (after !== before) site.write(rel, after);
    }

    // Keeps the sources in step so a rebuild does not reintroduce the bare brand name.
    rewriteSourceDir(path.join(ctx.repoRoot, 'blog'));
    rewriteSourceDir(path.join(ctx.repoRoot, '_layouts'));
  },
};
