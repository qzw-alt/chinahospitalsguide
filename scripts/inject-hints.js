const fs = require('fs');
const path = require('path');

// 字体已自托管（@font-face 声名在 styles.css 里），这里不再注入 Google Fonts：
// 那会让移动端首屏多走两次第三方 DNS+TLS（fonts.googleapis.com → fonts.gstatic.com），
// 是 LCP 5.4s 的主要成因。
const hints = `
    <link rel="dns-prefetch" href="//www.googletagmanager.com">
    <link rel="dns-prefetch" href="//pagead2.googlesyndication.com">
    <link rel="preload" href="/styles.css" as="style">`;

function injectHints(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!entry.name.startsWith('_')) injectHints(full);
    } else if (entry.name.endsWith('.html')) {
      let html = fs.readFileSync(full, 'utf8');
      // 判据从"有没有字体链接"改成"有没有这些提示"，否则本脚本会在每次构建时重复注入
      if (html.includes('rel="preload" href="/styles.css"')) continue; // 已有提示
      html = html.replace('</title>', '</title>' + hints);
      fs.writeFileSync(full, html);
      console.log('Injected:', full);
    }
  }
}

// Preload hero image only on homepage
const indexPath = path.join('_site', 'index.html');
if (fs.existsSync(indexPath)) {
  let html = fs.readFileSync(indexPath, 'utf8');
  if (!html.includes('china-hospital.webp') && !html.includes('china-hospital.jpg')) {
    // Check which hero image is used
  }
  if (!html.includes('<link rel="preload" as="image"')) {
    // Add hero image preload for images referenced in hero CSS
    const heroPreload = '\n    <link rel="preload" as="image" href="/images/china-hospital.webp" fetchpriority="high">';
    html = html.replace('</title>', '</title>' + heroPreload);
    fs.writeFileSync(indexPath, html);
    console.log('Injected hero preload:', indexPath);
  }
}

injectHints('_site');
console.log('Done.');
