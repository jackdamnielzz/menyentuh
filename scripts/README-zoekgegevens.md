# Search data scripts (Google Search Console, Bing Webmaster Tools)

Two self-contained Node scripts (Node 24 runs `.mts` directly; no packages), run from the repo root; not deployed.
From Git Bash, set `MSYS_NO_PATHCONV=1` before `aanmelden /path/` (otherwise the path becomes a Windows path).

```
node --env-file=D:/Programmeren/MaasISO/maasiso/.env.local scripts/gsc.mts sites
node --env-file=D:/Programmeren/MaasISO/maasiso/.env.local scripts/gsc.mts sitemaps
node --env-file=D:/Programmeren/MaasISO/maasiso/.env.local scripts/gsc.mts prestaties --dagen=28 --per=query --max=25
node --env-file=D:/Programmeren/MaasISO/maasiso/.env.local scripts/gsc.mts inspecteer https://www.menyentuh.nl/
node --env-file=D:/Programmeren/MaasISO/maasiso/.env.local scripts/gsc.mts sitemap-indienen --ja
node --env-file=D:/Programmeren/MaasISO/maasiso/.env.local scripts/bing.mts status
node --env-file=D:/Programmeren/MaasISO/maasiso/.env.local scripts/bing.mts aanmelden /over/ --ja
```

- `gsc.mts sites`: properties the service account can see, with its permission level (empty list = no access yet).
- `gsc.mts sitemaps`: submitted sitemaps with dates, errors, warnings and URL counts.
- `gsc.mts prestaties`: clicks, impressions, CTR and position. Options: `--dagen=N` or `--van=YYYY-MM-DD --tot=YYYY-MM-DD`,
  `--max=N`, `--per=page|query|date|country|device` (combinable: `--per=query,page`), `--json` for raw rows.
  Search Console runs two to three days behind, so the default window ends three days ago.
- `gsc.mts inspecteer <url>`: index status of one URL (JSON).
- `gsc.mts sitemap-indienen [url]` / `sitemap-verwijderen <url>`: write commands; default sitemap `https://www.menyentuh.nl/sitemap.xml`.
- `bing.mts status`: submission quota, sitemaps, crawl figures and daily clicks/impressions (`GetRankAndTrafficStats`).
- `bing.mts sitemap` / `aanmelden <paths or URLs>`: write commands (re-offer the sitemap; submit up to 500 URLs).
- Defaults: GSC property `https://www.menyentuh.nl/` (URL-prefix; override `--property=`), Bing site the same.

**Every write command needs `--ja`**; without it the script only prints what it would do. Read commands use a
read-only Google token (`webmasters.readonly`); only a confirmed write asks for write access.

Nothing is stored in this repo. `--env-file` loads the owner's MaasISO `.env.local`, which provides:
`GSC_SLEUTELBESTAND` (path to the Google service-account JSON key, kept outside both repos) and
`BING_WEBMASTER_API_KEY`. The service account must be added as a user of the Search Console property
`https://www.menyentuh.nl/` (Settings > Users and permissions; "Full" for writes), else `E_GEEN_TOEGANG`.

**Secrets rules**

- Never print, log or paste the key file, the private key, an access token, the Bing key or a Bing request URL (the key is in its query string).
- Errors are our own code plus a plain sentence (`E_GEEN_SLEUTEL`, `E_SLEUTEL_ONGELDIG`, `E_GEEN_TOEGANG`, `E_TIJD`, ...);
  a library or API error text is never passed on. Bing failures report only the method name and HTTP status.
- No debug or verbose mode. Every request has a 30-second time limit. Do not copy the key file or create a `.env` here.
