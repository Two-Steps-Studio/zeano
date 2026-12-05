// sitemap.xml with hreflang alternates for every page in both languages.
import type { APIRoute } from 'astro';
import { routes, locales } from '../i18n';
import { siteUrl } from '../data/site';

const priority: Record<string, string> = { home: '1.0', device: '0.9', shop: '0.8', ready: '0.7', app: '0.7', help: '0.6', contact: '0.5', accessibility: '0.3', privacy: '0.3' };

export const GET: APIRoute = () => {
  const today = new Date().toISOString().slice(0, 10);
  const urls = Object.entries(routes).flatMap(([key, paths]) =>
    locales.map((lang) => {
      const loc = new URL(paths[lang], siteUrl).href;
      const alts = locales
        .map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${new URL(paths[l], siteUrl).href}"/>`)
        .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${new URL(paths.pl, siteUrl).href}"/>`)
        .join('\n');
      return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority[key] ?? '0.5'}</priority>\n${alts}\n  </url>`;
    }),
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
