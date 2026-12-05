// Polish typography: keep one-letter words (a, i, o, u, w, z) with the next word,
// so they never hang at the end of a line ("sieroty"). Runs at build time on Polish pages.
import { defineMiddleware } from 'astro:middleware';

const ORPHAN = /(^|[\s („"])([aAiIoOuUwWzZ]) (?=\S)/g;

function fixText(text: string) {
  // twice, for chains like "i w domu"
  return text.replace(ORPHAN, '$1$2 ').replace(ORPHAN, '$1$2 ');
}

export function fixOrphans(html: string) {
  // leave <script>, <style>, <code>, <pre>, <textarea> and attribute values untouched
  return html.replace(/(<(script|style|code|pre|textarea)\b[\s\S]*?<\/\2>)|>([^<]+)</g, (m, skip, _tag, text) => {
    if (skip) return skip;
    return '>' + fixText(text) + '<';
  });
}

export const onRequest = defineMiddleware(async (ctx, next) => {
  const res = await next();
  const type = res.headers.get('content-type') || '';
  const path = ctx.url.pathname;
  if (!type.includes('text/html') || path === '/en' || path.startsWith('/en/')) return res;
  const html = await res.text();
  const headers = new Headers(res.headers);
  headers.delete('content-length');
  return new Response(fixOrphans(html), { status: res.status, statusText: res.statusText, headers });
});
