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

## 1 December 2026: research round (four online researchers) and what follows from it

- Aim: "<treatment> Lelystad" on the site, never the bare word "massage". Bare and "in de buurt" searches are
  decided by the searcher's position and the Google Business Profile (Google help answer 7091), not page text.
- No page per nearby town (Google spam policy: doorway pages). One honest "werkgebied" text naming the places
  Quirina really travels to; waits for the owner's answer on which places.
- For AI assistants nothing special is built: Google states no extra requirements for AI Overviews / AI Mode;
  llms.txt stays ruled out (no vendor uses it, re-checked); no crawler is blocked and that stays so.
- Biggest gains are outside the site, in the owner's hands: more Google reviews (1 now, 18 testimonials on the
  site; asking real clients is allowed, rewards and selecting only happy clients are not), a complete Google
  Business Profile (phone, services, service areas, booking link, own photos), Bing Places and Apple Business
  Connect. No long lists of directories.
- FAQPage markup no longer gives a Google rich result (since 7 May 2026); the existing block on contact stays,
  no new FAQPage markup is added. New FAQ sections are plain text.
- Technical round (built by three builders, branch names tech-pages, tech-landing, tech-assets): raster favicon
  + ico, WebSite JSON-LD and one business @id, shorter home title, font preload, sitemap without changefreq and
  priority, redirects from addresses without `.html` (NOT `cleanUrls`), spacing of the "Lees meer" links, short
  plain FAQ on each landing page. Asset version `?v=20261202`. Goes live only after the owner's yes.
- Not done on purpose: opening hours markup (no fixed hours), street address or geo, hero image srcset (small
  gain), photos on the landing pages (needs own photos from the owner), IndexNow (small gain for a 12-page site;
  revisit if Bing stays slow).
- Topics that need Quirina's own answers before they can go on the site: cadeaubon, travel costs for home
  visits, from how many weeks a pregnancy massage, insurance, what is needed at home.
- Owner said yes (1 December 2026): the technical round goes live once merged and checked; and he wants
  step-by-step guidance for the Google Business Profile, Bing Places and Apple Maps (he does it himself).
- Access to search data (owner's wish, 1 December 2026): the lead may fetch Search Console and Bing statistics
  when he asks. Built by borrowing from his MaasISO project: scripts `scripts/gsc.mts` and `scripts/bing.mts`,
  run with `node --env-file=D:/Programmeren/MaasISO/maasiso/.env.local`; no secret is copied into this project.
  The same Google robot account (maasiso-bot, a service account) is used; the owner adds it as a user with full
  rights to the menyentuh property in Search Console. The Bing key covers every site in his Bing account.
  Write commands need an explicit `--ja`.
- Which nearby places Quirina travels to: the owner asks her by WhatsApp; the "werkgebied" text waits for that.
- Worktrees live in `.claude/worktrees/` and are kept out of git through `.git/info/exclude`.
