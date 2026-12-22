const HINTS = `
    <link rel="dns-prefetch" href="//www.googletagmanager.com">
    <link rel="dns-prefetch" href="//pagead2.googlesyndication.com">
    <link rel="preload" href="/styles.css" as="style">`;

const ICONS = `
    <link rel="icon" href="/favicon.ico" sizes="32x32">
    <link rel="icon" href="/favicon.svg" type="image/svg+xml">
    <link rel="apple-touch-icon" href="/apple-touch-icon.png">`;

const HERO_PRELOAD =
  '\n    <link rel="preload" as="image" href="/images/china-hospital.webp" fetchpriority="high">';

module.exports = {
  name: 'inject-hints',
  kind: 'file',

  apply(html, ctx) {
    let out = html;

    if (!out.includes('rel="preload" href="/styles.css"') && out.includes('</title>')) {
      out = out.replace('</title>', '</title>' + HINTS);
    }

    if (!/rel=["'](?:icon|apple-touch-icon)["']/i.test(out) && out.includes('</title>')) {
      out = out.replace('</title>', '</title>' + ICONS);
    }

    if (ctx.relPath === 'index.html' && !out.includes('<link rel="preload" as="image"')) {
      out = out.replace('</title>', '</title>' + HERO_PRELOAD);
    }

    return out;
  },
};
