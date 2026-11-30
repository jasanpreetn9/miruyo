import { describe, expect, it } from 'vitest';
import { sitemapXml } from './sitemap.ts';
import { SITE_URL } from '#lib/seo.ts';

describe('sitemapXml', () => {
	it('lists the site’s public pages as absolute urls', () => {
		const xml = sitemapXml();
		expect(xml).toContain(`<url><loc>${SITE_URL}/seasonal</loc></url>`);
		expect(xml).not.toContain('/list<');
	});

	it('escapes the url', () => {
		expect(sitemapXml(['/a?b=1&c=2'])).toContain(`${SITE_URL}/a?b=1&#38;c=2</loc>`);
	});
});
