// Move GA4 and AdSense from load-time scripts to consent-gated scripts.
//
// AdSense sets advertising cookies as soon as its script runs. A banner that only
// calls gtag('consent','update') therefore cannot stop it: the request and the
// cookie happen before the visitor makes a choice. This pass rewrites both tags
// to type="text/plain" data-src="...", which browsers do not execute, and
// ga4-events.js activates them only after the visitor accepts.

const fs = require('fs');
const path = require('path');

const DIST = '_site';

const TRACKERS = [
  {
    category: 'analytics',
    re: /<script\b([^>]*?)\bsrc=(["'])(https:\/\/www\.googletagmanager\.com\/gtag\/js\?id=[^"']+)\2([^>]*)><\/script>/gi,
  },
  {
    category: 'advertising',
    re: /<script\b([^>]*?)\bsrc=(["'])(https:\/\/pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js[^"']*)\2([^>]*)><\/script>/gi,
  },
];

let filesChanged = 0;
let tagsGated = 0;

function gate(html) {
  let changed = false;
  for (const tracker of TRACKERS) {
    html = html.replace(tracker.re, (match, pre, quote, src, post) => {
      if (/type=(["'])text\/plain\1/i.test(pre + post)) return match;
      const co = /crossorigin=(["']?)([^"'\s>]+)\1/i.exec(pre + post);
      const dataCo = co ? ` data-crossorigin="${co[2]}"` : '';
      changed = true;
      tagsGated++;
      return `<script type="text/plain" data-consent="${tracker.category}" data-src="${src}"${dataCo}></script>`;
    });
  }
  return { html, changed };
}

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      const before = fs.readFileSync(full, 'utf8');
      const { html, changed } = gate(before);
      if (changed) {
        fs.writeFileSync(full, html);
        filesChanged++;
      }
    }
  }
}

walk(DIST);
console.log(`gate-tracking-consent: ${tagsGated} tag(s) gated in ${filesChanged} file(s)`);
