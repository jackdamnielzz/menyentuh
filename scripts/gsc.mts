// Google Search Console for www.menyentuh.nl via a service account (no packages needed).
// Copied from the approach in the owner's MaasISO project; the key file stays outside both repos.
//
// Run: node --env-file=D:/Programmeren/MaasISO/maasiso/.env.local scripts/gsc.mts <opdracht>
//   sites                              properties the service account can see, with its permission level
//   sitemaps                           submitted sitemaps with status
//   sitemap-indienen [url] --ja        submit a sitemap (writes; without --ja only shows what it would do)
//   sitemap-verwijderen <url> --ja     remove a sitemap (writes; without --ja only shows what it would do)
//   prestaties [--dagen=28 | --van=2026-11-01 --tot=2026-11-28] [--max=25] [--json]
//              [--per=page|query|date|country|device, combined: --per=query,page]
//   inspecteer <url>                   index status of one URL
// Override the property with --property=<property> (default: the URL-prefix property below).
//
// Secrets: the key file, the private key and the access token are never printed, logged or put in an error message.

import { createSign } from "node:crypto";
import fs from "node:fs";

const STANDAARD_PROPERTY = "https://www.menyentuh.nl/";
const STANDAARD_SITEMAP = "https://www.menyentuh.nl/sitemap.xml";
const API = "https://www.googleapis.com/webmasters/v3";
const INSPECTIE = "https://searchconsole.googleapis.com/v1/urlInspection/index:inspect";
const TOKEN_URL = "https://oauth2.googleapis.com/token";
const SCOPE_LEZEN = "https://www.googleapis.com/auth/webmasters.readonly";
const SCOPE_SCHRIJVEN = "https://www.googleapis.com/auth/webmasters";
const TIJDSLIMIET_MS = 30_000;
const ENV_HINT = "node --env-file=D:/Programmeren/MaasISO/maasiso/.env.local scripts/gsc.mts <opdracht>";
const INDELINGEN = new Set(["page", "query", "date", "country", "device"]);

class Fout extends Error {
  code: string;
  constructor(code: string, zin: string) {
    super(zin);
    this.code = code;
  }
}

const [opdracht, ...rest] = process.argv.slice(2);
const vlaggen = new Map<string, string | undefined>(
  rest
    .filter((a) => a.startsWith("--"))
    .map((a) => {
      const i = a.indexOf("=");
      return i < 0 ? [a.slice(2), undefined] : [a.slice(2, i), a.slice(i + 1)];
    }),
);
const argumenten = rest.filter((a) => !a.startsWith("--"));
const property = vlaggen.get("property") || STANDAARD_PROPERTY;
const site = encodeURIComponent(property);
const bevestigd = vlaggen.has("ja");

type Sitemap = {
  path: string;
  lastSubmitted?: string;
  lastDownloaded?: string;
  isPending?: boolean;
  errors?: string;
  warnings?: string;
  contents?: { submitted?: string }[];
};
type Rij = { keys: string[]; clicks: number; impressions: number; ctr: number; position: number };

const base64url = (s: string | Buffer) => Buffer.from(s).toString("base64url");

async function haal(url: string, init: RequestInit): Promise<Response> {
  try {
    return await fetch(url, { ...init, signal: AbortSignal.timeout(TIJDSLIMIET_MS) });
  } catch (e) {
    if (e instanceof Error && (e.name === "TimeoutError" || e.name === "AbortError"))
      throw new Fout("E_TIJD", "Google gaf binnen 30 seconden geen antwoord. Probeer het later opnieuw.");
    throw new Fout("E_NETWERK", "Google is niet bereikbaar. Controleer de internetverbinding.");
  }
}

function leesSleutel(): { client_email: string; private_key: string } {
  const pad = process.env.GSC_SLEUTELBESTAND;
  if (!pad)
    throw new Fout("E_GEEN_SLEUTEL", `GSC_SLEUTELBESTAND is niet gezet. Start het script met --env-file=…, zo: ${ENV_HINT}`);
  if (!fs.existsSync(pad))
    throw new Fout("E_GEEN_SLEUTEL", "Het bestand waar GSC_SLEUTELBESTAND naar wijst bestaat niet.");
  let sleutel: { client_email?: unknown; private_key?: unknown };
  try {
    sleutel = JSON.parse(fs.readFileSync(pad, "utf8"));
  } catch {
    // The parse error text can quote part of the file, so it is never passed on.
    throw new Fout("E_SLEUTELBESTAND_ONLEESBAAR", "Het sleutelbestand kan niet gelezen worden (geen geldige JSON).");
  }
  if (typeof sleutel.client_email !== "string" || typeof sleutel.private_key !== "string")
    throw new Fout("E_SLEUTELBESTAND_ONLEESBAAR", "Het sleutelbestand mist client_email of private_key.");
  return { client_email: sleutel.client_email, private_key: sleutel.private_key };
}

async function haalToken(scope: string): Promise<string> {
  const sleutel = leesSleutel();
  const nu = Math.floor(Date.now() / 1000);
  const kop = base64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const inhoud = base64url(
    JSON.stringify({ iss: sleutel.client_email, scope, aud: TOKEN_URL, iat: nu, exp: nu + 600 }),
  );
  let handtekening: string;
  try {
    handtekening = createSign("RSA-SHA256").update(`${kop}.${inhoud}`).sign(sleutel.private_key, "base64url");
  } catch {
    throw new Fout("E_SLEUTEL_ONGELDIG", "De privésleutel in het sleutelbestand is ongeldig.");
  }
  const antwoord = await haal(TOKEN_URL, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${kop}.${inhoud}.${handtekening}`,
    }),
  });
  const gegevens = (await antwoord.json().catch(() => ({}))) as { access_token?: string };
  if (!antwoord.ok || !gegevens.access_token)
    throw new Fout(
      "E_SLEUTEL_ONGELDIG",
      `Google weigert de sleutel van het robot-account (HTTP ${antwoord.status}). Is de sleutel ingetrokken of klopt de klok van de pc niet?`,
    );
  return gegevens.access_token;
}

function foutVoorStatus(status: number, googleStatus: string): Fout {
  const extra = googleStatus ? ` (Google: ${googleStatus})` : "";
  if (status === 401)
    return new Fout("E_SLEUTEL_ONGELDIG", `Google accepteert het toegangsbewijs niet.${extra}`);
  if (status === 403)
    return new Fout(
      "E_GEEN_TOEGANG",
      `het robot-account is nog geen gebruiker van deze website in Search Console (${property}).${extra}`,
    );
  if (status === 404) return new Fout("E_NIET_GEVONDEN", `Google vindt dit onderdeel niet.${extra}`);
  if (status === 400) return new Fout("E_VERZOEK_ONGELDIG", `Google begrijpt de vraag niet; controleer de opties.${extra}`);
  if (status === 429) return new Fout("E_TE_VAAK", `Te veel vragen achter elkaar; probeer het later opnieuw.${extra}`);
  if (status >= 500) return new Fout("E_GOOGLE_STORING", `Google heeft een storing (HTTP ${status}).${extra}`);
  return new Fout("E_ONVERWACHT", `Google gaf een onverwacht antwoord (HTTP ${status}).${extra}`);
}

let token = "";

async function vraag<T>(url: string, method = "GET", body?: unknown): Promise<T> {
  const antwoord = await haal(url, {
    method,
    headers: {
      authorization: `Bearer ${token}`,
      ...(body ? { "content-type": "application/json" } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const tekst = await antwoord.text();
  if (!antwoord.ok) {
    let googleStatus = "";
    try {
      const s = (JSON.parse(tekst) as { error?: { status?: unknown } }).error?.status;
      if (typeof s === "string" && /^[A-Z_]{1,40}$/.test(s)) googleStatus = s;
    } catch {
      // Not JSON: only the HTTP status is reported.
    }
    throw foutVoorStatus(antwoord.status, googleStatus);
  }
  try {
    return (tekst ? JSON.parse(tekst) : {}) as T;
  } catch {
    throw new Fout("E_ONVERWACHT", "Google gaf een antwoord dat geen JSON is.");
  }
}

const dag = (verschuiving: number) => new Date(Date.now() - verschuiving * 86_400_000).toISOString().slice(0, 10);

function eisArgument(naam: string, standaard?: string): string {
  const waarde = argumenten[0] ?? standaard;
  if (!waarde) throw new Fout("E_ARGUMENT_ONTBREEKT", `Geef een ${naam} op.`);
  return waarde;
}

function geheelGetal(naam: string, standaard: number, max: number): number {
  const ruw = vlaggen.get(naam);
  if (ruw === undefined) return standaard;
  const n = Number(ruw);
  if (!Number.isInteger(n) || n < 1 || n > max)
    throw new Fout("E_OPTIE_ONGELDIG", `--${naam} moet een geheel getal van 1 tot en met ${max} zijn.`);
  return n;
}

function datum(naam: string, standaard: string): string {
  const ruw = vlaggen.get(naam) ?? standaard;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(ruw))
    throw new Fout("E_OPTIE_ONGELDIG", `--${naam} moet een datum zijn als 2026-11-28.`);
  return ruw;
}

type Opdracht = { schrijft: boolean; doe: () => Promise<void>; plan?: () => string };

const opdrachten: Record<string, Opdracht> = {
  sites: {
    schrijft: false,
    async doe() {
      const { siteEntry = [] } = await vraag<{ siteEntry?: unknown[] }>(`${API}/sites`);
      if (!siteEntry.length) console.log("Het robot-account heeft nog geen enkele property in Search Console.");
      else console.table(siteEntry);
    },
  },
  sitemaps: {
    schrijft: false,
    async doe() {
      const { sitemap = [] } = await vraag<{ sitemap?: Sitemap[] }>(`${API}/sites/${site}/sitemaps`);
      if (!sitemap.length) return console.log(`Geen sitemaps ingediend bij ${property}.`);
      console.table(
        sitemap.map((s) => ({
          sitemap: s.path,
          ingediend: s.lastSubmitted,
          gelezen: s.lastDownloaded,
          inBehandeling: s.isPending,
          fouten: s.errors,
          waarschuwingen: s.warnings,
          urls: s.contents?.map((c) => c.submitted).join("+"),
        })),
      );
    },
  },
  "sitemap-indienen": {
    schrijft: true,
    plan: () => `sitemap ${eisArgument("sitemap-URL", STANDAARD_SITEMAP)} indienen bij ${property}`,
    async doe() {
      const url = eisArgument("sitemap-URL", STANDAARD_SITEMAP);
      await vraag(`${API}/sites/${site}/sitemaps/${encodeURIComponent(url)}`, "PUT");
      console.log(`Ingediend bij ${property}: ${url}`);
    },
  },
  "sitemap-verwijderen": {
    schrijft: true,
    plan: () => `sitemap ${eisArgument("sitemap-URL")} verwijderen bij ${property}`,
    async doe() {
      const url = eisArgument("sitemap-URL");
      await vraag(`${API}/sites/${site}/sitemaps/${encodeURIComponent(url)}`, "DELETE");
      console.log(`Verwijderd bij ${property}: ${url}`);
    },
  },
  prestaties: {
    schrijft: false,
    async doe() {
      const dagen = geheelGetal("dagen", 28, 480);
      const per = (vlaggen.get("per") || "page").split(",");
      for (const p of per)
        if (!INDELINGEN.has(p))
          throw new Fout("E_OPTIE_ONGELDIG", `--per kent alleen: ${[...INDELINGEN].join(", ")}.`);
      // Search Console runs two to three days behind.
      const van = datum("van", dag(dagen + 2));
      const tot = datum("tot", dag(3));
      const { rows = [] } = await vraag<{ rows?: Rij[] }>(`${API}/sites/${site}/searchAnalytics/query`, "POST", {
        startDate: van,
        endDate: tot,
        dimensions: per,
        rowLimit: geheelGetal("max", 25, 25000),
      });
      if (vlaggen.has("json")) return console.log(JSON.stringify(rows));
      console.log(`${property}, ${van} t/m ${tot}, per ${per.join(" en ")}`);
      if (!rows.length) return console.log("Nog geen gegevens voor deze periode.");
      console.table(
        rows.map((r) => ({
          ...Object.fromEntries(per.map((naam, i) => [naam, r.keys[i]])),
          klikken: r.clicks,
          vertoningen: r.impressions,
          ctr: `${(r.ctr * 100).toFixed(1)}%`,
          positie: r.position.toFixed(1),
        })),
      );
    },
  },
  inspecteer: {
    schrijft: false,
    async doe() {
      const url = eisArgument("URL");
      const { inspectionResult } = await vraag<{ inspectionResult: unknown }>(INSPECTIE, "POST", {
        inspectionUrl: url,
        siteUrl: property,
        languageCode: "nl-NL",
      });
      console.log(JSON.stringify(inspectionResult, null, 2));
    },
  },
};

async function hoofd(): Promise<void> {
  const gekozen = opdracht ? opdrachten[opdracht] : undefined;
  if (!gekozen)
    throw new Fout("E_ONBEKENDE_OPDRACHT", `Onbekende opdracht. Kies uit: ${Object.keys(opdrachten).join(", ")}`);
  if (gekozen.schrijft && !bevestigd) {
    console.log(`Proefrit, er verandert niets. Zou doen: ${gekozen.plan?.() ?? opdracht}.`);
    console.log("Voeg --ja toe om het echt te doen.");
    return;
  }
  token = await haalToken(gekozen.schrijft ? SCOPE_SCHRIJVEN : SCOPE_LEZEN);
  await gekozen.doe();
}

try {
  await hoofd();
} catch (e) {
  // Only our own codes and sentences reach the screen; a library's error text is never passed on.
  if (e instanceof Fout) console.error(`${e.code}: ${e.message}`);
  else console.error("E_ONVERWACHT: er ging iets onverwachts mis (details worden niet getoond om geheimen te beschermen).");
  process.exitCode = 1;
}
