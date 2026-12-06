# New page plan - soundofibiza.com (2026-12-03)

Which pages to create so the site can rank for the searches it already appears for, and turn
those visits into rental requests. This is a plan, not copy: each page lists what it must cover,
the facts the owner has to supply, and how to measure it. It follows the rules in
`SEO_STRATEGY.md` (visible text only, truthful service area, one source of truth in
`src/lib/business.js`).

## Why these pages: the evidence

The site today is one short homepage (about 50 visible words: "Premium Sound for Your Event",
"Weddings • Corporate Events • Launch Parties", "starting at $199 per night", a form, and
"Serving North Plainfield, NJ & surrounding areas"). Google already shows it for specific,
high-intent searches, at ranks too low to be clicked.

**Search Console, 2026-11-03 to 2026-11-30** (from the AEO/SEO tracker): 128 impressions,
51 clicks, all on `/`. Most impressions and all clicks come from queries Google does not
disclose (rare or branded). The disclosed queries:

| Query | Impr. | Avg. position | Cluster |
|---|---|---|---|
| sound system rental nj | 3 | 73.7 | general / NJ |
| concert sound system rental nj | 3 | 60.3 | concerts |
| alquiler de bafles | 2 | 4.0 | Spanish |
| wedding sound system rental nj | 1 | 43.0 | weddings |
| best av rentals for corporate events in nj | 1 | 68.0 | corporate |
| speaker rental nj | 1 | 53.0 | equipment |
| subwoofer rental | 1 | 1.0 | equipment |
| speakers for rent near me | 1 | 1.0 | equipment |
| speaker rentals | 1 | 1.0 | equipment |
| rent speakers | 1 | 2.0 | equipment |
| rent a speaker | 1 | 2.0 | equipment |
| rent microphone and speaker | 1 | 4.0 | equipment |

**Google Business Profile** (date range not shown): 610 profile views, 57 website clicks,
fewer than 50 searches. Disclosed search terms (each under 15):
- "aoeaker micorbpke rentals nj" (a typo of "speaker microphone rentals nj"): equipment
- "cuanto cuesta rentar equipo de sonido completo en newjersey" ("how much does it cost to rent
  a complete sound system in New Jersey"): Spanish + pricing
- "party speaker rental lbi" (Long Beach Island): parties + Jersey Shore

**GA4** (property 443881661), last 12 months: about 1,730 homepage views; a May 2026 spike
(567 views) and 50 to 150 views in most other months. `/thank-you` (shown after a rental
request) has about 12 views all time, so the site converts very few visitors today.

**How to read this:** the numbers are small, one to three impressions per query. They do not
prove volume. They show that Google already considers the site relevant for these topics, so
pages built for them have a realistic chance of moving up. Ranking low on page 5 to 7 is the
problem the pages address: a single homepage cannot be the best answer for weddings, corporate
events, concerts and equipment at once.

## Guardrails (read before building any page)

1. **Only claim what is true.** Each page describes a service the business actually offers, in
   places it actually serves. If an item below is not offered (for example, video for "AV"),
   leave it out or skip the page. This is the same rule as `SEO_STRATEGY.md` principle 3.
2. **No doorway pages.** Google's spam policies penalize many near-identical pages that differ
   only by town or keyword. Every page here needs content that is genuinely different: its own
   equipment, setup, questions, and examples. Location pages (pages 7 and 8) carry the highest risk.
   A page can be anchored on a single real job, described at its real size, plus practical
   knowledge specific to the topic (for example, what outdoor shore events need). That is
   enough substance; a town name swapped into a template is not.
7. **Copy is written by the owner.** Pages with real-event sections include writing prompts:
   questions to answer in your own words. Answer them first; the page is then built around the
   answers. Do not publish details you cannot stand behind.
3. **Every page needs its own metadata.** `src/app/layout.js` sets `alternates.canonical: '/'`,
   the homepage `og:url`, and the homepage JSON-LD for the whole site. Child pages inherit all
   three unless they override them. This is why `/balloon-palace/` and `/thank-you/` currently
   canonicalize to the homepage and are not indexed. Each new page must set its own canonical,
   title, description and Open Graph URL, or Google will treat it as a duplicate of `/`.
4. **Every page has a way to request a rental.** The form (or a clear link to it) belongs on
   every page, so a visitor can convert without returning to the homepage.
5. **Add each page to `src/app/sitemap.js`** and link to it from the homepage. Today the
   sitemap lists only `/`, and the tracker flags pages that are missing from it.
6. **Confirm which component serves `/`** before editing the homepage. `SEO_STRATEGY.md` notes
   the live page differs from the richer draft in `src/app/page.js`.

## Recommended pages, in build order

Tier 1 covers the clearest demand and the highest-value bookings. Tier 2 follows once tier 1 is
live, except the Jersey Shore page (page 7), which has a deadline: it should be indexed by March
or April, before shore season. Tier 3 depends on owner decisions.

### Tier 1

#### 1. Wedding sound system rental - `/wedding-sound-system-rental/`
- **Targets:** "wedding sound system rental nj" (position 43, the best of the event queries).
  Weddings are already the first item in the homepage tagline.
- **Must cover:** what a wedding needs (ceremony audio, wireless mics for vows and toasts, music
  for the reception, DJ hookup if relevant); indoor versus outdoor venues; delivery, setup and
  tuning, plus teardown timing; what the base price includes and what costs extra.
- **Owner facts needed:** the actual wedding setups or packages, the mic options, whether you
  work with DJs or bands, venues you have served (with permission), and any photos.
- **Extras:** a short FAQ of real wedding questions (with matching `FAQPage` JSON-LD, see
  Task 3.1 in `SEO_TICKETS.md`); a `Service` JSON-LD node with `serviceType` for weddings that
  references the existing `#business` entity.
- **Anchor:** the wedding you have already done.
- **Writing prompts** (answer in your own words):
  - Where was the wedding (town, type of venue), roughly how many guests, indoors or outdoors?
  - What did the couple or planner ask for, and what worried them?
  - What did you bring (speakers, subwoofers, mics, mixer), and why that setup for that space?
  - How did the ceremony and the reception differ for sound? Who used the mics, and when?
  - What did setup and teardown look like (arrival time, how long, anything you worked around)?
  - What went well, and what would you do differently next time?
  - Do you have photos, or a quote or review from the couple you can publish?
  - What questions do couples ask you most before booking?

#### 2. Corporate event sound and AV rental - `/corporate-event-sound-rental/`
- **Targets:** "best av rentals for corporate events in nj". Corporate events are also in the
  tagline.
- **Must cover:** presentation and speech audio, wireless and podium mics, background music,
  conferences, product launches and company parties; how setup works around venue schedules;
  invoicing or quotes for businesses, if you offer them.
- **Owner facts needed:** whether you provide anything beyond audio (projectors, screens,
  lighting). "AV" in the query implies video; claim it only if you rent it. Without video, frame
  the page around corporate *sound* and say so plainly.

#### 3. Speaker and microphone rental - `/speaker-and-microphone-rental/`
- **Targets:** the largest query group: "speaker rentals", "rent speakers", "rent a speaker",
  "speakers for rent near me", "subwoofer rental", "rent microphone and speaker", "speaker
  rental nj", and the GBP "speaker microphone rentals nj". Several of these already sit at
  positions 1 to 4 (single impressions, likely local results, but a real foothold).
- **Must cover:** the actual equipment (speaker models such as the Mackie Thump pictured on the
  site, subwoofers, mics, mixers, stands, cables); what size of event each setup suits; whether
  customers can rent equipment without delivery (pickup) or only with full service. Include a
  section on house, backyard, birthday and graduation parties (the smaller setups), since the
  separate party page was folded into this page and the Jersey Shore page.
- **Owner facts needed:** the equipment list and quantities, pickup versus delivery policy, and
  per-item or per-package pricing.

#### 4. Pricing and packages - `/sound-system-rental-pricing/`
- **Targets:** the cost question from the GBP ("how much does it cost to rent a complete sound
  system"), and supports every other page. The homepage already states "starting at $199 per
  night".
- **Must cover:** what $199 per night includes; larger packages; what changes the price
  (event size, distance, extra mics or subwoofers, multi-day events); deposit and booking terms.
- **Why it matters:** cost is one of the most common questions before booking, and answer
  engines tend to cite pages that give a direct price answer.
- **Owner facts needed:** the packages and the price ranges you are willing to publish.

### Tier 2

#### 5. Concert and live event sound - `/concert-sound-system-rental/`
- **Targets:** "concert sound system rental nj" (3 impressions, position 60, the most
  impressions of the event queries).
- **Must cover:** live bands, small concerts, festivals or outdoor shows; the power and
  coverage your systems can handle; whether you provide an engineer or tuning during the show.
- **Owner facts needed:** the largest audience size your systems cover well, whether you staff
  events, and examples. If you do not serve concerts, skip this page.

#### 6. Spanish-language page - `/es/alquiler-de-equipo-de-sonido/`
- **Targets:** "alquiler de bafles" (position 4) and the GBP query "cuanto cuesta rentar equipo
  de sonido completo en newjersey". Two separate channels show Spanish-speaking demand.
- **Must cover:** the same core offer as the homepage and pricing page, written natively in
  Spanish (not machine-translated), including price and how to book.
- **Owner facts needed:** whether you can serve customers in Spanish (calls, messages,
  on-site). If not, the page would attract leads you cannot handle; skip it.
- **Extras:** `lang="es"` on the page, and `hreflang` links between it and the English
  equivalent.

#### 7. Jersey Shore party sound rental - `/jersey-shore-sound-rental/`
- **Targets:** "party speaker rental lbi" from the GBP, and shore-town party searches in
  general. One regional page covers every coastal town; there are no per-town pages. This page
  also absorbs the former "party speaker rental" page, since shore events are mostly parties.
  Backyard, birthday and graduation parties inland can be a section on the speaker rental page
  (page 3).
- **Framing:** the region and the use case ("Jersey Shore", beach and shore-house parties),
  not a single town. Do not claim past events in towns you have not served.
- **Prerequisite:** you are willing to deliver to the Shore. Then add the shore counties
  (Monmouth, Ocean, Atlantic, Cape May, whichever you will actually cover) to `AREA_SERVED` in
  `src/lib/business.js`, to `SEO_STRATEGY.md`, and to the GBP service area, so all three match.
  Counties cover every town without a long list.
- **Must cover:**
  - What makes shore events different: beach houses and rentals, decks and yards, wind, sand and
    salt air, outdoor power, and noise limits at rental houses.
  - How delivery works from North Plainfield: distance, any fee, minimum rental, and summer
    weekend availability.
  - A short "Where we deliver" section naming the shore counties and a handful of well-known
    towns in natural prose (for example Long Beach Island, Point Pleasant, Asbury Park). Name
    only places you will deliver to.
  - Beach and town sound rules: many NJ beaches restrict amplified sound or require permits. Do
    not state a rule you have not verified; say you can advise, or that customers should check
    their town's rules.
- **Anchor:** the job you did in a beach town near LBI, described at its real size.
- **Timing:** shore demand is summer. Publish and get the page indexed by March or April. (The
  May 2026 GA4 spike may be seasonal demand; its source has not been checked.)
- **Expectation:** for "... lbi" searches, Google's map results favor businesses located near
  the searcher, and the GBP is based an hour or more away. This page competes in the regular
  results below the map, where distance matters less.
- **Writing prompts** (answer in your own words):
  - Which beach town was the job in, what kind of place (beach house, deck, yard), and roughly
    how many guests?
  - What did the customer need, and how did they find you?
  - What did you bring, and did anything about the location change your setup (wind, sand,
    power, neighbors)?
  - How did the delivery go: drive time, timing, parking or access, setup and pickup?
  - What would you tell someone planning a shore party about sound?
  - Which shore areas will you deliver to, and on what terms (fee, minimum, weekends)?
  - Do you have photos or a review from that job you can publish?

### Tier 3 (owner decisions first)

#### 8. Town pages - only for places with real bookings
- **Targets:** "sound system rental nj" and town-level searches. The home base is North
  Plainfield; `AREA_SERVED` also lists Westfield, Morristown, Bridgewater, Somerset County and
  Brooklyn.
- **Recommendation:** do not create one page per town yet. Start with the homepage naming the
  home base and a few anchor areas in prose (Task 3.2). Add a town page only when you have
  something specific to say about it: past events, venues, delivery details. Pages that differ
  only by town name are doorway pages (guardrail 2).

## Changes to existing pages

- **Homepage (`/`):** add short sections that summarize and link to each new page, so it
  becomes the hub. Add the FAQ (Task 3.1) and the service-plus-place sentence (Task 3.2). Fix
  the 69-character title, which may be cut off in results.
- **`/thank-you/`:** set `noindex` and keep it out of the sitemap. It is a post-submit page,
  and it is also the conversion count in GA4.
- **`/balloon-palace/`:** decide whether it should rank. It is a partner page also served at
  `balloonpalace.soundofibiza.com`. If it should rank, give it its own canonical; if not, set
  `noindex`. Its current canonical points to the homepage either way.

## Off-site work that supports these pages

- **GBP:** add services matching the new pages (weddings, corporate events, speaker and mic
  rental, parties), and link the most relevant page from each service where the GBP allows.
- **GBP website link:** add UTM parameters (for example `?utm_source=gbp&utm_medium=organic`)
  so GA4 can separate GBP visits from organic search. Today the 57 GBP clicks are mixed into
  "Google organic".
- **Reviews:** ask customers to mention the event type and town ("our wedding in Westfield").
  Reviews that name the service and the place support both the GBP and the pages.

## How to measure

- Add each new page to the AEO/SEO tracker after it is live: re-run `npm run seed` there (the
  sitemap must list it), then `npm run check` and **Refresh all pages**.
- Watch, per page: indexed status (within days), impressions and position per query (weekly,
  over 4 to 8 weeks), clicks, and `/thank-you` views in GA4.
- Expect months, not weeks, to reach page one for NJ queries. Local competitors with many
  reviews are the main obstacle. The first sign of progress is impressions growing and
  position moving from 40 to 70 toward 10 to 20.
- Note the deploy date of each page, so before and after can be compared.

## Owner checklist (facts needed before writing)

- [ ] Wedding setups or packages, mic options, DJ/band compatibility
- [ ] Whether you offer video/projectors/lighting (decides the "AV" wording)
- [ ] Full equipment list and quantities; pickup versus delivery
- [ ] Packages and price ranges to publish; deposit and booking terms
- [ ] Concert capacity, and whether you staff events
- [ ] Whether you can serve customers in Spanish
- [ ] Whether you will deliver to the Jersey Shore, which counties, and on what terms
- [ ] Answers to the writing prompts for the wedding page (page 1) and the Jersey Shore page (page 7)
- [ ] Towns with real past bookings
- [ ] Photos from real events you can publish
- [ ] Permission from past customers to mention their event, photos or reviews
