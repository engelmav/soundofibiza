# Ticket: Implement the SEO page plan

## Description
Build the new pages in `docs/seo/PAGE_PLAN.md`, so the site can rank for the queries it already appears for (weddings, corporate, speaker/mic rental, pricing, concerts, Spanish, Jersey Shore) and turn visits into rental requests. Today the site is a single homepage.

Rules for every task:
- Page copy comes from the owner (see the owner checklist in `PAGE_PLAN.md`). Do not invent facts. Tasks marked **Blocked** wait for those facts.
- Every new page sets its own `alternates.canonical`, `title`, `description` and `openGraph.url`, because `src/app/layout.js:10` and `:25` otherwise make it a duplicate of `/`.
- Every new page renders `<RentalForm />` (`import RentalForm from '../RentalForm'`).
- After each task is completed, ask the user to test if the task says **Test: yes**.

Status values: pending | inprogress | completed

---

## Foundation

### 1. Confirm which component serves `/`
- Status: completed
- Files: none (read-only). Checked `https://www.soundofibiza.com/` against `src/app/page.js`.
- Result: the live homepage is the simple page committed in `HEAD` (`src/app/page.js` at `HEAD`, 30 lines: "Premium Sound for Your Event", `RentalForm`, `DailyRandomizer`). The 836-line richer draft in the working tree of `src/app/page.js` is uncommitted and not live (the live HTML has no "Recent Events" section). `SEO_STRATEGY.md` line 15 says the same.
- Impact: tasks 14 and 16 edit the live `HEAD` version of `src/app/page.js`, not the draft. Their line numbers (186-334, 746) refer to the draft and do not apply. Decide first whether to promote the draft to `/` or keep the simple page and add links and FAQ to it.
- Test: no

### 2. Set `noindex` on `/thank-you/`
- Status: completed
- File: `src/app/thank-you/page.js`, lines 1-3
- Change: add `robots: { index: false, follow: false },` inside `metadata` after line 2.
- Test: yes. Run `npm run build && npm start`, open `/thank-you`, confirm `<meta name="robots" content="noindex">` in the source.

### 3. Remove `/balloon-palace/`
- Status: completed
- Files:
  - `src/app/balloon-palace/page.js`: deleted.
  - `public/ballroom-logo.webp`: deleted (only used by that page).
  - `next.config.js`, lines 3-14: removed the `balloonpalace.soundofibiza.com` rewrite.
  - `vercel.json`: replaced the rewrite with a permanent redirect from `balloonpalace.soundofibiza.com` to `https://www.soundofibiza.com/`.
- Test: yes. After deploy, open `/balloon-palace` (expect 404) and `balloonpalace.soundofibiza.com` (expect redirect to www).

---

## Tier 1

### 4. Wedding page — **Blocked** on owner facts and writing prompts (page plan, page 1)
- Status: inprogress
- File (new): `src/app/wedding-sound-system-rental/page.js`
- Change: add `metadata` (title, description, `alternates.canonical: '/wedding-sound-system-rental/'`, `openGraph.url`), an `<h1>`, sections from the plan (ceremony/reception audio, mics, indoor/outdoor, setup and teardown, what the price includes), the owner's real wedding as the anchor, a short FAQ, and `<RentalForm />`.
- Done so far: page structure, metadata and form built. Copy goes in the `COPY` object at the top of the file; empty sections are not rendered. The page is `noindex` until `READY` is set to `true`.
- Remaining: owner fills in `COPY`, then sets `READY = true`.
- Note: the site has no trailing-slash setting, so `/x/` redirects to `/x`. Canonical and `openGraph.url` use `/wedding-sound-system-rental` without the slash. Use the same form for every new page and for the sitemap (task 13).
- Test: yes. Open `/wedding-sound-system-rental`, check the content and that the form submits.

### 5. Wedding page structured data
- Status: pending
- File: `src/app/wedding-sound-system-rental/page.js`
- Change: add a `<script type="application/ld+json">` with a `FAQPage` (matching the visible FAQ) and a `Service` (`serviceType: 'Wedding sound system rental'`, `provider: { '@id': 'https://www.soundofibiza.com/#business' }`).
- Test: yes. Paste the page into Google's Rich Results Test.

### 6. Corporate page — **Blocked** on whether video/projectors/lighting are offered
- Status: pending
- File (new): `src/app/corporate-event-sound-rental/page.js`
- Change: `metadata` with canonical `/corporate-event-sound-rental/`; `<h1>`; sections on speech and podium mics, background music, conferences, launches, venue scheduling, business quotes; `<RentalForm />`. Say "AV" only if video is rented.
- Test: yes.

### 7. Speaker and microphone rental page — **Blocked** on equipment list, pickup policy, pricing
- Status: inprogress
- File (new): `src/app/speaker-and-microphone-rental/page.js`
- Change: `metadata` with canonical `/speaker-and-microphone-rental/`; `<h1>`; equipment list (speakers, subwoofers, mics, mixers, stands), event size per setup, pickup vs delivery, a section for house, backyard, birthday and graduation parties; `<RentalForm />`.
- Done so far: page structure, metadata, form, dev-only stubs, and a "Recent job" entry (birthday party at VIP Events, North Plainfield) with vendor links to The Capture Club and Bash & Bloom by Diana (Instagram). `noindex` until `READY = true`.
- Remaining: full equipment list, pickup policy and pricing; ask both vendors and VIP Events to link back.
- Note: the vendor's email address is not published on the page.
- Test: yes.

### 8. Pricing and packages page — **Blocked** on packages and publishable prices
- Status: pending
- File (new): `src/app/sound-system-rental-pricing/page.js`
- Change: `metadata` with canonical `/sound-system-rental-pricing/`; `<h1>`; what the $120 per night includes, larger packages, price factors, deposit and booking terms; `<RentalForm />`.
- Test: yes.

---

## Tier 2

### 9. Concert page — **Blocked** on owner confirming concerts are served (skip if not)
- Status: pending
- File (new): `src/app/concert-sound-system-rental/page.js`
- Change: `metadata` with canonical `/concert-sound-system-rental/`; `<h1>`; live bands, festivals, coverage and power, engineer or tuning; `<RentalForm />`.
- Test: yes.

### 10. Spanish page — **Blocked** on owner confirming Spanish-language service (skip if not)
- Status: pending
- Files (new): `src/app/es/alquiler-de-equipo-de-sonido/page.js`
- Change: `metadata` with canonical `/es/alquiler-de-equipo-de-sonido/` and `alternates.languages: { en: '/', es: '/es/alquiler-de-equipo-de-sonido/' }`; native Spanish copy covering the offer, price and how to book; `<RentalForm />`. `lang="es"` goes on a wrapping `<div lang="es">`, because the root `<html lang="en">` is at `src/app/layout.js:46`.
- Test: yes. Check the `hreflang` link tags in the page source.

### 11. Add shore counties to the service area — **Blocked** on owner confirming Shore delivery and counties
- Status: pending
- Files:
  - `src/lib/business.js`, after line 73 (`Brooklyn, NY` entry): add `{ '@type': 'AdministrativeArea', name: '<County>, NJ' },` for each confirmed county (Monmouth, Ocean, Atlantic, Cape May).
  - `SEO_STRATEGY.md`: add the same counties to the service-area section.
  - Google Business Profile service area (off-repo): same counties.
- Test: yes. View homepage source and confirm `areaServed` lists the counties.

### 12. Jersey Shore page — **Blocked** on task 11 and writing prompts (page plan, page 7). Deadline: indexed by March or April.
- Status: pending
- File (new): `src/app/jersey-shore-sound-rental/page.js`
- Change: `metadata` with canonical `/jersey-shore-sound-rental/`; `<h1>`; what differs at shore events (wind, sand, power, noise limits), delivery from North Plainfield (distance, fee, minimum, weekends), "Where we deliver" in prose, a note to check town sound rules, the owner's LBI-area job as the anchor; `<RentalForm />`.
- Test: yes.

---

## Site-wide changes

### 13. Add new pages to the sitemap
- Status: pending
- File: `src/app/sitemap.js`, after line 9
- Change: for each page that is live, add `{ url: `${SITE_ORIGIN}/<slug>/`, changeFrequency: 'monthly', priority: 0.8 },`. Do not add `/thank-you/`.
- Test: yes. Open `/sitemap.xml` and confirm each URL.

### 14. Link new pages from the homepage
- Status: pending
- File: `src/app/page.js` (or the live source from task 1), services section at lines 186-334
- Change: add one short summary and `<a href="/<slug>/">` per live page.
- Test: yes. Click each link from `/`.

### 15. Shorten the homepage title
- Status: pending
- File: `src/app/layout.js`, lines 7, 23 and 35
- Change: replace the 69-character title `Sound of Ibiza — Professional Audio Rentals, Setup, Delivery & Tuning` with one of 60 characters or fewer, in all three places.
- Test: yes. Check `<title>`, `og:title` and `twitter:title` in the page source.

### 16. Homepage FAQ and service-plus-place sentence
- Status: pending
- File: `src/app/page.js` (or the live source), new section before the footer at line 746; JSON-LD `FAQPage` in the same file
- Change: add the FAQ (`SEO_TICKETS.md` Task 3.1) and the sentence naming the service and home base (Task 3.2).
- Test: yes.

---

## Off-site and measurement

### 17. Google Business Profile updates
- Status: pending
- Files: none (GBP dashboard)
- Change: add services matching the live pages and link each to its page; add `?utm_source=gbp&utm_medium=organic` to the website link.
- Test: no

### 18. Track the new pages
- Status: pending
- Files: none in this repo (AEO/SEO tracker)
- Change: after each page is live, run `npm run seed`, `npm run check`, then **Refresh all pages** in the tracker. Record the deploy date of each page.
- Test: no
