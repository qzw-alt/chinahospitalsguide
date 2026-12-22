const webpSets = new WeakMap();

function webpSetFor(site) {
  if (!webpSets.has(site)) {
    const set = new Set();
    for (const rel of site.listFiles()) {
      if (rel.startsWith('images/') && rel.endsWith('.webp')) {
        set.add(rel.slice('images/'.length));
      }
    }
    webpSets.set(site, set);
  }
  return webpSets.get(site);
}

module.exports = {
  name: 'fix-webp',
  kind: 'file',

  apply(html, ctx) {
    const webpFiles = webpSetFor(ctx.site);
    let out = html;

    out = out.replace(/<img\s+[^>]*src="([^"]+\.)(jpe?g|png)"/gi, (match, prefix, ext) => {
      const fullSrc = prefix + ext;
      const webpSrc = prefix + 'webp';
      const relPath = fullSrc.replace(/^\/?(images\/)/, '');
      if (webpFiles.has(relPath) || webpFiles.has(fullSrc.replace(/^\//, ''))) {
        return match.replace(fullSrc, webpSrc);
      }
      return match;
    });

    out = out.replace(/srcset="([^"]+\.)(jpe?g|png)"/gi, (match, prefix, ext) => {
      const fullSrc = prefix + ext;
      const webpSrc = prefix + 'webp';
      const relPath = fullSrc.replace(/^\/?(images\/)/, '');
      if (webpFiles.has(relPath) || webpFiles.has(fullSrc.replace(/^\//, ''))) {
        return match.replace(fullSrc, webpSrc);
      }
      return match;
    });

    return out;
  },
};
