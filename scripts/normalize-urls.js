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
//
// 2026-10-18: action / formaction 也要一起改。
// 首页 hero 的 match-quick 表单是 <form action="contact.html" method="get">，
// 漏掉 action 的后果是它一直打到 /contact.html，靠 Cloudflare 的 308 兜底。
// 虽然 Cloudflare 会保留查询串（?treatment=&country= 没丢），但那是别人的实现
// 细节，我们自己的产物不该依赖一次重定向：每跳一次就多一个失败点，
// 而且 GET 表单在 308 之后的查询串保留行为并不由 RFC 保证。
// \b 是必需的：没有它，"formaction=" 里的 "action=" 会被当成完整属性名匹配到。
const REL_RE = /\b(href|src|action|formaction)="([A-Za-z0-9_][A-Za-z0-9_\-./]*)\.html"/g;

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

// _redirects：目标列去掉 .html（否则每条 301 落地后还要再跳一次 308）；
// 源列保留 .html（外部旧链接仍在用），并为每条 .html 源补一条**无后缀孪生**。
// 原因：Cloudflare 按请求路径精确匹配，而站内链接与 Google 走的都是无后缀形式
// （canonical 现在就是无后缀）。只留 .html 源的话，无后缀请求匹配不到规则，
// 会落到 generate-redirects.js 物化的 meta-refresh 壳上 —— 返回 200 而非 301。
const stripHtml = (p) =>
  p.endsWith('/index.html') ? p.slice(0, -'index.html'.length) : p.slice(0, -'.html'.length);

// 孪生源会不会撞上真实页面？真页面必须让路，只有重定向壳才可被覆盖。
// 壳是 generate-redirects.js 生成的，特征是有 meta refresh。
const isRealPage = (p) => {
  const files = p.endsWith('/')
    ? [path.join(ROOT, p, 'index.html')]
    : [path.join(ROOT, p + '.html'), path.join(ROOT, p, 'index.html')];
  return files.some((f) => {
    if (!fs.existsSync(f)) return false;
    return !/http-equiv=["']refresh/i.test(fs.readFileSync(f, 'utf8').slice(0, 600));
  });
};

const redirectsPath = path.join(ROOT, '_redirects');
if (fs.existsSync(redirectsPath)) {
  const lines = fs.readFileSync(redirectsPath, 'utf8').split('\n');
  const existingSources = new Set();
  for (const line of lines) {
    const t = line.trim();
    if (!t || t.startsWith('#')) continue;
    const p = line.split(/\s+/);
    if (p.length >= 2) existingSources.add(p[0]);
  }

  let count = 0;
  let added = 0;
  const out = [];
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) { out.push(line); continue; }
    const parts = line.split(/\s+/);
    if (parts.length < 2) { out.push(line); continue; }

    const src = parts[0];
    const dest = parts[1];
    const newDest = /\.html$/.test(dest) ? stripHtml(dest) : dest;
    if (newDest !== dest) count++;
    out.push([src, newDest, ...parts.slice(2)].join(' '));

    if (/\.html$/.test(src)) {
      const twin = stripHtml(src);
      if (!existingSources.has(twin) && !isRealPage(twin)) {
        out.push([twin, newDest, ...parts.slice(2)].join(' '));
        existingSources.add(twin);
        added++;
      }
    }
  }
  fs.writeFileSync(redirectsPath, out.join('\n'));
  totalEdits += count;
  console.log(`normalize-urls: _redirects 目标列改写 ${count} 条、补无后缀源 ${added} 条`);
}

console.log(
  `normalize-urls: ${filesChanged} 个文件、共 ${totalEdits} 处站内 URL 已改为无后缀形式`
);
