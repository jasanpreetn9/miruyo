import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';

// The page loads its data in the browser; a malformed id is a 404 from the start.
export const load: PageLoad = ({ params }) => {
	const id = Number(params.id);
	if (!Number.isInteger(id) || id <= 0) error(404, 'Not found');
};
