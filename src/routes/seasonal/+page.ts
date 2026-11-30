import { parseSeasonParams, SEASON_NAMES, seasonHref } from '#lib/page-data/season-chart.ts';
import type { PageMeta } from '#lib/seo.ts';
import type { PageLoad } from './$types';

// The season's name for the tags; the chart itself loads in the browser.
export const load: PageLoad = ({ url }) => {
	const now = new Date();
	const { season, year } = parseSeasonParams(url.searchParams, now);
	const name = `${SEASON_NAMES[season]} ${year}`;
	return {
		meta: {
			title: `${name} anime chart`,
			description: `Every anime premiering in ${name}, with what's trending, what's new and when each one airs.`,
			canonical: seasonHref({ season, year }, now)
		} satisfies PageMeta
	};
};
