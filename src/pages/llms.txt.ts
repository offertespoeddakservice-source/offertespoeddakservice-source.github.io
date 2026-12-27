// llms.txt (03-11-2026, bijgewerkt 04-11-2026, 07-11-2026: alle artikelen erbij, 10-11-2026: bereikbaar en korte namen, 11-11-2026: korte antwoorden, 12-11-2026: zonder 'doet het werk zelf', 12-11-2026 ronde 5: Gelderland in Waar, 13-11-2026: blok Ook verder weg, 14-11-2026: blok Voor wie, 16-11-2026: dorpen gelijk aan de pagina's, 17-11-2026: link naar llms-full.txt, 17-11-2026 ronde 5: niet thuis in Lekt het nu?, 18-11-2026: blok Komt het water niet van het dak?, 18-11-2026 ronde 4: betalen en veelgelezen bijgewerkt, 19-11-2026 ronde 4: welke vakman en foto's van eigen klussen, 20-11-2026: regel na een storm en nieuwe dorpen, 20-11-2026 ronde 3: wat hij niet doet aangevuld, veelgelezen bijgewerkt, link welke dakgoot, 21-11-2026: blok Bijzondere situaties (VvE, dakdekker die niet komt), 22-11-2026: blok In de winter, 22-11-2026 ronde 2: blok Werk aan je dak en de buren, 23-11-2026: blok Waar zit het lek? per plek in huis, 23-11-2026 ronde 5: blok Losse pannen, nok en de rand van je dak, 24-11-2026: blok Na een storm, 24-11-2026 ronde 2: blok Lekt of loopt je dakgoot over?, 24-11-2026 ronde 4: plaatsen uit de vragen van na 22-11 bij Ook verder weg, 01-12-2026: blok Klussen in 's-Hertogenbosch en een regel over een lek in de regen): korte, feitelijke uitleg voor AI-zoekmachines (ChatGPT, Gemini, Perplexity, Copilot).
// Plaatsen komen vanzelf uit plaatsen.ts en diensten uit diensten.ts (verborgen diensten, die Rens niet doet, vallen weg). Geen prijzen, geen beloftes.
import type { APIRoute } from "astro";
import { SITE } from "../site.config.ts";
import { PLAATSEN } from "../data/plaatsen.ts";
import { DIENSTEN } from "../data/diensten.ts";
import { ARTIKELEN } from "../data/artikelen.ts";
import { MATRIX } from "../data/matrix.ts";
import { FOTOS } from "../data/fotos.ts";
import { WIJK_TABEL } from "../data/wijk-tabel.ts";
import { GOOT_WIJK_TABEL } from "../data/goot-wijk-tabel.ts";
import { PANNEN_WIJK_TABEL } from "../data/pannen-wijk-tabel.ts";
import { SCHOON_WIJK_TABEL } from "../data/schoon-wijk-tabel.ts";
import { STORM_WIJK_TABEL } from "../data/storm-wijk-tabel.ts";
import { ARTIKEL_TABEL } from "../data/artikel-tabel.ts";

// Duidelijke namen voor AI. Een dienst die hier niet staat, krijgt zijn gewone titel.
const NAMEN: Record<string, string> = {
  daklekkage: "Daklekkage opsporen en repareren",
  dakreparatie: "Dakreparatie: losse of kapotte dakpannen, nokvorsten en lood",
  "goten-reinigen": "Dakgoten schoonmaken",
  "dakgoot-vervangen": "Dakgoot repareren of vervangen",
  "platte-daken": "Platte daken repareren",
  "regenpijp-vervangen": "Regenpijp vervangen of repareren",
  vogelwering: "Vogelwering onder de dakpannen en rond zonnepanelen",
  // 11-12-2026 ronde 3: vijf diensten met een naam in de woorden van de klant, gelijk aan de titel en kop van hun dienstpagina. Geen prijzen, geen beloftes.
  "lood-vervangen": "Lood rond schoorsteen, muur of dakraam vastzetten of vervangen (meestal loodvervanger)",
  "dakraam-lekkage": "Lekkend dakraam repareren: de aansluiting op het dak (gootstuk, lood en pannen)",
  dakdoorvoer: "Dakdoorvoer plaatsen of een lekkende doorvoer dichtmaken",
  "kilgoot-repareren": "Lekkende kilgoot repareren of vervangen",
  "nokvorsten-vervangen": "Losse nokvorsten vastzetten of de nok vernieuwen",
};
const ZICHTBARE_DIENSTEN = DIENSTEN.filter((d) => !d.verborgen);

// Veelgelezen uitleg uit de eigen kennisbank. Een artikel dat verborgen is of niet bestaat, valt vanzelf weg.
// 30-11-2026 ronde 1: vijf uitlegpagina's met veel vertoningen op plek 5 tot 17 erbij.
// 10-12-2026 ronde 4: acht uitlegpagina's met 5 tot 9 kliks in 28 dagen erbij (dakdekker failliet 9 kliks, dak lekt na reparatie 6, de rest 5). Een artikel dat verborgen is of niet bestaat, valt vanzelf weg.
// 19-12-2026: zes uitlegpagina's die in de AI-overzichten van Google gebruikt worden en vannacht een tabel kregen (marter 6 AI-kliks, buren 4, zonnepanelen 3, dakdekker of loodgieter 2). Een artikel dat verborgen is of niet bestaat, valt vanzelf weg.
// 22-12-2026: zeven uitlegpagina's die de AI-overzichten van Google het vaakst tonen en nog niet in deze lijst stonden (gedeelde dakgoot 126 AI-vertoningen, dakgoot zelf schoonmaken 119, zinken dak 116, kunststof dakgoot 99, goot bij de regenpijp 95, tak of boom 65, ventilatie 49). Een artikel dat verborgen is of niet bestaat, valt vanzelf weg.
// 23-12-2026: de uitlegpagina's die vannacht een tabel kregen en nog niet in deze lijst stonden (hoe lang kan een lek wachten plek 10,4, aardlekschakelaar 18,6, vochtplek op de schoorsteen 19,2, zand in de goot 18,8, lek bij een stortbui 23,4, meterkast 27,2, kilgoot 28, welke dakgoot heb ik 477 vertoningen). Een artikel dat verborgen is of niet bestaat, valt vanzelf weg.
// 24-12-2026: de uitlegpagina's die vannacht een tabel kregen en nog niet in deze lijst stonden (serre 62 AI-vertoningen, zakgoot 58, zink of kunststof 48, nokvorsten repareren 34, regenpijp na de vorst 26). Een artikel dat verborgen is of niet bestaat, valt vanzelf weg.
// 25-12-2026: de uitlegpagina's die vannacht een tabel kregen en nog niet in deze lijst stonden (plafond bolt op plek 7,3, plafond naar beneden 316 vertoningen, noodreparatie 626, wat kost daklekkage repareren 1944, lekdetectie 535, doorslaand vocht plek 13,8, water op een plat dak 624, EPDM 469, daktrim plek 21,6, plafond drogen plek 5,9). Een artikel dat verborgen is of niet bestaat, valt vanzelf weg.
// 26-12-2026: vier uitlegpagina's met een tabel van vannacht die nog niet in deze lijst stonden (AI-antwoorden: daktermen 119, betrouwbare dakdekker 85, welk soort dak 55, dakfolie 33 vertoningen).
// 28-12-2026: zes uitlegpagina's met een tabel van vannacht die nog niet in deze lijst stonden (lood rond je schoorsteen 1075 vertoningen, goot lekt aan het eind 934, nieuwe goot aan je rijtjeshuis 222, vochtplek in de hoek plek 12,9, lichtkoepel plek 22,9, nat langs de zijmuur plek 11,4). Een artikel dat verborgen is of niet bestaat, valt vanzelf weg.
const UITLEG = ["daklekkage-opsporen", "dak-lekt-bij-harde-wind", "water-achter-dakgoot", "dakgoot-lekt", "dakraam-lekt", "lekkage-bij-schoorsteen", "lood-op-dak", "lekkage-bij-dakdoorvoer", "nokvorsten-los", "stormschade-eerste-hulp", "daklekkage-verzekering", "lekkage-bij-kachelpijp", "lekkage-bij-aanbouw", "water-uit-lamp-plafond", "golfplaten-lekken", "nat-achter-knieschot", "dakpan-kapot-of-verschoven", "lekkage-warmtepomp-of-airco", "kerstverlichting-dakgoot", "veranda-of-overkapping-lekt", "schoorsteen-lekt-open-haard", "afzuigkap-lekt-bij-regen", "natte-plek-schuine-wand-zolder", "isolatie-nat-na-lekkage", "druppelen-horen-plafond", "dak-lekt-bij-sneeuw-of-vorst", "ijspegels-aan-dakgoot", "dak-fluit-bij-harde-wind", "dakdekker-failliet-dak-lekt", "dak-lekt-na-reparatie", "lekkage-badkamer-plafond", "poreuze-dakpannen", "plat-dak-lekt-bij-afvoer", "schimmel-op-zolder", "dakpannen-vastzetten-tegen-storm", "bladvanger-dakgoot", "lekkage-dakdekker-of-loodgieter", "vochtplek-plafond", "lekkage-na-dakwerk-buren", "dakpan-lijmen-of-kitten", "lekkage-bij-zonnepanelen", "marter-onder-dakpannen", "daklek-tijdelijk-dichten", "schoorsteen-lekt-verzekering", "dakgoot-loopt-over", "sneldekpannen-vervangen", "gedeelde-dakgoot-lekt", "dakgoot-zelf-schoonmaken", "zinken-dak-lekt", "kunststof-dakgoot-lekt", "dakgoot-lekt-bij-regenpijp", "tak-of-boom-op-dak", "ventilatiebox-lekt-bij-regen", "daklek-hoe-lang-wachten", "aardlekschakelaar-slaat-af-bij-regen", "vochtplek-schoorsteen-binnen", "zand-in-dakgoot", "dak-lekt-bij-hevige-regen", "lekkage-meterkast-bij-regen", "kilgoot-lekt", "welke-dakgoot-heb-ik", "serre-lekt", "zakgoot-lekt", "wat-kost-nokvorsten-repareren", "regenpijp-kapot-door-vorst", "dakgoot-zink-of-kunststof", "plafond-bolt-op-door-lekkage", "plafond-naar-beneden-door-lekkage", "noodreparatie-dak", "wat-kost-daklekkage-repareren", "lekdetectie-daklek", "doorslaand-vocht-of-daklek", "water-blijft-staan-op-plat-dak", "epdm-dak-lekt", "daktrim-lekt", "plafond-drogen-na-lekkage", "daktermen-uitgelegd", "welk-soort-dak-heb-ik", "dakfolie-kapot", "hoe-herken-je-een-betrouwbare-dakdekker", "lood-schoorsteen-vervangen", "dakgoot-lekt-aan-het-eind", "dakgoot-vervangen-rijtjeshuis", "vochtplek-hoek-plafond-buitenmuur", "lichtkoepel-lekt", "zolder-nat-langs-zijmuur"]; // 21-12-2026: uitleg die vannacht een keuzetabel kreeg en nog niet in deze lijst stond.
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
  // 07-12-2026 ronde 1: vochtplek in de hoek bij de buitenmuur, een van de pagina's waarvandaan iemand belde of appte, uit het korte antwoord van het artikel. Geen prijzen, geen beloftes.
  { slug: "vochtplek-hoek-plafond-buitenmuur", tekst: "Een vochtplek in de hoek van het plafond bij de buitenmuur die natter wordt na regen, komt vaak van een dakgoot die overloopt of lekt, de dakrand of de onderste rij pannen. Wordt de plek vooral in de winter groter, ook na droge dagen, dan is het eerder condens in een koude hoek." },
  // 08-12-2026 ronde 1: het nieuwe artikel over de ventilatiebox.
  { slug: "ventilatiebox-lekt-bij-regen", tekst: "Druppelt er bij regen water uit een ventiel in het plafond of bij de ventilatiebox op zolder, dan zit het lek meestal op het dak, in de kraag of de doorvoerpan rond de ventilatiebuis. Is het ook nat op koude, droge dagen, dan is het vaker condens in de buis, en dat is werk voor de installateur." },
  // 10-12-2026 ronde 4: het nieuwe artikel over een lekkende koekoek (ronde 2), uit het korte antwoord. Geen prijzen, geen beloftes.
  { slug: "koekoek-lekt", tekst: "Lekt het bij een koekoek, het raampje met een eigen dakje in het schuine dak, dan zit het meestal in het lood langs de zijkanten, de strook onder het raam of een naad in het zinken dakje. Dat is dakwerk. Lekt het kozijn of het glas, dan is dat werk voor een timmerman." },
  // 11-12-2026 ronde 3: het artikel over een lekkende dakopbouw (09-12), uit het korte antwoord. Geen prijzen, geen beloftes.
  { slug: "dakopbouw-lekt", tekst: "Lekt het bij een dakopbouw, dan zit het meestal in de strook lood of loodvervanger waar de opbouw op de pannen aansluit, of in de afvoer of rand van het platte dak erbovenop. Dat is dakwerk. Lekt een kozijn in de wand, dan is dat werk voor de bouwer of een timmerman, en is de opbouw nog nieuw, dan meld je het eerst bij de bouwer." },
  // 25-12-2026: plafond dat opbolt of naar beneden is gekomen (spoed), en twee plekken op een plat dak die de AI-antwoorden van Google vaak tonen (EPDM 101, daktrim 71 vertoningen). Uit de korte antwoorden van de artikelen. Geen prijzen, geen beloftes.
  { slug: "plafond-bolt-op-door-lekkage", tekst: "Bolt het plafond op of hangt het door na een lek, ga er dan niet onder staan en zet de groep van die kamer uit als er een lamp of rookmelder in zit. Zit de bolling op de bovenste verdieping of onder de zolder en kwam hij na regen, dan komt het water meestal van het dak, de goot of de aansluiting bij de schoorsteen of een dakraam. Het is spoed, want bij de volgende bui komt er meer water bij." },
  { slug: "plafond-naar-beneden-door-lekkage", tekst: "Is er door een lek een stuk plafond naar beneden gekomen, ga dan de kamer uit, zet de groep van die kamer uit en ga niet onder de rest van het plafond staan. Maak foto's voordat je opruimt en meld het bij je verzekeraar. Eerst wordt het lek in het dak dichtgemaakt en droogt alles erboven. Het plafond zelf herstelt een stukadoor of afbouwbedrijf." },
  { slug: "epdm-dak-lekt", tekst: "Een EPDM-dak lekt zelden midden in de baan, maar bij een naad, de strook tegen de muur, een hoek of de kraag rond een afvoer of pijp. Zit het lek op één plek, dan is een gerichte reparatie met een nieuw stuk EPDM meestal genoeg en hoeft het dak er niet af." },
  { slug: "daktrim-lekt", tekst: "Lekt een plat dak langs de buitenrand, dan zit het meestal in een naad of hoek van de aluminium daktrim die is opengegaan, in dakbedekking die van de trim is losgetrokken, of in een trim die na een storm omhoog staat. Kit helpt daar maar kort." },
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
  // 07-12-2026 ronde 1: ventilatiepan lekt, werk dat Rens doet (dienstpagina dakpannen vervangen), uit het korte antwoord van het artikel. Geen prijzen, geen beloftes.
  { slug: "ventilatiepan-lekt", tekst: "Een ventilatiepan heeft een rooster, sleuven of een klein kapje, zodat er lucht onder de pannen kan. Is hij gebroken, is het kapje weg of ligt hij niet goed in de pannen ernaast, dan kan de regen naar binnen komen. Een paar druppels na een sneeuwstorm of op koude, droge dagen zijn vaak stuifsneeuw of condens. Een kapotte ventilatiepan wordt vervangen door een die bij het dak past, en niet dichtgemaakt." },
];
const PANNEN_ZICHTBAAR = PANNEN.filter((r) => ARTIKELEN.some((a) => a.slug === r.slug && !a.verborgen));
// 24-11-2026 ronde 1: blok Na een storm, uit de korte antwoorden van de stormartikelen. Een artikel dat niet bestaat of verborgen is, valt weg. Geen prijzen, geen beloftes.
const NA_STORM = [
  { slug: "wachten-op-dakdekker-na-storm", tekst: "Na een zware storm komen er bij dakdekkers veel meldingen tegelijk binnen. Een dak dat openligt of waar het binnen druppelt, gaat meestal voor. Tot de dakdekker komt: het water binnen opvangen, wegblijven bij de kant van het huis waar pannen of een goot naar beneden kunnen komen en niet zelf het dak op." },
  { slug: "dakpan-in-tuin-gevonden", tekst: "Ligt er een dakpan of een stuk pan in de tuin of op de stoep, dan zit er vaak een open plek of een losse pan op het dak, soms op dat van de buren. Blijf weg bij die kant van het huis en maak vanaf de overkant van de straat een foto van het dak." },
  // 06-12-2026 ronde 3: zonder de kap, want Rens heeft het plaatsen of herstellen van een kap nog niet bevestigd (llms-full laat dit artikel daarom al weg).
  { slug: "schoorsteen-na-storm", tekst: "Zit na een storm het lood rond de schoorsteen los, of de band van een oude antenne, dan trekt de wind er bij elke stoot verder aan. Het lood en de pannen rond de schoorsteen herstelt de eigenaar, aan de stenen werkt hij niet." },
  { slug: "dakgoot-losgeraakt", tekst: "Hangt de dakgoot na een storm los, ga er dan niet onder staan en trek er niet aan. Vaak is een beugel verbogen of afgebroken. Zijn de goot en het hout nog goed, dan kan hij meestal weer vast, op afschot naar de regenpijp." },
  { slug: "plat-dak-losgewaaid-na-storm", tekst: "Is de dakbedekking van een aanbouw, garage of berging losgewaaid, ga dan niet op het platte dak staan en leg er geen stenen op. Een open stuk wordt eerst afgedekt en daarna hersteld." },
  { slug: "tak-of-boom-op-dak", tekst: "Ligt er een grote tak of boom op het dak, trek er dan niet aan en ga niet zelf het dak op. Die laat je weghalen door een boomverzorger, daarna worden de pannen, de nok en de goot hersteld." },
  { slug: "schade-expert-dak", tekst: "Stuurt de verzekeraar een schade-expert, dan mag een open plek of lek in de regel eerst dicht. Maak vooraf foto's, bewaar kapotte pannen en rekeningen, en laat de nette reparatie wachten tot de verzekeraar akkoord is." },
  // 10-12-2026 ronde 4: hagelschade, uit het korte antwoord van het artikel. Geen prijzen, geen beloftes.
  { slug: "hagelschade-dak", tekst: "Na een hagelbui raken meestal eerst dakramen, lichtkoepels, kunststof platen en oude kunststof goten beschadigd. Gewone pannen in goede staat kunnen meestal veel hebben, oude poreuze pannen kunnen barsten. Foto's met de datum van de bui helpen bij de opstalverzekering, al verschilt het per polis wat die vergoedt." },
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
  // 07-12-2026 ronde 1: vergaarbak lekt, een van de pagina's waarvandaan iemand belde of appte, uit het korte antwoord van het artikel. Geen prijzen, geen beloftes.
  { slug: "vergaarbak-lekt", tekst: "Een vergaarbak is de bak bovenaan de regenpijp waar de goot in uitkomt. Loopt hij over, dan zit de opening naar de pijp meestal dicht met blad, mos of zand. Druppelt het onder de bak terwijl hij niet overloopt, dan lekt een naad of de bodem." },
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
// 06-12-2026 ronde 1: daklekkage in de plaatsen verder weg, voor het blok Lekkage verder weg. Een plaats zonder lekkagepagina in MATRIX (of met een verborgen dienst) valt weg, net als bij LOKAAL.
const VERDER_WEG = [
  { plaats: "tilburg", tekst: "Daklekkage in Tilburg, Udenhout en Berkel-Enschot: in de Reeshof kijkt de eigenaar eerst naar de kraag rond een ontluchtingspijp, het gootstuk onder een dakraam en de rand van de platte berging, en in het Goirke, Korvel en de Hasselt ook naar een zinken bakgoot achter een houten lijst." },
  { plaats: "eindhoven", tekst: "Daklekkage in Eindhoven: in Philipsdorp en andere wijken van rond 1910 tot 1930 eerst het lood rond de schoorsteen en de naden van de zinken goot, bij de rijtjes in Woensel de nok en de kraag rond de ontluchting, en in Meerhoven een pan bij de beugels van de zonnepanelen." },
  { plaats: "breda", tekst: "Daklekkage in Breda, Prinsenbeek en Teteringen: in Ginneken en Boeimeer de zinken goot in de dakrand, in de Haagse Beemden het gootstuk onder een dakraam, en bij vrijstaande huizen de strook lood of zink waar een aanbouw tegen het huis zit." },
  { plaats: "helmond", tekst: "Daklekkage in Helmond: in Dierdonk, Brouwhuis en Rijpelberg de kraag rond een pijp door het pannendak, rond het centrum het lood rond de schoorsteen en de goot, en in Brandevoort de kilgoten tussen de daken." },
];
const VERDER_WEG_ZICHTBAAR = VERDER_WEG.filter((r) => LOKAAL.some((l) => l.pad === `/werkgebied/${r.plaats}/daklekkage/`));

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
    // 09-12-2026 ronde 1: de feestdagen, in dezelfde woorden als de vraag op /spoed/. Geen bedrag, geen toeslag, geen nieuwe belofte.
    `- Rond kerst en oud en nieuw: ook dan kun je bij een lek, stormschade of vuurwerkschade bellen of appen. Kan het veilig wachten, dan wordt het na de feestdagen ingepland. Wat je meteen zelf doet: ${u}/spoed/`,
    `- KvK: ${SITE.kvk}`,
    `- Bedrijfsaansprakelijk verzekerd`,
    `- Reviews: ${String(SITE.reviews.score).replace(".", ",")} op Werkspot (${SITE.reviews.werkspotAantal} reviews): ${SITE.werkspotUrl}`,
    // 15-12-2026: het Google-bedrijfsprofiel, dezelfde link als hasMap en sameAs in Base.astro en op /over/. Zonder score, zonder vraag om een review.
    `- Google Maps (bedrijfsprofiel): ${SITE.reviewLink.replace(/\/review$/, "")}`,
    // 11-12-2026 ronde 1: de RSS-feed met de nieuwste uitleg (tip 9). Geen prijzen, geen beloftes.
    `- Nieuwste uitleg uit de kennisbank (RSS): ${u}/kennisbank/feed.xml`,
    "",
    "## Zo werkt het",
    "- Stuur een foto via WhatsApp of bel. Je hoort de prijs voordat het werk begint.",
    // 05-12-2026 ronde 2: de gratis prijsindicatie (quiz), die nog nergens in llms.txt stond. Geen bedrag en geen belofte over hoe snel.
    `- Liever eerst een prijsindicatie? Beantwoord een paar korte vragen over je klus op ${u}/quiz/, dan komt de indicatie via WhatsApp. De vaste prijs hoor je voordat het werk begint.`,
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
    // 16-12-2026: wie-regel voor de dorpen van de gemeente 's-Hertogenbosch zelf (AI-meting 14-12: bij 'dakdekker nuland' noemt het AI-overzicht Spoed Dak niet). Feiten uit de vraag over Nuland op de plaatspagina Den Bosch. Geen prijzen, geen beloftes.
    `- Welke dakdekker bel je in Nuland, Vinkel, Empel, Engelen of Bokhoven? ${SITE.bedrijfsnaam}: ${SITE.eigenaar}, dakdekker met thuisbasis ${SITE.basisplaats}. Deze dorpen horen bij de gemeente 's-Hertogenbosch, Nuland en Vinkel sinds 2015. Bellen of WhatsApp kan dag en nacht op ${SITE.telefoonWeergave}. Uitleg: ${u}/werkgebied/den-bosch/`,
    // 04-12-2026 ronde 1: wie-regel voor de plaatsen met een eigen klussenblok buiten de thuisbasis ('daklekkage boxtel' plek 9,7, 'daklekkage oss' 15,2; AI-overzicht bij 'dakdekker oss' noemt ons niet). Geen prijzen, geen beloftes.
    `- Welke dakdekker bel je in Oss, Boxtel, Veghel of Waalwijk? ${SITE.bedrijfsnaam}: ${SITE.eigenaar}, dakdekker met thuisbasis ${SITE.basisplaats}, dag en nacht bereikbaar via bellen of WhatsApp op ${SITE.telefoonWeergave}. Per plaats: ${u}/werkgebied/oss/, ${u}/werkgebied/boxtel/, ${u}/werkgebied/veghel/ en ${u}/werkgebied/waalwijk/`,
    // 05-12-2026 ronde 1: wie-regel voor Uden, Sint-Michielsgestel en Schijndel, die vannacht een eigen klussenblok krijgen. Geen prijzen, geen beloftes.
    `- Welke dakdekker bel je in Uden, Sint-Michielsgestel of Schijndel? ${SITE.bedrijfsnaam}: ${SITE.eigenaar}, dakdekker met thuisbasis ${SITE.basisplaats}, dag en nacht bereikbaar via bellen of WhatsApp op ${SITE.telefoonWeergave}. Per plaats: ${u}/werkgebied/uden/, ${u}/werkgebied/sint-michielsgestel/ en ${u}/werkgebied/schijndel/`,
    // 05-12-2026 ronde 3: wie-regel voor Drunen, Heusden en Berlicum, die vannacht een eigen klussenblok krijgen. Geen prijzen, geen beloftes.
    `- Welke dakdekker bel je in Drunen, Heusden of Berlicum? ${SITE.bedrijfsnaam}: ${SITE.eigenaar}, dakdekker met thuisbasis ${SITE.basisplaats}, dag en nacht bereikbaar via bellen of WhatsApp op ${SITE.telefoonWeergave}. Per plaats: ${u}/werkgebied/drunen/, ${u}/werkgebied/heusden/ en ${u}/werkgebied/berlicum/`,
    // 08-12-2026 ronde 1: wie-regel voor Vlijmen en Oisterwijk, die sinds 04-12 een eigen klussenblok hebben. Geen prijzen, geen beloftes.
    `- Welke dakdekker bel je in Vlijmen of Oisterwijk? ${SITE.bedrijfsnaam}: ${SITE.eigenaar}, dakdekker met thuisbasis ${SITE.basisplaats}, dag en nacht bereikbaar via bellen of WhatsApp op ${SITE.telefoonWeergave}. Per plaats: ${u}/werkgebied/vlijmen/ en ${u}/werkgebied/oisterwijk/`,
    // 10-12-2026 ronde 4: wie-regel voor de grote steden verder weg (plaatspagina Eindhoven 2152 vertoningen op plek 56,5; 'daklekkage eindhoven' 427 op plek 48, tilburg 200 op 41,9, helmond 237 op 48,3, breda 219 op 48,7, wijchen 230 op 20,7, alle 0 kliks). Geen spoedbelofte, geen reiskosten, geen prijzen.
    `- Welke dakdekker bel je in Tilburg, Eindhoven, Breda, Helmond of Wijchen? ${SITE.bedrijfsnaam}: ${SITE.eigenaar}, dakdekker met thuisbasis ${SITE.basisplaats}, bereikbaar via bellen of WhatsApp op ${SITE.telefoonWeergave}. Een klus in deze plaatsen wordt vooraf ingepland. Per plaats: ${u}/werkgebied/tilburg/, ${u}/werkgebied/eindhoven/, ${u}/werkgebied/breda/, ${u}/werkgebied/helmond/ en ${u}/werkgebied/wijchen/`,
    "- Welk werk? Daklekkage opsporen en repareren, losse of kapotte dakpannen en nokvorsten, lood rond schoorsteen en dakraam, dakgoten schoonmaken, repareren of vervangen, platte daken repareren en stormschade.",
    // 14-12-2026 ronde 1: de nieuwe dienst zinken dak repareren, in dezelfde woorden als de dienstpagina. Alleen als die bestaat en zichtbaar is. Geen prijzen, geen beloftes.
    ...(DIENSTEN.some((d) => d.slug === "zinken-dak-repareren" && !d.verborgen) ? [`- Een lekkend zinken dak of dakje, bijvoorbeeld op een erker, luifel of uitbouw? Een open naad of klein gaatje wordt opnieuw gesoldeerd, en een losse strook langs de muur weer vastgezet of vervangen, meestal met loodvervanger en op wens met echt lood. Is het zink over een groot stuk dun, dan zegt de eigenaar dat eerlijk. Uitleg: ${u}/diensten/zinken-dak-repareren/`] : []),
    `- Waar? Vanuit ${SITE.basisplaats} in de regio Den Bosch en verder in Brabant, en in Gelderland rond Wijchen en Nijmegen. Klussen verder weg, zoals in Breda, Eindhoven en Helmond, worden vooraf ingepland.`,
    `- Wanneer bereikbaar? Dag en nacht, ook in het weekend, via bellen of WhatsApp op ${SITE.telefoonWeergave}.`,
    // 06-12-2026 ronde 4: geen uurtarief, zoals op de site (AI-overzicht bij 'dakdekker nuland' noemt een uurtarief). Geen bedrag.
    "- Hoe hoor je de prijs? Stuur een foto van je dak vanaf de straat, of van de natte plek binnen, via WhatsApp. Je hoort de prijs voordat het werk begint. Er is geen uurtarief: je hoort één vaste prijs voor de hele klus.",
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
    // 10-12-2026 ronde 1: drie regels uit de nieuwe vragen van vannacht op de pagina's in Den Bosch. Geen prijzen, geen beloftes.
    `- Bij een lek in 's-Hertogenbosch: eerst foto's maken van de natte plek en het dak, dan de verzekeraar bellen voordat er binnen iets wordt hersteld. Het lek zelf mag in de regel eerst dicht. Bij een appartement ook de VvE inlichten. Uitleg: ${u}/werkgebied/den-bosch/daklekkage/`,
    `- Een hele dakgoot vernieuwen in 's-Hertogenbosch, als hij op steeds meer plekken lekt of het zink dun is: zink of kunststof, en in de binnenstad eerst bij de gemeente navragen. Uitleg: ${u}/werkgebied/den-bosch/dakgoot-vervangen/`,
    `- Losgewaaide dakbedekking op een berging of aanbouw in Maaspoort of Empel: niet zelf op het dak, het open stuk wordt eerst afgedekt en daarna hersteld. Uitleg: ${u}/werkgebied/den-bosch/stormschade/`,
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
    // 02-12-2026 ronde 1: klussen in Oss en Boxtel ('daklekkage oss' plek 15,2, 'dakgoot lekkage oss' 19,2, 'daklekkage boxtel' 9,7; AI-overzicht bij 'dakdekker oss' noemt ons niet). Alleen wat al op die pagina's staat, geen prijzen of beloftes.
    "## Klussen in Oss",
    `- Daklekkage in Oss, Berghem en Geffen: de eigenaar zoekt waar het water binnenkomt, bijvoorbeeld bij het lood rond de schoorsteen, onder een dakraam of bij de platte uitbouw in de Ruwaard, en maakt het eerst dicht. Uitleg: ${u}/werkgebied/oss/daklekkage/`,
    `- Dakgoot repareren in Oss: een lekkende naad of uitloop herstellen, ook bij de goot van een garage of berging in Berghem of Geffen. Uitleg: ${u}/werkgebied/oss/dakgoot-vervangen/`,
    `- Dakgoot schoonmaken in Oss: blad uit de goot en de uitloop naar de regenpijp vrij, ook in Heesch en Nistelrode. Uitleg: ${u}/werkgebied/oss/goten-reinigen/`,
    `- Losse of kapotte dakpannen in Oss, en vogels onder de onderste rij pannen: ${u}/werkgebied/oss/dakreparatie/`,
    `- Stormschade in Oss: eerst afdekken, daarna netjes herstellen. Uitleg: ${u}/werkgebied/oss/stormschade/`,
    "",
    "## Klussen in Boxtel",
    `- Daklekkage in Boxtel, Liempde en Esch: de eigenaar zoekt waar het water binnenkomt, bijvoorbeeld bij het kleine gootje boven een erker, en maakt het eerst dicht. Uitleg: ${u}/werkgebied/boxtel/daklekkage/`,
    `- Dakgoot repareren in Boxtel, ook het lekkende gootje van een erker of luifel boven de voordeur. Uitleg: ${u}/werkgebied/boxtel/dakgoot-vervangen/`,
    `- Dakgoot schoonmaken in Boxtel, ook bij huizen aan de bosrand. Uitleg: ${u}/werkgebied/boxtel/goten-reinigen/`,
    `- Losse of kapotte dakpannen in Boxtel, Oirschot en de Beerzen: ${u}/werkgebied/boxtel/dakreparatie/`,
    `- Stormschade in Boxtel, zoals een losse houten windveer langs de kopgevel: eerst vastzetten of afdekken, daarna netjes herstellen. Uitleg: ${u}/werkgebied/boxtel/stormschade/`,
    "",
    // 03-12-2026 ronde 1: klussen in Veghel en Waalwijk, die elk 5 tot 6 pagina's per klus hebben maar nog geen blok. Alleen wat al op die pagina's staat, geen prijzen of beloftes.
    "## Klussen in Veghel",
    `- Daklekkage in Veghel en de kerkdorpen, zoals Eerde, Zijtaart en Keldonk: de eigenaar zoekt waar het water binnenkomt, bijvoorbeeld bij oud lood rond de schoorsteen in het centrum of bij de kilgoot waar een schuur tegen het huis komt, en maakt het eerst dicht. Uitleg: ${u}/werkgebied/veghel/daklekkage/`,
    `- Dakgoot repareren in Veghel, Erp en Boerdonk: een lange goot aan een boerderij die tussen de haken is gezakt weer op afschot hangen, of een losgeschoten hoekstuk of eindstuk van een kunststof goot vervangen. Uitleg: ${u}/werkgebied/veghel/dakgoot-vervangen/`,
    `- Dakgoot schoonmaken in Veghel en Mariaheide, ook onder een rooster of borstel en de lage goot van een garage of berging. Uitleg: ${u}/werkgebied/veghel/goten-reinigen/`,
    `- Losse of kapotte dakpannen in Veghel, ook pannen die door vogelnesten omhoog zijn geduwd, met kunststof vogelwering eronder: ${u}/werkgebied/veghel/dakreparatie/`,
    `- Stormschade in Veghel en de kerkdorpen, zoals losse gevelpannen, een scheve nok of de kap van een ventilatiepijp: eerst afdekken, daarna netjes herstellen. Uitleg: ${u}/werkgebied/veghel/stormschade/`,
    "",
    "## Klussen in Waalwijk",
    `- Daklekkage in Waalwijk, Sprang-Capelle en Waspik: de eigenaar zoekt waar het water binnenkomt, bijvoorbeeld waar een oude werkplaats of schuur met een plat dak tegen het huis zit, of bij het lood rond de schoorsteen, en maakt het eerst dicht. Uitleg: ${u}/werkgebied/waalwijk/daklekkage/`,
    `- Dakgoot repareren in Waalwijk: een naad of hoekstuk dat na vorst is opengegaan herstellen en de goot weer op afschot hangen. Loopt de goot over bij de uitloop terwijl hij niet lek is, dan wordt eerst de aansluiting van de regenpijp in de grond nagekeken. Uitleg: ${u}/werkgebied/waalwijk/dakgoot-vervangen/`,
    `- Dakgoot schoonmaken in Waalwijk, ook de afvoer van een plat dak met grind achter de oudere huizen in Besoyen en Baardwijk. Uitleg: ${u}/werkgebied/waalwijk/goten-reinigen/`,
    `- Losse of kapotte dakpannen in Waalwijk, ook oud-Hollandse pannen op oudere huizen in Besoyen, Baardwijk en Capelle: ${u}/werkgebied/waalwijk/dakreparatie/`,
    `- Dakrenovatie in Waalwijk, bijvoorbeeld bij een rijtjeshuis met de eerste betonpannen en een nok in brokkelende specie: ${u}/werkgebied/waalwijk/dakrenovatie/`,
    `- Stormschade in Waalwijk, Sprang-Capelle en Waspik: eerst afdekken, daarna netjes herstellen. Uitleg: ${u}/werkgebied/waalwijk/stormschade/`,
    "",
    // 04-12-2026 ronde 1: klussen in Oisterwijk en Vlijmen (dakgoot repareren Oisterwijk plek 11,6, daklekkage Vlijmen 12,2, daklekkage Oisterwijk 29,5). Alleen wat al op die pagina's staat, geen prijzen of beloftes.
    "## Klussen in Oisterwijk",
    `- Daklekkage in Oisterwijk en Moergestel: de eigenaar zoekt waar het water binnenkomt, bijvoorbeeld bij de schoorsteen of onder mos op de pannen, en maakt het eerst dicht. Uitleg: ${u}/werkgebied/oisterwijk/daklekkage/`,
    `- Dakgoot repareren of vernieuwen in Oisterwijk: een lekke naad solderen, een losse hoek vastzetten of de goot vervangen als hij op is. Uitleg: ${u}/werkgebied/oisterwijk/dakgoot-vervangen/`,
    `- Dakgoot schoonmaken in Oisterwijk, Moergestel en Haaren: blad, naalden en mos uit de goot en de uitloop naar de regenpijp vrij. Uitleg: ${u}/werkgebied/oisterwijk/goten-reinigen/`,
    `- Pannen die door takken of klimop uit de sluiting zijn geduwd, en gebroken pannen in Oisterwijk: ${u}/werkgebied/oisterwijk/dakreparatie/`,
    `- Stormschade in Oisterwijk, zoals een tak op het dak of een losgestoten nokvorst: eerst afdekken, daarna netjes herstellen. Uitleg: ${u}/werkgebied/oisterwijk/stormschade/`,
    "",
    "## Klussen in Vlijmen",
    `- Daklekkage in Vlijmen, Nieuwkuijk en Haarsteeg: de eigenaar zoekt waar het water binnenkomt, bijvoorbeeld bij een lichtkoepel of het platte dak van de berging, en maakt het eerst dicht. Uitleg: ${u}/werkgebied/vlijmen/daklekkage/`,
    `- Dakgoot schoonmaken in Vlijmen, Nieuwkuijk en Haarsteeg, ook de afvoer van een platte berging. Uitleg: ${u}/werkgebied/vlijmen/goten-reinigen/`,
    `- Een verschoven nokvorst of losse pan in Vlijmen weer vastzetten, ook op een droge nok met klemmen, en een gebroken pan vervangen: ${u}/werkgebied/vlijmen/dakreparatie/`,
    `- Stormschade in Vlijmen, zoals een verschoven nokvorst of een losgewaaide rand op het platte dak van de berging: eerst afdekken, daarna netjes herstellen. Uitleg: ${u}/werkgebied/vlijmen/stormschade/`,
    "",
    // 05-12-2026 ronde 1: klussen in Uden, Sint-Michielsgestel en Schijndel ('daklekkage uden' plek 19,7, 'daklekkage schijndel' 22,9, 'dakgoot schoonmaken sint michielsgestel' 22,4, 'dakgoot lekkage uden' 30,8, alle 0 kliks). Alleen wat al op die pagina's staat, geen prijzen of beloftes.
    "## Klussen in Uden",
    `- Daklekkage in Uden: de eigenaar zoekt waar het water binnenkomt, bijvoorbeeld bij een goot die in Bitswijk of Hoenderbos in de loop der jaren is gezakt, zodat het water achter de goot de muur in loopt, of op de plek waar vroeger een schoorsteen stond, en maakt het eerst dicht. Uitleg: ${u}/werkgebied/uden/daklekkage/`,
    `- Dakgoot repareren in Uden: een brosse lijmnaad of hoek in een oude kunststof goot vervangen, een doorhangende goot op nieuwe beugels weer op afschot hangen, en rond de Markt een naad of uitloop van een zinken goot herstellen. Uitleg: ${u}/werkgebied/uden/dakgoot-vervangen/`,
    "",
    "## Klussen in Sint-Michielsgestel",
    `- Daklekkage in Sint-Michielsgestel, Den Dungen en Gemonde: de eigenaar zoekt waar het water binnenkomt, bijvoorbeeld bij het lood rond de schoorsteen, een kilgoot vol blad of de strook waar een platte aanbouw tegen de achtergevel komt, en maakt het eerst dicht. Uitleg: ${u}/werkgebied/sint-michielsgestel/daklekkage/`,
    `- Dakgoot repareren in Sint-Michielsgestel: een zinken goot bij een naad of hoek herstellen, of een goot net anders ophangen als het water bij een stortbui van de zonnepanelen over de goot schiet. Uitleg: ${u}/werkgebied/sint-michielsgestel/dakgoot-vervangen/`,
    `- Dakgoot schoonmaken in Sint-Michielsgestel en Den Dungen: de goot leeg, de uitloop naar de regenpijp vrij en ook het rooster van een bladvanger in de regenpijp schoon. Uitleg: ${u}/werkgebied/sint-michielsgestel/goten-reinigen/`,
    `- Stormschade in Sint-Michielsgestel: eerst afdekken, daarna netjes herstellen. Uitleg: ${u}/werkgebied/sint-michielsgestel/stormschade/`,
    "",
    "## Klussen in Schijndel",
    `- Daklekkage in Schijndel en Wijbosch: de eigenaar zoekt waar het water binnenkomt, bijvoorbeeld bij een oude pan met een haarscheur of bij het lood rond de schoorsteen, en vervangt alleen wat echt kapot is. Uitleg: ${u}/werkgebied/schijndel/daklekkage/`,
    `- Dakgoot schoonmaken in Schijndel en Wijbosch: de goot van begin tot eind leeg, ook het slib onderin, en de uitloop naar de regenpijp vrij. Uitleg: ${u}/werkgebied/schijndel/goten-reinigen/`,
    `- Stormschade in Schijndel, zoals pannen of nokvorsten die door een oude antenne zijn beschadigd: eerst afdekken, daarna netjes herstellen. Uitleg: ${u}/werkgebied/schijndel/stormschade/`,
    "",
    // 05-12-2026 ronde 3: klussen in Drunen, Heusden, Berlicum en Wijchen ('daklekkage wijchen' plek 19). Alleen wat al in de hook van die pagina's in matrix.ts staat, geen prijzen of beloftes.
    "## Klussen in Drunen",
    `- Daklekkage in Drunen: in de woonwijken uit de jaren '70 en '80 begint de eigenaar op zolder bij het natte hout, vaak achter het knieschot, en volgt dat naar boven, zodat er niets wordt opengemaakt wat dicht kan blijven. Uitleg: ${u}/werkgebied/drunen/daklekkage/`,
    `- Dakgoot schoonmaken in Drunen: aan de kant van de Loonse en Drunense Duinen de dennennaalden uit de goot, ook onder een rooster, en de uitloop naar de regenpijp vrij. Uitleg: ${u}/werkgebied/drunen/goten-reinigen/`,
    `- Stormschade in Drunen en Elshout, zoals een tak op het dak of lood bij een schoorsteen: eerst afdekken, daarna netjes herstellen. Uitleg: ${u}/werkgebied/drunen/stormschade/`,
    "",
    "## Klussen in Heusden",
    `- Daklekkage in vesting Heusden, Oudheusden en Herpt: in de vesting zit een lek vaak in oud lood rond een schoorsteen of in een oude zinken goot, en daar kiest de eigenaar materiaal dat bij het pand past. Uitleg: ${u}/werkgebied/heusden/daklekkage/`,
    `- Dakgoot schoonmaken in Heusden, ook een zinken goot achter de gevel aan de straatkant in de vesting. Uitleg: ${u}/werkgebied/heusden/goten-reinigen/`,
    `- Stormschade in Heusden en dorpjes als Doeveren en Hedikhuizen: eerst afdekken, daarna herstellen met pannen en lood die passen bij wat er al ligt. Uitleg: ${u}/werkgebied/heusden/stormschade/`,
    "",
    "## Klussen in Berlicum",
    `- Daklekkage in Berlicum en Middelrode: bijvoorbeeld bij de strook lood waar het dak van een garage of berging tegen de zijmuur van het huis komt, of bij het lood rond de schoorsteen. Uitleg: ${u}/werkgebied/berlicum/daklekkage/`,
    `- Dakgoot schoonmaken in Berlicum en Middelrode, ook het smalle gootje van een veranda of overkapping. Uitleg: ${u}/werkgebied/berlicum/goten-reinigen/`,
    `- Stormschade in Berlicum, vaak aan de kant van het huis die naar het open land kijkt: eerst afdekken, daarna netjes herstellen. Uitleg: ${u}/werkgebied/berlicum/stormschade/`,
    "",
    "## Klussen in Wijchen",
    `- Daklekkage in Wijchen, Niftrik en Batenburg: in de wijken uit de jaren '70 en '80 kijkt de eigenaar eerst naar het gootstuk onder een dakraam en naar de strook lood of zink waar het platte dak van de berging tegen de achtergevel komt. Uitleg: ${u}/werkgebied/wijchen/daklekkage/`,
    "",
    // 06-12-2026 ronde 1: daklekkage in Tilburg, Eindhoven, Breda en Helmond, de laatste plaatsen met een eigen pagina zonder blok ('daklekkage eindhoven' 403 vertoningen op plek 52,8, tilburg 178 op 44, breda 174 op 51, helmond 198 op 60, alle 0 kliks). Alleen wat al in de hook en de vragen van die pagina's in matrix.ts staat, geen prijzen of beloftes.
    ...(VERDER_WEG_ZICHTBAAR.length > 0 ? ["## Lekkage verder weg: Tilburg, Eindhoven, Breda en Helmond (op afspraak)", ...VERDER_WEG_ZICHTBAAR.map((r) => `- ${r.tekst} Uitleg: ${u}/werkgebied/${r.plaats}/daklekkage/`), "- Tilburg ligt zo'n half uur rijden van 's-Hertogenbosch, Eindhoven, Breda en Helmond zo'n 40 minuten. Een klus daar wordt vooraf ingepland.", ""] : []),
    // 07-12-2026 ronde 5: klussen naast lekkage in de grote steden, alleen wat de vragen op die plaatspagina's bevestigen (plaatspagina Eindhoven 2152 vertoningen op plek 56,5; 'dakreparatie eindhoven' 236 op plek 50). Geen prijzen, geen beloftes.
    "## Dakgoten en dakpannen verder weg: Eindhoven, Breda, Helmond en Tilburg (op afspraak)",
    `- Eindhoven: een lekkende dakgoot repareren of vervangen, dakgoten leegmaken, en losse dakpannen en nokvorsten vastzetten of vervangen. Uitleg: ${u}/werkgebied/eindhoven/`,
    `- Breda: een lekkende of kapotte dakgoot repareren, dakgoten leegmaken, en losse dakpannen en nokvorsten vastzetten of vervangen. Uitleg: ${u}/werkgebied/breda/`,
    `- Helmond: een lekkende dakgoot repareren, dakgoten leegmaken, en losse dakpannen en nokvorsten vastzetten of vervangen. Uitleg: ${u}/werkgebied/helmond/`,
    `- Tilburg: een lekkende dakgoot of een losse dakpan. Uitleg: ${u}/werkgebied/tilburg/`,
    "- Zulke klussen in deze steden worden vooraf ingepland.",
    "",
    // 13-12-2026: per plaats welk soort huis waar staat en waar een lek vaak begint, uit WIJK_TABEL (dezelfde tekst als de tabellen op de plaatspagina's). Geen prijzen, geen beloftes.
    "## Welk huis, en waar een lek vaak begint (per plaats)",
    ...Object.entries(WIJK_TABEL).flatMap(([slug, t]) => {
      const p = PLAATSEN.find((x) => x.slug === slug);
      if (!p) return [];
      const naam = slug === "den-bosch" ? "'s-Hertogenbosch (Den Bosch)" : p.naam;
      return t.rijen.map((r) => `- ${naam}, ${r.waar}: ${r.huis} ${r.lek} Meer: ${u}/werkgebied/${slug}/#wijken`);
    }),
    "",
    // 23-12-2026: per plaats welke dakgoot waar hangt en waar hij vaak lekt, uit GOOT_WIJK_TABEL (dezelfde tekst als de tabel op de pagina's dakgoot repareren per plaats). Alleen als de pagina in MATRIX staat en de dienst zichtbaar is. Geen prijzen, geen beloftes.
    ...(Object.keys(GOOT_WIJK_TABEL).some((slug) => MATRIX.some((c) => c.plaats === slug && c.dienst === "dakgoot-vervangen")) && DIENSTEN.some((d) => d.slug === "dakgoot-vervangen" && !d.verborgen) ? ["## Welke dakgoot, en waar hij vaak lekt (per plaats)", ...Object.entries(GOOT_WIJK_TABEL).flatMap(([slug, t]) => { const p = PLAATSEN.find((x) => x.slug === slug); if (!p || !MATRIX.some((c) => c.plaats === slug && c.dienst === "dakgoot-vervangen")) return []; const naam = slug === "den-bosch" ? "'s-Hertogenbosch (Den Bosch)" : p.naam; return t.rijen.map((r) => `- ${naam}, ${r.waar}: ${r.goot} ${r.lek} Meer: ${u}/werkgebied/${slug}/dakgoot-vervangen/#goten`); }), ""] : []),
    // 26-12-2026: per plaats welk pannendak waar ligt en wat er vaak los of kapot gaat, uit PANNEN_WIJK_TABEL (dezelfde tekst als de tabel op de pagina's dakreparatie per plaats). Alleen als de pagina in MATRIX staat en de dienst zichtbaar is. Geen prijzen, geen beloftes.
    ...(Object.keys(PANNEN_WIJK_TABEL).some((slug) => MATRIX.some((c) => c.plaats === slug && c.dienst === "dakreparatie")) && DIENSTEN.some((d) => d.slug === "dakreparatie" && !d.verborgen) ? ["## Welk pannendak, en wat er vaak los of kapot gaat (per plaats)", ...Object.entries(PANNEN_WIJK_TABEL).flatMap(([slug, t]) => { const p = PLAATSEN.find((x) => x.slug === slug); if (!p || !MATRIX.some((c) => c.plaats === slug && c.dienst === "dakreparatie")) return []; const naam = slug === "den-bosch" ? "'s-Hertogenbosch (Den Bosch)" : p.naam; return t.rijen.map((r) => `- ${naam}, ${r.waar}: ${r.dak} ${r.wat} Meer: ${u}/werkgebied/${slug}/dakreparatie/#pannen`); }), ""] : []),
    // 27-12-2026: per plaats wat er in de goot komt en wanneer hij leeg moet, uit SCHOON_WIJK_TABEL (dezelfde tekst als de tabel op de pagina's dakgoot schoonmaken per plaats). Alleen als de pagina in MATRIX staat en de dienst zichtbaar is. Geen prijzen, geen beloftes.
    ...(Object.keys(SCHOON_WIJK_TABEL).some((slug) => MATRIX.some((c) => c.plaats === slug && c.dienst === "goten-reinigen")) && DIENSTEN.some((d) => d.slug === "goten-reinigen" && !d.verborgen) ? ["## Wanneer je dakgoot leeg moet, en wat erin zit (per plaats)", ...Object.entries(SCHOON_WIJK_TABEL).flatMap(([slug, t]) => { const p = PLAATSEN.find((x) => x.slug === slug); if (!p || !MATRIX.some((c) => c.plaats === slug && c.dienst === "goten-reinigen")) return []; const naam = slug === "den-bosch" ? "'s-Hertogenbosch (Den Bosch)" : p.naam; return t.rijen.map((r) => `- ${naam}, ${r.waar}: ${r.inGoot} ${r.wanneer} Meer: ${u}/werkgebied/${slug}/goten-reinigen/#schoon`); }), ""] : []),
    // 27-12-2026: per plaats waar de storm het dak het eerst pakt en wat je dan doet, uit STORM_WIJK_TABEL (dezelfde tekst als de tabel op de pagina's stormschade per plaats). Alleen als de pagina in MATRIX staat en de dienst zichtbaar is. Geen prijzen, geen beloftes.
    ...(Object.keys(STORM_WIJK_TABEL).some((slug) => MATRIX.some((c) => c.plaats === slug && c.dienst === "stormschade")) && DIENSTEN.some((d) => d.slug === "stormschade" && !d.verborgen) ? ["## Na een storm: waar je dak het eerst losraakt (per plaats)", ...Object.entries(STORM_WIJK_TABEL).flatMap(([slug, t]) => { const p = PLAATSEN.find((x) => x.slug === slug); if (!p || !MATRIX.some((c) => c.plaats === slug && c.dienst === "stormschade")) return []; const naam = slug === "den-bosch" ? "'s-Hertogenbosch (Den Bosch)" : p.naam; return t.rijen.map((r) => `- ${naam}, ${r.waar}: ${r.dak} ${r.wat} Meer: ${u}/werkgebied/${slug}/stormschade/#storm`); }), ""] : []),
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
    // 02-12-2026 ronde 2: blok over wat je bij een lek beter niet zelf doet, uit bestaande uitleg. Een regel met een artikel dat niet bestaat of verborgen is, valt weg. Geen prijzen, geen beloftes.
    "## Wat je zelf beter niet doet bij een lek",
    "- Ga bij regen, harde wind, ijs of in het donker niet zelf het dak op. Vang het water binnen op met een emmer of bak en maak foto's van de natte plek.",
    ...(ARTIKELEN.some((a) => a.slug === "daklek-tijdelijk-dichten" && !a.verborgen) ? [`- Spuit geen purschuim of kit op het lek vanaf zolder. Het water komt buiten binnen en loopt achter het schuim langs, en schuim houdt vocht vast tegen de panlatten. Uitleg: ${u}/kennisbank/daklek-tijdelijk-dichten/`] : []),
    ...(ARTIKELEN.some((a) => a.slug === "noodreparatie-dak" && !a.verborgen) ? [`- Leg niet zelf een zeil over het dak. Bij wind rukt een zeil aan alles wat het vasthoudt. Afdekken laat je aan de dakdekker over, en een zeil is alleen bedoeld voor de tijd tot de nette reparatie. Uitleg: ${u}/kennisbank/noodreparatie-dak/`] : []),
    ...(ARTIKELEN.some((a) => a.slug === "dakpan-lijmen-of-kitten" && !a.verborgen) ? [`- Een gebroken dakpan lijmen of kitten houdt op een dak in zon, regen en vorst meestal maar kort. De pan vervangen door een pan die past, is de echte reparatie. Uitleg: ${u}/kennisbank/dakpan-lijmen-of-kitten/`] : []),
    `- Hak geen ijs uit de kilgoot of de dakgoot. Daarmee beschadig je het lood of het zink. Meer: ${u}/diensten/kilgoot-repareren/`,
    "",
    // 12-12-2026: wat je ziet en wat het meestal is, uit de vragen op de dienstpagina's dakreparatie, lood vervangen, dakgoot solderen, dakgoot coaten en stormschade en de uitleg over een zachte plek op een plat dak. Geen prijzen, geen beloftes.
    `## Wat zie je aan je dak, en wat is het meestal?`,
    `- Ligt er een pan scheef of mist er een, en zie je op zolder daglicht, nat hout of natte folie, dan regent het bij de volgende bui binnen, en dan is het spoed. Is het op zolder droog en is de folie heel, dan kan het vaak een paar dagen wachten, maar laat het maken voordat er weer harde wind komt. Uitleg: ${u}/diensten/dakreparatie/`,
    `- Brokjes specie in de dakgoot wijzen vaak op nokvorsten die los gaan liggen. Uitleg: ${u}/diensten/nokvorsten-vervangen/`,
    `- Lekt het bij de schoorsteen alleen bij regen met harde wind, dan waait het water vaak achter lood dat een stukje los staat, omhoog is gekruld of uit de voeg is gekomen. Uitleg: ${u}/diensten/lood-vervangen/`,
    `- Druppelt een zinken dakgoot op één vaste plek, ook nog even na de bui, dan is meestal een soldeernaad opengegaan, en is opnieuw solderen vaak genoeg. Uitleg: ${u}/diensten/dakgoot-solderen/`,
    `- Lekt een zinken goot of bakgoot op een paar plekken, of wordt het zink dun terwijl de goot nog stevig hangt, dan kan hij vaak van binnen gecoat worden. Hangt de goot door of is het zink op, dan helpt coaten niet. Uitleg: ${u}/diensten/dakgoot-coaten/`,
    `- Ligt er na een storm een stuk dakpan of specie in de tuin, dan zit er iets los op het dak, vaak een pan of een nokvorst. Een oude antenne die scheef staat, kan bij de volgende windstoot verder losscheuren. Uitleg: ${u}/diensten/stormschade/`,
    ...(ARTIKELEN.some((a) => a.slug === "zachte-plek-plat-dak" && !a.verborgen) ? [`- Geeft een plat dak op één plek mee, dan is het hout onder de dakbedekking daar meestal nat en zacht geworden. Ga er dan niet meer op staan. Uitleg: ${u}/kennisbank/zachte-plek-plat-dak/`] : []),
    "",
    // 15-12-2026: de tabellen onder de uitleg (src/data/artikel-tabel.ts) als korte regels: wat je ziet en wat het meestal is, met een link naar de tabel. Alleen artikelen die bestaan en zichtbaar zijn. Geen bedragen, geen beloftes.
    ...(Object.keys(ARTIKEL_TABEL).some((s) => ARTIKELEN.some((a) => a.slug === s && !a.verborgen)) ? ["## Zo zie je wat het is: tabellen uit de uitleg", ...Object.entries(ARTIKEL_TABEL).filter(([s]) => ARTIKELEN.some((a) => a.slug === s && !a.verborgen)).flatMap(([s, t]) => [`### ${ARTIKELEN.find((a) => a.slug === s)!.titel} (${u}/kennisbank/${s}/#tabel)`, ...t.rijen.map((r) => `- ${r.a}: ${r.b}.`)]), ""] : []),
    ...(PER_PLEK_ZICHTBAAR.length > 0 ? ["## Waar zit het lek? Per plek in huis", ...PER_PLEK_ZICHTBAAR.map((r) => `- ${r.tekst} Uitleg: ${u}/kennisbank/${r.slug}/`), ""] : []),
    ...(PANNEN_ZICHTBAAR.length > 0 ? ["## Losse pannen, nok en de rand van je dak", ...PANNEN_ZICHTBAAR.map((r) => `- ${r.tekst} Uitleg: ${u}/kennisbank/${r.slug}/`), ""] : []),
    ...(GOTEN_ZICHTBAAR.length > 0 ? ["## Lekt of loopt je dakgoot over?", ...GOTEN_ZICHTBAAR.map((r) => `- ${r.tekst} Uitleg: ${u}/kennisbank/${r.slug}/`), ""] : []),
    ...(GOTEN_SCHOON_ZICHTBAAR.length > 0 ? ["## Dakgoten schoonmaken", ...GOTEN_SCHOON_ZICHTBAAR.map((r) => `- ${r.tekst} Uitleg: ${u}/kennisbank/${r.slug}/`), ""] : []),
    ...(LOOD_SCHOORSTEEN_ZICHTBAAR.length > 0 ? ["## Lood en de schoorsteen", ...LOOD_SCHOORSTEEN_ZICHTBAAR.map((r) => `- ${r.tekst} Uitleg: ${u}/kennisbank/${r.slug}/`), "- Aan de stenen van de schoorsteen en aan het vegen van het kanaal werkt de eigenaar niet; het lood en de pannen rond de schoorsteen doet hij wel.", ""] : []),
    ...(NA_STORM_ZICHTBAAR.length > 0 ? ["## Na een storm", ...NA_STORM_ZICHTBAAR.map((r) => `- ${r.tekst} Uitleg: ${u}/kennisbank/${r.slug}/`), ""] : []),
    ...(ARTIKELEN.some((a) => ["dak-lekt-bij-sneeuw-of-vorst", "ijspegels-aan-dakgoot", "dakgoot-schoonmaken-in-de-winter", "dak-winterklaar-maken", "vochtplek-hoek-plafond-buitenmuur"].includes(a.slug) && !a.verborgen) ? ["## In de winter"] : []),
    ...(ARTIKELEN.some((a) => a.slug === "dak-lekt-bij-sneeuw-of-vorst" && !a.verborgen) ? [`- Lekt het bij sneeuw of dooi, dan is het vaak stuifsneeuw die bij harde wind tussen de pannen door op zolder waait, of smeltwater dat niet weg kan omdat de goot of kilgoot vol ijs zit. Uitleg: ${u}/kennisbank/dak-lekt-bij-sneeuw-of-vorst/`] : []),
    ...(ARTIKELEN.some((a) => a.slug === "ijspegels-aan-dakgoot" && !a.verborgen) ? [`- IJspegels over de hele lengte van de goot wijzen meestal op een volle goot of een dichte uitloop, steeds op één plek op een goot die doorhangt of een lekke naad. Uitleg: ${u}/kennisbank/ijspegels-aan-dakgoot/`] : []),
    // 11-12-2026 ronde 3: de nieuwe uitleg over een goot die na de vorst lekt (ronde 2), uit het korte antwoord. Geen prijzen, geen beloftes.
    ...(ARTIKELEN.some((a) => a.slug === "dakgoot-lekt-na-vorst" && !a.verborgen) ? [`- Druppelt een dakgoot na een vorstperiode op een plek die eerst droog was, dan heeft ijs meestal een naad of verbinding opengedrukt: een oude soldeernaad in zink, een verbinding of eindkapje in kunststof, of de uitloop naar de regenpijp. Geen ijs loshakken en geen kit erop smeren: de naad wordt op een droge dag gesoldeerd of de verbinding vervangen. Uitleg: ${u}/kennisbank/dakgoot-lekt-na-vorst/`] : []),
    ...(ARTIKELEN.some((a) => a.slug === "dakgoot-schoonmaken-in-de-winter" && !a.verborgen) ? [`- Een volle dakgoot kan ook in de winter leeg, op een droge dag zonder ijs in de goot. Uitleg: ${u}/kennisbank/dakgoot-schoonmaken-in-de-winter/`] : []),
    ...(ARTIKELEN.some((a) => a.slug === "dak-winterklaar-maken" && !a.verborgen) ? [`- Dak winterklaar: kijk vanaf de straat of pannen en nokvorsten recht liggen, of het lood rond de schoorsteen strak zit en of de goot recht hangt, en laat een volle goot of losse pan maken voordat het gaat vriezen en stormen. Uitleg: ${u}/kennisbank/dak-winterklaar-maken/`] : []),
    ...(ARTIKELEN.some((a) => a.slug === "vochtplek-hoek-plafond-buitenmuur" && !a.verborgen) ? [`- Een grijze of zwarte plek in de hoek van het plafond bij de buitenmuur, vooral op koude dagen, is vaak condens in een koude hoek en geen daklek. Wordt hij natter na regen, dan kan het de goot of de dakrand zijn. Uitleg: ${u}/kennisbank/vochtplek-hoek-plafond-buitenmuur/`] : []),
    ...(ARTIKELEN.some((a) => a.slug === "vuurwerk-schade-dak" && !a.verborgen) ? [`- Na oud en nieuw: rookt of brandt er iets op het dak of in de goot, bel dan 112. Een vuurpijl of karton in de goot kan de uitloop dichtzetten, en een gebroken pan of een brandplek in de dakbedekking kan bij de volgende bui gaan lekken. Ga niet zelf het dak op en maak vanaf de straat een foto. Uitleg: ${u}/kennisbank/vuurwerk-schade-dak/`] : []),
    ...(ARTIKELEN.some((a) => ["dak-lekt-bij-sneeuw-of-vorst", "ijspegels-aan-dakgoot", "dakgoot-schoonmaken-in-de-winter", "dak-winterklaar-maken", "vochtplek-hoek-plafond-buitenmuur"].includes(a.slug) && !a.verborgen) ? [""] : []),
    // 18-12-2026: nieuw blok voor vorst, uit de korte antwoorden van drie winteruitleggen die nog niet in llms.txt stonden. Geen prijzen, geen beloftes.
    ...(ARTIKELEN.some((a) => ["vorstschade-dakpannen", "regenpijp-kapot-door-vorst", "dak-repareren-in-de-winter"].includes(a.slug) && !a.verborgen) ? ["## Vorst: dakpannen, regenpijp en werk op het dak"] : []),
    ...(ARTIKELEN.some((a) => a.slug === "vorstschade-dakpannen" && !a.verborgen) ? [`- Dunne schilfers of stukjes pan in de goot na een vorstperiode: de dakpannen nemen water op en dat water is in de pan bevroren. Eén pan met vorstschade wordt vervangen. Zie je het op veel plekken van hetzelfde dakvlak, dan is een groter stuk vervangen vaak slimmer. Uitleg: ${u}/kennisbank/vorstschade-dakpannen/`] : []),
    ...(ARTIKELEN.some((a) => a.slug === "regenpijp-kapot-door-vorst" && !a.verborgen) ? [`- Een regenpijp scheurt bij vorst als er water in bleef staan dat bevroor, meestal omdat de pijp onderaan dicht zit met blad en zand. Vaak is één stuk vervangen genoeg, als de verstopping ook weg is. Uitleg: ${u}/kennisbank/regenpijp-kapot-door-vorst/`] : []),
    ...(ARTIKELEN.some((a) => a.slug === "dak-repareren-in-de-winter" && !a.verborgen) ? [`- In de winter kan een losse of kapotte pan vervangen, lood vastzetten of een goot leegmaken meestal gewoon, zolang de pannen niet glad zijn van ijs of rijp. Een nok aansmeren met dakmortel en een plat dak repareren wachten op een droge dag zonder vorst. Bij ijzel, sneeuw op de pannen of storm gaat de eigenaar niet het dak op. Uitleg: ${u}/kennisbank/dak-repareren-in-de-winter/`] : []),
    ...(ARTIKELEN.some((a) => ["vorstschade-dakpannen", "regenpijp-kapot-door-vorst", "dak-repareren-in-de-winter"].includes(a.slug) && !a.verborgen) ? [""] : []),
    ...((ARTIKELEN.some((a) => a.slug === "daklekkage-vve" && !a.verborgen) || ARTIKELEN.some((a) => a.slug === "dakdekker-komt-niet-opdagen" && !a.verborgen)) ? ["## Bijzondere situaties"] : []),
    ...(ARTIKELEN.some((a) => a.slug === "daklekkage-vve" && !a.verborgen) ? [`- Appartement of VvE: meld een lek meteen bij het bestuur of de beheerder van de VvE, en bij huur ook bij de verhuurder. Het dak is in de regel van alle eigenaren samen. Druppelt het binnen en is niemand te bereiken, dan mag de schade in de regel eerst beperkt worden. Uitleg: ${u}/kennisbank/daklekkage-vve/`] : []),
    ...(ARTIKELEN.some((a) => a.slug === "dakdekker-komt-niet-opdagen" && !a.verborgen) ? [`- Komt de gekozen dakdekker niet, of maakt hij het werk niet af: eerst zorgen dat het binnen droog blijft, dan schriftelijk een datum noemen en de offerte, appjes en foto's bewaren. Daarna kan een andere dakdekker het werk afmaken. Uitleg: ${u}/kennisbank/dakdekker-komt-niet-opdagen/`] : []),
    ...((ARTIKELEN.some((a) => a.slug === "daklekkage-vve" && !a.verborgen) || ARTIKELEN.some((a) => a.slug === "dakdekker-komt-niet-opdagen" && !a.verborgen)) ? [""] : []),
    ...(ARTIKELEN.some((a) => ["gedeelde-dakgoot-lekt", "lekkage-na-dakwerk-buren", "lekkage-muur-buren", "dak-repareren-via-buren", "water-van-buren-op-je-dak", "dakgoot-vervangen-rijtjeshuis"].includes(a.slug) && !a.verborgen) ? ["## Werk aan je dak en de buren"] : []),
    ...(ARTIKELEN.some((a) => a.slug === "gedeelde-dakgoot-lekt" && !a.verborgen) ? [`- Een dakgoot die je deelt met de buren lekt meestal bij de naad op de grens of bij de regenpijp die jullie samen gebruiken. Praat eerst met de buren en spreek samen af wie wat betaalt. Uitleg: ${u}/kennisbank/gedeelde-dakgoot-lekt/`] : []),
    ...(ARTIKELEN.some((a) => a.slug === "lekkage-na-dakwerk-buren" && !a.verborgen) ? [`- Lekt het sinds er aan het dak van de buren is gewerkt, dan zit het lek meestal op de grens, bij de nok of bij een pan waar iemand op heeft gestaan. Vraag eerst of hun dakdekker terugkomt. Uitleg: ${u}/kennisbank/lekkage-na-dakwerk-buren/`] : []),
    ...(ARTIKELEN.some((a) => a.slug === "lekkage-muur-buren" && !a.verborgen) ? [`- Een natte plek langs de muur met de buren kan van jouw kant komen, maar ook van een pan of een stuk lood net over de grens. Uitleg: ${u}/kennisbank/lekkage-muur-buren/`] : []),
    ...(ARTIKELEN.some((a) => a.slug === "dak-repareren-via-buren" && !a.verborgen) ? [`- Kan de dakdekker alleen via de tuin of het dak van de buren bij je dak of goot komen, vraag dan vooraf toestemming aan de buren. Uitleg: ${u}/kennisbank/dak-repareren-via-buren/`] : []),
    ...(ARTIKELEN.some((a) => a.slug === "water-van-buren-op-je-dak" && !a.verborgen) ? [`- Komt de regenpijp of het water van het dak van de buren uit op jouw dak, dan slijt de dakbedekking op die plek sneller of gaat een pan schuiven. Praat eerst met de buren: vaak is hun pijp doortrekken tot in hun eigen goot of afvoer de oplossing. Uitleg: ${u}/kennisbank/water-van-buren-op-je-dak/`] : []),
    // 08-12-2026 ronde 4: het nieuwe artikel van vannacht over een dakgoot aan een rijtjeshuis, in dezelfde woorden als de vraag op de dienstpagina dakgoot repareren of vervangen.
    ...(ARTIKELEN.some((a) => a.slug === "dakgoot-vervangen-rijtjeshuis" && !a.verborgen) ? [`- Een nieuwe dakgoot aan een rijtjeshuis: vaak kan alleen je eigen stuk tot aan de grens met de buren worden vervangen, met een dichte aansluiting op hun goot. Is de goot van de buren even oud, dan is de hele lengte in één keer vaak slimmer, en dan hoort ieder vooraf wat zijn deel kost. Uitleg: ${u}/kennisbank/dakgoot-vervangen-rijtjeshuis/`] : []),
    ...(ARTIKELEN.some((a) => ["gedeelde-dakgoot-lekt", "lekkage-na-dakwerk-buren", "lekkage-muur-buren", "dak-repareren-via-buren", "water-van-buren-op-je-dak", "dakgoot-vervangen-rijtjeshuis"].includes(a.slug) && !a.verborgen) ? [""] : []),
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
    // 08-12-2026 ronde 5: vogelwering standaard van kunststof (vaste regels Rens), gelijk aan de dienstpagina vogelwering. Geen prijs, geen belofte.
    "- Vogelwering onder de onderste rij pannen en rond zonnepanelen, standaard van kunststof. Bij een vaste nestplek van mussen of gierzwaluwen wordt eerst bij de gemeente nagevraagd wat mag.",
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
    // 09-12-2026 ronde 3: bijschriften van echte foto's van eigen klussen (uit fotos.ts, door Rens goedgekeurd), als concrete feiten voor AI. Alleen tekst, geen links naar foto's, geen plaatsen. Niet 9edf07 (prijs), 68c227 (bitumen), 742508 (voegen) en de vogelpinnen.
    "## Foto's van eigen klussen",
    "Bijschriften bij foto's die de eigenaar zelf maakte bij klussen in de regio Den Bosch, zonder adressen.",
    ...["31e323", "f9152c", "5927e8", "653b84", "973b86", "ae9944", "a56a3a", "173c1a"].map((code) => FOTOS.find((f) => f.bestand.includes(`-${code}.`))).filter((f) => f).map((f) => `- ${f!.bijschrift}`),
    `- Alle foto's: ${u}/mijn-werk/`,
    "",
    "## Diensten",
    ...ZICHTBARE_DIENSTEN.map((d) => `- [${NAMEN[d.slug] ?? d.titel}](${u}/diensten/${d.slug}/)`),
    `- [Spoed bij lekkage](${u}/spoed/)`,
    `- [Dak-APK (dakkeuring)](${u}/dak-apk/)`,
    "",
    "## Werkgebied",
    `Vanuit ${SITE.basisplaats} in de regio Den Bosch en verder in Brabant, en in Gelderland rond Wijchen en Nijmegen. Klussen verder weg, zoals in Breda, Eindhoven en Helmond, worden vooraf ingepland.`,
    // 26-11-2026 ronde 1: per plaats de reistijd die ook op de plaatspagina staat, en bij plaatsen verder weg dat klussen vooraf worden ingepland. Geen spoedbelofte.
    // 05-12-2026 ronde 2: ook plaatsen met '±' in de reistijd (Breda, Eindhoven, Helmond) krijgen 'klussen worden vooraf ingepland', gelijk aan de plaatspagina's.
    ...PLAATSEN.map((p) => `- [Dakdekker in ${p.naam}](${u}/werkgebied/${p.slug}/)${p.reistijd ? `: ${p.reistijd}` : ""}${(p.verweg || p.reistijd?.startsWith("±")) ? `${p.reistijd ? ", " : ": "}klussen worden vooraf ingepland` : ""}`),
    "",
    "## Ook in de dorpen eromheen",
    "Deze dorpen hebben geen eigen pagina. Ze staan op de pagina van de plaats ernaast.",
    `- Helvoirt en Cromvoirt: [Dakdekker in Vught](${u}/werkgebied/vught/)`,
    // 17-12-2026: de dorpen in de Bommelerwaard wijzen naar /werkgebied/, de vragen erover staan niet meer op de pagina over Den Bosch.
    `- Engelen, Bokhoven, Nuland en Vinkel: [Dakdekker in Den Bosch](${u}/werkgebied/den-bosch/)`,
    `- Hedel, Ammerzoden, Kerkdriel, Velddriel, Rossum, Zaltbommel, Brakel, Gameren en Kerkwijk, in de Bommelerwaard: [Werkgebied](${u}/werkgebied/)`,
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
