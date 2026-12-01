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
1. The owner registers the site at Google Search Console himself, guided step by step (his choice; no Chrome
   connection). Steps given: add URL-prefix property `https://www.menyentuh.nl/`, choose "HTML-tag", paste the
   tag in the chat. Then: put the tag in the `<head>` of `index.html`, push, check it is live, tell him to click
   verify, then guide him to submit `sitemap.xml`. After that Bing Webmaster Tools via "import from Google
   Search Console".
2. Later: free listings elsewhere (e.g. VisitFlevoland); add the phone number to the Google Business Profile.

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
