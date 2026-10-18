// Cloudflare Pages middleware — runs in front of every request in this project.
//
// Purpose: one canonical host. https://www.chinahospitalsguide.com/ was serving a
// full HTTP 200 copy of the entire site. Both hosts carry rel=canonical to the apex,
// so this was never a duplicate-content emergency, but two live hosts split crawl
// budget and inbound links, and a stray www link costs every visitor an extra hop
// later. Collapse it at the edge instead.
//
// Kept deliberately tiny: this file sits in front of the whole site, so anything that
// can throw here is an outage. No imports, no IO, no assumptions about env bindings.

const APEX = 'chinahospitalsguide.com';
const WWW = 'www.' + APEX;

export async function onRequest(context) {
  let url;
  try {
    url = new URL(context.request.url);
  } catch {
    return context.next();
  }

  if (url.hostname !== WWW) return context.next();

  url.hostname = APEX;
  url.port = '';
  url.protocol = 'https:';

  // 301 tells caches and crawlers the move is permanent, but it also downgrades
  // POST to GET. Form posts to www must keep their body, so those get 308.
  const method = context.request.method.toUpperCase();
  const status = method === 'GET' || method === 'HEAD' ? 301 : 308;

  return Response.redirect(url.toString(), status);
}
