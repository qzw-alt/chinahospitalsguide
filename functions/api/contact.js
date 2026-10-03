// Receives the site's forms (case review, newsletter, guide download) and pushes each
// submission to Telegram.
//
// Replaced Formspree (2026-10-01): its free tier is account-wide 50 submissions/month,
// which the contact form's spam traffic exceeded — the account locked, the notification
// email had never worked, and history is dropped after 30 days. Self-hosting removes the
// cap and makes the alert the thing that actually reaches a human.
//
// Cloudflare Pages → Settings → Environment variables:
//   TELEGRAM_BOT_TOKEN  from @BotFather
//   TELEGRAM_CHAT_ID    from @userinfobot
// Both must be set for notifications to arrive. Without them the form still accepts a
// submission and returns success, so a missing secret degrades to "silent", never "broken".

const SITE = 'https://chinahospitalsguide.com';
const MAX_FIELD = 4000;
const MAX_FIELDS = 40;

const HEADINGS = {
  case_review: 'New case review',
  newsletter: 'Newsletter signup',
  guide_pdf: 'Guide PDF download',
};

// Spam filter. The honeypot only catches bots that fill every field they find; the
// submissions that actually reached Telegram were blown in by scripts that post straight
// to this URL with plausible field names and gibberish values. These signals are scored
// and anything at or above SPAM_THRESHOLD is accepted-and-dropped, so the bot learns
// nothing. Nothing here needs JS, so the no-JS path keeps working.
//
// No single signal may reach the threshold: the worst a false positive can score is
// "origin + one other thing", so a real patient on an unusual connection or with an
// unusual email domain still gets through.
const SPAM_THRESHOLD = 3;

const SPAM_PHRASES =
  /\b(rolls[-\s]?royce|casino|viagra|cialis|porn|escort|crypto|bitcoin|forex|backlink|guest\s?post|seo\s?service)/i;
const SPAM_HOSTS = /\b(telegra\.ph|bit\.ly|tinyurl\.com|is\.gd|cutt\.ly|rebrand\.ly|shorturl\.at)/i;
const URL_RE = /(https?:\/\/|www\.[a-z0-9-]+\.[a-z]{2,}\b)/i;
const EMAIL_RE = /[a-z0-9._%+-]+@([a-z0-9-]+(?:\.[a-z0-9-]+)+)/gi;

// TLDs real patients actually have. Any other 3+ character TLD in a contact address is a
// spam-domain artifact (the "fecupgf.klh" / "npotopq.ncd" family); 2-letter country codes
// always pass. Kept generous so an unusual-but-legitimate domain is never the only reason
// a submission is dropped.
const KNOWN_TLDS = new Set([
  'com', 'net', 'org', 'edu', 'gov', 'mil', 'int', 'info', 'biz', 'name', 'pro', 'mobi',
  'asia', 'xyz', 'online', 'site', 'shop', 'store', 'app', 'dev', 'io', 'co', 'me', 'tv',
  'cc', 'club', 'live', 'life', 'world', 'today', 'space', 'tech', 'agency', 'digital',
  'email', 'website', 'solutions', 'services', 'systems', 'group', 'team', 'works',
  'studio', 'design', 'media', 'news', 'press', 'blog', 'wiki', 'cloud', 'host', 'care',
  'health', 'clinic', 'hospital', 'doctor', 'medical', 'healthcare', 'finance', 'law',
  'art', 'music', 'photo', 'video', 'travel', 'holiday', 'guru', 'expert', 'consulting',
]);

export async function onRequestPost(context) {
  const { request, env } = context;
  const wantsJson = (request.headers.get('accept') || '').includes('application/json');

  let form;
  try {
    form = await request.formData();
  } catch {
    return reply(wantsJson, { ok: false, error: 'bad request' }, 400);
  }

  // Honeypot: real users never see this field. A filled one is a bot — accept and drop,
  // so the bot gets no signal that it was filtered.
  if (String(form.get('_gotcha') || '').trim()) {
    return reply(wantsJson, { ok: true });
  }

  const type = String(form.get('form_type') || 'case_review');
  const fields = [];
  for (const [key, value] of form.entries()) {
    if (key.startsWith('_') || key === 'form_type') continue;
    if (typeof value !== 'string') continue;
    const trimmed = value.trim();
    if (!trimmed) continue;
    fields.push([key, trimmed.slice(0, MAX_FIELD)]);
    if (fields.length >= MAX_FIELDS) break;
  }

  if (!fields.length) {
    return reply(wantsJson, { ok: false, error: 'empty' }, 400);
  }

  const country = request.headers.get('cf-ipcountry') || 'unknown';

  const spam = spamScore(fields, request);
  if (spam.score >= SPAM_THRESHOLD) {
    // Log the verdict so the rules can be tuned from the Pages logs, then drop.
    console.log(
      `[spam-drop] score=${spam.score} signals=${spam.hit.join(',')} country=${country} ` +
        fields.map(([k, v]) => `${k}=${v.slice(0, 80)}`).join(' | ')
    );
    return reply(wantsJson, { ok: true });
  }

  const body =
    fields.map(([k, v]) => `${k}: ${v}`).join('\n') + `\n\n— ${country}`;

  await notify(env, `${HEADINGS[type] || `Form: ${type}`}\n\n${body}`);

  // Formspree-compatible: a native (no-JS) post can name where to land afterwards.
  const next = safeNext(form.get('_next'));
  if (!wantsJson && next) return Response.redirect(next, 303);

  return reply(wantsJson, { ok: true });
}

export async function onRequestGet() {
  return new Response('Method Not Allowed', { status: 405, headers: { allow: 'POST' } });
}

function spamScore(fields, request) {
  const joined = fields.map(([, v]) => v).join('\n');
  const get = (re) => (fields.find(([k]) => re.test(k)) || [])[1] || '';
  const name = get(/^name$/i);
  const contact = get(/^(contact|email|e-?mail)$/i);
  const hit = [];
  let score = 0;

  // A browser POST always carries Origin (or at least Referer). Scripts posting straight
  // to the URL usually carry neither — but this is spoofable, so it only contributes.
  if (!originIsOurs(request)) {
    score += 2;
    hit.push('origin');
  }
  if (SPAM_PHRASES.test(joined)) {
    score += 3;
    hit.push('phrase');
  }
  if (SPAM_HOSTS.test(joined)) {
    score += 3;
    hit.push('spamhost');
  }
  if (URL_RE.test(name) || URL_RE.test(contact)) {
    score += 2;
    hit.push('link-contact');
  } else if (URL_RE.test(joined)) {
    // A link in the free-text "Needs" is often a real patient sharing scans or records.
    score += 1;
    hit.push('link-needs');
  }

  // Contact must look reachable: a real email domain, a phone number, or a messenger handle.
  const emails = [...(contact || joined).matchAll(EMAIL_RE)];
  if (emails.some((m) => !tldIsKnown(m[1]))) {
    score += 2;
    hit.push('email-domain');
  } else if (!emails.length && !reachableWithoutEmail(contact)) {
    score += 2;
    hit.push('no-contact');
  }

  // Random consonant soup — the "aqitrkdigtmfpacnmahk" pattern. Length-gated so ordinary
  // surnames (Schwartz, Wojciechowski) never trip it.
  if (looksGibberish(name) || looksGibberish(contact)) {
    score += 1;
    hit.push('gibberish');
  }

  return { score, hit };
}

function originIsOurs(request) {
  const check = (value) => {
    try {
      const host = new URL(value).hostname;
      return (
        host === 'chinahospitalsguide.com' ||
        host === 'www.chinahospitalsguide.com' ||
        host.endsWith('.chinahospitalsguide.pages.dev') ||
        host.endsWith('.pages.dev') ||
        host === 'localhost' ||
        host === '127.0.0.1'
      );
    } catch {
      return false;
    }
  };
  const origin = request.headers.get('origin');
  if (origin) return check(origin);
  const referer = request.headers.get('referer');
  if (referer) return check(referer);
  return false;
}

function tldIsKnown(domain) {
  const tld = domain.split('.').pop().toLowerCase();
  return tld.length === 2 || KNOWN_TLDS.has(tld);
}

function reachableWithoutEmail(contact) {
  if ((contact.match(/\d/g) || []).length >= 7) return true; // a phone number
  return /(wa\.me|t\.me|telegram|whatsapp|wechat|weixin|line\b|viber|skype|@[a-z0-9_.]{3,})/i.test(
    contact
  );
}

function looksGibberish(value) {
  for (const token of String(value).toLowerCase().split(/[^a-z]+/)) {
    if (token.length < 10) continue;
    let run = 0;
    let maxRun = 0;
    let vowels = 0;
    for (const ch of token) {
      if ('aeiou'.includes(ch)) {
        vowels++;
        run = 0;
      } else if (++run > maxRun) {
        maxRun = run;
      }
    }
    if (maxRun >= 5 || vowels / token.length < 0.2) return true;
  }
  return false;
}

// Only ever bounce back to our own domain — an attacker-supplied _next must not turn
// this endpoint into an open redirect.
function safeNext(value) {
  if (!value) return null;
  try {
    const url = new URL(String(value), SITE);
    if (url.protocol === 'https:' && url.hostname === 'chinahospitalsguide.com') {
      return url.toString();
    }
  } catch {
    // fall through to null
  }
  return null;
}

async function notify(env, text) {
  const token = env.TELEGRAM_BOT_TOKEN;
  const chatId = env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return; // not configured yet — accept silently rather than fail the user
  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: true }),
    });
  } catch {
    // A failed alert must not cost us the submission; the user still sees the success page.
  }
}

function reply(wantsJson, payload, status = 200) {
  if (wantsJson) {
    return new Response(JSON.stringify(payload), {
      status,
      headers: { 'content-type': 'application/json' },
    });
  }
  // No-JS path: the browser posts the form natively and lands here, so we owe it a page.
  const ok = status === 200 && payload.ok;
  const title = ok ? 'Message received' : 'Something went wrong';
  const message = ok
    ? 'Thanks — your message is with us. We reply within about 24 hours. For anything urgent, message us on WhatsApp.'
    : 'We could not send that. Please message us on WhatsApp or email us instead.';
  return new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>${title} — China Hospitals Guide</title>
<style>body{margin:0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;background:#f7fafc;color:#2d3748;display:flex;min-height:100vh;align-items:center;justify-content:center;padding:24px}
.card{background:#fff;border-radius:20px;padding:40px;max-width:520px;box-shadow:0 12px 30px rgba(15,23,42,.08);text-align:center}
h1{color:#1e3c72;font-size:1.6em;margin:0 0 12px}p{line-height:1.65;color:#4a5568;margin:0 0 20px}
a.btn{display:inline-block;background:#25D366;color:#fff;text-decoration:none;padding:14px 28px;border-radius:10px;font-weight:700}
a.link{display:inline-block;margin-left:14px;color:#1e3c72;font-weight:600;text-decoration:none}</style></head>
<body><div class="card"><h1>${title}</h1><p>${message}</p>
<a class="btn" href="https://wa.me/8615763107083">WhatsApp us</a>
<a class="link" href="/">Back to home</a></div></body></html>`,
    { status, headers: { 'content-type': 'text/html; charset=utf-8' } }
  );
}
