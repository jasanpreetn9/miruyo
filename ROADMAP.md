# Roadmap

What's planned for the website. What has already shipped is in [CHANGELOG.md](CHANGELOG.md). Want to take something on? Open an issue first so we can talk it through ([CONTRIBUTING.md](CONTRIBUTING.md)).

## Next up

- [ ] **Title Stats: ranking history.** The tab shows today's rankings; add how they changed over time.
- [ ] **An accessibility audit.** AA contrast on every surface, visible focus rings, targets of at least 44px, and status never shown by colour alone. Keyboard equivalents for hover overlays; focus kept inside the sheet and the side panel.
- [ ] **End-to-end coverage** for every route and its empty, loading and error states.
- [ ] **Check notifications** against the live API.

## Known issues

- [ ] **Flaky e2e test:** "a rate-limited feed counts down and retries on its own" (`e2e/home.spec.ts`) fails about 1 run in 3. It's a timing race around the countdown.
- [ ] **Console noise in e2e runs** from queries some tests don't mock (list state: `reading 'mediaList'`; the login poster wall: `reading 'media'`). Harmless, but worth mocking.
- [ ] **Paused count:** My List once showed 7 paused while Home said 9. They come from different requests; not looked into yet.
- [ ] **Upcoming on phones:** long sequel titles can still lose their season number.

## Performance

From PageSpeed's mobile report:

- [ ] Self-host the fonts: Google Fonts' CSS blocks rendering for about 0.75s.
- [ ] Covers are AniList's PNGs (up to 560 KB), which only an image resizer would shrink.

## Later

- [ ] **An installable app.** The manifest's `display` is `browser`, so the site can't be installed as a PWA yet.
- [ ] **Reminders** for titles not on your list (see the open question below).

## Decisions

Settled, so they don't get reopened by accident:

- **Completing at the total:** any +1 that reaches the total moves the title to Completed, with an Undo. In the editor, the draft switches to Completed with an inline Undo.
- **Search and browse** are one page; the Search tab and ⌘K focus its search box.
- **Sharing a list** shares your page at `/user/[name]`, which has Overview, Anime list and Manga list, each at its own address.
- **For You** is a row on Home with "See all" opening `/for-you`; it has no nav item.
- **Settings** holds only what changes what miruyo shows, saved to AniList.
- **Hosting:** Cloudflare Workers (`wrangler.jsonc`, `@sveltejs/adapter-cloudflare`), moved from Vercel in November 2026 after a scraper used up Vercel's free transfer and the site was paused for a month. On Workers, static files are free and unlimited, page renders count toward 100,000 requests a day, and going over stops the site only until the next day. Bot Fight Mode and Cloudflare's AI-crawler rules sit in front. Analytics are Cloudflare Web Analytics, which Cloudflare injects; there's no analytics code in the app.
- **AniList data loads in the browser only.** AniList blocks Cloudflare's IPs, so the Worker never asks it for anything: the server renders each page's shell (its route's title, description and canonical link, from `src/lib/seo.ts` and Seasonal's and Schedule's `+page.ts`), and the page fetches its data once it's in the browser. The title, staff, character and studio pages' `+page.ts` only turn a malformed id into a 404. The sitemap lists the site's own pages; with no server access to AniList there are no title sitemaps.

Still open:

- **Reminders.** AniList only sends airing notifications for titles on your list. Reminding you about anything else would need browser push plus a server or a scheduled job, which miruyo doesn't have. Settings already has AniList's own airing-notifications toggle.
