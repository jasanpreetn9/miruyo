import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { sharePage } from './share.ts';

const url = 'https://example.com/title/1';

beforeEach(() => {
	vi.stubGlobal('location', { href: url });
});

afterEach(() => {
	vi.unstubAllGlobals();
});

describe('sharePage', () => {
	it('uses the share sheet where there is one', async () => {
		const share = vi.fn().mockResolvedValue(undefined);
		vi.stubGlobal('navigator', { share });
		await expect(sharePage('Frieren')).resolves.toBe(false);
		expect(share).toHaveBeenCalledWith({ title: 'Frieren', url });
	});

	it('copies the link otherwise', async () => {
		const writeText = vi.fn().mockResolvedValue(undefined);
		vi.stubGlobal('navigator', { clipboard: { writeText } });
		await expect(sharePage('Frieren')).resolves.toBe(true);
		expect(writeText).toHaveBeenCalledWith(url);
	});

	it('says nothing was copied when sharing is cancelled or the clipboard refuses', async () => {
		vi.stubGlobal('navigator', { share: vi.fn().mockRejectedValue(new Error('AbortError')) });
		await expect(sharePage('Frieren')).resolves.toBe(false);
		vi.stubGlobal('navigator', {
			clipboard: { writeText: vi.fn().mockRejectedValue(new Error('denied')) }
		});
		await expect(sharePage('Frieren')).resolves.toBe(false);
	});
});
