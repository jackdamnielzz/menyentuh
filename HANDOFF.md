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

## Waiting for the owner
1. May it go live (push `main`)?
2. Is the FAQ sentence on `contact.html` true: "het precieze adres krijg je van mij als je een afspraak maakt"
   (text and FAQPage markup, both)? If not, reword both identically.
3. May the lead use his Chrome with his Google account to register the site at Google Search Console and Bing?

## Next steps
1. After his yes: push, check the live pages, then Search Console + Bing Webmaster Tools (URL-prefix property,
   meta tag in the site; Bing can import from Search Console), submit the sitemap.
2. Remove the worktrees `.claude/worktrees/seo-a1`, `seo-a2`, `seo-b` and their branches (merged; plain
   `git worktree remove` + `git branch -d`).
3. Later: free listings elsewhere (e.g. VisitFlevoland); add the phone number to the Google Business Profile.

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
