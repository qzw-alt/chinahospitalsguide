const path = require('path');
const { gaId, clarityId } = require('../../site-facts');

const claritySnippet = `<script type="text/javascript">
    window.chgLoadClarity = function() {
        if (window.clarity) return;
        (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
        })(window, document, "clarity", "script", "${clarityId}");
    };
    // Clarity 录制会话、写 _clck/_clsk，与 GA4 同属需事先同意的分析类工具，
    // 所以走同一套同意标记 chg_cookie_consent。未同意不加载，
    // 本次会话首次点 "Got it" 时由 ga4-events.js 调 chgLoadClarity()。
    var chgOk = false;
    try {
        var v = localStorage.getItem('chg_cookie_consent');
        // '1' is the pre-2026 value; 'granted' is what the current banner writes.
        chgOk = (v === '1' || v === 'granted');
    } catch (e) {}
    if (chgOk) window.chgLoadClarity();
</script>`;

const exitPopupHTML = `
<div id="exitPopup">
  <div class="exit-popup-content">
    <div class="exit-popup-icon">🏥</div>
    <h3 class="exit-popup-title">Before You Go...</h3>
    <p class="exit-popup-text">Finding the right hospital in China can be overwhelming. Let us help — free, no commitment.</p>
    <div class="exit-popup-urgency">
      <p>⏳ Most cases get a hospital match within 24 hours</p>
    </div>
    <a href="/contact.html" class="exit-popup-cta">Start Free Case Review</a>
    <br>
    <a href="#" class="exit-popup-dismiss" onclick="document.getElementById('exitPopup').style.display='none'; return false;">No thanks, I'll keep searching</a>
  </div>
</div>
<script>
(function(){
  var shown = sessionStorage.getItem('exitPopupShown');
  if (shown) return;
  var popup = document.getElementById('exitPopup');
  if (!popup) return;
  var fired = false;
  document.addEventListener('mouseout', function(e) {
    if (fired) return;
    if (e.clientY <= 0 && e.clientX > 0) {
      fired = true;
      sessionStorage.setItem('exitPopupShown', '1');
      popup.style.display = 'flex';
    }
  });
})();
</script>
`;

const riskBannerHTML = `
<div class="risk-banner">
  <div class="risk-banner-inner">
    <div class="risk-banner-icon">🛡️</div>
    <div class="risk-banner-text">
      <strong>100% Independent Guidance</strong>
      <p>We are not affiliated with any hospital. We don't take commissions. Our only goal is finding the right care for you.</p>
    </div>
  </div>
</div>
`;

module.exports = {
  name: 'inject-enhancements',
  kind: 'file',

  apply(html, ctx) {
    // The path predicates below run against a native-separator path, as the original
    // script did from the repo root. That keeps the Windows (backslash) vs Linux
    // (forward slash) match behaviour unchanged.
    const full = path.join(ctx.repoRoot, '_site', ...ctx.relPath.split('/'));
    let out = html;

    if (!out.includes('googletagmanager.com/gtag') && out.includes('</head>')) {
      const gaSnippet = `
    <script async src="https://www.googletagmanager.com/gtag/js?id=${gaId}"></script>
    <script>
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '${gaId}');
    </script>`;
      out = out.replace('</head>', gaSnippet + '\n</head>');
    }

    if (!out.includes('ga4-events.js') && out.includes('</body>')) {
      out = out.replace('</body>', '  <script src="/ga4-events.js" defer></script>\n</body>');
    }

    if (!out.includes('clarity.ms/tag') && out.includes('</head>') && !/http-equiv="refresh"/.test(out)) {
      out = out.replace('</head>', claritySnippet + '\n</head>');
    }

    if (!out.includes('id="exitPopup"') && out.includes('</body>')) {
      out = out.replace('</body>', exitPopupHTML + '\n</body>');
    }

    const isKeyPage = /(index|about|services|pricing|contact|how-it-works|hospitals)\.html/.test(full);

    if (isKeyPage && !out.includes('class="risk-banner"')) {
      const target = out.includes('</section>') ? '</section>' : '</main>';
      const parts = out.split(target);
      if (parts.length >= 2) {
        const lastIdx = out.lastIndexOf(target);
        out = out.substring(0, lastIdx) + riskBannerHTML + '\n' + target + out.substring(lastIdx + target.length);
      }
    }

    return out;
  },
};
