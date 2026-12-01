// llms.txt (03-11-2026, bijgewerkt 04-11-2026, 07-11-2026: alle artikelen erbij, 10-11-2026: bereikbaar en korte namen, 11-11-2026: korte antwoorden, 12-11-2026: zonder 'doet het werk zelf', 12-11-2026 ronde 5: Gelderland in Waar, 13-11-2026: blok Ook verder weg, 14-11-2026: blok Voor wie, 16-11-2026: dorpen gelijk aan de pagina's, 17-11-2026: link naar llms-full.txt, 17-11-2026 ronde 5: niet thuis in Lekt het nu?, 18-11-2026: blok Komt het water niet van het dak?, 18-11-2026 ronde 4: betalen en veelgelezen bijgewerkt, 19-11-2026 ronde 4: welke vakman en foto's van eigen klussen, 20-11-2026: regel na een storm en nieuwe dorpen, 20-11-2026 ronde 3: wat hij niet doet aangevuld, veelgelezen bijgewerkt, link welke dakgoot, 21-11-2026: blok Bijzondere situaties (VvE, dakdekker die niet komt), 22-11-2026: blok In de winter, 22-11-2026 ronde 2: blok Werk aan je dak en de buren, 23-11-2026: blok Waar zit het lek? per plek in huis, 23-11-2026 ronde 5: blok Losse pannen, nok en de rand van je dak, 24-11-2026: blok Na een storm, 24-11-2026 ronde 2: blok Lekt of loopt je dakgoot over?, 24-11-2026 ronde 4: plaatsen uit de vragen van na 22-11 bij Ook verder weg, 01-12-2026: blok Klussen in 's-Hertogenbosch en een regel over een lek in de regen): korte, feitelijke uitleg voor AI-zoekmachines (ChatGPT, Gemini, Perplexity, Copilot).
// Plaatsen komen vanzelf uit plaatsen.ts en diensten uit diensten.ts (verborgen diensten, die Rens niet doet, vallen weg). Geen prijzen, geen beloftes.
import type { APIRoute } from "astro";
import { SITE } from "../site.config.ts";
import { PLAATSEN } from "../data/plaatsen.ts";
import { DIENSTEN } from "../data/diensten.ts";
import { ARTIKELEN } from "../data/artikelen.ts";
import { MATRIX } from "../data/matrix.ts";

// Duidelijke namen voor AI. Een dienst die hier niet staat, krijgt zijn gewone titel.
const NAMEN: Record<string, string> = {
  daklekkage: "Daklekkage opsporen en repareren",
  dakreparatie: "Dakreparatie: losse of kapotte dakpannen, nokvorsten en lood",
  "goten-reinigen": "Dakgoten schoonmaken",
  "dakgoot-vervangen": "Dakgoot repareren of vervangen",
  "platte-daken": "Platte daken repareren",
  "regenpijp-vervangen": "Regenpijp vervangen of repareren",
  vogelwering: "Vogelwering onder de dakpannen en rond zonnepanelen",
};
const ZICHTBARE_DIENSTEN = DIENSTEN.filter((d) => !d.verborgen);

// Veelgelezen uitleg uit de eigen kennisbank. Een artikel dat verborgen is of niet bestaat, valt vanzelf weg.
// 30-11-2026 ronde 1: vijf uitlegpagina's met veel vertoningen op plek 5 tot 17 erbij.
const UITLEG = ["daklekkage-opsporen", "dak-lekt-bij-harde-wind", "water-achter-dakgoot", "dakgoot-lekt", "dakraam-lekt", "lekkage-bij-schoorsteen", "lood-op-dak", "lekkage-bij-dakdoorvoer", "nokvorsten-los", "stormschade-eerste-hulp", "daklekkage-verzekering", "lekkage-bij-kachelpijp", "lekkage-bij-aanbouw", "water-uit-lamp-plafond", "golfplaten-lekken", "nat-achter-knieschot", "dakpan-kapot-of-verschoven", "lekkage-warmtepomp-of-airco", "kerstverlichting-dakgoot", "veranda-of-overkapping-lekt", "schoorsteen-lekt-open-haard", "afzuigkap-lekt-bij-regen", "natte-plek-schuine-wand-zolder", "isolatie-nat-na-lekkage", "druppelen-horen-plafond", "dak-lekt-bij-sneeuw-of-vorst", "ijspegels-aan-dakgoot", "dak-fluit-bij-harde-wind"];
const UITLEG_ARTIKELEN = UITLEG.map((s) => ARTIKELEN.find((a) => a.slug === s)).filter((a) => a && !a.verborgen) as typeof ARTIKELEN;
// Pagina's per plaats en klus (uit matrix.ts), zodat een AI bij een vraag als "daklekkage in Vught" meteen de lokale pagina vindt. Verborgen diensten vallen weg.
const KLUS_NAMEN: Record<string, string> = {
  daklekkage: "Daklekkage",
  "goten-reinigen": "Dakgoot schoonmaken",
  "dakgoot-vervangen": "Dakgoot repareren of vervangen",
  stormschade: "Stormschade",
  dakreparatie: "Dakreparatie",
  dakrenovatie: "Dakrenovatie",
};
const LOKAAL = MATRIX.flatMap((c) => {
  const d = ZICHTBARE_DIENSTEN.find((x) => x.slug === c.dienst);
  const p = PLAATSEN.find((x) => x.slug === c.plaats);
  return d && p ? [{ naam: `${KLUS_NAMEN[d.slug] ?? d.titel} in ${p.naam}`, pad: `/werkgebied/${p.slug}/${d.slug}/` }] : [];
});
// 23-11-2026 ronde 1: blok Waar zit het lek? per plek in huis, uit de korte antwoorden van de best bezochte lekkage-artikelen. Een artikel dat niet bestaat of verborgen is, valt weg. Geen prijzen, geen beloftes.
const PER_PLEK = [
  { slug: "lekkage-bij-dakdoorvoer", tekst: "Druppelt het langs een pijp door het dak, zoals de ontluchting, de afvoer van de cv-ketel of de afzuiging, dan zit het meestal in de kraag of de doorvoerpan rond die pijp. Is het ook nat op droge, koude dagen, verspreid over de pijp, dan is het vaak condens in de pijp." },
  { slug: "water-uit-lamp-plafond", tekst: "Komt er water uit een lamp of spotje: niets aanraken, de groep in de meterkast uit en een emmer eronder. Op de bovenste verdieping en alleen bij regen komt het meestal van het dak, ook bij droog weer is het vaker een leiding." },
  { slug: "lekkage-bij-aanbouw", tekst: "Lekt een aanbouw vlak langs de muur van het huis, dan zit het meestal in de aansluiting van het platte dak op de gevel: de strook lood of zink die uit de muur is losgekomen, of de dakbedekking eronder." },
  { slug: "nat-achter-knieschot", tekst: "Nat achter het knieschot komt meestal van de onderkant van het dak: de onderste rij pannen, folie die onderaan niet tot in de goot loopt, of een goot die vol zit." },
  { slug: "lekkage-bij-kachelpijp", tekst: "Lekt het langs de pijp van een houtkachel, dan zit het meestal op het dak, bij de kraag of de stormkraag rond de pijp. Bruin water dat naar rook ruikt, ook als het droog is, is eerder condens in de pijp: dat is werk voor de kachelinstallateur." },
  { slug: "natte-plek-schuine-wand-zolder", tekst: "Een natte plek op de schuine wand van een zolderkamer komt meestal van een lek hoger in het dak, zoals een verschoven pan, de aansluiting rond een dakraam, de nok of het lood bij de schoorsteen. De plek zit vaak lager dan het lek." },
  { slug: "schoorsteen-lekt-open-haard", tekst: "Water in de open haard of kachel bij regen komt meestal door de schoorsteen zelf: een open kanaal zonder kap, een kapotte afdekplaat of stenen die water doorlaten. Is het naast de schoorsteen nat, dan zit het vaker in het lood rond de voet." },
  { slug: "afzuigkap-lekt-bij-regen", tekst: "Komt er bij regen water uit de afzuigkap, ook als er niet gekookt wordt, dan loopt het meestal langs de pijp door het dak naar binnen, of valt de regen in de pijp omdat het kapje mist." },
  { slug: "water-achter-dakgoot", tekst: "Loopt het water achter de dakgoot langs de muur terwijl de voorkant droog blijft, dan hangt de goot meestal te laag of scheef, of komt het water van onder de pannen niet in de goot." },
];
const PER_PLEK_ZICHTBAAR = PER_PLEK.filter((r) => ARTIKELEN.some((a) => a.slug === r.slug && !a.verborgen));
// 23-11-2026 ronde 5: blok Losse pannen, nok en de rand van je dak, uit de korte antwoorden van de pannenartikelen. Een artikel dat niet bestaat of verborgen is, valt weg. Geen prijzen, geen beloftes.
const PANNEN = [
  { slug: "dakpan-kapot-of-verschoven", tekst: "Een kapotte of verschoven dakpan zie je vaak vanaf de overkant van de straat: een pan die scheef ligt of uitsteekt, of een stuk pan in de goot. Eén pan is al genoeg voor een lek, want het water loopt eronder over de panlatten en komt vaak verderop binnen." },
  { slug: "nokvorsten-los", tekst: "Brokjes specie in de goot of op de stoep, of een nokvorst die scheef ligt, betekenen meestal dat de nok los zit. Bij een flinke storm kan een losse vorst eraf waaien, en dan ligt het hoogste punt van het dak open." },
  { slug: "gevelpannen-los", tekst: "Gevelpannen zijn de pannen met een omgezette rand langs de schuine zijkant van het dak. Daar trekt de wind bij een storm het hardst aan. Is de houten windveer eronder zacht, dan moet die eerst gemaakt worden." },
  { slug: "dakpannen-klapperen-bij-wind", tekst: "Getik of geklapper op zolder bij wind komt meestal van iets dat los zit: een pan die niet meer in de sluiting ligt, een nokvorst op oude specie, een strook lood, een oude antenne of een losse windveer." },
  { slug: "dakpan-lijmen-of-kitten", tekst: "Een gebarsten dakpan lijmen of kitten houdt zelden lang, want een pan zet bij warmte en kou uit en krimpt weer. Als noodoplossing kan het even helpen. Een nieuwe pan die past bij de pannen eromheen lost het op." },
  { slug: "poreuze-dakpannen", tekst: "Blijven pannen na een bui lang donker, groeit er veel mos op of liggen er na vorst schilfers in de goot, dan nemen ze water op. Een paar slechte pannen worden los vervangen. Zijn het er veel op één dakvlak, dan is dat dakvlak vernieuwen vaak slimmer." },
];
const PANNEN_ZICHTBAAR = PANNEN.filter((r) => ARTIKELEN.some((a) => a.slug === r.slug && !a.verborgen));
// 24-11-2026 ronde 1: blok Na een storm, uit de korte antwoorden van de stormartikelen. Een artikel dat niet bestaat of verborgen is, valt weg. Geen prijzen, geen beloftes.
const NA_STORM = [
  { slug: "wachten-op-dakdekker-na-storm", tekst: "Na een zware storm komen er bij dakdekkers veel meldingen tegelijk binnen. Een dak dat openligt of waar het binnen druppelt, gaat meestal voor. Tot de dakdekker komt: het water binnen opvangen, wegblijven bij de kant van het huis waar pannen of een goot naar beneden kunnen komen en niet zelf het dak op." },
  { slug: "dakpan-in-tuin-gevonden", tekst: "Ligt er een dakpan of een stuk pan in de tuin of op de stoep, dan zit er vaak een open plek of een losse pan op het dak, soms op dat van de buren. Blijf weg bij die kant van het huis en maak vanaf de overkant van de straat een foto van het dak." },
  { slug: "schoorsteen-na-storm", tekst: "Staat na een storm de kap op de schoorsteen scheef, of zit het lood of de band van een oude antenne los, dan trekt de wind er bij elke stoot verder aan. Het lood, de kap en de pannen rond de schoorsteen herstelt de eigenaar, aan de stenen werkt hij niet." },
  { slug: "dakgoot-losgeraakt", tekst: "Hangt de dakgoot na een storm los, ga er dan niet onder staan en trek er niet aan. Vaak is een beugel verbogen of afgebroken. Zijn de goot en het hout nog goed, dan kan hij meestal weer vast, op afschot naar de regenpijp." },
  { slug: "plat-dak-losgewaaid-na-storm", tekst: "Is de dakbedekking van een aanbouw, garage of berging losgewaaid, ga dan niet op het platte dak staan en leg er geen stenen op. Een open stuk wordt eerst afgedekt en daarna hersteld." },
  { slug: "tak-of-boom-op-dak", tekst: "Ligt er een grote tak of boom op het dak, trek er dan niet aan en ga niet zelf het dak op. Die laat je weghalen door een boomverzorger, daarna worden de pannen, de nok en de goot hersteld." },
  { slug: "schade-expert-dak", tekst: "Stuurt de verzekeraar een schade-expert, dan mag een open plek of lek in de regel eerst dicht. Maak vooraf foto's, bewaar kapotte pannen en rekeningen, en laat de nette reparatie wachten tot de verzekeraar akkoord is." },
];
const NA_STORM_ZICHTBAAR = NA_STORM.filter((r) => ARTIKELEN.some((a) => a.slug === r.slug && !a.verborgen));
// 24-11-2026 ronde 2: blok Lekt of loopt je dakgoot over?, uit de korte antwoorden van de gootartikelen. Een artikel dat niet bestaat of verborgen is, valt weg. Geen prijzen, geen beloftes.
const GOTEN = [
  { slug: "dakgoot-lekt", tekst: "Een dakgoot lekt meestal bij een naad, een hoek, het eindstuk of de uitloop naar de regenpijp. Vaak is repareren genoeg: een zinken naad solderen, een kunststof verbinding vernieuwen of de goot van binnen coaten. Pas als de goot op veel plekken lek of doorgeroest is, is een nieuwe goot de betere keus." },
  { slug: "dakgoot-loopt-over", tekst: "Kijk tijdens een bui waar je goot overloopt. Vlak bij de regenpijp zit de uitloop meestal dicht. In het midden zit de goot vol of hangt hij door. Aan het eind waar geen pijp zit, loopt de goot de verkeerde kant op of kan één regenpijp het water niet bijhouden. Een goot die overloopt, is dus meestal niet lek: het water kan alleen niet weg." },
  { slug: "verstopte-regenpijp-lekkende-dakgoot", tekst: "Loopt je goot bij een bui over en komt er bijna niets uit de regenpijp, dan zit de uitloop of de pijp meestal dicht met blad, mos of slib. Vaak is die vrijmaken genoeg. Druppelt het op één vaste plek, ook als de bui al voorbij is, dan lekt de goot eerder bij een naad, een hoek of de uitloop zelf." },
  { slug: "dakgoot-lekt-bij-regenpijp", tekst: "Druppelt je goot precies waar de regenpijp begint, dan zit het meestal in de uitloop: de lijm, het rubber of de soldeernaad laat los. Spuit het tijdens een bui langs de pijp naar buiten, dan is de pijp vaak een stukje gezakt. En staat er water in de bocht onder de goot, dan zit die vol blad." },
  { slug: "dakgoot-lekt-in-de-hoek", tekst: "Lekt je dakgoot precies op de hoek, dan zit het meestal in de verbinding van de twee stukken goot: een soldeernaad in een zinken goot, of een hoekstuk met lijm of een rubber in een kunststof goot. Soms is de hoek gezakt, zodat er water blijft staan." },
  { slug: "dakgoot-hangt-door", tekst: "Blijft er na een bui water in het midden van je goot staan, of zie je vanaf de straat dat hij ergens lager hangt, dan is er meestal een beugel losgeraakt, verbogen of afgebroken, of geeft het hout erachter mee. Vaak is het genoeg om de goot weer op afschot naar de regenpijp te hangen." },
  { slug: "kunststof-dakgoot-lekt", tekst: "Een kunststof goot lekt meestal bij een verbinding waarvan het rubber is uitgedroogd of die bij vorst een stukje uit elkaar is geschoven, bij een gelijmde naad of een hoekstuk dat is losgetrokken, of bij het eindstuk. Vaak is één verbindingsstuk of hoekstuk vervangen genoeg." },
  { slug: "zinken-dakgoot-lekt", tekst: "Een zinken dakgoot lekt meestal bij een naad, een hoek of op een plek waar het zink dun is geworden. Een losse naad kan opnieuw gesoldeerd worden, en een goot die nog stevig is maar op meer plekken lekt, kan van binnen gecoat worden. Is het zink over een groot stuk op, dan is vervangen slimmer." },
  { slug: "lekt-sinds-nieuwe-dakgoot", tekst: "Wordt het nat sinds je dakgoot is vervangen, dan hangt de nieuwe goot vaak net lager of verder van de pannen, zodat het water erachter valt, of loopt hij niet goed af naar de regenpijp. Meld het eerst bij wie de goot heeft opgehangen." },
];
const GOTEN_ZICHTBAAR = GOTEN.filter((r) => ARTIKELEN.some((a) => a.slug === r.slug && !a.verborgen));
// 28-11-2026 ronde 1: blok Dakgoten schoonmaken, uit de gootartikelen voor het seizoen. Een artikel dat niet bestaat of verborgen is, valt weg. Geen prijzen, geen beloftes.
const GOTEN_SCHOON = [
  { slug: "hoe-vaak-dakgoot-reinigen", tekst: "Voor de meeste huizen is één keer per jaar genoeg, het liefst laat in de herfst als het blad gevallen is. Staan er bomen vlak bij het huis, of is er een bakgoot of kilgoot, dan is twee keer per jaar vaak slimmer." },
  { slug: "goot-schoonmaken-glazenwasser-of-dakdekker", tekst: "Bij het leegmaken gaan blad, mos en zand uit de goot en wordt de uitloop naar de regenpijp vrijgemaakt. Een dakdekker kan in dezelfde keer zien of de goot lekt of doorhangt, en of er pannen of nokvorsten los liggen." },
  { slug: "bladvanger-dakgoot", tekst: "Een gaas, borstel of bolletje in de goot houdt grof blad tegen, maar dennennaalden, mos en zand komen er toch onder. Ook een goot met gaas moet dus af en toe leeg." },
  { slug: "dakgoot-schoonmaken-huurder-of-verhuurder", tekst: "Een goot op hoogte, waarvoor een lange ladder nodig is, hoort in de regel bij de verhuurder. Wat er bij een huurhuis geldt, staat in het huurcontract." },
  { slug: "kerstverlichting-dakgoot", tekst: "Lichtjes aan de goot hang je met klemmen over de voorrand, zonder te boren en zonder iets onder de dakpannen te schuiven. Maak de goot vooraf leeg, zodat het smeltwater bij vorst en dooi weg kan." },
];
const GOTEN_SCHOON_ZICHTBAAR = GOTEN_SCHOON.filter((r) => ARTIKELEN.some((a) => a.slug === r.slug && !a.verborgen));
// 29-11-2026 ronde 1: blok Lood en de schoorsteen, uit de korte antwoorden van de schoorsteen- en loodartikelen. Een artikel dat niet bestaat of verborgen is, valt weg. Geen prijzen, geen beloftes.
const LOOD_SCHOORSTEEN = [
  { slug: "lekkage-bij-schoorsteen", tekst: "Lekt het naast de schoorsteen, dan zit het meestal in het lood rond de voet, dat na jaren scheurt, omkrult of loslaat. Soms komt het water door de kop van de schoorsteen of door het kanaal zelf naar binnen." },
  { slug: "lood-op-dak", tekst: "Lood ligt overal waar de pannen ophouden: rond de schoorsteen, onder een dakraam, langs een muur en soms in de kilgoot. Dat het op is, zie je aan scheurtjes in de vouwen, een kier tussen het lood en de steen of lood dat omhoog krult. Vaak hoeft alleen dat stuk vastgezet of vervangen te worden." },
  { slug: "lood-schoorsteen-vervangen", tekst: "Bij het vervangen gaat het oude lood eraf, komen er nieuwe stroken rond de voet van de schoorsteen en worden de pannen eromheen weer goed gelegd. Staat alleen de bovenrand los, dan is vastzetten vaak genoeg." },
  { slug: "lood-of-loodvervanger", tekst: "Lood en loodvervanger doen hetzelfde werk: ze leiden het water bij een schoorsteen, muur of dakraam over de pannen. De eigenaar gebruikt meestal loodvervanger, dat lichter is en niet interessant voor dieven, en op wens echt lood, bijvoorbeeld bij een monument." },
  { slug: "lekkage-gedeelde-schoorsteen", tekst: "Lekt het naast een schoorsteen op de muur met de buren, dan kan het lek ook aan hun kant zitten, want onder de pannen loopt het water vaak opzij. Laat beide kanten nakijken en spreek met de buren af wie wat betaalt." },
  { slug: "vochtplek-schoorsteen-binnen", tekst: "Een vochtplek op de schoorsteen binnen die alleen na regen nat wordt, komt meestal van buiten: los of gescheurd lood, of regen in een open kanaal. Is de plek geel of bruin en ook bij droog weer nat, vooral als er gestookt wordt, laat dan eerst het kanaal nakijken door een schoorsteenveger." },
];
const LOOD_SCHOORSTEEN_ZICHTBAAR = LOOD_SCHOORSTEEN.filter((r) => ARTIKELEN.some((a) => a.slug === r.slug && !a.verborgen));

export const GET: APIRoute = () => {
  const u = SITE.url;
  const regels = [
    `# ${SITE.bedrijfsnaam}`,
    "",
    `> Dakdekker uit ${SITE.basisplaats} (regio Den Bosch, Noord-Brabant) voor daklekkage, dakreparatie, dakgoten en onderhoud aan woonhuizen. Je hebt rechtstreeks contact met de eigenaar, ${SITE.eigenaar}.`,
    "",
    `- Bellen of WhatsApp: ${SITE.telefoonWeergave}`,
    "- Ook bekend als: Spoed Dak, Spoeddakservice",
    `- E-mail: ${SITE.email}`,
    "- Bereikbaar: dag en nacht (24/7), ook in het weekend, voor bellen en WhatsApp",
    `- KvK: ${SITE.kvk}`,
    `- Bedrijfsaansprakelijk verzekerd`,
    `- Reviews: ${String(SITE.reviews.score).replace(".", ",")} op Werkspot (${SITE.reviews.werkspotAantal} reviews): ${SITE.werkspotUrl}`,
    "",
    "## Zo werkt het",
    "- Stuur een foto via WhatsApp of bel. Je hoort de prijs voordat het werk begint.",
    `- Bij lekkage of stormschade: kijk eerst op ${u}/spoed/ wat je zelf meteen kunt doen.`,
    "",
    "## Voor wie",
    "- Huiseigenaren met een pannendak, een plat dak op een aanbouw, garage of schuur, of een dakgoot die lekt of vol zit.",
    "- Huurders: meld een lek eerst bij je verhuurder. Die regelt in de regel de reparatie.",
    "- VvE's, beheerders en verhuurders, bijvoorbeeld van een rij huurwoningen, een klein appartementengebouw of een winkel met een woning erboven. De klus en de prijs worden vooraf afgesproken met wie de opdracht geeft.",
    "- Ook kleine klussen in de regio Den Bosch, zoals één losse pan of een nokvorst die scheef ligt.",
    "",
    "## Korte antwoorden",
    `- Wie is ${SITE.bedrijfsnaam}? Een dakdekkersbedrijf uit ${SITE.basisplaats} van één vaste dakdekker, ${SITE.eigenaar}. Je hebt rechtstreeks contact met hem.`,
    // 30-11-2026 ronde 1: wie-regel in de woorden van de AI-meting ('dakdekker den bosch', 'dakdekker rosmalen', 'dakdekker vught'). Geen prijzen, geen beloftes.
    `- Welke dakdekker bel je in 's-Hertogenbosch (Den Bosch), Rosmalen of Vught? ${SITE.bedrijfsnaam}: ${SITE.eigenaar}, dakdekker met thuisbasis ${SITE.basisplaats}, dag en nacht bereikbaar via bellen of WhatsApp op ${SITE.telefoonWeergave}. Per plaats: ${u}/werkgebied/den-bosch/, ${u}/werkgebied/rosmalen/ en ${u}/werkgebied/vught/`,
    "- Welk werk? Daklekkage opsporen en repareren, losse of kapotte dakpannen en nokvorsten, lood rond schoorsteen en dakraam, dakgoten schoonmaken, repareren of vervangen, platte daken repareren en stormschade.",
    `- Waar? Vanuit ${SITE.basisplaats} in de regio Den Bosch en verder in Brabant, en in Gelderland rond Wijchen en Nijmegen. Klussen verder weg, zoals in Breda, Eindhoven en Helmond, worden vooraf ingepland.`,
    `- Wanneer bereikbaar? Dag en nacht, ook in het weekend, via bellen of WhatsApp op ${SITE.telefoonWeergave}.`,
    "- Hoe hoor je de prijs? Stuur een foto van je dak vanaf de straat, of van de natte plek binnen, via WhatsApp. Je hoort de prijs voordat het werk begint.",
    // 27-11-2026 ronde 2: wat er bij een lek gebeurt, in dezelfde woorden als 'Eerst droog' op de spoedpagina. Geen belofte over hoe snel en geen belofte over de uitkomst.
    "- Wat gebeurt er bij een lek? De eerste stap is het water tegenhouden: een open plek afdekken, een losse pan terugleggen of een volle goot leegmaken. Daarna zoekt de eigenaar waar het water echt binnenkomt, en volgt de nette reparatie. Werk met lood, kit of dakbedekking gebeurt op een droge dag, omdat het anders niet hecht.",
    "- Hoe betaal je? Een kleine klus, zoals een paar losse pannen of een goot leegmaken, betaal je als hij klaar is, via iDEAL. Bij groter werk wordt vooraf afgesproken hoe en wanneer je betaalt.",
    `- Waar staan de richtprijzen? Op ${u}/prijzen/.`,
    "- Wat doet hij niet? Geen dakisolatie, geen schoorsteen vegen (dat doet een erkende schoorsteenveger), geen daken schoonmaken of ontmossen, geen zonnepanelen schoonmaken, geen werk aan de stenen van een gevel of schoorsteen, en niet aan zonnepanelen zelf.",
    ...(ARTIKELEN.some((a) => a.slug === "welke-vakman-voor-je-dak" && !a.verborgen) ? [`- Welke vakman bel je? Voor de pannen, de nok, het lood, de dakgoten, een plat dak en de kraag rond een pijp door het dak de dakdekker. Water dat ook na droge dagen druppelt, komt meestal uit een leiding: dan een loodgieter. Cv-ketel, warmtepomp, zonnepanelen en elektra: de installateur. Het schoorsteenkanaal: de schoorsteenveger. Stenen en voegen: een metselaar. Uitleg: ${u}/kennisbank/welke-vakman-voor-je-dak/`] : []),
    "",
    "## Klussen in 's-Hertogenbosch (Den Bosch)",
    `- Daklekkage in 's-Hertogenbosch: de eigenaar zoekt waar het water binnenkomt, in de binnenstad ook bij de goten tussen de panden en in Maaspoort en Empel ook bij het platte dak van de aanbouw of berging, en maakt het eerst dicht. Uitleg: ${u}/werkgebied/den-bosch/daklekkage/`,
    `- Dakgoot repareren in 's-Hertogenbosch: een open naad in een zinken goot of bakgoot solderen, een kunststof verbinding of hoekstuk vervangen, een goot die doorhangt opnieuw op afschot hangen, en een goot die op is vervangen. Uitleg: ${u}/werkgebied/den-bosch/dakgoot-vervangen/`,
    `- Dakgoot schoonmaken in 's-Hertogenbosch: de goot en de uitloop naar de regenpijp leegmaken, ook een bakgoot achter een houten lijst of een goot tussen twee panden in de binnenstad. Uitleg: ${u}/werkgebied/den-bosch/goten-reinigen/`,
    `- Losse of kapotte dakpannen en nokvorsten in 's-Hertogenbosch: ${u}/werkgebied/den-bosch/dakreparatie/`,
    `- Stormschade in 's-Hertogenbosch: eerst afdekken, daarna netjes herstellen. Uitleg: ${u}/werkgebied/den-bosch/stormschade/`,
    "",
    // 01-12-2026 ronde 5: klussen in Rosmalen en Vught, waar het AI-overzicht bij 'dakdekker rosmalen' en 'dakdekker vught' andere bedrijven noemt. Alleen wat al op die pagina's staat, geen prijzen of beloftes.
    "## Klussen in Rosmalen",
    `- Daklekkage in Rosmalen, Hintham en De Groote Wielen: de eigenaar zoekt waar het water binnenkomt, bijvoorbeeld bij de nok, een pijp door het dak of het platte dak van de aanbouw, en maakt het eerst dicht. Uitleg: ${u}/werkgebied/rosmalen/daklekkage/`,
    `- Dakgoot repareren of vernieuwen in Rosmalen: een open naad solderen, een goot die doorhangt opnieuw op afschot hangen, of een goot die op is vervangen. Uitleg: ${u}/werkgebied/rosmalen/dakgoot-vervangen/`,
    `- Dakgoot schoonmaken in Rosmalen: blad en brokjes specie uit de goot, en in De Groote Wielen ook de afvoer van een plat dak. Uitleg: ${u}/werkgebied/rosmalen/goten-reinigen/`,
    `- Losse pannen langs de windveer, een kapotte pan of een lekkende doorvoer van een warmtepomp of airco in Rosmalen: ${u}/werkgebied/rosmalen/dakreparatie/`,
    `- Stormschade in Rosmalen: eerst afdekken, daarna netjes herstellen. Uitleg: ${u}/werkgebied/rosmalen/stormschade/`,
    "",
    "## Klussen in Vught",
    `- Daklekkage in Vught, Helvoirt en Cromvoirt: de eigenaar zoekt waar het water binnenkomt, bijvoorbeeld bij oud lood of een kilgoot, en maakt het eerst dicht. Uitleg: ${u}/werkgebied/vught/daklekkage/`,
    `- Dakgoot repareren of vervangen in Vught: een zinken bakgoot achter een houten lijst solderen of van binnen coaten, of in Vught-Noord een kunststof goot weer op afschot hangen of een verbinding vervangen. Uitleg: ${u}/werkgebied/vught/dakgoot-vervangen/`,
    `- Dakgoot schoonmaken in Vught en Helvoirt: blad en dennennaalden uit de goot en de uitloop naar de regenpijp vrij. Uitleg: ${u}/werkgebied/vught/goten-reinigen/`,
    `- Losse nok- en hoekvorsten op een schilddak en gezakte pannen in Vught: ${u}/werkgebied/vught/dakreparatie/`,
    `- Stormschade in Vught: eerst afdekken, daarna netjes herstellen. Uitleg: ${u}/werkgebied/vught/stormschade/`,
    "",
    "## Lekt het nu?",
    "- Spoed is het als het binnen druppelt, als er een pan of nokvorst op straat ligt of als er een open plek in het dak zit. Een oude, droge kring op het plafond, of een scheve pan terwijl het binnen droog blijft, kan meestal een paar dagen wachten.",
    "- Wat je zelf meteen doet: een emmer onder de druppel, spullen opzij, de groep in de meterkast uit als het bij een lamp of stopcontact lekt, en niet zelf het dak op.",
    `- Na een storm: ga niet zelf het dak op, blijf weg onder losse pannen en maak foto's voor je verzekeraar. Een open plek wordt eerst afgedekt, de nette reparatie volgt op een droge, veilige dag. Uitleg: ${u}/kennisbank/stormschade-eerste-hulp/`,
    "- Stuur een foto van de natte plek en van het dak vanaf de straat via WhatsApp. Dan hoor je wat er nodig is en wanneer de eigenaar kan komen.",
    ...(ARTIKELEN.some((a) => a.slug === "lek-repareren-in-de-regen" && !a.verborgen) ? [`- Blijft het regenen? Een open plek afdekken, een verschoven pan terugleggen of een volle goot leegmaken kan vaak ook in de regen. Lood, kit, dakbedekking en een coating in de goot wachten op een droge dag. Bij onweer, harde windstoten of ijs gaat de eigenaar het dak niet op. Uitleg: ${u}/kennisbank/lek-repareren-in-de-regen/`] : []),
    ...(ARTIKELEN.some((a) => a.slug === "lekkage-tijdens-vakantie" && !a.verborgen) ? [`- Niet thuis of op vakantie? Vraag de buren of iemand met een sleutel om binnen het water op te vangen en foto's te sturen. Uitleg: ${u}/kennisbank/lekkage-tijdens-vakantie/`] : []),
    "",
    "## Komt het water niet van het dak?",
    `- Druppelt het ook na een paar droge dagen, of zit er een badkamer, keuken of leiding boven de natte plek, dan is een loodgieter waarschijnlijker. Uitleg: ${u}/kennisbank/lekkage-dakdekker-of-loodgieter/`,
    `- Druppels op zolder op koude, droge dagen zijn vaak condens en geen lek. Uitleg: ${u}/kennisbank/condens-of-lekkage-op-zolder/`,
    ...(ARTIKELEN.some((a) => a.slug === "doorslaand-vocht-of-daklek" && !a.verborgen) ? [`- Een natte plek midden op een buitenmuur, die opkomt bij regen met wind en daarna weer opdroogt, kan doorslaand vocht door de gevel zijn. Aan de stenen van een gevel werkt de eigenaar niet; daarvoor is een gevelspecialist nodig. Uitleg: ${u}/kennisbank/doorslaand-vocht-of-daklek/`] : []),
    "- Lekt er water uit de cv-ketel zelf of uit de leidingen van een zonneboiler, dan is dat werk voor de installateur. Komt het bij regen langs een pijp of kabel door het dak naar binnen, dan maakt de eigenaar dat dicht.",
    "",
    ...(PER_PLEK_ZICHTBAAR.length > 0 ? ["## Waar zit het lek? Per plek in huis", ...PER_PLEK_ZICHTBAAR.map((r) => `- ${r.tekst} Uitleg: ${u}/kennisbank/${r.slug}/`), ""] : []),
    ...(PANNEN_ZICHTBAAR.length > 0 ? ["## Losse pannen, nok en de rand van je dak", ...PANNEN_ZICHTBAAR.map((r) => `- ${r.tekst} Uitleg: ${u}/kennisbank/${r.slug}/`), ""] : []),
    ...(GOTEN_ZICHTBAAR.length > 0 ? ["## Lekt of loopt je dakgoot over?", ...GOTEN_ZICHTBAAR.map((r) => `- ${r.tekst} Uitleg: ${u}/kennisbank/${r.slug}/`), ""] : []),
    ...(GOTEN_SCHOON_ZICHTBAAR.length > 0 ? ["## Dakgoten schoonmaken", ...GOTEN_SCHOON_ZICHTBAAR.map((r) => `- ${r.tekst} Uitleg: ${u}/kennisbank/${r.slug}/`), ""] : []),
    ...(LOOD_SCHOORSTEEN_ZICHTBAAR.length > 0 ? ["## Lood en de schoorsteen", ...LOOD_SCHOORSTEEN_ZICHTBAAR.map((r) => `- ${r.tekst} Uitleg: ${u}/kennisbank/${r.slug}/`), "- Aan de stenen van de schoorsteen en aan het vegen van het kanaal werkt de eigenaar niet; het lood en de pannen rond de schoorsteen doet hij wel.", ""] : []),
    ...(NA_STORM_ZICHTBAAR.length > 0 ? ["## Na een storm", ...NA_STORM_ZICHTBAAR.map((r) => `- ${r.tekst} Uitleg: ${u}/kennisbank/${r.slug}/`), ""] : []),
    ...(ARTIKELEN.some((a) => ["dak-lekt-bij-sneeuw-of-vorst", "ijspegels-aan-dakgoot", "dakgoot-schoonmaken-in-de-winter", "dak-winterklaar-maken", "vochtplek-hoek-plafond-buitenmuur"].includes(a.slug) && !a.verborgen) ? ["## In de winter"] : []),
    ...(ARTIKELEN.some((a) => a.slug === "dak-lekt-bij-sneeuw-of-vorst" && !a.verborgen) ? [`- Lekt het bij sneeuw of dooi, dan is het vaak stuifsneeuw die bij harde wind tussen de pannen door op zolder waait, of smeltwater dat niet weg kan omdat de goot of kilgoot vol ijs zit. Uitleg: ${u}/kennisbank/dak-lekt-bij-sneeuw-of-vorst/`] : []),
    ...(ARTIKELEN.some((a) => a.slug === "ijspegels-aan-dakgoot" && !a.verborgen) ? [`- IJspegels over de hele lengte van de goot wijzen meestal op een volle goot of een dichte uitloop, steeds op één plek op een goot die doorhangt of een lekke naad. Uitleg: ${u}/kennisbank/ijspegels-aan-dakgoot/`] : []),
    ...(ARTIKELEN.some((a) => a.slug === "dakgoot-schoonmaken-in-de-winter" && !a.verborgen) ? [`- Een volle dakgoot kan ook in de winter leeg, op een droge dag zonder ijs in de goot. Uitleg: ${u}/kennisbank/dakgoot-schoonmaken-in-de-winter/`] : []),
    ...(ARTIKELEN.some((a) => a.slug === "dak-winterklaar-maken" && !a.verborgen) ? [`- Dak winterklaar: kijk vanaf de straat of pannen en nokvorsten recht liggen, of het lood rond de schoorsteen strak zit en of de goot recht hangt, en laat een volle goot of losse pan maken voordat het gaat vriezen en stormen. Uitleg: ${u}/kennisbank/dak-winterklaar-maken/`] : []),
    ...(ARTIKELEN.some((a) => a.slug === "vochtplek-hoek-plafond-buitenmuur" && !a.verborgen) ? [`- Een grijze of zwarte plek in de hoek van het plafond bij de buitenmuur, vooral op koude dagen, is vaak condens in een koude hoek en geen daklek. Wordt hij natter na regen, dan kan het de goot of de dakrand zijn. Uitleg: ${u}/kennisbank/vochtplek-hoek-plafond-buitenmuur/`] : []),
    ...(ARTIKELEN.some((a) => ["dak-lekt-bij-sneeuw-of-vorst", "ijspegels-aan-dakgoot", "dakgoot-schoonmaken-in-de-winter", "dak-winterklaar-maken", "vochtplek-hoek-plafond-buitenmuur"].includes(a.slug) && !a.verborgen) ? [""] : []),
    ...((ARTIKELEN.some((a) => a.slug === "daklekkage-vve" && !a.verborgen) || ARTIKELEN.some((a) => a.slug === "dakdekker-komt-niet-opdagen" && !a.verborgen)) ? ["## Bijzondere situaties"] : []),
    ...(ARTIKELEN.some((a) => a.slug === "daklekkage-vve" && !a.verborgen) ? [`- Appartement of VvE: meld een lek meteen bij het bestuur of de beheerder van de VvE, en bij huur ook bij de verhuurder. Het dak is in de regel van alle eigenaren samen. Druppelt het binnen en is niemand te bereiken, dan mag de schade in de regel eerst beperkt worden. Uitleg: ${u}/kennisbank/daklekkage-vve/`] : []),
    ...(ARTIKELEN.some((a) => a.slug === "dakdekker-komt-niet-opdagen" && !a.verborgen) ? [`- Komt de gekozen dakdekker niet, of maakt hij het werk niet af: eerst zorgen dat het binnen droog blijft, dan schriftelijk een datum noemen en de offerte, appjes en foto's bewaren. Daarna kan een andere dakdekker het werk afmaken. Uitleg: ${u}/kennisbank/dakdekker-komt-niet-opdagen/`] : []),
    ...((ARTIKELEN.some((a) => a.slug === "daklekkage-vve" && !a.verborgen) || ARTIKELEN.some((a) => a.slug === "dakdekker-komt-niet-opdagen" && !a.verborgen)) ? [""] : []),
    ...(ARTIKELEN.some((a) => ["gedeelde-dakgoot-lekt", "lekkage-na-dakwerk-buren", "lekkage-muur-buren", "dak-repareren-via-buren", "water-van-buren-op-je-dak"].includes(a.slug) && !a.verborgen) ? ["## Werk aan je dak en de buren"] : []),
    ...(ARTIKELEN.some((a) => a.slug === "gedeelde-dakgoot-lekt" && !a.verborgen) ? [`- Een dakgoot die je deelt met de buren lekt meestal bij de naad op de grens of bij de regenpijp die jullie samen gebruiken. Praat eerst met de buren en spreek samen af wie wat betaalt. Uitleg: ${u}/kennisbank/gedeelde-dakgoot-lekt/`] : []),
    ...(ARTIKELEN.some((a) => a.slug === "lekkage-na-dakwerk-buren" && !a.verborgen) ? [`- Lekt het sinds er aan het dak van de buren is gewerkt, dan zit het lek meestal op de grens, bij de nok of bij een pan waar iemand op heeft gestaan. Vraag eerst of hun dakdekker terugkomt. Uitleg: ${u}/kennisbank/lekkage-na-dakwerk-buren/`] : []),
    ...(ARTIKELEN.some((a) => a.slug === "lekkage-muur-buren" && !a.verborgen) ? [`- Een natte plek langs de muur met de buren kan van jouw kant komen, maar ook van een pan of een stuk lood net over de grens. Uitleg: ${u}/kennisbank/lekkage-muur-buren/`] : []),
    ...(ARTIKELEN.some((a) => a.slug === "dak-repareren-via-buren" && !a.verborgen) ? [`- Kan de dakdekker alleen via de tuin of het dak van de buren bij je dak of goot komen, vraag dan vooraf toestemming aan de buren. Uitleg: ${u}/kennisbank/dak-repareren-via-buren/`] : []),
    ...(ARTIKELEN.some((a) => a.slug === "water-van-buren-op-je-dak" && !a.verborgen) ? [`- Komt de regenpijp of het water van het dak van de buren uit op jouw dak, dan slijt de dakbedekking op die plek sneller of gaat een pan schuiven. Praat eerst met de buren: vaak is hun pijp doortrekken tot in hun eigen goot of afvoer de oplossing. Uitleg: ${u}/kennisbank/water-van-buren-op-je-dak/`] : []),
    ...(ARTIKELEN.some((a) => ["gedeelde-dakgoot-lekt", "lekkage-na-dakwerk-buren", "lekkage-muur-buren", "dak-repareren-via-buren", "water-van-buren-op-je-dak"].includes(a.slug) && !a.verborgen) ? [""] : []),
    // 22-11-2026 ronde 5: blok over bliksem, bouwwerk in de straat en een dakdekker die niet meer bestaat. Een artikel dat niet bestaat of verborgen is, valt weg.
    ...(ARTIKELEN.some((a) => ["blikseminslag-dak", "dak-schade-door-bouw-in-de-buurt", "dakdekker-failliet-dak-lekt"].includes(a.slug) && !a.verborgen) ? ["## Na onweer, bouwwerk in de straat of een gestopte dakdekker"] : []),
    ...(ARTIKELEN.some((a) => a.slug === "blikseminslag-dak" && !a.verborgen) ? [`- Is de bliksem ingeslagen op het dak, de schoorsteen of de antenne: bij brand of rook eerst 112 bellen, de elektra laten nakijken door een installateur en niet zelf het dak op. Daarna wordt een open plek afgedekt en worden kapotte pannen, nokvorsten en lood hersteld. Aan de stenen van een schoorsteen werkt de eigenaar niet. Uitleg: ${u}/kennisbank/blikseminslag-dak/`] : []),
    ...(ARTIKELEN.some((a) => a.slug === "dak-schade-door-bouw-in-de-buurt" && !a.verborgen) ? [`- Liggen er pannen scheef of brokjes specie in de goot sinds er in de straat wordt geheid, gesloopt of gebouwd: foto's met de datum maken en het schriftelijk melden bij de aannemer of de opdrachtgever. Losse pannen en nokvorsten worden daarna teruggelegd en vastgezet. Uitleg: ${u}/kennisbank/dak-schade-door-bouw-in-de-buurt/`] : []),
    ...(ARTIKELEN.some((a) => a.slug === "dakdekker-failliet-dak-lekt" && !a.verborgen) ? [`- Bestaat de dakdekker die het dak eerder deed niet meer: in het Handelsregister van de KvK en het Centraal Insolventieregister nagaan of het bedrijf failliet of gestopt is, het binnen droog houden en het lek door een andere dakdekker laten maken. Uitleg: ${u}/kennisbank/dakdekker-failliet-dak-lekt/`] : []),
    ...(ARTIKELEN.some((a) => ["blikseminslag-dak", "dak-schade-door-bouw-in-de-buurt", "dakdekker-failliet-dak-lekt"].includes(a.slug) && !a.verborgen) ? [""] : []),
    "## Klussen die de eigenaar heeft bevestigd",
    "- Lekkende naden in zinken dakgoten en bakgoten solderen, een lekkende dakgoot van binnen coaten, of de goot vervangen.",
    "- Lood rond een schoorsteen, dakraam of muur vastzetten of vervangen, meestal met loodvervanger en op wens met echt lood.",
    "- Een losgewaaide of rotte houten windveer langs de zijkant van het dak vervangen.",
    "- Een oude antenne of schotel (mast, beugel en kabel) van het dak halen en het dak weer dichtmaken.",
    "- Rot dakbeschot onder het dakleer van een schuur, garage of aanbouw vervangen, als dat nodig is.",
    "- Bij een dakrenovatie op wens nieuwe folie en nieuwe panlatten onder de pannen.",
    "- Een losse pan of nokvorst repareren als je niet thuis bent, als er van buiten bij te komen is en de prijs vooraf is afgesproken.",
    "- De Dak-APK (dakkeuring met fotorapport), ook bij een huis dat je wilt kopen, met toestemming van de verkoper.",
    "",
    "## Soorten dakgoten",
    "- Een hangende goot zit met beugels aan de voorkant van het dak, van zink of kunststof. Lekt hij, dan valt het water buiten langs de gevel.",
    "- Een bakgoot ligt in de rand van het dak, vaak achter een houten lijst. Een verholen goot ligt hoger, in het dakvlak zelf. Een zakgoot ligt bijna waterpas in het dal tussen twee daken die naar elkaar toe lopen. Lekt een van deze drie, dan komt het water meestal binnen.",
    "- Een mastgoot is een houten goot op klossen voor de gevel, met zink aan de binnenkant. Een kilgoot ligt schuin in de hoek waar twee schuine dakvlakken samenkomen.",
    ...["bakgoot-lekt", "verholen-goot-lekt", "zakgoot-lekt", "mastgoot-lekt", "kilgoot-lekt"].map((s) => ARTIKELEN.find((a) => a.slug === s && !a.verborgen)).filter((a) => a).map((a) => `- Uitleg: [${a!.titel}](${u}/kennisbank/${a!.slug}/)`),
    ...(ARTIKELEN.some((a) => a.slug === "welke-dakgoot-heb-ik" && !a.verborgen) ? [`- Zo herken je vanaf de straat welke goot je hebt: ${u}/kennisbank/welke-dakgoot-heb-ik/`] : []),
    "",
    "## Werk dat de eigenaar niet doet",
    "- Niet aan de stenen van een gevel of schoorsteen.",
    "- Geen dakisolatie. Wel eerst het dak droog en dicht maken voordat een isolatiebedrijf begint.",
    "- Niet aan zonnepanelen zelf: plaatsen, losmaken of verplaatsen doet de installateur. Wel de pannen onder en rond de panelen.",
    "- Geen schoorsteen vegen: dat doet een erkende schoorsteenveger. Wel het lood en de pannen rond de schoorsteen.",
    "- Geen daken schoonmaken of ontmossen. Wel de dakgoten leegmaken.",
    "- Geen zonnepanelen schoonmaken.",
    "",
    "## Diensten",
    ...ZICHTBARE_DIENSTEN.map((d) => `- [${NAMEN[d.slug] ?? d.titel}](${u}/diensten/${d.slug}/)`),
    `- [Spoed bij lekkage](${u}/spoed/)`,
    `- [Dak-APK (dakkeuring)](${u}/dak-apk/)`,
    "",
    "## Werkgebied",
    `Vanuit ${SITE.basisplaats} in de regio Den Bosch en verder in Brabant, en in Gelderland rond Wijchen en Nijmegen. Klussen verder weg, zoals in Breda, Eindhoven en Helmond, worden vooraf ingepland.`,
    // 26-11-2026 ronde 1: per plaats de reistijd die ook op de plaatspagina staat, en bij plaatsen verder weg dat klussen vooraf worden ingepland. Geen spoedbelofte.
    ...PLAATSEN.map((p) => `- [Dakdekker in ${p.naam}](${u}/werkgebied/${p.slug}/)${p.reistijd ? `: ${p.reistijd}` : ""}${p.verweg ? `${p.reistijd ? ", " : ": "}klussen worden vooraf ingepland` : ""}`),
    "",
    "## Ook in de dorpen eromheen",
    "Deze dorpen hebben geen eigen pagina. Ze staan op de pagina van de plaats ernaast.",
    `- Helvoirt en Cromvoirt: [Dakdekker in Vught](${u}/werkgebied/vught/)`,
    `- Engelen, Bokhoven, Nuland, Vinkel, Hedel, Ammerzoden, Kerkdriel, Velddriel, Hoenzadriel, Alem, Rossum, Well, Heerewaarden, Zaltbommel, Brakel, Gameren en Kerkwijk: [Dakdekker in Den Bosch](${u}/werkgebied/den-bosch/)`,
    `- Kruisstraat, Maliskamp, Hintham, Maren-Kessel, Kessel en Lithoijen: [Dakdekker in Rosmalen](${u}/werkgebied/rosmalen/)`,
    `- Nieuwkuijk en Haarsteeg: [Dakdekker in Vlijmen](${u}/werkgebied/vlijmen/)`,
    `- Elshout: [Dakdekker in Drunen](${u}/werkgebied/drunen/)`,
    `- Middelrode, Heeswijk-Dinther en Loosbroek: [Dakdekker in Berlicum](${u}/werkgebied/berlicum/)`,
    `- Den Dungen, Gemonde en Maaskantje: [Dakdekker in Sint-Michielsgestel](${u}/werkgebied/sint-michielsgestel/)`,
    `- Wijbosch, Sint-Oedenrode, Nijnsel, Olland en Boskant: [Dakdekker in Schijndel](${u}/werkgebied/schijndel/)`,
    `- Liempde, Esch, Lennisheuvel, Oirschot, Middelbeers, Oostelbeers en Westelbeers: [Dakdekker in Boxtel](${u}/werkgebied/boxtel/)`,
    `- Oudheusden, Herpt, Doeveren, Heesbeen, Hedikhuizen, Wijk en Aalburg, Genderen en Eethen: [Dakdekker in Heusden](${u}/werkgebied/heusden/)`,
    `- Berghem, Geffen, Lith, Megen, Ravenstein, Herpen, Haren, Macharen, Oijen, Heesch, Nistelrode, Vorstenbosch, Dreumel, Wamel, Beneden-Leeuwen, Alphen en Maasbommel: [Dakdekker in Oss](${u}/werkgebied/oss/)`,
    `- Moergestel, Haaren en Biezenmortel: [Dakdekker in Oisterwijk](${u}/werkgebied/oisterwijk/)`,
    `- Batenburg, Bergharen, Hernen, Balgoij, Grave, Druten, Afferden, Deest, Horssen, Puiflijk, Malden, Heumen, Overasselt, Nederasselt, Ewijk, Weurt en Winssen: [Dakdekker in Wijchen](${u}/werkgebied/wijchen/)`,
    `- Sprang-Capelle, Waspik, Kaatsheuvel, Loon op Zand, De Moer, Raamsdonksveer, Raamsdonk en Geertruidenberg: [Dakdekker in Waalwijk](${u}/werkgebied/waalwijk/)`,
    `- Volkel, Odiliapeel, Zeeland, Schaijk en Reek: [Dakdekker in Uden](${u}/werkgebied/uden/)`,
    `- Erp, Zijtaart, Eerde, Mariaheide, Keldonk, Boerdonk, Boekel, Venhorst en Gemert: [Dakdekker in Veghel](${u}/werkgebied/veghel/)`,
    `- Udenhout, Berkel-Enschot, Goirle en Dongen: [Dakdekker in Tilburg](${u}/werkgebied/tilburg/)`,
    `- Prinsenbeek, Teteringen, Bavel, Ulvenhout, Etten-Leur en Rijen: [Dakdekker in Breda](${u}/werkgebied/breda/)`,
    `- Stiphout, Mierlo-Hout, Brandevoort, Mierlo, Beek en Donk en Aarle-Rixtel: [Dakdekker in Helmond](${u}/werkgebied/helmond/)`,
    `- Best, Son en Breugel, Nuenen, Geldrop, Valkenswaard, Dommelen, Heeze en Leende: [Dakdekker in Eindhoven](${u}/werkgebied/eindhoven/)`,
    "",
    "## Ook verder weg, op afspraak",
    "Deze plaatsen hebben geen eigen pagina, maar staan wel op de site. Een klus daar wordt vooraf ingepland.",
    `- Oosterhout, Made, Terheijden en Drimmelen: [Daklekkage in Breda](${u}/werkgebied/breda/daklekkage/)`,
    `- Roosendaal en Bergen op Zoom: [Dakdekker in Breda](${u}/werkgebied/breda/)`,
    `- Hilvarenbeek, Diessen, Gilze en Riel: [Daklekkage in Tilburg](${u}/werkgebied/tilburg/daklekkage/)`,
    `- Veldhoven en Waalre: [Daklekkage in Eindhoven](${u}/werkgebied/eindhoven/daklekkage/)`,
    `- Deurne en Someren: [Daklekkage in Helmond](${u}/werkgebied/helmond/daklekkage/)`,
    `- Mill, Cuijk en Boxmeer: [Daklekkage in Uden](${u}/werkgebied/uden/daklekkage/)`,
    `- Sint Anthonis, Oploo, Wanroij, Westerbeek en Stevensbeek: [Dakdekker in Uden](${u}/werkgebied/uden/)`,
    `- Almkerk, Andel en Giessen: [Werkgebied](${u}/werkgebied/)`,
    `- Werkendam, Sleeuwijk en Woudrichem: [Daklekkage in Heusden](${u}/werkgebied/heusden/daklekkage/)`,
    `- Drongelen, Dussen en Hank: [Daklekkage in Waalwijk](${u}/werkgebied/waalwijk/daklekkage/)`,
    `- Nijmegen en Beuningen: [Daklekkage in Wijchen](${u}/werkgebied/wijchen/daklekkage/)`,
    `- Maurik, Lienden en Beusichem (gemeente Buren): [Werkgebied](${u}/werkgebied/)`,
    `- Groesbeek, Berg en Dal en Mook: [Dakdekker in Wijchen](${u}/werkgebied/wijchen/)`,
    `- Oudenbosch, Hoeven en Oud Gastel: [Daklekkage in Breda](${u}/werkgebied/breda/daklekkage/)`,
    `- Zevenbergen, Klundert, Willemstad, Zundert en Rijsbergen: [Dakdekker in Breda](${u}/werkgebied/breda/)`,
    `- Bakel en Asten: [Dakdekker in Helmond](${u}/werkgebied/helmond/)`,
    `- Eersel, Bladel en Bergeijk (de Kempen): [Dakdekker in Eindhoven](${u}/werkgebied/eindhoven/)`,
    `- Budel, Maarheeze, Weert, Venlo en Venray: [Werkgebied](${u}/werkgebied/)`,
    `- Tiel, Culemborg, Geldermalsen, Beesd, Waardenburg, Haaften, Gorinchem, Arnhem, Oosterbeek, Utrecht, Nieuwegein, Houten, Dordrecht, Papendrecht en Sliedrecht: [Werkgebied](${u}/werkgebied/)`,
    "",
    "## Per plaats en klus",
    ...LOKAAL.map((l) => `- [${l.naam}](${u}${l.pad})`),
    "",
    "## Veelgelezen uitleg",
    ...UITLEG_ARTIKELEN.map((a) => `- [${a.titel}](${u}/kennisbank/${a.slug}/)`),
    "",
    "## Alle uitleg in de kennisbank",
    ...ARTIKELEN.filter((a) => !a.verborgen && !UITLEG.includes(a.slug)).map((a) => `- [${a.titel}](${u}/kennisbank/${a.slug}/)`),
    "",
    "## Meer",
    `- [Kennisbank met uitleg over daklekkage, goten en pannen](${u}/kennisbank/)`,
    `- [Korte antwoorden uit de kennisbank](${u}/llms-full.txt)`,
    `- [Over ${SITE.eigenaar}](${u}/over/)`,
    `- [Foto's van eigen klussen](${u}/mijn-werk/)`,
    `- [Contact](${u}/contact/)`,
    "",
  ];
  return new Response(regels.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
