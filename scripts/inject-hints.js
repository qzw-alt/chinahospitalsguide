const fs = require('fs');
const path = require('path');

// 字体已自托管（@font-face 声名在 styles.css 里），这里不再注入 Google Fonts：
// 那会让移动端首屏多走两次第三方 DNS+TLS（fonts.googleapis.com → fonts.gstatic.com），
// 是 LCP 5.4s 的主要成因。
const hints = `
    <link rel="dns-prefetch" href="//www.googletagmanager.com">
    <link rel="dns-prefetch" href="//pagead2.googlesyndication.com">
    <link rel="preload" href="/styles.css" as="style">`;

// 图标只在 _includes/head.njk 里有，也就是只有走 .njk 模板的页面才带。
// 站上还有三百多个手写的旧 HTML 页面（blog/*.html、stories/、zh/ 等）各自
// 写死了 <head>，它们一个 favicon 都没有，浏览器只能盲请求 /favicon.ico。
// 现在 /favicon.ico 是真的存在了（scripts/make-favicon.js），但显式声明图标
// 还能省掉那次盲请求，并让 iOS 主屏图标对。所以在产物里统一补一次。
const icons = `
    <link rel="icon" href="/favicon.ico" sizes="32x32">
    <link rel="icon" href="/favicon.svg" type="image/svg+xml">
    <link rel="apple-touch-icon" href="/apple-touch-icon.png">`;

function injectHints(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!entry.name.startsWith('_')) injectHints(full);
    } else if (entry.name.endsWith('.html')) {
      let html = fs.readFileSync(full, 'utf8');
      let changed = false;

      // 判据从"有没有字体链接"改成"有没有这些提示"，否则本脚本会在每次构建时重复注入
      if (!html.includes('rel="preload" href="/styles.css"') && html.includes('</title>')) {
        html = html.replace('</title>', '</title>' + hints);
        changed = true;
      }

      // 已有 <link rel="icon"> 的页面（走 head.njk 的那批）跳过，避免重复声明
      if (!/rel=["'](?:icon|apple-touch-icon)["']/i.test(html) && html.includes('</title>')) {
        html = html.replace('</title>', '</title>' + icons);
        changed = true;
      }

      if (changed) {
        fs.writeFileSync(full, html);
        console.log('Injected:', full);
      }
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
