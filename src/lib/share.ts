/** Shares this page's address, or copies it where sharing isn't offered. Resolves to whether it was copied. */
export async function sharePage(title: string | undefined): Promise<boolean> {
	const url = location.href;
	try {
		if (navigator.share) {
			await navigator.share({ title, url });
			return false;
		}
		await navigator.clipboard.writeText(url);
		return true;
	} catch {
		// cancelled, or no clipboard access
		return false;
	}
}
