# Tarragon Leisure — SEO Fix Plan

**Prepared:** 8 December 2026
**Goal:** organic traffic and enquiries from the UK, Germany and India, on a $100/month budget. Team is one developer and one content writer.
**Tickets:** 0 critical, 5 quick wins, 8 planned.

**Status (8 Dec 2026):** T-1 to T-9 are built in local files and pass `npm run build`. Not deployed.
- T-6 covers the Maldives tour, the `/tours` intro and the `/destinations` heading. Fuller `/tours` copy with prices is still open.
- **New, open:** the Kandy to Ella train is not running end to end, but the "Explore the Cold Country" tour, the train post, the weather guide, the Maldives post and the Ella local tip still describe it.
- T-10 to T-13 are not started.

**Evidence this plan is built on:**
- Google Search Console, `sc-domain:tarragonleisure.com`, 9 Sep – 7 Dec 2026: 92 clicks from 20,388 impressions, average position 20.3.
- A code review of `client-01`.
- A live check of 10 sample pages on 8 Dec 2026.
- A deep audit of the safety post.

**No critical tickets.** Nothing blocks indexing:
- All 10 sampled pages return 200 with `index, follow` and a canonical pointing to themselves.
- robots.txt only blocks `/api/` and `/admin/`.
- The sitemap lists all 42 pages.
- Old URLs redirect permanently (308), and a missing page returns a real 404.

---

## Quick wins

### T-1 · Retarget the travel insurance post at the searches it already shows up for
- **Where:** `/blog/sri-lanka-travel-insurance` (`src/content/blog/sri-lanka-travel-insurance.mdx`)
- **What:** The page appears for the main insurance searches but ranks far down. Its title, heading and `primaryKeyword` aim at "is travel insurance mandatory", which gets fewer searches:

  | Search | Impressions | Avg position |
  |---|---|---|
  | travel insurance for sri lanka | 410 | 60.2 |
  | sri lanka travel insurance | 409 | 59.5 |
  | travel insurance sri lanka | 398 | 59.8 |
  | sri lanka travel insurance requirements | 181 | 52.8 |
  | best travel insurance for sri lanka | 156 | 60.0 |
  | is travel insurance mandatory for sri lanka (current target) | 133 | 32.0 |

  UK data puts "sri lanka travel insurance" at 480 searches a month, difficulty 19. Change the title and main heading to lead with "Sri Lanka Travel Insurance", keep "is it mandatory?" as the opening answer, and add a short "requirements" section.
- **Who:** Content writer
- **Effort:** Not estimated (copy changes only)
- **Done when:** the live `<title>` and `<h1>` start with "Sri Lanka Travel Insurance"; frontmatter has `primaryKeyword: "sri lanka travel insurance"` and a new `updatedAt`; an editor confirms every claim still matches GOV.UK advice.
- **Check after release:** view the page source to confirm the new title. Then watch the position of the five searches above in Search Console for at least four weeks. That's an observation, not a promised result.

### T-2 · Add a "Sri Lanka visa for UK citizens" section to the ETA post
- **Where:** `/blog/sri-lanka-visa-eta-guide`
- **What:** Searches already landing near page 1:

  | Search | Impressions | Avg position |
  |---|---|---|
  | sri lanka eta | 303 | 8.9 |
  | eta sri lanka | 220 | 9.4 |
  | sri lanka visa for uk citizens | 125 | 17.2 |
  | sri lanka visa for british citizens | 68 | 17.1 |
  | sri lanka visa uk | 61 | 8.2 |

  The UK-citizen searches have no section that answers them directly. Add a section headed "Sri Lanka Visa for UK Citizens (British Passport)" with a two-sentence answer, and a matching FAQ entry.
- **Who:** Content writer
- **Effort:** Not estimated
- **Done when:** the section and FAQ entry are live, the FAQ schema includes the new question, and `updatedAt` is bumped.
- **Check after release:** run the page through Google's Rich Results Test to confirm the FAQ schema parses. (FAQ rich results no longer show in Google, so this is only a validity check.)

### T-3 · Refresh the safety post and match its title to the "visit" wording
- **Where:** `/blog/is-sri-lanka-safe-to-travel`
- **What:**
  - **The zero clicks are not a page problem.** Of the 3,387 impressions for "is sri lanka safe to visit", 3,344 (98.7%) fell in a 16-day burst from 27 Oct to 11 Nov, almost all on desktop (only 1 mobile impression), at a steady position of about 8.6. Outside that burst the search got 43 impressions in 74 days. Automated rank checking is a possible cause, but that's unconfirmed. **Don't treat 3,387 as normal demand.**
  - **What is worth fixing:**
    - The post was published 17 Aug 2026 and never updated; the Article schema's `dateModified` is still 2026-08-17. Safety is a topic where freshness matters.
    - The title says "travel" while the main search says "visit".
    - The page gives no official advice source, such as GOV.UK travel advice.
  - **Title and description options:**
    1. **Recommended.** *Is Sri Lanka Safe to Visit in 2026? A Local's Honest Answer.* Description: "Yes, for most travellers. Our Matara team covers crime, solo female travel, health, transport and wildlife, with the official UK travel advice to check before you go."
    2. *Is Sri Lanka Safe to Visit? 2026 Safety Guide from Local Experts.* Description: "What to know about crime, women travelling alone, health, roads and natural hazards in Sri Lanka, from a travel team based in Matara."
    3. *Sri Lanka Safety 2026: Is It Safe to Travel Right Now?* Description: "A local's view on politics, crime, solo female travel, health and transport, and when to check official advice before booking."

    Whichever you pick, change the `<h1>` to match.
- **Who:** Content writer
- **Effort:** Not estimated
- **Done when:** the title and H1 match the chosen option; `updatedAt` is today's date; a cited link to GOV.UK travel advice for Sri Lanka is in the body; an editor confirms the "Short Version" answer is still accurate.
- **Check after release:** `dateModified` in the Article schema shows the new date.

### T-4 · Fix the dead footer link
- **Where:** `src/components/site/footer.tsx:110`. Code: `<a href="#" target="_blank" rel="noopener noreferrer" ...>Werty</a>`
- **What:** The link goes nowhere. Point it to Werty's site, or change it to plain text.
- **Who:** Developer
- **Effort:** Minutes
- **Done when:** no `href="#"` appears in the live footer.
- **Check after release:** view the source of any page.

### T-5 · Remove or fulfil the Maldives promise on /tours
- **Where:** `src/app/tours/page.tsx:15`. The description reads: "…honeymoon itineraries, and Sri Lanka–Maldives combination holidays."
- **What:** There is no Maldives tour, so the description promises a product the page doesn't list. As a quick fix, remove the phrase. T-6 covers building the real tour.
- **Who:** Developer
- **Effort:** Minutes
- **Done when:** the live meta description matches what `/tours` actually lists.

---

## Planned (in order of business value)

### T-6 · Build up the commercial pages that should bring enquiries
- **Where:** `/tours`, `/tours/*`, `/destinations/*`
- **What:** The pages that sell trips get almost no searches that aren't for your brand name:
  - `/tours` has 175 words of text. Its 92 impressions came almost entirely from "tour arago" (91), an unrelated search. "bespoke sri lanka tours" had 1 impression at position 91.
  - Tour pages have about 263 words each, destination pages about 200.
  - The `/destinations` main heading is "Travel Without Limits", which doesn't say what the page is about.

  Start with a **Sri Lanka + Maldives tour page** (480 UK searches a month, difficulty 5). Then expand `/tours` with what each trip includes, sample prices, and who it suits.
- **Who:** Content writer (copy), developer (new tour entry in `src/lib/site-data.ts`)
- **Effort:** Unknown until the tour content exists.
- **Done when:** `/tours/sri-lanka-maldives` (or a similar URL) returns 200, is in the sitemap and is linked from `/tours` and the Maldives blog post; the `/destinations` H1 names Sri Lanka destinations.

### T-7 · Change the destination page title template (low urgency, now backed by data)
- **Where:** `src/app/destinations/[slug]/page.tsx:58`. Code: `` title: `${destination.name}, Sri Lanka: Things to Do & Best Time` ``
- **What:** Search Console shows the overlap with blog posts is small so far. Only two searches pass the overlap check (at least 50 impressions, with two pages each taking at least 20%):

  | Search | Total | Blog post | Destination page |
  |---|---|---|---|
  | arugam bay | 98 | 66%, position 17.8 | 34%, position 36.2 |
  | when is best time to visit sigiriya sri lanka | 57 | 75%, position 11.6 | 25%, position 9.6 |

  The Ella, Colombo and Galle destination pages had only 2–10 impressions each, and the blog posts already win. Change the template to `"{Name}, Sri Lanka: Travel Guide & Private Tours"` and add a prominent link from each destination page to its blog guide, so future growth doesn't split.
- **Who:** Developer
- **Effort:** Under an hour for the template
- **Done when:** the live destination titles use the new pattern, and each destination page with a matching guide links to it.

### T-8 · Add a Sri Lanka travel map to /destinations
- **What:** Targets the travel map searches (590 UK searches a month each across six variants, difficulty 5). Tracked as Feature 1 in `features-to-add.md`.
- **Who:** Developer, plus a designer if available
- **Done when:** a "Sri Lanka Travel Map & Route Planner" section with crawlable place names is in the server HTML of `/destinations`.

### T-9 · Write two new UK-focused posts
- **What:**
  - "Travelling to Sri Lanka from the UK" (390 searches a month, difficulty 0)
  - "Sri Lanka Vaccinations & Health Guide" (390 searches a month across 15+ variants, difficulty about 30). Cite NHS Fit for Travel.
- **Who:** Content writer
- **Done when:** both posts are live, in the sitemap, and linked from the ETA and insurance posts.

### T-10 · Investigate: why does the family post rank so low?
- **Question:** "sri lanka with teens" (231 impressions, position 65.7) and "sri lanka family holiday" (163, position 75.0) rank far down. What do the top-ranking pages cover that this one doesn't?
- **Who:** Content writer
- **Output:** a short list of missing sections, or a recommendation to merge the post into the 2-week itinerary.

### T-11 · Investigate: Germany and India content
- **Evidence:**

  | Country | Impressions | Clicks | Avg position |
  |---|---|---|---|
  | UK | 5,546 | 11 | 28.5 |
  | India | 1,523 | 6 | 22.7 |
  | Germany | 328 | 2 | 10.2 |

  No page targets India or Germany.
- **Question:** which India and German-language searches are worth a page? Use the OpenSEO lookup list in `keyword-map.md` §5.
- **Who:** Content writer
- **Output:** 3–5 page ideas per market, each with search volume.

### T-12 · Make sitemap dates reflect real changes
- **Where:** `src/app/sitemap.ts:14`. Code: `const lastModified = new Date("2026-10-05");`
- **What:** All static, tour and destination pages share one hard-coded date. Either bump it whenever those pages change, or add an `updatedAt` per tour and destination in the site data. Low impact: Google only uses these dates when they're consistently accurate.
- **Who:** Developer

### T-13 · Investigate: two-step redirect for http without www
- **Evidence:** `http://tarragonleisure.com/blog` → 308 to `https://tarragonleisure.com/blog` → 308 to `https://www.tarragonleisure.com/blog`.
- **Question:** can the hosting domain settings send it straight to `https://www.`? This is hosting configuration, not code.
- **Who:** Developer
- **Done when:** a single 308 to the final `https://www.` URL.

---

## What not to do now
- **Don't undo the "best time to visit" merge.** The old URL already redirects to the weather guide. Its daily impressions fell from 54–80 (15–22 Nov) to 4–13 (24 Nov – 7 Dec) as Google moved over. Don't create another "best time" page.
- **Don't plan around 3,387 impressions on the safety search.** Almost all of them came from a single 16-day desktop burst.
- **Don't expect big gains from the destination title change (T-7) alone.** The thin commercial pages (T-6) matter more.
