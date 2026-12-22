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

function gate(html) {
  let changed = false;
  for (const tracker of TRACKERS) {
    html = html.replace(tracker.re, (match, pre, quote, src, post) => {
      if (/type=(["'])text\/plain\1/i.test(pre + post)) return match;
      const co = /crossorigin=(["']?)([^"'\s>]+)\1/i.exec(pre + post);
      const dataCo = co ? ` data-crossorigin="${co[2]}"` : '';
      changed = true;
      return `<script type="text/plain" data-consent="${tracker.category}" data-src="${src}"${dataCo}></script>`;
    });
  }
  return changed ? html : null;
}

module.exports = {
  name: 'gate-tracking-consent',
  kind: 'file',
  apply: gate,
};
