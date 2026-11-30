// What search engines and link previews (Discord, Reddit, X, iMessage…) see.
// The root layout writes the tags from here, keyed by route id, so a page
// needs no head tags of its own beyond its <title>. A page's load can return
// its own `meta` (the season's name on Seasonal), which wins over its route's.
// AniList blocks the server, so no page's tags come from AniList data.

import { PUBLIC_SITE_URL } from '$app/env/public';

/** The site's public origin (PUBLIC_SITE_URL); share cards and the sitemap need absolute URLs. */
export const SITE_URL = PUBLIC_SITE_URL;

export const SITE_NAME = 'miruyo';

export interface ShareImage {
	url: string;
	width?: number;
	height?: number;
	alt: string;
}

/** The share card: static/og.png. */
const OG_IMAGE: ShareImage = { url: `${SITE_URL}/og.png`, width: 1200, height: 630, alt: 'miruyo' };

/** A page's own tags, returned from its load as `meta`. */
export interface PageMeta {
	/** The share card's headline (without the site name). */
	title?: string;
	/**
	 * The search result's headline: the page's <title>, without the site name,
	 * when it should say more than the share card ("Frieren Episode 12 Release
	 * Date & Countdown", not just "Frieren"). The page writes it.
	 */
	headline?: string;
	description?: string;
	image?: ShareImage;
	noindex?: boolean;
	/** The canonical path, when its query string matters (/seasonal?season=…). */
	canonical?: string;
	/** schema.org structured data, written as JSON-LD. */
	jsonLd?: Record<string, unknown>;
}

const DEFAULT_DESCRIPTION =
	"A fast front end for your AniList anime and manga list: one-tap progress, what's airing next, and what's trending this season.";

type RouteMeta = {
	/** The share card's headline; the site name when left out. */
	title?: string;
	description?: string;
	/** Listed in sitemap.xml. */
	sitemap?: boolean;
	/** Personal or in-between pages: kept out of search results. */
	noindex?: boolean;
};

const ROUTES: Record<string, RouteMeta> = {
	'/': { sitemap: true },
	'/seasonal': {
		title: 'Seasonal anime chart',
		description:
			"Every anime airing this season, with what's trending, what's new and when each one airs.",
		sitemap: true
	},
	'/schedule': {
		title: 'Anime airing schedule',
		description:
			'The week of anime episodes, day by day, with a countdown to each one in your time zone.',
		sitemap: true
	},
	'/browse': {
		title: 'Browse anime and manga',
		description: 'Browse anime and manga by genre, format, year and season, sorted your way.',
		sitemap: true
	},
	'/search': { title: 'Search', description: 'Search every anime and manga on AniList.' },
	'/title/[id]': {},
	'/staff/[id]': {},
	'/character/[id]': {},
	'/studio/[id]': {},
	// someone's own pages: shared as links, kept out of search results
	'/user/[name]': { noindex: true },
	'/user/[name]/animelist': { noindex: true },
	'/user/[name]/mangalist': { noindex: true },
	'/user/[name]/favourites': { noindex: true },
	'/user/[name]/stats': { noindex: true },
	'/support': { title: 'Support', sitemap: true },
	'/privacy': { title: 'Privacy Policy', sitemap: true },
	'/terms': { title: 'Terms of Use', sitemap: true },
	'/cookies': { title: 'Cookie Policy', sitemap: true },
	'/list': { noindex: true },
	'/for-you': { noindex: true },
	'/profile': { noindex: true },
	'/stats': { noindex: true },
	'/settings': { noindex: true },
	'/welcome': { noindex: true },
	'/login': { noindex: true },
	'/api/callback': { noindex: true }
};

export function routeMeta(routeId: string | null, own?: PageMeta | null) {
	const meta = { ...((routeId && ROUTES[routeId]) || {}), ...own };
	return {
		title: meta.title ? `${meta.title} · ${SITE_NAME}` : SITE_NAME,
		description: meta.description ?? DEFAULT_DESCRIPTION,
		image: own?.image ?? OG_IMAGE,
		// unknown routes (the error page) stay out of the index too
		noindex: meta.noindex ?? !(routeId && routeId in ROUTES),
		canonical: own?.canonical,
		jsonLd: own?.jsonLd
	};
}

/** The paths sitemap.xml lists. */
export const SITEMAP_PATHS = Object.entries(ROUTES)
	.filter(([, meta]) => meta.sitemap)
	.map(([path]) => path);
