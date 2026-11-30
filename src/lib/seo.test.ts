import { describe, expect, it } from 'vitest';
import { routeMeta, SITE_URL, SITEMAP_PATHS } from './seo.ts';

describe('routeMeta', () => {
	it('uses the route’s headline and description', () => {
		const meta = routeMeta('/seasonal');
		expect(meta.title).toBe('Seasonal anime chart · miruyo');
		expect(meta.description).toMatch(/^Every anime airing this season/);
		expect(meta.noindex).toBe(false);
		expect(meta.image.url).toBe(`${SITE_URL}/og.png`);
	});

	it('keeps personal pages and unknown routes out of the index', () => {
		expect(routeMeta('/list').noindex).toBe(true);
		expect(routeMeta(null).noindex).toBe(true);
		expect(routeMeta('/nope').noindex).toBe(true);
	});

	it('lets a page’s own tags win', () => {
		const meta = routeMeta('/title/[id]', {
			title: 'Frieren',
			description: 'An elf mage.',
			image: { url: 'https://example.com/banner.jpg', alt: 'Frieren' },
			canonical: '/title/1'
		});
		expect(meta.title).toBe('Frieren · miruyo');
		expect(meta.description).toBe('An elf mage.');
		expect(meta.image.url).toBe('https://example.com/banner.jpg');
		expect(meta.canonical).toBe('/title/1');
	});

	it('lists only public pages in the sitemap', () => {
		expect(SITEMAP_PATHS).toContain('/seasonal');
		expect(SITEMAP_PATHS).not.toContain('/list');
		expect(SITEMAP_PATHS).not.toContain('/title/[id]');
	});
});
