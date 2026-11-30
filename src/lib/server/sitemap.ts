// sitemap.xml lists the site's own public pages. Title pages used to be listed
// too, fetched from AniList, but AniList blocks the server (it renders no
// AniList data), so there's nothing to list them from.

import { SITE_URL, SITEMAP_PATHS } from '#lib/seo.ts';

function escapeXml(text: string): string {
	return text.replace(/[<>&'"]/g, (c) => `&#${c.charCodeAt(0)};`);
}

export function sitemapXml(paths: string[] = SITEMAP_PATHS): string {
	return [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
		...paths.map((path) => `\t<url><loc>${escapeXml(SITE_URL + path)}</loc></url>`),
		'</urlset>',
		''
	].join('\n');
}
