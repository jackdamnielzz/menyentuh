# HANDOFF (1 December 2026)

## Goal
Make www.menyentuh.nl (massage practice of Quirina Maas, Lelystad; the owner's wife) findable in Google, on the
Google map and in AI assistants.

## Done this session
- Full audit (code, live site, competition, Google/AI vendor rules) reported to the owner. No code was changed.
- WhatsApp summary for his wife written and handed over.
- Confirmed by the owner's screenshot: a Google Business Profile EXISTS (name Menyentuh, "Massage therapist",
  address hidden, service area around Lelystad, 1 review, website set, phone number missing).

## In progress
The owner said "yes, apply everything to the website". Planning had just started; no worktree, no builder, no
edit exists yet.

## Next steps
1. Create three hand-made worktrees and start three Opus builders that share no file:
   - A1: `index.html`, `behandelingen.html`, `contact.html`: h1 and first paragraph with "massage" + "Lelystad",
     titles with place name, canonical + og:url, JSON-LD on index (telephone, openingHours, areaServed, founder,
     duo massage and massage at home in the offer list, correct price range, drop wa.me from sameAs), more FAQ
     questions on contact (where, at home, duo price) in text and FAQPage markup, links from each treatment card
     to its new page.
   - A2: `tarieven.html`, `reviews.html`, `afspraak.html`, `privacy.html`, `404.html`: titles with place name, h1
     with keyword, canonical + og:url.
   - B: NEW files only, one page per treatment (`zwangerschapsmassage-lelystad.html`,
     `hoofdpijnmassage-lelystad.html`, `ontspanningsmassage-lelystad.html`, `massage-aan-huis-lelystad.html`,
     `duomassage-lelystad.html`), 300+ words each, plus `sitemap.xml` (new URLs, fresh lastmod) and appended CSS.
   - Same footer on every page, given word for word in each brief: add "Lelystad" and the visible phone number
     (already public in the wa.me links). Same `?v=` value on every page.
2. Merge, read the diff, screenshot desktop + mobile, show the owner. NOTHING goes live before he says yes.
3. After his yes: push, then register the site in Google Search Console and Bing Webmaster Tools (URL-prefix
   property with a meta tag in the site; Bing can import from Search Console), submit the sitemap.
4. Later: free listings elsewhere (e.g. VisitFlevoland). Create `docs/decisions.md` and `docs/lessons.md`.

## Open questions for the user
- May the lead use his Chrome with his Google account to register the site at Google and Bing? (asked twice, not
  answered yet; the Chrome extension was not connected.)

## Watch out
- New page copy may use only facts already on the site; no health claims, no invented details about the practice.
- The practice address stays hidden. Albatroslaan 215 on `behandelingen.html:152` is another practice's room
  (Herodicus), used for the duo massage only; make that clear so Google does not take it as the business address.
- Do not add Review/AggregateRating markup for the 18 own testimonials (not eligible). Skip llms.txt (no vendor
  uses it). Do not propose Fresha/Treatwell (paid).
- `/behandelingen` without `.html` gives 404 on the live site; all links and the sitemap use `.html`, keep that.
- Lesson: a web search tool is not Google. It reported "no business profile" while one exists; check Maps in the
  real browser before stating that something is absent.
- `output/email-preview.html` is untracked and was there before this session; left alone.
- Unused large files in `assets/` (two PNGs of 2.3 MB and 1.7 MB, two JPGs) could be removed; deletion needs
  his yes.
