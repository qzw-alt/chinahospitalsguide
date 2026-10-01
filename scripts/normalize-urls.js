// Cloudflare Pages 强制把 /foo.html 以 308 重定向到 /foo，官方没有开关。
// 与其让每次访问（以及 Google、AI 爬虫每次抓取）都多跳一次，不如在构建末期
// 把产物里的站内 URL 统一写成无后缀形式：canonical、og:url、内链、sitemap、
// llms.txt、以及 _redirects 的目标列。
//
// 物理文件仍然叫 foo.html，Cloudflare 用 /foo 提供它的内容，两边正好对上。
// 目录型页面（/conditions/lasik/）本来就正常，不在处理范围内。
//
// 放在 generate-redirects.js 之后、audit-links.js 之前，
// 这样 audit 校验的就是最终上线的那套链接。

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..', '_site');
const HOST = 'https://chinahospitalsguide\\.com';

// 站内 URL = 根相对(/foo.html)、相对(../foo.html) 或本站绝对(https://chinahospitalsguide.com/foo.html)。
//
// 三段约束缺一不可：
//   (?<![A-Za-z0-9\-/])  前面不能是域名或另一个斜杠 —— 否则 https://别的站/page.html
//                        和 //别的站/page.html 的路径部分会被当成站内链接改掉
//   (/(?!/)…)            路径以单个 / 开头
//   (?=[^A-Za-z0-9\-./]) 后面不是 URL 字符 —— 覆盖 HTML 引号、markdown 的 ")"、行尾，
//                        同时放过 /foo.html.bak
// m 标志不能少：llms.txt 这类纯文本里 URL 直接落在行尾，没有 m 的话 $ 只认字符串结尾。
const URL_RE = new RegExp(
  '(?<![A-Za-z0-9\\-/])' +
    '(' + HOST + ')?' +
    '(/(?!/)[A-Za-z0-9_\\-./]*?)\\.html' +
    '(?=[^A-Za-z0-9_\\-./]|$)',
  'gm'
);

// 注意：捕获组 p 拿到的是 ".html" 之前的部分，本身已经不含扩展名了，
// 这里不能再砍尾巴 —— 砍了等于每轮都吃掉路径末尾几个字符。
// /foo/index.html -> /foo/ ；其余原样保留。
function toClean(_match, host, p) {
  const prefix = host || '';
  if (p.endsWith('/index')) return prefix + p.slice(0, -'index'.length);
  return prefix + p;
}

const TEXT_EXT = ['.html', '.txt', '.xml'];

function walkText(dir, acc) {
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch (err) {
    return acc;
  }
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkText(full, acc);
    else if (TEXT_EXT.some((ext) => entry.name.endsWith(ext))) acc.push(full);
  }
  return acc;
}

if (!fs.existsSync(ROOT)) {
  console.error('normalize-urls: 找不到 _site，先跑构建');
  process.exit(1);
}

let filesChanged = 0;
let totalEdits = 0;

// 上面那条 URL_RE 只认以单个 / 开头的路径，所以页面里写成裸相对的
// href="pricing.html" 全部漏网，上线后每条都多一跳 308。
// 裸相对链接的正确目标取决于页面自己所在的目录（同样是 "pricing.html"，
// 根页指向 /pricing，blog 页指向 /blog/pricing），所以必须逐文件解析，
// 而且只在解析出来的文件真的存在时才改写 —— 否则宁可不动。
const REL_RE = /(href|src)="([A-Za-z0-9_][A-Za-z0-9_\-./]*)\.html"/g;

function cleanRelative(file, original) {
  const dir = path.dirname(file);
  let count = 0;
  const out = original.replace(REL_RE, (match, attr, p) => {
    if (p.startsWith('/') || p.includes(':')) return match;
    const target = path.join(dir, p + '.html');
    if (!fs.existsSync(target)) return match; // 解析不到就不碰
    const rel = path.relative(ROOT, target).split(path.sep).join('/');
    let url;
    if (rel === 'index.html') url = '/';
    else if (rel.endsWith('/index.html')) url = '/' + rel.slice(0, -'index.html'.length);
    else url = '/' + rel.slice(0, -'.html'.length);
    count++;
    return `${attr}="${url}"`;
  });
  return { out, count };
}

for (const file of walkText(ROOT, [])) {
  const original = fs.readFileSync(file, 'utf8');
  let count = 0;
  let out = original.replace(URL_RE, (...args) => {
    const [match, host, p] = args;
    const next = toClean(match, host, p);
    if (next !== match) count++;
    return next;
  });
  if (file.endsWith('.html')) {
    const rel = cleanRelative(file, out);
    out = rel.out;
    count += rel.count;
  }
  if (count > 0) {
    fs.writeFileSync(file, out);
    filesChanged++;
    totalEdits += count;
  }
}

// _redirects 的目标列：留着 .html 的话，每条 301 落地后还要再跳一次 308。
// 源列不动 —— 那些是外部还在使用的旧地址，必须继续匹配。
const redirectsPath = path.join(ROOT, '_redirects');
if (fs.existsSync(redirectsPath)) {
  let count = 0;
  const out = fs
    .readFileSync(redirectsPath, 'utf8')
    .split('\n')
    .map((line) => {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) return line;
      const parts = line.split(/\s+/);
      if (parts.length < 2 || !/^\/\S*\.html$/.test(parts[1])) return line;
      parts[1] = parts[1].endsWith('/index.html')
        ? parts[1].slice(0, -'index.html'.length)
        : parts[1].slice(0, -'.html'.length);
      count++;
      return parts.join(' ');
    });
  if (count > 0) {
    fs.writeFileSync(redirectsPath, out.join('\n'));
    totalEdits += count;
  }
}

console.log(
  `normalize-urls: ${filesChanged} 个文件、共 ${totalEdits} 处站内 URL 已改为无后缀形式`
);
