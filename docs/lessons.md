# Lessons learned

Short rules, each with the example that caused it. Merge into an existing rule, never a duplicate.

- **A web search tool is not Google.** Before stating that something is absent (a business profile, a listing, a
  page in the index), check it in the real browser. Example (1 December 2026): a search reported "no Google
  Business Profile" while the owner's screenshot showed one exists.
- **Links never without `.html`.** `/behandelingen` gives a 404 on the live site; every link, canonical and sitemap
  entry uses the full file name.
- **Screenshots without a window: wait for the animations and stay at 500 px or wider.** Edge headless
  (`--headless=new --screenshot`) needs `--virtual-time-budget=6000`, otherwise the hero is caught half faded in;
  and below about 500 px window width it crops the page instead of narrowing it. Both looked like layout bugs on
  1 December 2026 and were false alarms. Give it its own `--user-data-dir`, a time limit and a closed stdin.
- **A brief must not carry facts the site does not have.** Example (1 December 2026): the lead's brief said "the
  exact address is given at booking"; the builder put it in the FAQ, while the booking confirmation only says
  "Praktijk in Lelystad". Check each fact in a brief against the site, or mark it "to confirm with the owner".
- **Shortcut that worked:** three builders on file sets that share nothing merged without a conflict; one check
  script over the merged tree (JSON-LD parses, links exist and end in `.html`, canonical, one h1, footer phone,
  sitemap files exist) covers the whole round.
- **Everything in the repo is served by the website unless `.vercelignore` names it.** Example (1 December 2026):
  `HANDOFF.md`, `docs/`, the intake forms and loose images answered 200 on www.menyentuh.nl. Every new internal
  file or folder goes into `.vercelignore` in the same commit; after a push, check one internal file gives 404.
- **Right after a push, one 404 on a new file is not yet a finding.** Example (1 December 2026):
  `assets/favicon-192.png` gave 404 seconds after the deploy while its neighbours gave 200; one retry later it
  was 200 (false alarm, the new version was still spreading). Retry once before investigating.
- **The full check lives in `scripts/check-site.js`** (`node scripts/check-site.js .`). It skips Google's
  verification file (`google*.html`), which has no canonical or h1 on purpose; that was a false alarm too.
- **From Git Bash, an argument that starts with `/` is rewritten into a Windows path.** Example (1 December
  2026): `bing.mts aanmelden /over/` arrived as `c:/Program Files/Git/over/`. Prefix such commands with
  `MSYS_NO_PATHCONV=1`; the script now refuses any URL outside the site (E_URL_BUITEN_SITE).
- **Search data:** `node --env-file=D:/Programmeren/MaasISO/maasiso/.env.local scripts/gsc.mts <opdracht>` and
  `scripts/bing.mts status` (see `scripts/README-zoekgegevens.md`). Send the output to a file and read its
  last lines. A new property shows "Nog geen gegevens" for the first days: that is not an error.
- **Page copy uses only facts already on the site.** No health claims beyond the careful wording that is there
  ("kan helpen bij"), no invented details about the practice.
