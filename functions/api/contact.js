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
