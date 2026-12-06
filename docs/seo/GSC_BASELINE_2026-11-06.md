# Search Console baseline - soundofibiza.com (2026-11-06)

## Capture details
- Capture date: 2026-11-06
- Requested window: last 28 days (2026-10-09 to 2026-11-06). Search Console lags 2-3 days, so real data ends about 2026-11-03/04.
- Last deploy date: not recorded. `SEO_TICKETS.md` still says "no deploy yet" (last updated 2026-10-26), but the live site now serves the `www` canonical. The latest commit is dated 2026-11-02. The CDN `age` header on 2026-11-06 19:19 UTC was about 3.2 days, which points to a deploy around 2026-11-03 (inferred, not confirmed).
- Does the data predate the recent changes? Yes. The last crawl (2026-11-02 15:57 UTC) was before the apparent deploy.
- Property string: `sc-domain:soundofibiza.com` returned HTTP 403 (insufficient permission). `https://www.soundofibiza.com/` (URL-prefix) worked. The service account has access to the www URL-prefix property only, so apex data is not covered.
- API calls: 4 on the working property, plus 1 failed attempt on the Domain form.

## Results
Top queries (28d)

| query | clicks | impr | ctr% | pos |
|---|---|---|---|---|
| rent speakers | 0 | 1 | 0.0 | 2.0 |

Top pages (28d)

| page | clicks | impr | ctr% | pos |
|---|---|---|---|---|
| https://www.soundofibiza.com/ | 0 | 1 | 0.0 | 2.0 |

URL Inspection: `https://www.soundofibiza.com/`
- Verdict: NEUTRAL
- Coverage: Alternate page with proper canonical tag
- Google canonical: `https://soundofibiza.com/`
- User canonical (as seen at crawl): `https://soundofibiza.com/`
- Last crawl: 2026-11-02T15:57:42Z
- Robots: ALLOWED / INDEXING_ALLOWED
- Rich results: none detected or reported

Other checks (outside Search Console)
- Live HTML canonical now: `https://www.soundofibiza.com` (matches repo intent in `src/lib/business.js`).
- `https://soundofibiza.com/` returns a 307 redirect to `https://www.soundofibiza.com/`.
- Sitemap lists only the homepage. `/balloon-palace` is not in it.

## Interpretation (with limits)
- Bottleneck: stage 1, crawl and canonical. Google's last crawl saw the old apex canonical and treats `www` as an alternate of the apex. The live site now declares `www`, but Google has not re-crawled since, so the fix is unconfirmed. No ranking or CTR conclusion can be drawn yet.
- Impressions: a single impression in 28 days (one query, one page). This is far below the ~20-impression noise threshold. The "position 2.0" is one data point and means nothing.
- Because Google's chosen canonical is the apex, some data may sit under an apex property (`https://soundofibiza.com/` or the Domain property) that this service account cannot see. The "1 impression" may understate reality.
- No local-intent impressions (e.g. "sound system rental NJ") were observed. With this little data, that says nothing about targeting.
- Not run: the optional country/device/date breakdown. One impression gives nothing to analyze.
- FAQ and Rich results: none detected. The `FAQPage` schema is not shipped yet (Task 3.1 pending), so this is expected.

## Re-check at review (target 2026-11-20 to 2026-11-27)
1. Re-inspect the homepage: is Google's canonical now `https://www.soundofibiza.com/`, and is the last crawl after the deploy? If not, consider requesting indexing in the Search Console UI (owner action).
2. Confirm which property holds the data, and whether the service account should also be added to the Domain property (`sc-domain:`) to remove the 403 and cover both hosts.
3. Re-run with `DAYS=28`. Look for any local-intent queries, and for impressions above ~20 per query before reading trends.
4. Inspect `/balloon-palace` and consider adding it to `src/app/sitemap.js` (suggestion only).
5. Check whether Phase 2 (Google Business Profile, NAP consistency) and Task 3.1 (FAQ) have shipped. Don't attribute any change to one edit if several landed together.

## Not measured
- Conversions: rental form submissions (`/api/send-email`, `/thank-you`) and phone calls. Nothing observed here tracks them. GA (`G-T3Z6H11NJ6`) is loaded in the layout, but I did not check whether any conversion events are configured.
- Map pack and Google Business Profile visibility.
- AI answer-engine citations. Search Console covers Google Search only.
- Whether impressions are human (country breakdown not run).
