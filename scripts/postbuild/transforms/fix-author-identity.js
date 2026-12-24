const { legalName: OPERATOR, companyNumber: COMPANY_NO, editorialTeam: EDITORIAL, url } = require('../../site-facts');
const ABOUT = `${url}/about`;

const REPLACEMENT =
  `"author": { "@type": "Organization", "name": "${EDITORIAL}", ` +
  `"parentOrganization": { "@type": "Organization", "name": "${OPERATOR}", "identifier": "${COMPANY_NO}" }, ` +
  `"url": "${ABOUT}" }`;

const AUTHOR_RE = /"author"\s*:\s*\{\s*"@type"\s*:\s*"Organization"\s*,\s*"name"\s*:\s*"China Hospitals Guide[^"]*"(?:\s*,\s*"url"\s*:\s*"[^"]*")?\s*\}/g;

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
  },
};
