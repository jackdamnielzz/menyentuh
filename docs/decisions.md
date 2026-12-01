# Decisions

One line per decision, newest at the bottom. What the owner decided is never asked again.

## 1 December 2026: findability (SEO) round

- Owner: "yes, apply everything to the website" (the audit's site improvements). Nothing goes live before he has
  seen it and says yes.
- The phone number is shown in the footer of every page as "Telefoon / WhatsApp: 06 57 76 81 09" (it was already
  public in the WhatsApp links).
- The practice's own street address stays hidden, in text and in markup. Only "Lelystad" is named.
- Albatroslaan 215 (room of Herodicus massage, duo massage only) is always described as not Menyentuh's own
  address and never goes into structured data.
- One page per treatment, named `<treatment>-lelystad.html`. Links and sitemap always use `.html`.
- `over.html` and `beheer-afspraken.html` get no SEO work (the first redirects to `/`, the second is hidden from
  search engines).
- No canonical on `404.html`.
- Opening hours in structured data only if the booking code shows fixed hours; times are never invented.
- No Review/AggregateRating markup for the own testimonials, no llms.txt, no paid listing services.
- Asset version for this round: `?v=20261201` on every page.
- Worktrees live in `.claude/worktrees/` and are kept out of git through `.git/info/exclude`.
