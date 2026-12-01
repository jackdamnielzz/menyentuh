# HANDOFF (1 December 2026)

## Goal
Make www.menyentuh.nl (massage practice of Quirina Maas, Lelystad; the owner's wife) findable in Google, on the
Google map and in AI assistants.

## Done
- Audit reported; WhatsApp summary for his wife handed over. A Google Business Profile exists (phone number
  missing there).
- Findability round built by three builders and merged into local `main` (NOT pushed, nothing is live):
  titles/h1 with "massage" + "Lelystad", canonical + og:url, footer with Lelystad and phone on every page,
  JSON-LD on index (telephone, areaServed, founder, duo and home offers, price range €35–€240), three extra FAQ
  questions on contact, five new pages `<treatment>-lelystad.html`, sitemap with 12 URLs, `?v=20261201`.
- Full check on the merged tree passed (script was in the session scratchpad; rules listed in `docs/lessons.md`).
  Screenshots desktop + phone looked right.
- `docs/decisions.md` and `docs/lessons.md` exist.

## Live
The owner said yes to all three questions (1 December 2026). `main` is pushed; all 12 sitemap URLs answer 200 on
www.menyentuh.nl and the home page shows the new version. Worktrees and branches are removed.

## Next steps
1. Google Search Console is DONE (1 December 2026): URL-prefix property `https://www.menyentuh.nl/` in the
   owner's OWN Google account (his wife leaves it to him), verified with the file
   `googlef78cfa1c1eaa484b.html` in the site root (never remove or ignore it), sitemap submitted, status
   Success, 12 pages found. His Search Console is in English.
   Bing Webmaster Tools: `www.menyentuh.nl/` is ADDED in the owner's existing Bing account (imported from
   Search Console; Bing says data takes up to 48 hours). DONE: the sitemap came along with the import, status
   Success, 12 URLs.
2. Research round done (outcomes in `docs/decisions.md`, section "research round"). The technical round that
   followed is LIVE and checked (icons, WebSite JSON-LD, redirects without `.html`, plain FAQ on the landing
   pages, `?v=20261202`); its worktrees are removed. Full check: `node scripts/check-site.js .`
3. Search data access WORKS (tested 1 December 2026): `scripts/gsc.mts` and `scripts/bing.mts`, run with
   `node --env-file=D:/Programmeren/MaasISO/maasiso/.env.local` (see `scripts/README-zoekgegevens.md`). The
   robot account is a Full user of `https://www.menyentuh.nl/`. Search Console has no figures yet (new
   property); Bing shows the sitemap with 12 URLs. No secret is stored in this project.
4. Waiting for the owner: his wife's answer on which nearby places she travels to (then a "werkgebied" text).
   The Google Business Profile is in his WIFE's Google account (his own shows only MaasISO; he must NOT use
   "Add business", that makes a duplicate). A WhatsApp text was given so she adds him as owner; he then accepts
   the invitation and sends a screenshot of business.google.com/locations. Then guide him through completing
   the profile (phone, services, service areas, booking link, photos, review link), then Bing Places and Apple.
5. Later: free listings elsewhere (e.g. VisitFlevoland); add the phone number to the Google Business Profile.

## Watch out
- The duo page states "maandagavond, vanaf 20:00" (true, also on `afspraak.html:106`); the owner earlier removed
  that line from the duo card on `behandelingen.html` (commit 6694522). Told to him; remove from
  `duomassage-lelystad.html:142,195` if he objects.
- Small polish left open: the "Lees meer over …" links in the cards on `behandelingen.html` sit directly under
  the text without spacing.
- No opening hours in JSON-LD: hours are database rows, not fixed.
- The practice address stays hidden; Albatroslaan 215 is Herodicus' room (duo only), never in markup.
- `output/email-preview.html` is untracked and older than these sessions; left alone.
- Unused large files in `assets/` could be removed; deletion needs his yes.
