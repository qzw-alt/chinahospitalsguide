const path = require('path');

module.exports = {
  name: 'inject-robots-meta',
  kind: 'file',

  apply(html, ctx) {
    const rel = ctx.relPath;

    if (/<meta\s+name=["']robots["']/i.test(html)) return null;
    if (path.posix.basename(rel) === '404.html' || html.includes('http-equiv="refresh"')) return null;
    if (rel.split('/')[0] === 'api') return null;

    const robotsDirective = rel === 'blog/index.html'
      ? 'noindex, follow'
      : 'index, follow, max-snippet:-1, max-image-preview:large';

    const robotsMeta = `\n    <meta name="robots" content="${robotsDirective}">`;
    let out = html;
    if (out.includes('<meta charset="UTF-8">')) {
      out = out.replace('<meta charset="UTF-8">', '<meta charset="UTF-8">' + robotsMeta);
    } else if (out.includes('<meta charset="utf-8">')) {
      out = out.replace('<meta charset="utf-8">', '<meta charset="utf-8">' + robotsMeta);
    } else if (out.includes('<meta name="viewport"')) {
      out = out.replace(/<meta name="viewport"[^>]*>/, '$&' + robotsMeta);
    } else if (out.includes('<head>')) {
      out = out.replace('<head>', '<head>' + robotsMeta);
    }

    return out === html ? null : out;
  },
};
