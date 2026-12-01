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
- Owner said yes (1 December 2026) to all three: the round goes live (pushed, live pages checked); the FAQ
  sentence "het precieze adres krijg je van mij als je een afspraak maakt" is true and stays; the lead may use
  his Chrome with his Google account to register the site at Google Search Console and Bing Webmaster Tools.
- Changed the same day: the owner does the registration at Google and Bing HIMSELF, with word-for-word guidance
  from the lead; no use of his Chrome. He pastes Google's HTML tag in the chat, the lead puts it in `index.html`
  and pushes, then he clicks verify. Bing afterwards through "import from Google Search Console".
- The line "maandagavond, vanaf 20:00" stays on the duo page (he was told and did not object).
- The spacing of the "Lees meer over …" links on `behandelingen.html` is fixed in the next round that touches
  the CSS, not on its own (a CSS change needs a new `?v=` on all 15 pages).
- Worktrees live in `.claude/worktrees/` and are kept out of git through `.git/info/exclude`.
