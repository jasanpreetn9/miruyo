import { parseWeekParam, toWeekParam } from '#lib/page-data/seasonal.ts';
import { parseSeasonParams, SEASON_NAMES } from '#lib/page-data/season-chart.ts';
import type { PageMeta } from '#lib/seo.ts';
import type { PageLoad } from './$types';

// The week's headline for the tags; the airings themselves load in the browser.
export const load: PageLoad = ({ url }) => {
	const week = url.searchParams.get('week');
	const monday = parseWeekParam(week, new Date());
	const { season, year } = parseSeasonParams(new URLSearchParams(), monday);
	return {
		meta: {
			headline: `${SEASON_NAMES[season]} ${year} Anime Schedule: Episode Release Times`,
			canonical: week ? `/schedule?week=${toWeekParam(monday)}` : '/schedule'
		} satisfies PageMeta
	};
};
