const { url: SITE, name: SITE_NAME } = require('../../site-facts');
const { toPublicPath } = require('../../urls');
const DEFAULT_IMAGE = SITE + '/og-image.webp';

const attr = (s) => String(s).replace(/"/g, '&quot;');
const prop = (p, c) => `    <meta property="${p}" content="${attr(c)}">`;
const named = (n, c) => `    <meta name="${n}" content="${attr(c)}">`;

const extract = (html, re) => {
  const m = html.match(re);
  return m ? m[1].trim() : null;
};
const has = (html, re) => re.test(html);

module.exports = {
  name: 'inject-social-meta',
  kind: 'file',

  apply(html, ctx) {
    if (html.includes('http-equiv="refresh"')) return null;
    if (!html.includes('</head>')) return null;
    const rel = ctx.relPath;
    if (rel.split('/')[0] === 'api') return null;

    const title = extract(html, /<title[^>]*>([\s\S]*?)<\/title>/i);
    const desc = extract(html, /<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i);
    const canonical = extract(html, /<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']*)["']/i);

    const url = canonical || SITE + toPublicPath(rel);

    const add = [];
    if (title && !has(html, /<meta[^>]+property=["']og:title["']/i)) add.push(prop('og:title', title));
    if (desc && !has(html, /<meta[^>]+property=["']og:description["']/i)) add.push(prop('og:description', desc));
    if (!has(html, /<meta[^>]+property=["']og:type["']/i)) add.push(prop('og:type', 'website'));
    if (!has(html, /<meta[^>]+property=["']og:url["']/i)) add.push(prop('og:url', url));
    if (!has(html, /<meta[^>]+property=["']og:image["']/i)) add.push(prop('og:image', DEFAULT_IMAGE));
    if (!has(html, /<meta[^>]+property=["']og:site_name["']/i)) add.push(prop('og:site_name', SITE_NAME));
    if (!has(html, /<meta[^>]+name=["']twitter:card["']/i)) add.push(named('twitter:card', 'summary_large_image'));
    if (title && !has(html, /<meta[^>]+name=["']twitter:title["']/i)) add.push(named('twitter:title', title));
    if (desc && !has(html, /<meta[^>]+name=["']twitter:description["']/i)) add.push(named('twitter:description', desc));
    if (!has(html, /<meta[^>]+name=["']twitter:image["']/i)) add.push(named('twitter:image', DEFAULT_IMAGE));

    if (!add.length) return null;
    return html.replace('</head>', add.join('\n') + '\n</head>');
  },
};
