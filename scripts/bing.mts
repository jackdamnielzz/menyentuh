// Bing Webmaster Tools for www.menyentuh.nl via the API (no packages needed).
// Copied from the approach in the owner's MaasISO project.
//
// Run: node --env-file=D:/Programmeren/MaasISO/maasiso/.env.local scripts/bing.mts <opdracht>
//   status                       submission quota, sitemaps, crawl figures, search figures (reads only)
//   sitemap --ja                 offer the sitemap again (writes; without --ja only shows what it would do)
//   aanmelden /pad/ ... --ja     submit URLs directly, max. 500 at once (writes; without --ja only shows them)
//
// Secret: BING_WEBMASTER_API_KEY travels in the query string, so a request URL is never printed, logged or put in an
// error message; on a failed request only the method name and the HTTP status are reported.

const SITE = "https://www.menyentuh.nl/";
const SITEMAP = `${SITE}sitemap.xml`;
const API = "https://ssl.bing.com/webmaster/api.svc/json";
const TIJDSLIMIET_MS = 30_000;
const ENV_HINT = "node --env-file=D:/Programmeren/MaasISO/maasiso/.env.local scripts/bing.mts <opdracht>";

class Fout extends Error {
  code: string;
  constructor(code: string, zin: string) {
    super(zin);
    this.code = code;
  }
}

function sleutel(): string {
  const k = process.env.BING_WEBMASTER_API_KEY;
  if (!k) throw new Fout("E_GEEN_SLEUTEL", `BING_WEBMASTER_API_KEY is niet gezet. Start het script met --env-file=…, zo: ${ENV_HINT}`);
  return k;
}

async function bing(methode: string, opties: { query?: Record<string, string>; body?: object } = {}): Promise<unknown> {
  const url = new URL(`${API}/${methode}`);
  url.searchParams.set("apikey", sleutel());
  for (const [k, v] of Object.entries(opties.query ?? {})) url.searchParams.set(k, v);
  let r: Response;
  try {
    r = await fetch(url, {
      method: opties.body ? "POST" : "GET",
      headers: { "content-type": "application/json; charset=utf-8" },
      body: opties.body ? JSON.stringify(opties.body) : undefined,
      signal: AbortSignal.timeout(TIJDSLIMIET_MS),
    });
  } catch (e) {
    // The fetch error can carry the URL (with the key), so its text is never passed on.
    if (e instanceof Error && (e.name === "TimeoutError" || e.name === "AbortError"))
      throw new Fout("E_TIJD", `Bing gaf binnen 30 seconden geen antwoord op ${methode}. Probeer het later opnieuw.`);
    throw new Fout("E_NETWERK", `Bing is niet bereikbaar (${methode}). Controleer de internetverbinding.`);
  }
  const tekst = await r.text();
  if (!r.ok) {
    if (r.status === 401 || r.status === 403)
      throw new Fout("E_SLEUTEL_ONGELDIG", `Bing weigert de API-sleutel (${methode}, HTTP ${r.status}).`);
    throw new Fout("E_BING_FOUT", `Bing gaf HTTP ${r.status} op ${methode}.`);
  }
  try {
    return tekst ? JSON.parse(tekst) : {};
  } catch {
    throw new Fout("E_ONVERWACHT", `Bing gaf op ${methode} een antwoord dat geen JSON is.`);
  }
}

const [opdracht, ...rest] = process.argv.slice(2);
const bevestigd = rest.includes("--ja");
const paden = rest.filter((a) => !a.startsWith("--"));

async function hoofd(): Promise<void> {
  if (opdracht === "status") {
    for (const [naam, methode] of [
      ["aanmeldquotum", "GetUrlSubmissionQuota"],
      ["sitemaps", "GetFeeds"],
      ["crawlcijfers", "GetCrawlStats"],
      ["zoekcijfers", "GetRankAndTrafficStats"],
    ] as const) {
      const data = await bing(methode, { query: { siteUrl: SITE } });
      console.log(`\n== ${naam} (${methode})`);
      console.log(JSON.stringify(data, null, 1).slice(0, 1200));
    }
    return;
  }
  if (opdracht === "sitemap") {
    if (!bevestigd) return proefrit(`sitemap ${SITEMAP} opnieuw aanbieden bij Bing`);
    const data = await bing("SubmitFeed", { body: { siteUrl: SITE, feedUrl: SITEMAP } });
    console.log("SubmitFeed gelukt", JSON.stringify(data));
    return;
  }
  if (opdracht === "aanmelden") {
    const urls = paden.map((p) => (p.startsWith("http") ? p : new URL(p, SITE).href)).slice(0, 500);
    if (!urls.length) throw new Fout("E_ARGUMENT_ONTBREEKT", "Geef een of meer paden of URL's op.");
    // Git Bash turns /pad/ into a Windows path unless MSYS_NO_PATHCONV=1 is set; such a "URL" is refused.
    const vreemd = urls.find((u) => !u.startsWith(SITE));
    if (vreemd) throw new Fout("E_URL_BUITEN_SITE", `Deze URL hoort niet bij ${SITE}: ${vreemd}`);
    if (!bevestigd) return proefrit(`${urls.length} URL('s) aanmelden bij Bing: ${urls.join(", ")}`);
    const data = await bing("SubmitUrlBatch", { body: { siteUrl: SITE, urlList: urls } });
    console.log(`SubmitUrlBatch (${urls.length}) gelukt`, JSON.stringify(data));
    return;
  }
  throw new Fout("E_ONBEKENDE_OPDRACHT", "Onbekende opdracht. Kies uit: status, sitemap, aanmelden");
}

function proefrit(plan: string): void {
  console.log(`Proefrit, er verandert niets. Zou doen: ${plan}.`);
  console.log("Voeg --ja toe om het echt te doen.");
}

try {
  await hoofd();
} catch (e) {
  // Only our own codes and sentences reach the screen; a library's error text is never passed on.
  if (e instanceof Fout) console.error(`${e.code}: ${e.message}`);
  else console.error("E_ONVERWACHT: er ging iets onverwachts mis (details worden niet getoond om geheimen te beschermen).");
  process.exitCode = 1;
}
