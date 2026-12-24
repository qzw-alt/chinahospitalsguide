const { publishedSurface } = require('../../site-facts');

const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const SKIP_PATH = new RegExp('^(' + publishedSurface.navSkipPaths.map(escapeRegExp).join('|') + ')');

function loadNavPayload(site) {
  const html = site.read('index.html');
  const m = html.match(/<div class="nav-overlay"[\s\S]*?<\/nav>/);
  if (!m) throw new Error('inject-nav: could not find navbar in _site/index.html');
  return m[0];
}

function hasOwnNavOffset(html) {
  for (const block of html.match(/<style[^>]*>([\s\S]*?)<\/style>/gi) || []) {
    const bodyRule = block.match(/(^|[},])\s*(body|html)\s*\{([^}]*)\}/i);
    if (bodyRule) {
      const pad = bodyRule[3].match(/padding-top\s*:\s*(\d+)px/i);
      if (pad && Number(pad[1]) >= 56) return true;
    }
    if (/padding-top\s*:\s*(1[0-9]{2}|[6-9][0-9])px\s*!important/i.test(block)) return true;
  }
  return false;
}

const OFFSET_STYLE =
  '<style data-nav-offset>body{padding-top:70px}' +
  '@media(max-width:768px){body{padding-top:64px}}</style>';

function loadNavGuard(site) {
  const css = site.read('styles.css');
  const NAV_SEL = /(^|[\s,>+~])(\.navbar|\.nav-container|\.nav-links|\.nav-logo|\.nav-cta|\.nav-cta-mobile|\.nav-lang|\.lang-flag|\.nav-toggle|\.nav-overlay)\b/;

  const important = (body) => body.split(';')
    .map((d) => d.trim())
    .filter(Boolean)
    .map((d) => /!important$/.test(d) ? d : d + '!important')
    .join(';');

  const boost = (sel) => sel.split(',').map((part) => {
    const t = part.trim();
    const m = t.match(/^\.[A-Za-z0-9_-]+/);
    return m ? m[0] + t : t;
  }).join(',');

  function filter(css) {
    let out = '', i = 0;
    while (i < css.length) {
      let j = i;
      while (j < css.length && css[j] !== '{' && css[j] !== '}') j++;
      if (j >= css.length) break;
      if (css[j] === '}') { i = j + 1; continue; }
      const sel = css.slice(i, j).trim();
      i = j + 1;
      let depth = 1, k = i;
      while (k < css.length && depth > 0) {
        if (css[k] === '{') depth++;
        else if (css[k] === '}') { depth--; if (depth === 0) break; }
        k++;
      }
      const body = css.slice(i, k);
      i = k + 1;
      if (sel.startsWith('@')) {
        if (/^@(media|supports)/i.test(sel)) {
          const inner = filter(body);
          if (inner.trim()) out += sel + '{' + inner + '}';
        }
      } else if (NAV_SEL.test(sel)) {
        out += boost(sel) + '{' + important(body) + '}';
      }
    }
    return out;
  }
  return '<style data-nav-guard>' + filter(css) + '</style>';
}

const NAV_SCRIPT =
  '<script data-nav-script>(function(){' +
  'var t=document.getElementById("navToggle"),l=document.getElementById("navLinks");' +
  'if(!t||!l||t.dataset.navBound)return;t.dataset.navBound="1";' +
  'var o=document.getElementById("navOverlay");' +
  'function c(){l.classList.remove("active");if(o)o.classList.remove("active");}' +
  't.addEventListener("click",function(){l.classList.toggle("active");if(o)o.classList.toggle("active");});' +
  'if(o)o.addEventListener("click",c);' +
  'document.querySelectorAll(".nav-links a").forEach(function(a){a.addEventListener("click",c);});' +
  'document.addEventListener("keydown",function(e){if(e.key==="Escape")c();});' +
  '})();</script>';

const VOID_TAGS = new Set(['br', 'img', 'input', 'meta', 'link', 'hr', 'source', 'track', 'wbr', 'area', 'base', 'col', 'embed', 'param']);
function matchingClose(html, openIdx) {
  const m = html.slice(openIdx).match(/^<([a-zA-Z][a-zA-Z0-9]*)\b/);
  if (!m) return -1;
  const tag = m[1].toLowerCase();
  if (VOID_TAGS.has(tag)) return openIdx + m[0].length;
  const re = new RegExp('<' + tag + '\\b|</' + tag + '\\s*>', 'gi');
  re.lastIndex = openIdx;
  let depth = 0, hit;
  while ((hit = re.exec(html))) {
    if (hit[0][1] === '/') { depth--; if (depth === 0) return hit.index + hit[0].length; }
    else depth++;
  }
  return -1;
}

function stripStaleNav(html) {
  let out = html;
  let stripped = 0;
  for (;;) {
    const navStart = out.indexOf('<nav class="navbar"');
    if (navStart === -1) break;
    const navEnd = out.indexOf('</nav>', navStart);
    if (navEnd === -1) break;

    let start = navStart;
    const overlayStart = out.lastIndexOf('<div class="nav-overlay"', navStart);
    if (overlayStart !== -1 && /<div class="nav-overlay"[^>]*><\/div>\s*$/.test(out.slice(overlayStart, navStart))) {
      start = overlayStart;
    }
    let end = navEnd + '</nav>'.length;
    while (start > 0 && /\s/.test(out[start - 1])) start--;
    while (end < out.length && /\s/.test(out[end])) end++;

    out = out.slice(0, start) + out.slice(end);
    stripped++;
  }
  return { html: out, stripped };
}

function stripOwnNav(html) {
  let out = html;
  let stripped = 0;
  for (;;) {
    const bodyTag = out.match(/<body[^>]*>/);
    if (!bodyTag) break;
    let i = out.indexOf(bodyTag[0]) + bodyTag[0].length;
    for (;;) {
      const skip = out.slice(i).match(/^(?:\s|<!--[\s\S]*?-->)+/);
      if (!skip) break;
      i += skip[0].length;
    }
    const tagM = out.slice(i).match(/^<([a-zA-Z][a-zA-Z0-9]*)\b[^>]*>/);
    if (!tagM) break;
    const tag = tagM[1].toLowerCase();
    const isNavBar = tag === 'nav' || tag === 'header' || (tag === 'div' && /\bnav-bar\b/.test(tagM[0]));
    if (!isNavBar) break;

    const end = matchingClose(out, i);
    if (end === -1) break;
    if (!/class="nav-links"/.test(out.slice(i, end))) break;

    let e2 = end;
    while (e2 < out.length && /\s/.test(out[e2])) e2++;
    out = out.slice(0, i) + out.slice(e2);
    stripped++;
  }
  return { html: out, stripped };
}

const NAV_CLASSES = /(^|[\s,>+~])(\.navbar|\.nav-container|\.nav-links|\.nav-logo|\.nav-cta|\.nav-lang|\.lang-flag|\.nav-toggle|\.nav-overlay)\b/;
const BARE_NAV = /(^|[\s,}{])nav\s*(,|\{|$)/i;
function hasNavCssCollision(html) {
  for (const m of html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)) {
    if (NAV_CLASSES.test(m[1]) || BARE_NAV.test(m[1])) return true;
  }
  return false;
}

function linksStylesheet(html) {
  for (const tag of html.match(/<link[^>]*>/gi) || []) {
    if (/stylesheet/i.test(tag) && /styles\.css/i.test(tag)) return true;
  }
  return false;
}

function processFile(site, rel, navPayload, navGuard) {
  if (SKIP_PATH.test(rel)) return null;

  let html = site.read(rel);
  if (html.includes('http-equiv="refresh"')) return null;

  const bodyOpen = html.match(/<body[^>]*>/);
  if (!bodyOpen) return null;
  const bodyIdx = html.indexOf(bodyOpen[0]) + bodyOpen[0].length;

  if (html.slice(bodyIdx).includes('class="nav-lang"')) return null;

  const stale = stripStaleNav(html);
  const own = stripOwnNav(stale.html);
  html = own.html;

  const newBody = html.match(/<body[^>]*>/);
  const insertAt = html.indexOf(newBody[0]) + newBody[0].length;
  html = html.slice(0, insertAt) + navPayload + html.slice(insertAt);

  if (!hasOwnNavOffset(html)) {
    html = html.replace(/<\/head>/i, OFFSET_STYLE + '</head>');
  }
  if (hasNavCssCollision(html) || !linksStylesheet(html)) {
    html = html.replace(/<\/head>/i, navGuard + '</head>');
  }
  if (!html.includes("getElementById('navToggle')") && !html.includes('getElementById("navToggle")')) {
    html = html.replace(/<\/body>/i, NAV_SCRIPT + '</body>');
  }

  site.write(rel, html);
  return rel;
}

module.exports = {
  name: 'inject-nav',
  kind: 'site',

  run(ctx) {
    const site = ctx.site;
    const navPayload = loadNavPayload(site);
    const navGuard = loadNavGuard(site);
    let count = 0;
    for (const rel of site.listHtml()) {
      if (processFile(site, rel, navPayload, navGuard)) count++;
    }
    ctx.log(`inject-nav: navbar added to ${count} pages`);
  },
};
