// llms-full.txt (17-11-2026): de korte antwoorden uit de kennisbank voor AI-zoekmachines, vanzelf uit KORT_ANTWOORD. Antwoorden met een cijfer vallen weg, zodat hier nooit een bedrag staat. Het antwoord over een schoorsteen na een storm staat er niet in, omdat Rens het plaatsen van een kap nog niet heeft bevestigd.
import type { APIRoute } from "astro";
import { SITE } from "../site.config.ts";
import { ARTIKELEN } from "../data/artikelen.ts";
import { KORT_ANTWOORD, FAQ_ERBIJ } from "../data/artikelen-extra.ts";
import { FAQ_ERBIJ_2 } from "../data/artikelen-extra-2.ts";
import { DIENSTEN } from "../data/diensten.ts";
import { PLAATSEN } from "../data/plaatsen.ts";
import { MATRIX } from "../data/matrix.ts";
import { ARTIKEL_CORRECTIES } from "../data/artikel-correcties.ts";
import { ARTIKEL_TABEL } from "../data/artikel-tabel.ts";
import { WIJK_TABEL } from "../data/wijk-tabel.ts";
import { GOOT_WIJK_TABEL } from "../data/goot-wijk-tabel.ts";
import { PANNEN_WIJK_TABEL } from "../data/pannen-wijk-tabel.ts";
import { SCHOON_WIJK_TABEL } from "../data/schoon-wijk-tabel.ts";
import { STORM_WIJK_TABEL } from "../data/storm-wijk-tabel.ts";

const NIET = ["schoorsteen-na-storm"];
const ANTWOORDEN = ARTIKELEN.filter((a) => !a.verborgen && !NIET.includes(a.slug) && KORT_ANTWOORD[a.slug] && !/\d/.test(KORT_ANTWOORD[a.slug]));
// 22-11-2026 ronde 5: vragen en antwoorden van de dienstpagina's voor AI. Een vraag of antwoord met een cijfer of met een woorddeel uit WEG (zekerheid, extra kosten, materiaal, tijd) valt weg. Platte daken, dakbeschot en dakrenovatie doen niet mee.
const NIET_DIENST = ["platte-daken", "dakbeschot-vervangen", "dakrenovatie"];
// 29-11-2026 ronde 2: het telefoonnummer telt ook bij de dienstvragen niet meer mee (de wie-vragen vielen weg), en 'snel' in plaats van 'sne' en het woorddeel voor vuur een letter langer, zodat vragen met sneeuw of Brabant niet meer wegvallen. Beloftes en vuur houdt het filter nog steeds tegen.
// 06-12-2026 ronde 3: ook vragen met een schoorsteenkap of afdekplaat vallen weg, want Rens heeft het plaatsen of herstellen van een kap nog niet bevestigd. 'kapot', 'kapje' en 'dakkapel' blijven staan.
// 06-12-2026 ronde 4: 'meteen' en 'snel' als begin van een woord, zodat vragen met meterkast en sneldekpannen niet meer wegvallen; 'kap' niet als het afzuigkap of twee-onder-een-kap is; en 'afdekking van de kop' erbij (kap-belofte, niet bevestigd door Rens).
const WEG = /\d|toesla|garan|bitum|brand|zelfde da|binnen (een|het u)|\bsnel(?!dek)|\bmeteen|direc|vandaa|altij|nooi|(?<!zuig|een-)kap\b|afdekplaat|afdekking van de kop/i;
const zonderNummer = (t: string) => t.split(SITE.telefoonWeergave).join("");
const magMee = (f: { v: string; a: string }) => !WEG.test(zonderNummer(`${f.v} ${f.a}`));
const DIENST_VRAGEN = DIENSTEN.filter((d) => !d.verborgen && !NIET_DIENST.includes(d.slug))
  .map((d) => ({ d, faq: (d.faq ?? []).filter(magMee) }))
  .filter((x) => x.faq.length > 0);
// 23-11-2026 ronde 1: vragen en antwoorden van de plaatspagina's en de pagina's per plaats en klus voor AI. Het telefoonnummer telt niet mee bij het filter; een vraag of antwoord met een ander cijfer of een woorddeel uit WEG valt weg. Dakrenovatie en verborgen klussen doen niet mee.
const KLUS: Record<string, string> = { daklekkage: "Daklekkage", "goten-reinigen": "Dakgoot schoonmaken", "dakgoot-vervangen": "Dakgoot repareren of vervangen", stormschade: "Stormschade", dakreparatie: "Dakreparatie" };
const PLAATS_VRAGEN = PLAATSEN.map((p) => ({ kop: `Dakdekker in ${p.naam}`, pad: `/werkgebied/${p.slug}/`, faq: (p.faq ?? []).filter(magMee) })).filter((x) => x.faq.length > 0);
const KLUS_VRAGEN = MATRIX.filter((c) => KLUS[c.dienst] && DIENSTEN.some((d) => d.slug === c.dienst && !d.verborgen))
  .flatMap((c) => { const p = PLAATSEN.find((x) => x.slug === c.plaats); const faq = (c.faq ?? []).filter(magMee); return p && faq.length > 0 ? [{ kop: `${KLUS[c.dienst]} in ${p.naam}`, pad: `/werkgebied/${p.slug}/${c.dienst}/`, faq }] : []; });
// 24-11-2026 ronde 2: vragen en antwoorden van de kennisartikelen met de meeste kliks, voor AI. Zelfde filter als de plaatsvragen (magMee): een vraag of antwoord met een cijfer of een woorddeel uit WEG valt weg. Een artikel dat verborgen is of niet bestaat, valt weg.
// 26-11-2026 ronde 3: ook zeven veel bezochte uitlegpagina's die er nog niet in stonden (condens 12, schuine wand 10, warmtepomp 9, ijspegels 8 en afvoer 7 bezoeken in 28 dagen; dak fluit gaf een tik op Bellen of WhatsApp).
// 27-11-2026 ronde 4: ook zes uitlegpagina's met veel vertoningen die er nog niet in stonden (gedeelde schoorsteen 585, gaas of bladvanger 430, natte isolatie 377, pannen vastzetten tegen storm 335, druppelen horen 297, sneeuw of vorst 261).
// 28-11-2026 ronde 4: ook twaalf uitlegpagina's met 3 tot 5 kliks in 28 dagen die er nog niet in stonden (poreuze dakpannen 5, lekkage bij de nok 4, overgang schuin naar plat dak 4, en negen met 3 kliks).
// 29-11-2026 ronde 2: ook acht uitlegpagina's met 2 tot 3 kliks in 28 dagen die er nog niet in stonden. Een slug die niet bestaat of verborgen is, valt vanzelf weg.
// 30-11-2026 ronde 1: ook serre lekt (3 kliks op plek 6,4), dakgoot loopt over, verstopte regenpijp, noodreparatie (210 vertoningen) en lekkage in een huurhuis. Een slug die niet bestaat of verborgen is, valt vanzelf weg.
// 01-12-2026 ronde 1: ook de vier uitlegpagina's van 24 en 30-11 (lek repareren in de regen, de schade-expert, zonneboiler lekt, lichtbuis lekt). Een slug die niet bestaat of verborgen is, valt vanzelf weg.
// 03-12-2026 ronde 3: ook dertien uitlegpagina's voor de winter, over de verzekering en met een tik op Bellen of WhatsApp. Een slug die niet bestaat of verborgen is, valt vanzelf weg.
// 04-12-2026 ronde 1: ook zeven uitlegpagina's over goten en lekkage die er nog niet in stonden (zinken dak lekt 4 kliks, groene strepen plek 8,7, 'zinken dakgoot lekt op naad' 64 en 'dak lekt bij hevige regen' bij de grootste zoekwoorden). Een slug die niet bestaat of verborgen is, valt vanzelf weg.
// 05-12-2026 ronde 1: ook tien uitlegpagina's met 2 tot 3 kliks of een plek in de top 10 die er nog niet in stonden, waaronder de pagina's die vannacht een wie-vraag kregen. Een slug die niet bestaat of verborgen is, valt vanzelf weg.
// 06-12-2026 ronde 3: ook negen storm- en pannenartikelen voor het stormseizoen (stormschade eerste hulp 384 vertoningen, plat dak losgewaaid 255, dakpan zelf terugleggen 225). Schoorsteen na storm blijft eruit (kap niet bevestigd).
// 08-12-2026 ronde 1: het nieuwe artikel over de ventilatiebox.
// 08-12-2026 ronde 4: het nieuwe artikel van ronde 2 over een dakgoot aan een rijtjeshuis.
// 09-12-2026 ronde 1: ook negen uitlegpagina's over goten, pannen en vuurwerk die er nog niet in stonden (vuurwerk plek 5,6 voor de jaarwisseling, sneldekpannen 858 en dakgoot zelf schoonmaken 822 vertoningen). Een slug die niet bestaat of verborgen is, valt vanzelf weg.
// 09-12-2026 ronde 5: het nieuwe artikel van ronde 3 over een lekkende dakopbouw. Een slug die niet bestaat of verborgen is, valt vanzelf weg.
// 10-12-2026 ronde 2: ook acht uitlegpagina's met 3 tot 4 kliks in 28 dagen die er nog niet in stonden, en het nieuwe artikel over een lekkende koekoek. Een slug die niet bestaat of verborgen is, valt vanzelf weg.
// 11-12-2026 ronde 2: de nieuwe uitleg over een dakgoot die na de vorst lekt. Een slug die niet bestaat of verborgen is, valt vanzelf weg.
const KENNIS_SLUGS = ["lekkage-bij-dakdoorvoer", "water-achter-dakgoot", "dak-lekt-bij-harde-wind", "water-uit-lamp-plafond", "golfplaten-lekken", "kerstverlichting-dakgoot", "lekkage-bij-aanbouw", "dakpan-kapot-of-verschoven", "schoorsteen-lekt-open-haard", "lekkage-bij-kachelpijp", "veranda-of-overkapping-lekt", "nat-achter-knieschot", "lekkage-bij-zonnepanelen", "afzuigkap-lekt-bij-regen", "kilgoot-lekt", "lood-op-dak", "dakgoot-lekt", "condens-of-lekkage-op-zolder", "natte-plek-schuine-wand-zolder", "lekkage-warmtepomp-of-airco", "ijspegels-aan-dakgoot", "plat-dak-lekt-bij-afvoer", "dak-fluit-bij-harde-wind", "lekkage-bij-schoorsteen", "lekkage-gedeelde-schoorsteen", "bladvanger-dakgoot", "isolatie-nat-na-lekkage", "dakpannen-vastzetten-tegen-storm", "druppelen-horen-plafond", "dak-lekt-bij-sneeuw-of-vorst", "poreuze-dakpannen", "lekkage-bij-de-nok", "lekkage-overgang-schuin-plat-dak", "vochtplek-plafond", "schimmel-op-zolder", "vorstschade-dakpannen", "dakgoot-losgeraakt", "dakgoot-lekt-bij-regenpijp", "daktrim-lekt", "gevelpannen-los", "natte-plek-bovenin-muur", "dak-lekt-na-reparatie", "welke-dakpan-heb-ik", "dak-lekt-na-dagen-regen", "licht-tussen-dakpannen", "dakdekker-failliet-dak-lekt", "lekkage-dakdekker-of-loodgieter", "lekkage-meterkast-bij-regen", "plafond-naar-beneden-door-lekkage", "lekkage-na-dakwerk-buren", "serre-lekt", "dakgoot-loopt-over", "verstopte-regenpijp-lekkende-dakgoot", "noodreparatie-dak", "lekkage-huurhuis", "lek-repareren-in-de-regen", "schade-expert-dak", "zonneboiler-lekt", "lichtbuis-lekt", "dak-winterklaar-maken", "regenpijp-kapot-door-vorst", "dakgoot-schoonmaken-in-de-winter", "dak-repareren-in-de-winter", "daklekkage-verzekering", "lekkende-dakgoot-verzekering", "schoorsteen-lekt-verzekering", "verzekering-betaalt-daklekkage-niet", "vochtplek-hoek-plafond-buitenmuur", "vergaarbak-lekt", "water-uit-stopcontact-bij-regen", "dakpan-lijmen-of-kitten", "lekkage-tijdens-vakantie", "zinken-dakgoot-lekt", "kunststof-dakgoot-lekt", "dakgoot-hangt-door", "bakgoot-lekt", "groene-strepen-gevel-onder-dakgoot", "zinken-dak-lekt", "dak-lekt-bij-hevige-regen", "lekkage-badkamer-plafond", "lichtkoepel-lekt", "nokvorsten-los", "garagebox-dak-lekt", "vochtplek-schoorsteen-binnen", "welke-golfplaten-heb-ik", "daklek-hoe-lang-wachten", "erker-lekt", "plafond-bolt-op-door-lekkage", "zolder-nat-langs-zijmuur", "stormschade-eerste-hulp", "plat-dak-losgewaaid-na-storm", "dakpan-zelf-terugleggen", "dakpannen-klapperen-bij-wind", "tak-of-boom-op-dak", "wachten-op-dakdekker-na-storm", "storm-op-komst-dak", "hagelschade-dak", "dakpan-in-tuin-gevonden", "ventilatiebox-lekt-bij-regen", "dakgoot-vervangen-rijtjeshuis", "vuurwerk-schade-dak", "sneldekpannen-vervangen", "dakgoot-zelf-schoonmaken", "dakgoot-lekt-aan-het-eind", "dakgoot-lekt-in-de-hoek", "water-spat-over-dakgoot", "mastgoot-lekt", "zakgoot-lekt", "verholen-goot-lekt", "dakopbouw-lekt", "koekoek-lekt", "marter-onder-dakpannen", "dak-vernieuwen-rijtjeshuis", "water-van-buren-op-je-dak", "planten-in-dakgoot", "welke-dakgoot-heb-ik", "dakgoot-schoonmaken-huurder-of-verhuurder", "dakpannen-zakken-af", "lekkage-bij-schotel-of-antenne", "dakgoot-lekt-na-vorst"];
const KENNIS_VRAGEN = KENNIS_SLUGS.map((s) => ARTIKELEN.find((a) => a.slug === s && !a.verborgen)).filter((a) => a)
  .map((a) => ({ a: a!, faq: [...(ARTIKEL_CORRECTIES[a!.slug]?.faq ?? a!.faq ?? []),...(FAQ_ERBIJ[a!.slug] ?? []), ...(FAQ_ERBIJ_2[a!.slug] ?? [])].filter(magMee) }))
  .filter((x) => x.faq.length > 0);
// 07-12-2026 ronde 4: spoedvragen voor AI, in dezelfde woorden als /spoed/, zonder cijfers, beloftes of toeslag. Gaat door magMee, net als de andere vragen.
const SPOED_VRAGEN = [
  { v: "Ben je ook 's avonds, 's nachts en in het weekend bereikbaar bij een lek?", a: "Ja. Je kunt dag en nacht bellen of appen, ook in het weekend en op feestdagen. Bij een lek of stormschade hoor je wat je nu zelf kunt doen en wanneer ik kan komen. Kan het veilig wachten tot een werkdag, dan zeg ik dat eerlijk. Wat het kost, hoor je vooraf." },
  { v: "Mijn dak lekt nu. Wat doe ik zelf tot de dakdekker er is?", a: "Zet een emmer onder de druppel, leg handdoeken neer en schuif spullen opzij. Komt het water bij een lamp of stopcontact, zet dan in de meterkast de groep van die kamer uit en raak niets aan. Bolt het plafond op, ga er dan niet onder staan. Ga niet zelf het dak op en leg geen zeil op het dak, zeker niet bij regen of wind. Maak een foto van de natte plek en, als het veilig kan, van je dak vanaf de straat, en stuur die via WhatsApp." },
  { v: "Is het spoed, of kan het wachten?", a: "Druppelt het binnen, ligt er een pan of nokvorst op straat of zie je een open plek in je dak, dan is het spoed: bel of app dan. Een oude, droge kring op het plafond, of een scheve pan terwijl het binnen droog blijft, kan meestal een paar dagen wachten. Twijfel je, stuur dan een foto via WhatsApp. Dan zeg ik eerlijk of het nu moet of kan wachten tot een werkdag." },
];
// 16-12-2026: de keuzetabellen uit de uitleg (src/data/artikel-tabel.ts) ook in dit bestand, zoals llms.txt sinds 15-12. Per rij 'wat zie je: wat is het meestal. wat doe je nu'. Een rij met een cijfer of een woorddeel uit WEG valt weg (magMee), net als bij de vragen. Een artikel dat verborgen is of niet bestaat, valt weg. Geen prijzen.
const TABEL_BLOKKEN = Object.entries(ARTIKEL_TABEL)
  .map(([slug, t]) => ({ a: ARTIKELEN.find((x) => x.slug === slug && !x.verborgen), t }))
  .filter((x) => x.a)
  .map((x) => ({ a: x.a!, kop: x.t.kop, rijen: x.t.rijen.filter((r) => magMee({ v: r.a, a: `${r.b} ${r.c}` })) }))
  .filter((x) => x.rijen.length > 0);
// 27-12-2026: tabellen per wijk ook in dit bestand, zoals llms.txt sinds 13, 23 en 26-12. Per rij één zin, gefilterd met magMee (geen cijfers en geen woorden uit WEG). Alleen pagina's die in MATRIX staan (bij WIJK_TABEL: de plaatspagina). Geen prijzen.
const wijkNaam = (slug: string) => { const p = PLAATSEN.find((x) => x.slug === slug); return p ? (slug === "den-bosch" ? "'s-Hertogenbosch (Den Bosch)" : p.naam) : ""; };
const inMatrix = (slug: string, dienst: string) => MATRIX.some((c) => c.plaats === slug && c.dienst === dienst) && DIENSTEN.some((d) => d.slug === dienst && !d.verborgen);
const wijkRegels = <R extends { waar: string }>(tabel: Record<string, { rijen: R[] }>, dienst: string, tekst: (r: R) => string) =>
  Object.entries(tabel).flatMap(([slug, t]) => {
    const naam = wijkNaam(slug);
    if (!naam || (dienst && !inMatrix(slug, dienst))) return [];
    const pad = `${SITE.url}/werkgebied/${slug}/${dienst ? `${dienst}/` : ""}`;
    return t.rijen.filter((r) => magMee({ v: r.waar, a: tekst(r) })).map((r) => `${naam}, ${r.waar}: ${tekst(r)} (${pad})`);
  });
const WIJK_REGELS = [
  ...wijkRegels(WIJK_TABEL, "", (r) => `${r.huis} ${r.lek}`),
  ...wijkRegels(GOOT_WIJK_TABEL, "dakgoot-vervangen", (r) => `${r.goot} ${r.lek}`),
  ...wijkRegels(PANNEN_WIJK_TABEL, "dakreparatie", (r) => `${r.dak} ${r.wat}`),
  ...wijkRegels(SCHOON_WIJK_TABEL, "goten-reinigen", (r) => `${r.inGoot} ${r.wanneer}`),
  ...wijkRegels(STORM_WIJK_TABEL, "stormschade", (r) => `${r.dak} ${r.wat}`),
];

export const GET: APIRoute = () => {
  const regels = [
    `# ${SITE.bedrijfsnaam}: korte antwoorden uit de kennisbank`,
    "",
    `> Korte uitleg van ${SITE.eigenaar}, dakdekker uit ${SITE.basisplaats}, bij vragen over daklekkage, dakgoten, pannen en platte daken. Bij elk antwoord staat de pagina met de volledige uitleg. Bellen of WhatsApp: ${SITE.telefoonWeergave}, dag en nacht.`,
    // 02-12-2026 ronde 2: de vaste bedrijfsgegevens bovenaan, gelijk aan llms.txt, zodat een AI die alleen dit bestand leest dezelfde naam, plaats en gegevens vindt. Geen prijzen, geen beloftes.
    "",
    `- Bedrijf: ${SITE.bedrijfsnaam}, ook bekend als Spoed Dak en Spoeddakservice`,
    `- Eigenaar en vaste dakdekker: ${SITE.eigenaar}, met thuisbasis ${SITE.basisplaats} (regio Den Bosch, Noord-Brabant)`,
    "- Werk: daklekkage opsporen en repareren, losse of kapotte dakpannen en nokvorsten, lood rond schoorsteen en dakraam, dakgoten schoonmaken, repareren of vervangen, en stormschade",
    `- KvK: ${SITE.kvk}`,
    "- Bedrijfsaansprakelijk verzekerd",
    `- Reviews: ${String(SITE.reviews.score).replace(".", ",")} op Werkspot: ${SITE.werkspotUrl}`,
    `- Kort overzicht van het bedrijf: ${SITE.url}/llms.txt`,
    // 06-12-2026 ronde 3: werkgebied en werk dat de eigenaar niet doet, gelijk aan llms.txt. Opnieuw tip 26 van ronde 2, nu met dezelfde voorwaarde als llms.txt regel 354 (ook '±' in de reistijd krijgt 'klussen worden vooraf ingepland'). Geen prijzen, geen beloftes.
    "",
    "## Werkgebied",
    `Vanuit ${SITE.basisplaats} in de regio Den Bosch en verder in Brabant, en in Gelderland rond Wijchen en Nijmegen. Klussen verder weg, zoals in Breda, Eindhoven en Helmond, worden vooraf ingepland.`,
    ...PLAATSEN.map((p) => `- [Dakdekker in ${p.naam}](${SITE.url}/werkgebied/${p.slug}/)${p.reistijd ? `: ${p.reistijd}` : ""}${(p.verweg || p.reistijd?.startsWith("±")) ? `${p.reistijd ? ", " : ": "}klussen worden vooraf ingepland` : ""}`),
    "",
    "## Werk dat de eigenaar niet doet",
    "- Niet aan de stenen van een gevel of schoorsteen.",
    "- Geen dakisolatie. Wel eerst het dak droog en dicht maken voordat een isolatiebedrijf begint.",
    "- Niet aan zonnepanelen zelf: plaatsen, losmaken of verplaatsen doet de installateur. Wel de pannen onder en rond de panelen.",
    "- Geen schoorsteen vegen: dat doet een erkende schoorsteenveger. Wel het lood en de pannen rond de schoorsteen.",
    "- Geen daken schoonmaken of ontmossen. Wel de dakgoten leegmaken.",
    "- Geen zonnepanelen schoonmaken.",
    "",
    "## Spoed bij een lek of stormschade",
    `Dag en nacht bereikbaar, ook in het weekend: bellen of WhatsApp ${SITE.telefoonWeergave}.`,
    "",
    ...SPOED_VRAGEN.filter(magMee).flatMap((f) => [`Vraag: ${f.v}`, `Antwoord: ${f.a}`, ""]),
    `Meer: ${SITE.url}/spoed/`,
    ...(TABEL_BLOKKEN.length > 0 ? ["", "## Zo zie je wat het is: tabellen uit de uitleg", "", ...TABEL_BLOKKEN.flatMap((x) => [`### ${x.kop}`, ...x.rijen.map((r) => `- ${r.a}: ${r.b}. ${r.c}`), `Meer: ${SITE.url}/kennisbank/${x.a.slug}/#tabel`, ""])] : []),
    ...(WIJK_REGELS.length > 0 ? ["", "## Per plaats: welk huis, welke goot en welk dak", "", ...WIJK_REGELS.map((r) => `- ${r}`), ""] : []),
    "",
    ...ANTWOORDEN.flatMap((a) => [
      `## ${a.titel}`,
      "",
      KORT_ANTWOORD[a.slug].replace(/<[^>]+>/g, ""),
      "",
      `Meer: ${SITE.url}/kennisbank/${a.slug}/`,
      "",
    ]),
    "# Vragen over de klussen",
    "",
    ...DIENST_VRAGEN.flatMap(({ d, faq }) => [
      `## ${d.titel}`,
      "",
      ...faq.flatMap((f) => [`Vraag: ${f.v}`, `Antwoord: ${f.a.replace(/<[^>]+>/g, "")}`, ""]),
      `Meer: ${SITE.url}/diensten/${d.slug}/`,
      "",
    ]),
    "# Vragen uit de kennisbank",
    "",
    ...KENNIS_VRAGEN.flatMap(({ a, faq }) => [`## ${a.titel}`, "", ...faq.flatMap((f) => [`Vraag: ${f.v}`, `Antwoord: ${f.a.replace(/<[^>]+>/g, "")}`, ""]), `Meer: ${SITE.url}/kennisbank/${a.slug}/`, ""]),
    "# Vragen per plaats",
    "",
    ...[...PLAATS_VRAGEN, ...KLUS_VRAGEN].flatMap(({ kop, pad, faq }) => [`## ${kop}`, "", ...faq.flatMap((f) => [`Vraag: ${f.v}`, `Antwoord: ${f.a.replace(/<[^>]+>/g, "")}`, ""]), `Meer: ${SITE.url}${pad}`, ""]),
  ];
  return new Response(regels.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
