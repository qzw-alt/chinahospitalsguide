const fs = require('fs');
const path = require('path');
const { name, legalName, companyNumber } = require('../../site-facts');

const MARKER = 'eaat-footer';

module.exports = {
  name: 'inject-eaat-html',
  kind: 'file',
  match: (rel) => /^blog\/[^/]+\.html$/.test(rel) && rel !== 'blog/index.html',

  apply(html, ctx) {
    // Pages migrated to blog/<slug>.njk already render the shared E-E-A-T footer
    // through blog-post.njk; skip them while legacy pages remain.
    const slug = path.posix.basename(ctx.relPath, '.html');
    if (fs.existsSync(path.join(ctx.repoRoot, 'blog', slug + '.njk'))) return null;
    if (html.includes(MARKER)) return null;

    let date = '';
    const lu = html.match(/Last updated:\s*([A-Za-z]+(?:\s+\d{1,2},?)?\s+\d{4})/);
    if (lu) date = lu[1];
    else {
      const dm = html.match(/"dateModified"\s*:\s*"([^"]{4,})"/);
      const dp = html.match(/"datePublished"\s*:\s*"([^"]{4,})"/);
      if (dm) date = dm[1];
      else if (dp) date = dp[1];
    }
    if (!date) date = '2026';

    const block = '\n    <div class="' + MARKER + '" id="' + MARKER + '" style="max-width:820px;margin:36px auto 0;padding:22px 24px;background:#f7f9fc;border:1px solid #e5eaf1;border-radius:14px;font-size:0.86rem;color:#4b5565;line-height:1.7;">\n' +
      '        <p style="margin:0 0 8px;"><strong>Last verified:</strong> ' + date + '</p>\n' +
      `        <p style="margin:0 0 8px;">Written and maintained by the ${name} editorial team. Operated by ${legalName}, Hong Kong company no. ${companyNumber}.</p>\n` +
      '        <p style="margin:0;">China Hospitals Guide provides independent coordination for international patients seeking treatment in China. We are not a hospital, doctor, or medical provider &mdash; we do not diagnose, guarantee treatment outcomes, or replace professional medical advice. Prices are estimates; final quotes come from hospitals.</p>\n' +
      '        <p style="margin:8px 0 0;"><a href="/about.html" style="color:#1e3c72;font-weight:600;">Editorial policy</a> &middot; <a href="/contact.html" style="color:#1e3c72;font-weight:600;">Start Free Case Review</a></p>\n' +
      '    </div>\n</body>';

    const out = html.replace('</body>', block);
    return out === html ? null : out;
  },
};
