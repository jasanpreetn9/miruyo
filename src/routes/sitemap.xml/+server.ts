import { sitemapXml } from '#lib/server/sitemap.ts';
import type { RequestHandler } from './$types';

// The site's public pages (lib/server/sitemap.ts); robots.txt points here.
export const prerender = true;

export const GET: RequestHandler = () =>
	new Response(sitemapXml(), { headers: { 'Content-Type': 'application/xml' } });
