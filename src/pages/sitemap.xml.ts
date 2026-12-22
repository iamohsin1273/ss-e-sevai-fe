import type { APIRoute } from 'astro';
import { categories } from '../data';
export const GET: APIRoute = () => {
  const site = import.meta.env.SITE_URL;
  if (!site) return new Response('Set SITE_URL to generate a sitemap.', { status: 404 });
  const routes = ['', 'services/', 'about/', 'faq/', 'contact/', 'privacy-policy/', 'disclaimer/', ...categories.map(c => `services/${c.slug}/`)];
  const urls = [false, true].flatMap(ta => routes.map(route => new URL(`${ta ? 'ta/' : ''}${route}`, site.endsWith('/') ? site : `${site}/`).href));
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(url => `<url><loc>${url.replace(/&/g, '&amp;')}</loc></url>`).join('')}</urlset>`, { headers: { 'Content-Type': 'application/xml' } });
};
