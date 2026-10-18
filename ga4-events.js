// ===== GA4 EVENT TRACKING =====
// Centralized event tracking for chinahospitalsguide.com
// Requires gtag.js + dataLayer to be loaded (see <head> in each page).
// Author: Hermes (2026-07-02)
//
// Events tracked:
//   - scroll_depth (25/50/75/100) - engagement
//   - article_complete (100% scroll + 30s dwell) - engagement
//   - cta_click (CTA buttons + Contact links) - conversion
//   - outbound_click (external links) - engagement
//   - internal_click (internal navigation) - engagement
//   - newsletter_submit (Formspree forms) - conversion
//   - paypal_sdk_loaded (PayPal buttons rendered) - conversion
//   - file_download (PDFs, docs) - engagement
//   - exit_popup_shown / exit_popup_cta_click / exit_popup_dismiss - conversion

(function() {
    'use strict';

    // gtag.js is consent-gated and may not have loaded yet. Keep a dataLayer
    // stub so events queue instead of throwing, and so the consent banner below
    // still runs on pages that no longer load the library up front.
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== 'function') {
        window.gtag = function() { window.dataLayer.push(arguments); };
    }
    var gtag = window.gtag;

    // Build-time gate (scripts/gate-tracking-consent.js) rewrites GA4 and
    // AdSense to type="text/plain". Activate them only after acceptance.
    function activateConsentScripts() {
        document.querySelectorAll('script[type="text/plain"][data-consent]').forEach(function(old) {
            if (old.getAttribute('data-activated')) return;
            var s = document.createElement('script');
            s.async = true;
            s.src = old.getAttribute('data-src');
            var co = old.getAttribute('data-crossorigin');
            if (co) s.crossOrigin = co;
            old.parentNode.insertBefore(s, old.nextSibling);
            old.setAttribute('data-activated', '1');
        });
    }

    var PAGE_TYPE = document.body.getAttribute('data-page-type')
        || (location.pathname.indexOf('/blog/') === 0 ? 'article'
            : (location.pathname.indexOf('/news/') === 0 ? 'news'
                : (location.pathname === '/' || location.pathname === '/index.html' ? 'home'
                    : (location.pathname.indexOf('/blog') === 0 ? 'blog_index' : 'other'))));

    // -------- 1. SCROLL DEPTH --------
    var scrollMarks = { '25': false, '50': false, '75': false, '100': false };
    var articleCompleteFired = false;
    var dwellStart = Date.now();
    var dwell30sFired = false;

    function trackScroll() {
        var docHeight = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
        var winHeight = window.innerHeight;
        var scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        if (docHeight <= 0) return;
        var scrollPercent = Math.floor(((scrollTop + winHeight) / docHeight) * 100);
        for (var pct in scrollMarks) {
            if (!scrollMarks[pct] && scrollPercent >= parseInt(pct, 10)) {
                scrollMarks[pct] = true;
                gtag('event', 'scroll_depth', {
                    'event_category': 'engagement',
                    'event_label': pct + '%',
                    'page_type': PAGE_TYPE,
                    'page_path': location.pathname,
                    'value': parseInt(pct, 10)
                });
            }
        }
    }
    var scrollTimer = null;
    window.addEventListener('scroll', function() {
        if (scrollTimer) return;
        scrollTimer = setTimeout(function() { trackScroll(); scrollTimer = null; }, 150);
    }, { passive: true });
    window.addEventListener('load', trackScroll);

    // -------- 2. ARTICLE COMPLETE (100% scroll + 30s dwell) --------
    function maybeFireArticleComplete() {
        if (articleCompleteFired) return;
        if (!scrollMarks['100']) return;
        if (Date.now() - dwellStart < 30000) return;
        articleCompleteFired = true;
        gtag('event', 'article_complete', {
            'event_category': 'engagement',
            'event_label': 'read_full_article',
            'page_type': PAGE_TYPE,
            'page_path': location.pathname,
            'value': 1
        });
    }
    setInterval(maybeFireArticleComplete, 5000);
    // Also fire on unload if qualified
    window.addEventListener('beforeunload', function() {
        maybeFireArticleComplete();
    });

    // -------- 3. CTA CLICK + OUTBOUND/INTERNAL CLICK --------
    document.addEventListener('click', function(e) {
        var target = e.target.closest('a, button');
        if (!target) return;
        var href = target.getAttribute('href') || '';
        var text = (target.textContent || '').trim().substring(0, 80);

        // Primary CTA classes
        if (target.classList.contains('cta-button') || target.classList.contains('nav-cta')
            || target.classList.contains('btn-primary') || target.classList.contains('btn-cta')) {
            gtag('event', 'cta_click', {
                'event_category': 'conversion',
                'event_label': text,
                'cta_text': text,
                'cta_href': href,
                'page_type': PAGE_TYPE,
                'page_path': location.pathname
            });
            return;
        }

        // Contact / Start Here CTA (any link to contact page)
        if (href && (href.indexOf('contact.html') !== -1 || href.indexOf('contact') !== -1
            || href.indexOf('/contact') !== -1)) {
            gtag('event', 'cta_click', {
                'event_category': 'conversion',
                'event_label': 'Contact CTA',
                'cta_text': text,
                'cta_href': href,
                'page_type': PAGE_TYPE,
                'page_path': location.pathname
            });
            return;
        }

        // External (outbound) link
        if (href && (href.indexOf('http://') === 0 || href.indexOf('https://') === 0)
            && href.indexOf('chinahospitalsguide.com') === -1
            && href.indexOf('localhost') === -1) {
            gtag('event', 'outbound_click', {
                'event_category': 'engagement',
                'event_label': text,
                'outbound_url': href,
                'page_type': PAGE_TYPE,
                'page_path': location.pathname
            });
            return;
        }

        // Internal navigation (for article-to-article flow analysis)
        if (href && href.indexOf('#') !== 0 && href.indexOf('javascript') !== 0
            && (href.indexOf('/blog/') !== -1 || href.indexOf('.html') !== -1)) {
            gtag('event', 'internal_click', {
                'event_category': 'navigation',
                'event_label': text,
                'link_path': href,
                'page_type': PAGE_TYPE,
                'page_path': location.pathname
            });
        }
    }, true);

    // -------- 4. NEWSLETTER FORM SUBMIT (Formspree) --------
    document.addEventListener('submit', function(e) {
        var form = e.target;
        if (!form || form.tagName !== 'FORM') return;
        var action = form.getAttribute('action') || '';
        // /api/contact is our own Cloudflare Function (replaced Formspree 2026-10-01).
        // Case-review posts carry form_type=case_review and must not be counted as
        // newsletter signups — they own the generate_lead event instead.
        var isCaseReview = form.querySelector('input[name="form_type"][value="case_review"]');
        if (!isCaseReview && (action.indexOf('/api/contact') !== -1 || action.indexOf('formspree.io') !== -1)) {
            gtag('event', 'newsletter_submit', {
                'event_category': 'conversion',
                'event_label': 'Newsletter Signup',
                'form_action': action,
                'page_type': PAGE_TYPE,
                'page_path': location.pathname,
                'value': 1
            });
        }
    }, true);

    // -------- 5. FILE DOWNLOADS (PDFs / docs) --------
    document.addEventListener('click', function(e) {
        var target = e.target.closest('a');
        if (!target) return;
        var href = target.getAttribute('href') || '';
        if (/\.(pdf|doc|docx|xls|xlsx|zip|rar)(\?|$)/i.test(href)) {
            gtag('event', 'file_download', {
                'event_category': 'engagement',
                'event_label': href.split('/').pop(),
                'file_url': href,
                'page_type': PAGE_TYPE,
                'page_path': location.pathname
            });
        }
    }, true);

    // -------- 6. PAYPAL SDK LOAD TRACKING --------
    if (typeof gtag === 'function') {
        document.addEventListener('pp:loaded', function() {
            gtag('event', 'paypal_sdk_loaded', {
                'event_category': 'conversion',
                'event_label': 'PayPal buttons rendered',
                'page_path': location.pathname,
                'value': 1
            });
        }, { once: true });
        document.addEventListener('pp:failed', function() {
            gtag('event', 'paypal_sdk_failed', {
                'event_category': 'error',
                'event_label': 'PayPal SDK load failure',
                'page_path': location.pathname,
                'value': 1
            });
        }, { once: true });
    }

    // -------- 7. COOKIE CONSENT BANNER --------
    (function initCookieConsent() {
        var CHOICE_KEY = 'chg_cookie_consent';
        function applyConsent(mode) {
            if (typeof window.gtag !== 'function') return;
            var value = mode === 'granted' ? 'granted' : 'denied';
            window.gtag('consent', 'update', {
                'ad_storage': value,
                'ad_user_data': value,
                'ad_personalization': value,
                'analytics_storage': value
            });
        }
        var savedChoice = null;
        try { savedChoice = localStorage.getItem(CHOICE_KEY); } catch (e) {}
        if (savedChoice === 'granted' || savedChoice === '1') activateConsentScripts();
        if (savedChoice) return;
        var bar = document.createElement('div');
        bar.id = 'cookieConsentBar';
        bar.innerHTML = '<div style="position:fixed;bottom:0;left:0;right:0;background:#1a1a2e;color:#fff;z-index:99999;padding:14px 20px;display:flex;align-items:center;justify-content:center;gap:16px;flex-wrap:wrap;font-family:Inter,sans-serif;font-size:0.88rem;box-shadow:0 -2px 20px rgba(0,0,0,0.3);">'
            + '<span>This site uses cookies for analytics (Google Analytics) and, on some pages, advertising. <a href="/privacy" style="color:#ff6b6b;text-decoration:underline;">Privacy policy</a></span>'
            + '<button id="cookieConsentDecline" style="background:transparent;color:#fff;border:1px solid #fff;padding:8px 20px;border-radius:6px;cursor:pointer;font-weight:600;white-space:nowrap;">Decline</button>'
            + '<button id="cookieConsentAccept" style="background:#ff6b6b;color:#fff;border:none;padding:8px 20px;border-radius:6px;cursor:pointer;font-weight:600;white-space:nowrap;">Accept</button>'
            + '</div>';
        document.body.appendChild(bar);
        function choose(mode) {
            try { localStorage.setItem(CHOICE_KEY, mode); } catch (e) {}
            applyConsent(mode);
            // Clarity 走同一套同意。构建时注入的 snippet 只在"上次已同意"时自动加载，
            // 本次会话首次同意要在这里补触发。GA4/AdSense 同理：build-time gate
            // 把它们的 script 改成 text/plain，同意后才在这里激活。
            if (mode === 'granted') {
                activateConsentScripts();
                if (typeof window.chgLoadClarity === 'function') window.chgLoadClarity();
            }
            bar.style.display = 'none';
        }
        document.getElementById('cookieConsentAccept').addEventListener('click', function() { choose('granted'); });
        document.getElementById('cookieConsentDecline').addEventListener('click', function() { choose('denied'); });
    })();

    // -------- 8. EXIT POPUP --------
    // 弹窗本体由 _includes/floating-elements.njk（283 页）注入，另有 39 页由
    // scripts/inject-enhancements.js 兜底，合计 322 页 —— 与 ga4-events.js 的覆盖一致。
    // 埋点集中放这里，避免在两处注入代码里维护重复逻辑。
    (function initExitPopupTracking() {
        var popup = document.getElementById('exitPopup');
        if (!popup) return;
        var shownTracked = false;

        function trackPopup(name) {
            gtag('event', name, {
                'event_category': 'conversion',
                'page_path': location.pathname
            });
        }

        function onShown() {
            if (shownTracked) return;
            shownTracked = true;
            trackPopup('exit_popup_shown');
        }

        // 显示动作是内联脚本设 style.display='flex'，这里只监听属性变化，不改注入逻辑
        if (window.MutationObserver) {
            new MutationObserver(function() {
                if (popup.style.display === 'flex') onShown();
            }).observe(popup, { attributes: true, attributeFilter: ['style'] });
        }

        // 点 CTA 会同时触发上面的全局 cta_click（href 含 contact），
        // 两个事件各有用途，分析时按事件名区分即可。
        popup.addEventListener('click', function(e) {
            var t = e.target && e.target.closest ? e.target.closest('a') : null;
            if (!t) return;
            // dismiss 的内联 onclick 会先把 display 设成 none，所以不能靠显示状态判断
            if (t.classList.contains('exit-popup-cta')) trackPopup('exit_popup_cta_click');
            else if (t.classList.contains('exit-popup-dismiss')) trackPopup('exit_popup_dismiss');
        });
    })();

})();
