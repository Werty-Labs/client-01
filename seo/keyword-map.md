# Tarragon Leisure — Keyword Map

**Prepared:** 8 December 2026
**Built from:** page metadata in `src/app`, blog frontmatter in `src/content/blog`, tour and destination data in `src/lib/site-data.ts`, and the three UK keyword exports in `seo/` (5,970 keywords, July 2026).

> **Google Search Console added 8 Dec 2026** (§0, covering 9 Sep – 7 Dec 2026). The connector failed earlier because this network's IPv6 route to Google's APIs is broken; with the VPN on, it works. Sections 1–5 show what each page is *meant* to rank for. §0 shows what it *does* rank for. Prioritised tickets are in `seo-fix-plan.md`.

---

## 0. Real searches from Search Console (9 Sep – 7 Dec 2026)

**Site totals:** 92 clicks, 20,388 impressions, average position 20.3.

**By target country:**

| Country | Impressions | Clicks | Avg position |
|---|---|---|---|
| UK | 5,546 | 11 | 28.5 |
| India | 1,523 | 6 | 22.7 |
| Germany | 328 | 2 | 10.2 |

Sri Lanka itself sent the most clicks: 38.

| Page | Top real searches (impressions, avg position) | What this means |
|---|---|---|
| /blog/is-sri-lanka-safe-to-travel | is sri lanka safe to visit (3,387, 8.6); is it safe to travel to sri lanka 2026 (125, 6.1) | 3,344 of the 3,387 came from a desktop-only burst, 27 Oct – 11 Nov. Real demand is much smaller |
| /blog/sri-lanka-travel-insurance | travel insurance for sri lanka (410, 60.2); sri lanka travel insurance (409, 59.5); travel insurance sri lanka (398, 59.8) | Shows up for the main searches but ranks around page 6. Retarget (T-1) |
| /blog/sri-lanka-visa-eta-guide | sri lanka eta (303, 8.9); eta sri lanka (220, 9.4); sri lanka visa for uk citizens (125, 17.2) | Near page 1. Add a UK citizens section (T-2) |
| /blog/sri-lanka-weather-guide + old /blog/best-time-to-visit-sri-lanka | best time to visit sri lanka (old URL 414 at 28.6; weather guide 157 at 42.4) | Merge via 308 under way; the old URL's impressions are falling |
| /blog/sigiriya-rock-fortress-guide | when is best time to visit sigiriya sri lanka (43, 11.6); sigiriya ticket price 2026 (14, 3.2) | Also gets brand typo searches ("taragon climb", 58) |
| /blog/arugam-bay-surfing-guide | arugam bay surf (109, 28.1); arugam bay surf spots (73, 24.3); arugam bay (65, 17.8) | Page 2–3 |
| /blog/sri-lanka-family-travel | sri lanka with teens (231, 65.7); sri lanka family holiday (163, 75.0) | Very weak. Investigate (T-10) |
| /blog/sri-lanka-honeymoon-itinerary | sri lanka honeymoon (160, 20.0); sri lanka honeymoon packages (43, 21.8) | Page 2. Buying searches with no honeymoon tour page |
| /blog/2-week-sri-lanka-itinerary | sri lanka 2-week itinerary (90, 35.5); 2 weeks in sri lanka (34, 16.6) | Page 2–4 |
| /blog/sri-lanka-maldives-holiday | sri lanka and maldives holiday (43, 19.9); best time to visit sri lanka and maldives (26, 8.7) | Page 1–2 |
| /blog/colombo-travel-guide | colombo guide (77, 33.0); colombo travel (25, 21.0) | Page 2–4 |
| /tours | tour arago (91, 7.2); bespoke sri lanka tours (1, 91) | **No useful searches.** Thin page (T-6) |
| / (home) | Mostly brand searches: 33 clicks from 192 impressions, position 5.3 | Fine |
| Destination and tour pages | 1–87 impressions each | Barely visible yet |

**Pages competing for the same search** (checked on searches with at least 50 impressions where two pages each take at least 20%):
- "Best time to visit" searches split between the old URL and the weather guide. Already being fixed by the 308 redirect.
- "arugam bay": blog 66% vs destination page 34%.
- "when is best time to visit sigiriya sri lanka": blog 75% vs destination page 25%.

Nothing else passes the check. This settles §3 below: the overlap is real but small, so the destination title change is low urgency (T-7).

**Close to page 1** (position 8–20, at least 100 impressions):
- is sri lanka safe to visit (mostly the burst)
- sri lanka eta
- eta sri lanka
- sri lanka honeymoon
- sri lanka visa for uk citizens

The CTR comparison couldn't flag anything: only 3 searches had 200+ impressions in one position band, and all three had 0 clicks.

**Column key:**
- **Vol** = UK monthly searches. **KD** = keyword difficulty (0–100).
- "—" means the keyword is not in the UK exports. Look it up in OpenSEO or Keyword Planner.

---

## 1. Core pages

| URL | Main keyword (recommended) | Supporting keywords | Vol / KD | Intent | Notes |
|---|---|---|---|---|---|
| `/` | luxury sri lanka tours | tailor-made sri lanka holidays, bespoke sri lanka tours, sri lanka tours (20 / KD10) | — | Buying | Title already fits: "Luxury Sri Lanka Tours & Tailor-Made Holidays" |
| `/tours` | sri lanka tour packages | private sri lanka tours, sri lanka holiday packages | — | Buying | The meta description promises "Sri Lanka–Maldives combination holidays", but **no Maldives tour exists** (features-to-add.md, Feature 2). Build it or remove the claim |
| `/destinations` | where to visit in sri lanka | where to visit sri lanka (590 / 18), sri lanka places to visit (320 / 12), where to travel in sri lanka (590 / 17) | **590 / 12** | Research | Title already targets this. **The map cluster below also belongs here, but the map isn't built yet** (Feature 1) |
| `/destinations` (once map built) | sri lanka travel map | tour map of sri lanka, travel map sri lanka, sri lanka tour map | **590 / 5** ×6 variants | Research | The easiest win in the whole dataset |
| `/transfers` | private transfer mirissa | Mirissa to Colombo / Ella / Yala / Kandy transfer (already in the page's keywords) | — | Buying | Well targeted. Check volumes, since these are hyper-local |
| `/blog` | sri lanka travel guide | sri lanka travel guides, travel guide sri lanka | 390 / 25–38 | Research | The title says "Travel Blog". Consider "Sri Lanka Travel Guide & Blog" |
| `/about`, `/contact` | Brand name (tarragon leisure) | — | — | Brand | No change needed |

`siteConfig.keywords` ([site-config.ts:17](../src/lib/site-config.ts)) outputs a meta keywords tag. Google ignores it. It's harmless, but it isn't SEO.

---

## 2. Blog posts (17)

All 17 posts already have `primaryKeyword` and `secondaryKeywords` set (the note in seo-plan.md §1 is out of date). No keyword is used as a target on more than one post.

| Post | Main keyword | Vol / KD | Target audience |
|---|---|---|---|
| sri-lanka-weather-guide | best time to visit sri lanka | **6,600 / 59** | All. Hard for a new site; aim for AI Overview citations. Add the variant "best time to visit sri lanka weather" (**390 / 16**) as a supporting keyword |
| is-sri-lanka-safe-to-travel | is it safe to travel to sri lanka | **590 / 36** | All. The "sri lanka safe to travel" variants (320–360 / 36) also map here |
| sri-lanka-maldives-holiday | 2 weeks sri lanka and maldives | — | UK. Its supporting keyword "sri lanka and maldives tour package" (**480 / 5**, $1.55) is a *buying* query and should move to a Maldives tour page once built (see §3) |
| sri-lanka-travel-insurance | is travel insurance mandatory for sri lanka | 10 / 0 | UK. **Swap main and supporting keywords:** "sri lanka travel insurance" is 480 / 19, and "travel insurance sri lanka" is **480 / 8** |
| sri-lanka-visa-eta-guide | eta sri lanka | — | UK, Germany. Add "travelling to sri lanka from uk" (**390 / KD 0**) |
| 2-week-sri-lanka-itinerary | 2 week Sri Lanka itinerary | — | All |
| sri-lanka-honeymoon-itinerary | honeymoon in sri lanka | — | UK, India. "honeymoon packages sri lanka" is a buying query with no matching tour page |
| sri-lanka-family-travel | Sri Lanka family holiday | — | UK |
| cultural-triangle-sri-lanka | cultural triangle Sri Lanka | — | All |
| sigiriya-rock-fortress-guide | sigiriya rock | — | All |
| ella-sri-lanka-travel-guide | Ella Sri Lanka | — | All |
| kandy-ella-train-ride | Kandy to Ella train | — | All |
| galle-fort-guide | Galle Fort things to do | — | All |
| colombo-travel-guide | colombo sri lanka things to do | — | All |
| yala-national-park-safari-guide | yala national park safari | — | All |
| whale-watching-mirissa | whale watching Mirissa | — | All |
| arugam-bay-surfing-guide | Arugam Bay surfing | — | All |

**14 of the 17 main keywords have no volume data.** The UK exports only cover three seed topics (sri lanka tours / travel / visit). This is the best first use of OpenSEO: about 100 lookups ≈ $5.

---

## 3. Overlaps: pages competing for the same search

Destination pages use the title template `"{Name}, Sri Lanka: Things to Do & Best Time"` ([destinations/[slug]/page.tsx:58](../src/app/destinations/[slug]/page.tsx)). Tour pages use `"{Tour} — {Location} Sri Lanka Tour"`. This puts them head to head with the blog posts:

| Place | Pages competing | Risk |
|---|---|---|
| Ella | blog "Ella Sri Lanka / things to do in Ella" ↔ `/destinations/ella` "Things to Do" | **High**: same query |
| Colombo | blog "colombo sri lanka things to do" ↔ `/destinations/colombo` | **High** |
| Galle | blog "Galle Fort things to do" ↔ `/destinations/galle` | High |
| Yala | blog "yala national park safari" ↔ `/destinations/yala` ↔ tour `yala-wildlife-safari` | High: three pages |
| Arugam Bay | blog "things to do Arugam Bay" ↔ `/destinations/arugam-bay` ↔ tour `arugam-bay-the-surfing-paradise` | Medium |
| Sigiriya | blog "best time to visit sigiriya" ↔ `/destinations/sigiriya` "Best Time" ↔ tour `sigiriya-rock-fortress-discovery` | Medium |
| Kandy, Mirissa, Nuwara Eliya, Trincomalee, Anuradhapura, Polonnaruwa | destination page only (whale blog targets a different query) | None |

**Suggested split:**
- **Blog posts** keep the research queries ("things to do", tickets, hikes, best time).
- **Destination pages** become short hubs aimed at visiting with a guide, e.g. "Ella, Sri Lanka: Travel Guide & Private Tours". Each should link prominently to its blog post and tours.
- **Tour pages** take the buying queries ("yala safari tour", "sigiriya tour package", "private hill country tour").

**GSC verdict (8 Dec 2026):** the blog posts already win every overlapping search, and only Arugam Bay and Sigiriya pass the overlap check. Change the destination template anyway, but as low-urgency work (ticket T-7).

---

## 4. Gaps: UK searches with no page

| Keyword cluster | Vol / KD | Suggested page |
|---|---|---|
| sri lanka travel map, tour map of sri lanka (+5 variants) | **590 / 5** | Map section on `/destinations` (Feature 1) |
| sri lanka and maldives tour package | **480 / 5**, $1.55 | New tour: `/tours/sri-lanka-maldives` (Feature 2) |
| travelling to sri lanka from uk / travel to sri lanka from uk | **390 / 0–25** | New post: "Travelling to Sri Lanka from the UK: flights, ETA, money, plugs" |
| sri lanka travel vaccinations (15+ variants) | 390 / 29–30 | New post: "Sri Lanka Vaccinations & Health Guide". Cite NHS Fit for Travel |
| sri lanka travel guide / travel guides sri lanka | 390 / 25–38 | `/blog` title, or a pillar "Sri Lanka Travel Guide" page |
| sri lanka why visit | 360 / 13 | Section on `/` or `/destinations` |
| visit sri lanka | 660 / 21 | `/` or `/destinations` (dominated by the tourism board; low priority) |
| group tours sri lanka (×6) | 320 / 11–12 | **Skip.** Wrong product for a tailor-made operator |
| intrepid travel sri lanka, england tour of sri lanka 2026 | — | **Skip.** One is a competitor's brand, the other is cricket |

**Germany and India:** no page on the site targets either market today. The site is English-only and there's no keyword data for these countries yet.

---

## 5. OpenSEO lookup list (first month, about $10 Base plan)

1. **Volumes for current targets (UK):** the 14 main keywords with no data in §2, plus their supporting keywords (about 100 keywords).
2. **Core page buying keywords (UK):** luxury sri lanka tours, tailor-made sri lanka holidays, sri lanka tour packages, private driver sri lanka, sri lanka chauffeur tour, sri lanka private tour, sri lanka honeymoon package, yala safari tour, sigiriya tour package.
3. **India seeds:** sri lanka tour package from india, sri lanka honeymoon package from india, ramayana trail sri lanka, sri lanka trip from india cost, luxury sri lanka trip.
4. **Germany seeds (German):** Sri Lanka Rundreise, Sri Lanka Rundreise mit Fahrer, Sri Lanka Reise individuell, Sri Lanka Flitterwochen, beste Reisezeit Sri Lanka, Sri Lanka Rundreise und Malediven.
5. **Competitor check:** which keywords the top Sri Lanka tailor-made operators rank for that you don't.

---

## 6. Next actions (in order)

1. **Fix the GSC connector**, then pull real queries per page and settle §3.
2. Build the travel map on `/destinations` (590 / KD5 cluster).
3. Build the Sri Lanka + Maldives tour page, or remove the claim from the `/tours` description.
4. Swap the travel insurance post's main keyword to "sri lanka travel insurance".
5. Change the destination page title template to stop overlapping with the blog posts.
6. Write two new posts: "Travelling to Sri Lanka from the UK" (KD 0) and the vaccinations guide.
7. Run the OpenSEO lookups in §5, then plan the India and Germany content.
