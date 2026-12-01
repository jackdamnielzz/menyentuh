# HANDOFF (1 December 2026, end of day)

## Goal
Make www.menyentuh.nl (massage practice of Quirina Maas, Lelystad; the owner's wife) findable in Google, on the
Google map and in AI assistants. The owner (Niels) runs this; his wife wants to leave it to him.

## Where we stopped
Everything built today is live, checked and pushed (`main` = `origin/main`, no worktrees, no builders running).
We are WAITING FOR QUIRINA on two WhatsApp messages the owner sent her today. When he comes back, first ask
whether she answered; do not start new work before that.

## Open with Quirina (sent by the owner on 1 December 2026, no answer yet)

### 1. Which places does she travel to for massage at home?
Message sent:
> Hoi lief, een korte vraag voor de website. Voor massage aan huis: kom je naast Lelystad ook in Dronten,
> Swifterbant, Biddinghuizen, Zeewolde en Almere? Laat even weten welke plaatsen wel en welke niet, dan zetten
> we alleen op de site wat klopt.

When the answer is in: one builder adds an honest "werkgebied" text (the places she named, nothing else) to
`massage-aan-huis-lelystad.html` and, short, to `duomassage-lelystad.html`; add `areaServed` for those places
to the JSON-LD on `index.html`. NO separate page per town (Google doorway-page policy). The same places go into
the service areas of the Google Business Profile (step 2 below).

### 2. Add Niels as owner of the Google Business Profile of Menyentuh
The profile is in QUIRINA's Google account (Niels' own account shows only MaasISO). Message sent:
> Hoi lief, nog één ding voor de vindbaarheid, daarna regel ik de rest. Wil je mij toevoegen als beheerder van
> het Google-bedrijfsprofiel van Menyentuh? Zo doe je dat:
> 1. Open Google op je telefoon (ingelogd met het account van Menyentuh) en zoek op: mijn bedrijf
> 2. Tik bij het profiel van Menyentuh op de drie puntjes en kies "Instellingen voor bedrijfsprofiel".
> 3. Tik op "Mensen en toegang", dan op "Toevoegen". Vul mijn Gmail-adres in, kies "Eigenaar" en tik op
>    "Uitnodigen".
> Ik krijg dan een mail om het te accepteren. Lukt het niet, stuur me dan even een schermafdruk.

Then Niels: accepts the invitation in his Gmail, opens `https://business.google.com/locations` and sends a
screenshot (Menyentuh must be listed). He must NOT use "Add business" for Menyentuh (that makes a duplicate).

After that, guide him step by step, screenshot by screenshot (he does it himself; his Google screens are in
English), in this order:
1. Phone number (missing now): 06 57 76 81 09.
2. Services: Google's predefined ones plus her own with short description and price (prices: see
   `tarieven.html`).
3. Service areas: Lelystad plus the places from question 1.
4. Appointment link: `https://www.menyentuh.nl/afspraak.html`.
5. Own photos (no stock photos); needs photos from Quirina.
6. The review link of the profile, and a short WhatsApp text Quirina can send to real clients, also to the 18
   people whose testimonial is on the site. Allowed: asking for an honest review. Not allowed: a reward or
   discount, asking only happy clients, dictating the text. Now 1 Google review: this is the biggest gain.
7. Bing Places for Business (free; import from the Google profile; availability in NL not confirmed, just try).
8. Apple Business Connect (Apple Maps, free).

### Later, also needing Quirina's own answers before anything goes on the site
Cadeaubon (does she sell them, how), travel costs for home visits, from how many weeks a pregnancy massage,
whether insurers reimburse, what is needed at home for a home massage, own photos for the landing pages.
Not asked yet; ask only after the two items above are done (at most three open tasks for the owner).

## Done today
- Findability round: titles/h1 with "massage" + "Lelystad", canonical + og:url, footer with Lelystad and phone,
  JSON-LD (business with `@id`, WebSite, Service + BreadcrumbList per treatment), FAQ on contact, five landing
  pages `<treatment>-lelystad.html` each with a short plain FAQ, sitemap (12 URLs).
- Technical round: raster favicon + `favicon.ico`, font preload, redirects from addresses without `.html`,
  shorter home title, spacing of the "Lees meer" links. Asset version `?v=20261202`.
- Internal files are kept off the live site through `.vercelignore` (they were publicly readable before).
- Google Search Console: URL-prefix property `https://www.menyentuh.nl/` in Niels' OWN Google account, verified
  with `googlef78cfa1c1eaa484b.html` in the site root (NEVER remove or ignore that file), sitemap Success, 12
  pages.
- Bing Webmaster Tools: site added in Niels' existing Bing account (import from Search Console), sitemap
  Success, 12 URLs.
- Search data access for the lead (tested): `scripts/gsc.mts` and `scripts/bing.mts`, run with
  `node --env-file=D:/Programmeren/MaasISO/maasiso/.env.local scripts/gsc.mts <opdracht>` (commands and rules
  in `scripts/README-zoekgegevens.md`). The Google robot account of the MaasISO project is a Full user of the
  menyentuh property. No secret is stored in this project. Write commands need `--ja`. On 1 December there
  were no figures yet (new property); expect the first after a few days.
- Research by four online researchers; outcomes and reasons in `docs/decisions.md` (section "research round").

## How to continue
- "Hoe gaat het met de vindbaarheid?": run `gsc.mts prestaties --dagen=28 --per=query` and `--per=page`,
  `gsc.mts sitemaps`, `bing.mts status`; output to a file, read the last lines; report in plain Dutch.
- Any change to the site: builders in hand-made worktrees, merge, `node scripts/check-site.js .`, screenshots
  (rules in `docs/lessons.md`), push only after the owner's yes (each round needs its own yes), then check the
  live pages.
- A CSS or JS change needs a new `?v=` value on all 15 pages.

## Watch out
- Page copy uses only facts already on the site or given by Quirina; no health claims.
- The practice's own address stays hidden, in text and markup. Albatroslaan 215 is the room of Herodicus
  massage (duo massage only): always described as not Menyentuh's address, never in JSON-LD.
- No opening hours in JSON-LD (hours are database rows, not fixed). No Review/AggregateRating markup, no
  llms.txt, nothing paid, no page per town, no `cleanUrls` in `vercel.json`.
- The duo page states "maandagavond, vanaf 20:00" (true, also on `afspraak.html`); the owner earlier removed
  that line from the duo card on `behandelingen.html`. He was told and did not object; remove it from
  `duomassage-lelystad.html` if he ever does.
- Left as is on purpose: footer headings (h3/h4) and the English quote on the home page stay as tags (changing
  them changes the look); hero image without srcset; IndexNow not built.
- New internal files or folders must be added to `.vercelignore` in the same commit.
- `output/email-preview.html` is untracked and older than these sessions; left alone.
- Unused large files in the repo root and `assets/` could be removed; deletion needs the owner's yes.
