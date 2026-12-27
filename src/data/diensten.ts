/**
 * Diensten — sturen de /diensten/[slug] pagina's én de homepage-grid.
 * Volgorde = volgorde op de site. De Dak-APK (eigen pagina /dak-apk) is de opener.
 * Prijzen komen uit src/data/prijzen.ts (alles incl. btw). Diensten die Rens niet doet staan op verborgen: true
 * (schoorsteen vegen, dak reinigen, dakkapel reinigen, zonnepanelen, dakisolatie, dakcoating).
 */

import { PRIJZEN, prijsVan, inclBtw } from "./prijzen";
import { FOTOS } from "./fotos";

const GOTEN_PRIJS = prijsVan("goot_reinigen");
const LEK_PRIJS = prijsVan("daklekkage");
const PAN_PRIJS = prijsVan("dakpan");
const KLEIN_PRIJS = inclBtw("dakpan");
const PLATDAK_PRIJS = prijsVan("platdak");
// Zink-regenpijp: het bedrag staat in de uitleg van de regenpijp-rij in prijzen.ts, zo blijft er één bron.
const ZINK_REGENPIJP = PRIJZEN.find((r) => r.sleutel === "regenpijp")?.uitleg.match(/Zink (vanaf [^\s.]+)/)?.[1];

export interface Dienst {
  slug: string;
  titel: string;          // korte naam (nav / kaart)
  h1: string;             // pagina-H1 (met intentie)
  kort: string;           // 1 zin voor de homepage-kaart
  metaTitle: string;
  metaDescription: string;
  icoon: string;          // emoji als simpel icoon (later vervangbaar door SVG)
  vanafPrijs?: string;    // optionele prijsindicatie
  afbeelding?: string;    // optioneel: pad naar foto in /public/img (bv. "/img/dak-coaten.jpg")
  geenAfbeelding?: boolean; // true = geen grote foto bovenaan (er is nog geen passende foto)
  zieOok?: { label: string; href: string }[]; // optioneel: links naar verwante dienstpagina's
  fotos?: string[];       // optioneel: precies deze echte foto's (bestandsnaam uit src/data/fotos.ts) in plaats van de standaardkeuze
  verborgen?: boolean;    // true = dienst die ik niet doe: geen kaart, geen links, niet in Google
  intro: string;          // openingsalinea op de dienstpagina
  punten: string[];       // bullets: wat je doet / waarom jij
  faq: { v: string; a: string }[];
}

export const DIENSTEN: Dienst[] = [
  {
    slug: "goten-reinigen",
    titel: "Goten reinigen",
    // 10-12-2026 ronde 3: kop gelijk aan de woorden van de titel voor Google sinds 28-11 (pagina 3132 vertoningen op plek 79,8, 0 kliks), zonder 'snel'.
    h1: "Dakgoot schoonmaken en goten reinigen: leeg, uitloop vrij en eerlijk advies",
    kort: "Verstopte of volle goten leeg, en ik meld het eerlijk als er meer speelt op je dak.",
    // 28-11-2026 ronde 1: titel zonder prijs, zodat hij niet meer bijna gelijk is aan het prijsartikel 'wat kost dakgoot schoonmaken' (dienstpagina 1533 vertoningen op plek 77, artikel 2225 op plek 74, samen 1 klik). Het artikel houdt de prijs in de titel.
    metaTitle: "Dakgoot schoonmaken en goten reinigen | Spoed Dak Service",
    // 30-11-2026 ronde 4: omschrijving zonder 'regio Den Bosch', zodat dakgoot schoonmaken in Den Bosch op die plaats kan ranken ('dakgoot schoonmaken den bosch' 339 vertoningen op plek 49,5; de pagina in Den Bosch 0 vertoningen in 28 dagen). Zelfde ingreep als bij daklekkage op 16-11.
    // 15-12-2026: omschrijving korter dan 155 tekens (live-controle 15-12: ongeveer 165 tekens, Google kapt af). Prijs blijft uit prijzen.ts. Titel, kop en vragen blijven.
    metaDescription:
      `Volle of verstopte dakgoot? Ik maak hem leeg, maak de uitloop vrij en neem de troep mee. Eén goot: ${inclBtw("goot_reinigen")}. Stuur een foto.`,
    icoon: "🪣",
    vanafPrijs: GOTEN_PRIJS,
    // 07-12-2026 ronde 2: vaste echte foto's (uit fotos.ts) in plaats van de standaardkeuze op soort 'goot', die eerst twee vogelweringfoto's toonde: ae9944 (water blijft in de goot staan, de afvoer zit dicht) en 973b86 (goot van binnen gecoat). Ook op de 14 pagina's dakgoot schoonmaken per plaats.
    fotos: ["ae9944", "973b86"].map((code) => FOTOS.find((f) => f.bestand.includes(code))?.bestand).filter((b): b is string => !!b),
    zieOok: [
      { label: "Dakgoot repareren of vervangen", href: "/diensten/dakgoot-vervangen/" },
      { label: "Zinken dakgoot solderen", href: "/diensten/dakgoot-solderen/" },
      { label: "Regenpijp vervangen of repareren", href: "/diensten/regenpijp-vervangen/" },
      // 03-12-2026 ronde 2: link naar dakonderhoud ('dakgoot onderhoud' 238 en 'dak onderhoud' 277 vertoningen; dienst dakonderhoud plek 73,5).
      { label: "Dakonderhoud: goten en dak in één keer", href: "/diensten/dakonderhoud/" },
    ],
    intro:
      "Volle of verstopte dakgoten zorgen voor overlopend water, vochtige muren en op den duur lekkage. Ik maak je goten leeg, controleer de afvoer en kijk meteen of er nog iets aan je dak speelt. Geen verrassingen: je weet vooraf wat het kost.",
    punten: [
      "Goten leeg, blad en mos eruit, uitloop naar de regenpijp vrijgemaakt",
      "Meteen een eerlijke blik op pannen, lood en kitwerk",
      "Vaste prijs vooraf, geen verrassingen achteraf",
      "Werk netjes achtergelaten, troep mee",
    ],
    faq: [
      {
        v: "Wat kost goten reinigen?",
        a: `Eén goot, bijvoorbeeld alleen de voorgoot, kost ${inclBtw("goot_reinigen")}: goot leeg, uitloop naar de regenpijp vrijgemaakt, troep mee. Beide goten of een groter huis? Dan hoor je vooraf de vaste prijs.`,
      },
      {
        v: "Hoe vaak moet ik mijn goten laten reinigen?",
        a: "Eén keer per jaar is meestal genoeg, het beste in het najaar als het blad gevallen is. Staan er bomen vlakbij, dan soms twee keer.",
      },
      {
        v: "Mijn regenpijp is verstopt, kijk je daar ook naar?",
        a: "Ja. Ik haal blad en vuil weg bij de uitloop van de goot naar de regenpijp en kijk of het water weer wegloopt. Zit de verstopping dieper in de pijp, dan zeg ik eerlijk wat er nodig is.",
      },
      {
        v: "Mijn dakgoot lekt, komt dat door verstopping?",
        a: "Vaak wel: een volle of verstopte goot loopt over langs de muur, wat op lekkage lijkt. Soms zit het in een naad of het zinkwerk. Bij het schoonmaken kijk ik meteen waar het 'm in zit en zeg ik eerlijk of er meer nodig is.",
      },
      {
        v: "Maak je ook de afvoer en bladvangers schoon?",
        a: "Bij dakgoot schoonmaken hoort de hele goot: blad en mos eruit, bladvangers gecontroleerd en de uitloop naar de regenpijp vrijgemaakt. Klaar is klaar.",
      },
      {
        v: "Maak je ook goten schoon buiten Den Bosch?",
        a: "Ja, in mijn hele werkgebied rond Den Bosch, onder andere in Rosmalen, Vught, Oss, Oisterwijk, Boxtel, Drunen en Veghel. Op de werkgebiedpagina zie je of jouw plaats erbij staat. Stuur gerust een foto van je huis via WhatsApp, dan hoor je vooraf de vaste prijs.",
      },
      {
        v: "Er liggen zonnepanelen tot vlak boven mijn goot. Kun je die goot dan nog leegmaken?",
        a: "Meestal wel. Ik werk dan vanaf de ladder langs de goot en ga niet op de panelen staan. Onder panelen die tot aan de goot liggen, blijft vaak blad of nestmateriaal hangen, en dat haal ik er meteen uit voor zover ik erbij kan. Nestelen er duiven onder, dan kan ik de rand rond de panelen afsluiten met vogelwering.",
      },
      {
        v: "Reken je per meter goot?",
        a: `Nee. Je hoort één vaste prijs voor de hele klus, voordat ik begin. Eén goot, bijvoorbeeld alleen de voorgoot, kost ${GOTEN_PRIJS}: goot leeg, de uitloop naar de regenpijp vrij en de troep gaat mee. Moeten beide goten schoon, heb je een hoekhuis, een twee-onder-een-kap of een vrijstaand huis, of zitten je goten hoog, dan noem ik vooraf de vaste prijs. Stuur gerust een foto van je huis vanaf de straat via WhatsApp, dan kan ik die vaak meteen noemen.`,
      },
      {
        v: "Neem je de goot van mijn garage, aanbouw of schuur ook mee?",
        a: "Ja, als ik er veilig bij kan. Aan een garage, aanbouw of schuur hangt vaak een lage goot die net zo vol blad zit als die van het huis, en die wordt vaak vergeten. Zeg het erbij als je een foto stuurt, dan hoor je vooraf de prijs voor alles samen. Ligt er een plat dak op met een afvoer, dan kijk ik meteen of die afvoer nog vrij is.",
      },
      {
        v: "Er ligt een gaas of een borstel in mijn goot. Maak je die ook schoon?",
        a: "Ja, als ik er goed bij kan. Onder een gaas of in een borstel blijven naalden, mos en zand toch hangen, en op het gaas zelf blijft nat blad liggen. Ik haal het gaas of de borstel eruit, maak de goot en de uitloop naar de regenpijp leeg en leg het daarna terug. Zit er een bolletje in de uitloop, dan maak ik dat ook schoon. Zeg het erbij als je een foto stuurt, dan hoor je vooraf de prijs.",
      },
      {
        v: "Mijn goot zit nog vol, maar het gaat vriezen. Kun je hem nu nog leegmaken?",
        a: "Ja, op een droge dag waarop er geen ijs in de goot zit. Wacht er liever niet mee tot het voorjaar. Nat blad dat in de goot blijft liggen, bevriest tot een harde prop, en dan kan het smeltwater bij de dooi nergens heen. Het loopt dan over de rand langs je gevel, of het ijs duwt een naad of hoek van de goot open. Zit de goot op dit moment vol ijs, dan wacht ik tot het dooit, want ijs eruit hakken beschadigt de goot. Stuur me een foto van je goot vanaf de straat via WhatsApp, dan hoor je vooraf wat het kost.",
      },
      {
        v: "Er ligt zand of grijs gruis in mijn goot. Komt dat van mijn dak?",
        a: "Meestal wel. Bij betonnen dakpannen slijt de bovenste laag na veel jaren, en dat zand spoelt bij elke bui de goot in. Een dun laagje is normaal, maar het zakt naar de uitloop en zet die samen met blad dicht. Bij het leegmaken haal ik het eruit en kijk ik meteen naar de pannen erboven. Liggen er brokjes specie of een stuk pan in de goot, dan zeg ik je waar die vandaan komen. Stuur gerust een foto van wat je vond.",
      },
      {
        v: "Zie je bij het leegmaken dat mijn goot lekt? Kun je het dan meteen maken?",
        a: "Vaak wel, als het een kleine reparatie is en de goot droog genoeg is. Pas als de goot leeg is, zie ik goed of een naad, een hoek of de uitloop lekt. Een losse verbinding of een hoekstuk van een kunststof goot vervang ik vaak in dezelfde keer, en een lekke naad in een zinken goot kan ik solderen als hij droog is. Dat doe ik niet ongevraagd: je hoort eerst wat ik zie en wat het kost, en dan beslis jij. Van binnen coaten doe ik op een droge dag zonder vorst, dus dat plannen we soms apart. Stuur gerust vooraf een foto van de plek waar het druppelt.",
      },
      {
        v: "Er groeit gras of een plantje in mijn goot. Haal je dat ook weg?",
        a: "Ja. Groeit er gras, mos of een plantje in je goot, dan ligt er een laag van oud blad, mos en zand in die tot natte aarde is geworden. Die haal ik er helemaal uit, met de wortels, ook bij de uitloop naar de regenpijp. Daarna kijk ik of het water weer goed wegloopt en of de goot nog op afschot hangt. Zie ik een lek of een goot die doorhangt, dan hoor je eerst wat het kost om dat te herstellen. Stuur me een foto van de goot vanaf de straat, dan hoor je vooraf wat het kost.",
      },
      // 23-11-2026 ronde 1: seizoensvraag over lichtjes aan de goot (kerstverlichting-dakgoot 275 vertoningen op plek 6,8, 10 kliks).
      { v: `Ik wil lichtjes aan mijn dakgoot hangen. Kun je de goot eerst leegmaken?`, a: `Ja, dat is een goed moment. Zit de goot vol blad, dan blijft dat onder de snoeren en clips hangen, en bij vorst en dooi loopt het smeltwater dan niet goed weg. De lichtjes zelf hang ik niet op. Hang ze niet met schroeven of spijkers in de goot en til geen pannen op om er een snoer onder door te leggen, want dan blijft er een gaatje of een open kier achter. Hoe je ze wel ophangt, lees je in het artikel over kerstverlichting aan je dakgoot. Eén goot, bijvoorbeeld alleen de voorgoot, kost ${inclBtw("goot_reinigen")}. Voor beide goten hoor je vooraf de prijs.` },
      // 24-11-2026 ronde 3: wie-vraag voor Google en AI.
      { v: "Wie maakt in de regio Den Bosch dakgoten schoon?", a: "Ik: Rens van Spoed Dak Service, dakdekker uit 's-Hertogenbosch. Ik maak dakgoten leeg in Den Bosch en de plaatsen eromheen, zoals Rosmalen, Vught, Vlijmen, Oss, Boxtel, Schijndel, Veghel, Oisterwijk en Waalwijk. Ik haal blad, mos en zand uit de goot, maak de uitloop naar de regenpijp vrij en kijk meteen of de goot nog goed afloopt en of er een naad lekt. Zie ik iets wat gerepareerd moet worden, dan hoor je eerst wat dat kost, en jij beslist. Bellen of appen kan op 06 10 18 53 57. Stuur een foto van je goot vanaf de straat, dan hoor je vooraf wat het kost." },
      // 27-11-2026 ronde 1: vraag over een lege goot die toch overloopt (opnieuw tip 53 van 26-11, de zin over de regenpijp nu in gewoon Nederlands).
      { v: "Mijn goot is leeg, maar bij een flinke bui loopt hij toch over. Hoe kan dat?", a: "Dan kan het water er niet snel genoeg uit. Vaak hangt de goot niet meer goed op afschot, bijvoorbeeld omdat een beugel is gezakt, en dan blijft het water in het midden staan en loopt het daar over de rand. Ook kan de uitloop naar de regenpijp te klein zijn, of zit de regenpijp verderop verstopt, zodat het water in de goot blijft staan. Bij een lange goot met maar één regenpijp aan het eind kan die ene pijp een stortbui soms niet bijhouden. Kijk tijdens een bui waar het overloopt: vlak bij de regenpijp, in het midden of aan het eind. Maak daar een foto van en stuur die via WhatsApp. Dan zeg ik eerlijk of de goot weer op afschot moet, of de regenpijp vrij moet, of dat een extra regenpijp helpt. Je hoort vooraf wat het kost." },
      // 01-12-2026 ronde 4: vraag in de woorden van de zoeker ('dakgoot leeghalen' 130 vertoningen op plek 61,6; het woord stond niet op deze pagina).
      { v: "Kun je mijn dakgoot komen leeghalen? Ik kan er zelf niet goed bij.", a: "Ja, daar kom ik voor. Ik haal blad, mos, takjes en zand uit de goot, maak de uitloop naar de regenpijp vrij en neem alles mee. Hangt de goot hoog, boven een serre of een aanbouw, of ligt er gaas in, zeg dat er dan bij, dan neem ik de goede ladder mee. Is de goot leeg, dan zie ik ook of hij nog goed afloopt en of er ergens een naad lekt. Dat hoor je eerst, en jij beslist of daar iets aan moet gebeuren. Stuur een foto van je huis vanaf de straat en, als het lukt, vanuit de tuin, dan hoor je vooraf wat het kost." },
      // 27-12-2026: twee deelvragen in de woorden van de klant (ISS-idee 2; pagina 3511 vertoningen op plek 78, 0 kliks). Niet thuis zijn zoals bij dakonderhoud en losse pannen (Rens 03-11). Geen bedrag, geen belofte.
      { v: "Moet ik thuis zijn als je mijn goot komt leegmaken?", a: "Vaak niet, als ik er van buiten veilig bij kan, bijvoorbeeld vanaf de stoep of via een open achterom, en we de prijs vooraf hebben afgesproken. Zeg dan waar ik mijn ladder kan zetten en of er een poort open moet. Moet ik door je huis, of kom ik vanuit een dakraam bij de goot, dan spreken we een moment af waarop iemand thuis is. Na afloop stuur ik je foto's van wat ik heb gedaan en van wat me opviel." },
      { v: "Hoe zie ik vanaf de grond of mijn goot vol zit?", a: "Kijk tijdens een flinke bui. Loopt het water over de voorkant van de goot, terwijl er uit de regenpijp maar weinig komt, dan zit de goot of de uitloop vaak dicht. Steken er gras, mos of een plantje boven de rand uit, dan ligt er al een laag in. Blijft er na de bui water in de goot staan, of zie je groene strepen op de gevel onder de goot, dan kan het water er niet goed uit. Ga er zelf niet met een ladder bij. Maak vanaf de straat een foto, het liefst tijdens of vlak na een bui, en stuur die via WhatsApp. Je hoort vooraf wat het kost." },
    ],
  },
  {
    slug: "daklekkage",
    titel: "Daklekkage & spoed",
    vanafPrijs: LEK_PRIJS,
    // 01-12-2026 ronde 2: echte foto's van Rens op de dienstpagina daklekkage. EchteFotos zoekt hier op soort 'lekkage', maar geen foto in fotos.ts heeft die soort, dus de pagina toonde geen eigen foto's. Alleen foto's waarvan het bijschrift over een plek gaat waar regen binnenkomt. De foto's komen rechtstreeks uit de goedgekeurde lijst FOTOS (fotos.ts), op hun code: rookgasafvoer door het pannendak, schoorsteen met loodslabben, kapotte pan bij de nok.
    fotos: ["653b84", "173c1a", "f9152c"].map((code) => FOTOS.find((f) => f.bestand.includes(code))?.bestand).filter((b): b is string => !!b),
    zieOok: [
      { label: "Lekkend dakraam repareren", href: "/diensten/dakraam-lekkage/" },
      { label: "Lood bij schoorsteen, muur of dakraam vervangen", href: "/diensten/lood-vervangen/" },
      { label: "Lekkage langs een pijp door het dak (dakdoorvoer)", href: "/diensten/dakdoorvoer/" },
      { label: "Kilgoot repareren", href: "/diensten/kilgoot-repareren/" },
      { label: "Bakgoot repareren", href: "/diensten/bakgoot-repareren/" },
      // 06-12-2026 ronde 3: link naar de spoedpagina (spoedwoorden op plek 48 tot 81, 0 kliks).
      { label: "Spoed bij een lek: wat je nu zelf doet", href: "/spoed/" },
    ],
    // 26-11-2026 ronde 4: kop zonder 'Den Bosch', net als de titel sinds 16-11, zodat de pagina daklekkage in Den Bosch op die plaats kan ranken ('daklekkage den bosch' plek 57, 0 kliks).
    // 10-12-2026 ronde 3: kop gelijk aan de titel voor Google sinds 30-11 ('daklekkage repareren' 303 vertoningen op plek 52; pagina plek 65,5, 0 kliks), zonder 'spoed', zodat alleen /spoed/ op 'daklekkage spoed' mikt (les 190).
    h1: "Daklekkage repareren: lek opsporen en dichten",
    // 29-11-2026 ronde 4: 'zonder onnodig sloopwerk', zoals in de rest van de site (geen absolute belofte).
    kort: "Lek opsporen zonder onnodig sloopwerk en snel dichten, ook bij spoed.",
    // 30-11-2026 ronde 1: titel op 'daklekkage repareren' (236 vertoningen op plek 51), zodat /spoed/ de enige titel op 'daklekkage spoed' is (les 190).
    metaTitle: "Daklekkage repareren: lek opsporen en dichten | Spoed Dak Service",
    // 04-12-2026 ronde 2: omschrijving zonder 'regio Den Bosch', zodat daklekkage in Den Bosch op die plaats kan ranken ('daklekkage den bosch' 410 vertoningen op plek 55,8, de pagina in Den Bosch op plek 72). Titel, kop en vragen blijven.
    metaDescription:
      "Lekt je dak? Ik zoek waar het water binnenkomt, zonder onnodig sloopwerk, en maak het lek dicht. Dag en nacht bereikbaar: bel of app me met een foto.",
    icoon: "💧",
    intro:
      "Een lek wacht niet. Bel of app me met een foto, dan hoor je wanneer ik kan komen. Ik spoor de oorzaak op (de natte plek zit zelden recht onder het echte lek) en dicht het vakkundig. Eerst de schade beperken, dan de oorzaak aanpakken, en je hoort eerlijk of het een reparatie is of dat er meer nodig is.",
    punten: [
      "Vaak dezelfde dag langs bij spoed in de regio",
      "Lek opsporen zonder onnodig sloopwerk",
      "Tijdelijk dichten kan direct, daarna nette reparatie",
      "Heldere foto's en uitleg van wat ik vind",
    ],
    faq: [
      {
        v: "Wat kost een daklekkage repareren?",
        a: `Een lek opsporen en repareren kost ${inclBtw("daklekkage")}, inclusief materiaal. Bij spoed buiten kantooruren komt daar een toeslag bij. Je hoort het bedrag voordat ik begin. Stuur gerust eerst een foto.`,
      },
      {
        v: "Kun je vandaag nog komen?",
        a: "Bij spoed in de regio Den Bosch lukt dat vaak. Bel of WhatsApp me, dan hoor je meteen wanneer ik kan.",
      },
      {
        v: "Hoe wordt een daklekkage opgespoord?",
        a: "Daklekkage opsporen doe ik van buiten naar binnen: ik volg de waterweg terug naar de échte oorzaak (vaak lood, een scheur of een verschoven pan), want de natte plek binnen ligt zelden recht onder het lek. Zo voorkom ik onnodig sloopwerk.",
      },
      {
        v: "Mijn platte dak lekt, kun je dat ook repareren?",
        a: "Ja, lekkage in een plat dak (bitumen of EPDM) spoor ik op en repareer ik gericht. Soms volstaat een gerichte reparatie, soms is een nieuwe baan of de hele bedekking beter, je hoort eerlijk wat verstandig is.",
      },
      {
        v: "Mijn dak lekt, wat moet ik nu eerst doen?",
        a: "Vang het water op, zet spullen droog en bel of WhatsApp me. Ik kan vaak snel langskomen om de lekkage eerst te stoppen; de nette reparatie volgt daarna.",
      },
      {
        v: "Mijn dak lekt alleen bij harde wind of een flinke bui, hoe kan dat?",
        a: "Dan komt het water binnen op een plek die bij gewone regen droog blijft. Harde wind blaast de regen onder een verschoven pan, langs de nok of achter het lood bij de schoorsteen of het dakraam. Ik kijk gericht op die plekken, ook als het op dat moment droog is.",
      },
      {
        v: "Betaalt de verzekering de reparatie van mijn dak?",
        a: "Dat hangt af van je polis en van de oorzaak. De schade binnen, zoals aan een plafond of een vloer, wordt vaak vergoed. De reparatie van het dak zelf niet altijd, zeker niet als het lek door slijtage komt. Maak foto's van de schade voordat je iets opruimt en bel je verzekeraar. Zelf maak ik foto's van wat ik op je dak aantref en van de reparatie, met een korte omschrijving. Die kun je meesturen naar je verzekeraar.",
      },
      {
        v: "Kun je het lek eerst tijdelijk dichtmaken?",
        a: "Ja. Lukt een nette reparatie niet meteen, bijvoorbeeld omdat het hard regent of omdat er materiaal besteld moet worden, dan dek ik het eerst tijdelijk af, zodat het binnen droog blijft. De echte reparatie volgt daarna, en ook daarvan hoor je vooraf de prijs.",
      },
      {
        v: "Het lekt ook als het droog is. Kan dat van het dak komen?",
        a: "Meestal niet. Druppelt het na een paar droge dagen nog steeds, dan komt het vaker van een leiding, de cv-ketel of de badkamer erboven. Zie je op zolder na een koude nacht druppels verspreid over de folie of het hout, dan is het vaak condens. En na een sneeuwbui kan er sneeuw op zolder liggen die later smelt, en dat lijkt ook op een lek. Stuur een foto van de plek en vertel wanneer het nat wordt, dan zeg ik eerlijk of het bij het dak hoort of bij een loodgieter.",
      },
      {
        v: "Ik woon in een rijtjeshuis. Kan het lek ook bij de buren zitten?",
        a: "Dat kan. Bij een rij huizen lopen het pannendak, de goot of een plat dak vaak gewoon door van het ene huis naar het andere, en een schoorsteen staat soms op de scheidingsmuur. Het water zoekt zijn eigen weg en komt dan bij jou binnen, terwijl het lek aan de kant van de buren zit. Daarom kijk ik ook naar het stuk dak naast het jouwe. Zit het aan hun kant, dan hoor je dat van me, en dan is het slim om het samen op te lossen.",
      },
      {
        v: "Ik heb het lek zelf al dichtgekit of afgeplakt, maar het lekt nog. Wat nu?",
        a: "Dat zie ik vaak, en dat is helemaal niet gek. Kit of tape hecht slecht op een nat of vuil dak, en vaak zit het echte lek een stuk hoger dan de plek die je hebt dichtgemaakt. Zet er geen nieuwe laag overheen. Ik zoek waar het water echt binnenkomt, haal oude kit weg waar die in de weg zit en maak het lek daarna goed dicht. Stuur me een foto van de plek die je hebt dichtgemaakt en van de natte plek binnen. Je hoort vooraf wat het kost.",
      },
      { v: "Ik woon in een appartement en het lekt door het plafond. Kom je dan ook?", a: "Ja. Woon je op de bovenste verdieping, dan komt het water vaak van het platte dak of de dakrand boven je. Woon je lager, dan kan het ook van een balkon, een leiding of de woning boven je komen. Het dak van een appartementengebouw is meestal van de VvE. Meld het lek daarom meteen bij het bestuur of de beheerder van de VvE, en huur je, ook bij je verhuurder, want zij moeten meestal akkoord geven voor de reparatie. Ik kijk waar het water binnenkomt en maak foto's die je aan de VvE kunt laten zien. Stuur me eerst een foto van de natte plek via WhatsApp." },
      { v: "Moet ik iets klaarzetten voordat je komt voor een lek?", a: "Een paar dingen helpen. Maak het zolderluik vrij en de plek onder de natte plek, zodat ik er met een lamp bij kan. Laat de emmer en de handdoeken gewoon staan, dan zie ik waar het druppelt. Zeg vooraf of ik bij de achterkant van je huis kan, bijvoorbeeld via een achterom of een poort, en of er voor de deur plek is voor mijn bus en ladder. Heb je foto's van de natte plek of van je dak vanaf de straat, stuur die dan alvast via WhatsApp. Dan weet ik wat ik mee moet nemen." },
      { v: "Mijn dakraam lekt. Repareer je dat, of moet er een nieuw raam in?", a: "Meestal hoeft het raam er niet uit. Bij een lekkend dakraam zit het water vaak in de aansluiting met het dak: het gootstuk onder het raam, het lood of de strook langs de zijkanten, of een pan naast het raam die niet meer goed aansluit. Ook blad dat boven het raam blijft liggen, kan het water opzij onder de pannen sturen. Die aansluiting herstel ik. Druppelt het alleen op koude ochtenden op de vensterbank, dan is het vaak condens en geen lek. Is het hout van het kozijn zacht of zit er een barst in het glas, dan zeg ik eerlijk dat het raam zelf op is. Stuur me een foto van het raam van binnen en, als het lukt, van buiten vanaf de straat. Je hoort vooraf wat het kost." },
      { v: "Het lekt boven mijn bed of in de kinderkamer. Kan daar vannacht nog iemand slapen?", a: "Schuif het bed weg van de natte plek en zet er een emmer onder, met een handdoek erin zodat het niet spat. Slaap er niet als het plafond opbolt, scheurt of doorhangt, of als het water bij een lamp, rookmelder of stopcontact komt. Zet dan de groep van die kamer uit in de meterkast en slaap in een andere kamer. Blijft het bij een paar druppels op één plek en is het plafond verder strak en droog, dan is een andere plek in de kamer meestal genoeg tot het gemaakt is. Stuur een foto van de natte plek via WhatsApp, ook 's avonds. Dan zeg ik wat ik ervan denk en wanneer ik kan komen." },
      { v: "Er komt water in mijn meterkast als het regent. Komt dat van het dak?", a: "Soms wel, maar het komt ook vaak van het afdakje boven de voordeur of van de goot aan de voorkant. In veel huizen zit de meterkast vlak naast de voordeur, en water dat daarboven de muur in loopt, komt vaak in de meterkast naar buiten. Zorg eerst dat het veilig is: raak niets aan met natte handen en zet de hoofdschakelaar alleen uit als dat kan zonder natte onderdelen aan te raken. Is alleen de vloer nat en is het erboven droog, dan komt het eerder van onderen, langs de kabels uit de straat, en dan is het werk voor je netbeheerder. Stuur me een foto van de natte plek en van je voorgevel vanaf de straat, dan zeg ik eerlijk wat ik zie. Meer lees je in het artikel over water in je meterkast." },
      { v: "Welke dakdekker kan ik bellen als mijn dak lekt in de regio Den Bosch?", a: "Mij: Rens van Spoed Dak Service, dakdekker uit 's-Hertogenbosch. Ik zoek waar het water echt binnenkomt en maak het lek dicht, of het nu bij de pannen zit, bij de nok, bij het lood rond de schoorsteen of het dakraam, bij een pijp door het dak, in de goot of in een plat dak. Ik kom in Den Bosch en de dorpen eromheen, zoals Rosmalen, Empel en Nuland, en onder meer in Vught, Vlijmen, Oss, Boxtel, Schijndel en Veghel. Bellen of appen kan dag en nacht op 06 10 18 53 57. Stuur een foto van de natte plek, en als het lukt een van je dak vanaf de straat. Dan zeg ik wat ik zie en wanneer ik kan komen, en je hoort de prijs voordat ik begin." },
      // 22-11-2026 ronde 2: nieuwe vraag bij de nieuwe uitleg van vannacht.
      { v: "Het regent binnen terwijl de aannemer met mijn dak of mijn verbouwing bezig is. Kun jij komen?", a: "Bel eerst de aannemer of de uitvoerder, want een dak dat tijdens zijn werk openligt, hoort hij dicht te houden. Vang het water binnen op, zet bij een lamp of stopcontact de groep in de meterkast uit en maak foto's en een filmpje met de datum. Is de aannemer niet te bereiken en blijft het binnenkomen, bel of app me dan. Dan dek ik de open plek af, zodat het binnen droog blijft, en maak ik foto's van wat ik aantref. Aan het werk van de aannemer zelf ga ik niet verder, tenzij jullie dat samen met mij afspreken. Je hoort vooraf wat het kost. Meer lees je in de uitleg over lekkage tijdens een verbouwing in de kennisbank." },
      // 23-11-2026 ronde 4: vraag voor huurders (nog nergens op de dienstpagina's).
      { v: "Ik huur mijn huis en het dak lekt. Mag ik jou dan zelf bellen?", a: "Meld het lek eerst bij je verhuurder of woningcorporatie, met een foto van de natte plek en de datum. Het dak hoort in de regel bij de verhuurder, en die regelt de reparatie. Veel corporaties hebben daar een eigen meldpunt of een vaste vakman voor. Laat je verhuurder je zelf een dakdekker kiezen, of vraagt die mij te komen, dan kun je mij bellen of appen, en spreken we vooraf af wie de opdracht geeft en naar wie de rekening gaat. Druppelt het nu en is je verhuurder niet te bereiken, beperk dan eerst de schade binnen: een emmer onder de druppel, spullen weg en bij een lamp of stopcontact de groep in de meterkast uit. Meer lees je in de uitleg over lekkage in een huurhuis in de kennisbank." },
      // 03-12-2026 ronde 5: vraag in de woorden van wie met een lek twijfelt ('lekkage spoed' 200, 'spoed lekkage' 134, 'daklekkage spoed' 256 vertoningen, 0 kliks; dienstpagina plek 58,5).
      { v: "Kan een lek een paar dagen wachten, of moet je meteen komen?", a: "Dat hangt af van wat je ziet. Bel of app meteen als het binnen blijft druppelen, als het plafond opbolt of scheurt, als het water bij een lamp, een stopcontact of de meterkast komt, of als er na een storm een open plek in je dak zit. Dan maak ik het eerst dicht, en daarna volgt de nette reparatie. Zie je alleen een droge, bruine kring die niet groter wordt, of vallen er bij een flinke bui een paar druppels op één plek, dan kan het meestal een paar dagen wachten. Wacht dan niet tot de volgende storm, want water dat langer in hout of isolatie trekt, maakt de schade groter. Wat je tot die tijd zelf kunt doen, staat op de spoedpagina, en meer lees je in de uitleg over hoe lang je met een daklek kunt wachten in de kennisbank. Stuur een foto van de natte plek via WhatsApp, dan zeg ik eerlijk of het vandaag moet. Je hoort vooraf wat het kost." },
      // 05-12-2026 ronde 2: welke foto's helpen bij een lek (4 van de 5 tikken deze week waren WhatsApp; dienstpagina 215 vertoningen op plek 60, 0 kliks).
      { v: "Welke foto's stuur ik je als mijn dak lekt?", a: "Drie foto's helpen het meest. Eén van de natte plek binnen, met een stukje van het plafond of de muur eromheen, zodat ik zie hoe groot hij is. Eén van dezelfde plek op zolder, als je daar veilig kunt komen, met een zaklamp erbij. En één van je dak vanaf de overkant van de straat, met de zoom van je telefoon, zodat ik de pannen, de nok, de schoorsteen of het dakraam boven de natte plek zie. Zet erbij op welke verdieping het is en of het bij elke bui nat wordt of alleen bij harde wind. Ga voor die foto's niet het dak op en zet geen ladder tegen de goot. Stuur ze via WhatsApp, dan zie ik vaak al waar ik moet zoeken. Meer lees je in de uitleg over foto's van je dak maken in de kennisbank. Je hoort vooraf wat het kost." },
      // 07-12-2026 ronde 5: vraag in de woorden waarop gezocht wordt ('daklekkage repareren' 301 vertoningen op plek 52, 'lekkage dak repareren' 145 op plek 75, 'lekkend dak repareren' 111 op plek 51; dienstpagina 248 vertoningen op plek 64, 0 kliks). Stap voor stap uitgelegd, zonder bedragen.
      { v: "Hoe gaat het repareren van een lekkend dak bij jou, stap voor stap?", a: "Het begint met een foto. Je stuurt via WhatsApp een foto van de natte plek binnen en, als het lukt, een van je dak vanaf de straat, of je belt me. Dan zeg ik wat je tot die tijd zelf kunt doen en wanneer ik kan komen. Ter plekke kijk ik eerst binnen en op zolder waar het hout, de folie of de isolatie nat begint, en daarna buiten, een stuk hoger, naar de pannen, de nok, het lood, de pijpen door het dak en de goot. Zo vind ik meestal waar het water echt binnenkomt, zonder onnodig sloopwerk. Voordat ik begin, hoor je wat het kost. Kan het niet in één keer netjes, omdat het regent of omdat er een passende pan of nieuw lood moet komen, dan maak ik het eerst waterdicht en kom ik op een droge dag terug. Ik maak foto's van wat ik aantref en van wat ik heb gedaan, met een korte omschrijving, die je aan je verzekeraar kunt laten zien. Een kleine reparatie betaal je als hij klaar is, via iDEAL. Bij groter werk spreken we vooraf af hoe je betaalt." },
    ],
  },
  {
    slug: "dakreparatie",
    titel: "Dakreparatie",
    vanafPrijs: PAN_PRIJS,
    zieOok: [
      { label: "Nokvorsten repareren of vervangen", href: "/diensten/nokvorsten-vervangen/" },
      { label: "Lood bij schoorsteen, muur of dakraam vervangen", href: "/diensten/lood-vervangen/" },
      { label: "Dakdoorvoer plaatsen", href: "/diensten/dakdoorvoer/" },
      { label: "Windveer vervangen of vastzetten", href: "/diensten/windveer-vervangen/" },
      { label: "Lekkend dakraam repareren", href: "/diensten/dakraam-lekkage/" },
      // 06-12-2026 ronde 3: link naar de spoedpagina (spoedwoorden op plek 48 tot 81, 0 kliks).
      { label: "Spoed bij een lek of losse pan: wat je nu zelf doet", href: "/spoed/" },
    ],
    h1: "Spoed dakreparatie: pannen, lood en nokvorsten hersteld",
    kort: "Gebroken pannen, lood bij schoorsteen of dakraam, losse nokvorsten.",
    // 27-11-2026 ronde 3: titel zonder 'regio Den Bosch', zodat /werkgebied/den-bosch/dakreparatie/ op 'dakreparatie den bosch' kan ranken (156 vertoningen op plek 82). Bij daklekkage ging 'daklekkage den bosch' na zo'n titel (16-11) van plek 86 naar 57. 'Spoed dakreparatie' blijft vooraan.
    metaTitle: "Spoed dakreparatie: pannen, nok en lood | Spoed Dak Service",
    // 05-12-2026 ronde 3: omschrijving zonder 'regio Den Bosch', zodat /werkgebied/den-bosch/dakreparatie/ op 'dakreparatie den bosch' kan ranken (plek 79), net als de titel sinds 27-11. 'Dakreparatie met spoed' vooraan ('dakreparatie spoed' plek 17,3).
    // 20-12-2026: omschrijving korter dan 155 tekens (live-controle 20-12: 188 tekens, Google kapt af). 'Dakreparatie met spoed' blijft vooraan, zonder bedrag en zonder 'regio Den Bosch'.
    metaDescription:
      "Dakreparatie met spoed: een kapotte pan, los lood of een losse nokvorst. Eerst dicht, daarna netjes hersteld. Stuur een foto, je hoort vooraf de prijs.",
    icoon: "🧰",
    // 09-12-2026 ronde 4: vaste fotolijst, precies de drie foto's die hier nu via de soort pannen staan, zodat ze ook in de gegevens voor Google staan (ook op dakreparatie per plaats). Zichtbaar verandert er niets.
    fotos: ["31e323", "f9152c", "9edf07"].map((code) => FOTOS.find((f) => f.bestand.includes(code))?.bestand).filter((b): b is string => !!b),
    intro:
      "Veel daklekkages beginnen klein: een gebroken pan, loslatend lood bij de schoorsteen of een losgewaaide nokvorst. Ik herstel het voordat het een groot probleem wordt, met materiaal dat bij je dak past. Is het spoed, omdat het binnen druppelt of er na een storm iets open ligt? Bel of app me dan meteen. Stuur er een foto bij die je vanaf de straat maakt, dan zie ik vaak al wat er los zit en wat ik mee moet nemen.",
    punten: [
      "Bij spoed eerst dichtmaken of afdekken, daarna de nette reparatie",
      "Gebroken of verschoven dakpannen vervangen",
      "Lood/loodslabben bij schoorsteen, dakkapel en dakraam",
      "Nokvorsten opnieuw vastzetten of vervangen",
      "Aansluitingen rond pijpen, dakramen en muren weer waterdicht, niet met alleen een rand kit",
    ],
    faq: [
      // 29-11-2026 ronde 4: zonder 'verder rijden' (Rens: geen reiskosten op de site; de homepage zegt geen voorrijkosten). Het bedrag blijft uit prijzen.ts.
      {
        v: "Wat kost het vervangen van een dakpan?",
        a: `Een paar losse pannen vervangen is vaak een kort klusje: ${inclBtw("dakpan")}. Gaat het om meer pannen, dan wordt het meer. Je hoort vooraf de vaste prijs.`,
      },
      {
        v: "Kun je met spoed een dakreparatie doen?",
        a: "Ja. Lekt het of ligt er iets open, bijvoorbeeld na een storm, dan is het spoed. Bel of WhatsApp me met een foto, dan hoor je meteen wanneer ik kan. In de regio Den Bosch lukt dat vaak nog dezelfde dag. Eerst maak ik het dicht, daarna volgt de nette reparatie.",
      },
      {
        v: "Wat doe je bij een losse nokvorst?",
        a: "Ik kijk hoe de vorsten liggen en zet de losse weer goed vast. Kapotte vorsten vervang ik door passende. Is de specie over de hele nok op, dan zeg ik eerlijk dat het slimmer is om de hele nok in één keer te doen.",
      },
      {
        v: "Kun je het lood bij de schoorsteen of het dakraam repareren?",
        a: "Ja. Lood dat los zit zet ik weer goed vast, en gescheurd of versleten lood vervang ik. Dat is een van de plekken waar een dak het vaakst gaat lekken.",
      },
      {
        v: "Wanneer is repareren niet meer genoeg?",
        a: "Als er op veel plekken pannen kapot of poreus zijn, of als het dak op meerdere plekken lekt. Dan is blijven repareren duurder dan het dak in één keer goed aanpakken. Ik zeg eerlijk wat in jouw geval verstandig is.",
      },
      {
        v: "Kun je ook een dakreparatie doen als het regent of hard waait?",
        a: "Bij een stortbui of harde wind ga ik niet op een nat, glad dak staan, dat is te gevaarlijk. Lekt het, dan dek ik af wat veilig kan, zodat het binnen droog blijft. De nette reparatie volgt als het droog is. Wanneer ik kan komen, hoor je als je belt of appt.",
      },
      {
        v: "Er heeft eerder een andere dakdekker aan mijn dak gewerkt. Kun je het dan nog repareren?",
        a: "Ja. Ik kijk wat er toen gedaan is en waar het nu lekt of loszit, en ik zeg je eerlijk wat ik zie. Is het werk pas gedaan, neem dan eerst contact op met die dakdekker, want dan hoort hij het in de regel zelf op te lossen. Je hoort vooraf wat mijn reparatie kost.",
      },
      { v: "Wat kost een spoed dakreparatie 's avonds of in het weekend?", a: `Een losse pan of nokvorst vastzetten of vervangen valt meestal onder een kleine reparatie: ${PAN_PRIJS} incl. btw. Moet ik 's avonds, 's nachts of in het weekend komen, dan komt daar een spoedtoeslag bij. Hoeveel dat is, hoor je voordat ik kom, ook midden in de nacht. Kan het veilig wachten tot een werkdag, bijvoorbeeld omdat het binnen droog blijft, dan zeg ik dat eerlijk. Dat scheelt je de toeslag.` },
      { v: "Moet ik thuis zijn als je komt voor een losse pan of nokvorst?", a: "Niet altijd. Kan ik er van buiten goed bij, bijvoorbeeld vanaf de straat of via een open tuinpad, en hebben we de prijs vooraf afgesproken, dan kan ik een losse pan of nokvorst ook repareren als je niet thuis bent. Stuur me vooraf een foto van je dak vanaf de straat en zeg waar ik mijn ladder kan zetten. Moet ik op zolder kijken waar het water binnenkomt, dan spreken we een moment af dat er iemand thuis is." },
      { v: "Kun je een oude antenne of schotel van mijn dak halen?", a: "Ja. Ik haal de mast, de beugel en de kabel weg en maak het dak daarna weer dicht. Op de plek waar de beugel onder de pan zat, komt een pan die past. Zat de mast met een band aan de schoorsteen, dan kijk ik meteen of het lood daar nog goed is. Een oude mast die bij storm heen en weer gaat, haal je het best weg voor de winter. Stuur een foto vanaf de straat, dan hoor je vooraf wat het kost." },
      { v: "Wat kost een dakreparatie?", a: `Dat hangt af van wat er kapot is. Een paar losse of gebroken pannen vervangen, of een nokvorst weer vastzetten: ${KLEIN_PRIJS}. Een lek opsporen en dichtmaken: ${inclBtw("daklekkage")}. De nokvorsten opnieuw aansmeren met dakmortel: ${inclBtw("nok_repareren")}. Gaat het om lood of een groter stuk dak, stuur dan een foto, dan hoor je wat het kost. Je hoort de vaste prijs voordat ik begin.` },
      { v: "Er komt een storm aan en er ligt al een pan scheef. Kun je die voor de storm nog vastzetten?", a: "Is er voor de storm nog een droge dag, dan lukt dat vaak. Stuur meteen een foto van je dak vanaf de straat via WhatsApp, dan zeg ik eerlijk of het nog voor de storm kan en wat het kost. Vlak voor een storm krijg ik veel vragen tegelijk, en een dak dat al open ligt of waar het binnen nat wordt, gaat dan voor. Lukt het niet meer, ga dan zelf niet het dak op en blijf bij harde wind uit de buurt van die kant van het huis. Kijk na de storm vanaf de straat of de pan er nog ligt, en stuur me een nieuwe foto." },
      { v: "Er is een oude schoorsteen van mijn dak gehaald en nu lekt het op die plek. Kun je dat dichtmaken?", a: "Ja. Vaak zijn er in het gat pannen gelegd die net niet passen, of sluiten de panlatten niet goed aan op de rest van het dak. Soms ligt er nog oud lood van de schoorsteen. Ik kijk op zolder en buiten waar het water binnenkomt, leg er pannen in die bij je dak passen en maak de aansluiting weer goed. Is het weghalen pas gedaan, vraag dan eerst aan wie het deed of die het oplost. Stuur een foto van de plek vanaf de straat en van de natte plek binnen, dan hoor je vooraf wat het kost." },
      { v: "De pannen langs de zijkant van mijn dak zitten los. Kun je die vastzetten?", a: "Ja. De pannen langs de zijkant, boven de kopgevel, heten gevelpannen. Ze hebben een omgezette rand die over de windveer valt, en juist daar trekt de wind bij een storm het hardst aan. Een losse gevelpan zet ik weer op zijn plek vast, en een kapotte vervang ik door een die bij je dak past. Ik kijk daarbij ook of de windveer eronder nog stevig is, want is die zacht of los, dan houdt een gevelpan het niet lang. Ligt er een pan half over de rand, blijf dan bij harde wind uit de buurt van die kant van het huis. Stuur een foto van de zijkant van je dak vanaf de straat, dan hoor je vooraf wat het kost." },
      { v: "Kun je de reparatie meteen doen als je komt kijken?", a: "Bij een kleine reparatie vaak wel. Stuur vooraf een foto van je dak vanaf de straat, dan zie ik meestal welke pan of nokvorst het is en neem ik een passende mee, net als loodvervanger en dakmortel. Ligt er een pan scheef of zit een nokvorst los, dan maak ik het in dezelfde keer. Moet er een pan besteld worden, of blijkt er meer kapot te zijn dan op de foto te zien was, dan maak ik het eerst dicht en spreken we een tweede moment af. Je hoort vooraf wat het kost, ook als er meer nodig is dan we dachten." },
      // 22-11-2026 ronde 5: vraag over schade door bouwwerk in de straat (stond nog nergens op de site).
      { v: "Sinds er in mijn straat wordt geheid of gesloopt, ligt er specie in de goot of ligt er een pan scheef. Kom je daarvoor?", a: "Ja. Door de trillingen van heien, slopen of zwaar bouwverkeer kan oude specie van de nok gaan brokkelen of een pan een stukje schuiven, vooral op een ouder dak. Maak eerst foto's met de datum, van je dak vanaf de straat en van wat er in de goot of op de stoep ligt, en meld het schriftelijk bij de aannemer of de opdrachtgever van het werk. Ik leg verschoven pannen terug, zet een losse nokvorst weer vast en maak foto's met een korte omschrijving van wat ik aantref, die je kunt meesturen. Of het door het bouwwerk komt, kan ik niet altijd met zekerheid zeggen, wel wat er los of kapot is. Je hoort vooraf wat het kost." },
      // 23-11-2026 ronde 2: overzichtsvraag voor 'dak reparatie' (365 vertoningen op plek 44,5) en voor AI.
      { v: "Wat valt er allemaal onder een dakreparatie, en wat doe je niet?", a: "Onder een dakreparatie, of je dak laten herstellen, valt bij mij alles waarbij een stuk van je dak los, kapot of lek is. Een losse of gebroken pan, ook de gevelpannen langs de zijkant van je dak. Een nokvorst of hoekvorst die los ligt of opnieuw moet worden aangesmeerd. Lood of loodvervanger rond de schoorsteen, het dakraam of langs een muur. De kraag of doorvoerpan rond een pijp door het dak. Een losse of rotte windveer, een lekkende kilgoot en een lek in het platte dak van een aanbouw, garage of berging. Ook een oude antenne of schotel haal ik weg, en dan maak ik het dak op die plek weer dicht. Wat ik niet doe: werk aan de stenen van de schoorsteen of de gevel, schoorsteen vegen, daken schoonmaken of ontmossen, werk aan zonnepanelen zelf en daken isoleren. Twijfel je of jouw klus erbij hoort, stuur dan een foto van je dak vanaf de straat via WhatsApp. Je hoort vooraf wat het kost." },
      // 24-11-2026 ronde 5: zelf zien of een losse pan spoed is ('spoed dakreparatie' 238 vertoningen op plek 38).
      { v: "Ligt er een pan scheef of mist er een, hoe zie ik dan of het vandaag nog moet?", a: "Kijk eerst op zolder, als je daar kunt komen. Zie je onder die plek daglicht tussen de pannen, nat hout of natte folie, of druppelt het al, dan regent het bij de volgende bui binnen, en dan is het spoed. Ligt er een pan half over de rand boven de stoep, de oprit of het pad van de buren, dan ook: blijf daar weg en bel of app me meteen. Is het op zolder droog, ligt er onder de pannen folie die heel is en wordt er geen storm of zware regen voorspeld, dan kan het vaak een paar dagen wachten. Laat het dan wel maken voordat er weer harde wind komt. Stuur een foto van je dak vanaf de straat en, als het lukt, van die plek op zolder via WhatsApp. Dan zeg ik eerlijk of het vandaag moet, en je hoort vooraf wat het kost." },
      // 28-11-2026 ronde 2: wie-vraag voor spoed ('spoed dakreparatie' 337 vertoningen op plek 45,6). Opnieuw tip 1 van ronde 1, nu zonder toeslag.
      { v: "Wie doet in de regio Den Bosch een spoed dakreparatie, ook 's avonds of in het weekend?", a: "Dat doe ik zelf: Rens, eigenaar van Spoed Dak Service, dakdekker uit 's-Hertogenbosch. Je belt of appt met mij, dag en nacht, ook 's avonds en in het weekend. Ik kom voor een losse of kapotte pan, een nokvorst die los ligt of eraf is gewaaid, lood dat loslaat rond de schoorsteen of het dakraam, en een open plek in je dak na een storm. In Den Bosch, Rosmalen, Vught, Vlijmen en de andere plaatsen rond de stad kan ik bij spoed vaak nog dezelfde dag komen. Eerst maak ik het dicht, zodat het binnen droog blijft, en daarna volgt de nette reparatie. Kan het veilig wachten tot een werkdag, dan zeg ik dat eerlijk. Ik ben bedrijfsaansprakelijk verzekerd. Stuur een foto van je dak vanaf de straat via WhatsApp, dan hoor je vooraf wat het kost." },
    ],
  },
  {
    slug: "platte-daken",
    // 11-12-2026 ronde 2: vaste fotolijst, precies de drie echte foto's die de pagina nu al toont (soort plat-dak, eerste drie uit fotos.ts), zodat ze ook in de gegevens voor Google en AI staan. Zichtbaar verandert er niets, de tekst blijft zoals hij is.
    fotos: ["68c227", "98b289", "72b9bb"].map((code) => FOTOS.find((f) => f.bestand.includes(code))?.bestand).filter((b): b is string => !!b),
    titel: "Platte daken (EPDM)",
    vanafPrijs: PLATDAK_PRIJS,
    h1: "Plat dak lekt? Dakbedekking repareren of vervangen (EPDM en bitumen)",
    kort: "Lekkage in plat dak opsporen en herstellen, of de hele bedekking vernieuwen.",
    metaTitle: "Plat dak lekt? Repareren of vervangen | Spoed Dak Service",
    // 12-12-2026: omschrijving korter dan 160 tekens (live-controle 12-12), zonder 'regio Den Bosch' zodat de pagina's per plaats die plaats houden, net als bij daklekkage en dakreparatie. De woorden over EPDM en bitumen blijven gelijk.
    metaDescription:
      "Lekkage in een plat dak? EPDM- en bitumendaken repareren of vervangen, ook op een aanbouw, garage of berging. Je hoort de prijs vooraf.",
    icoon: "🏠",
    // 09-12-2026 ronde 2: link naar daklekkage en de spoedpagina (zoals bij de andere spoeddiensten op 06 en 07-12; 'lekkage plat dak' 524 vertoningen op plek 64,7).
    zieOok: [ { label: "Rot dakbeschot vervangen", href: "/diensten/dakbeschot-vervangen/" }, { label: "Golfplaten en dakplaten vervangen", href: "/diensten/golfplaten-vervangen/" }, { label: "Dakonderhoud", href: "/diensten/dakonderhoud/" }, { label: "Daklekkage opsporen en repareren", href: "/diensten/daklekkage/" }, { label: "Spoed bij een lek: wat je nu zelf doet", href: "/spoed/" } ],
    intro:
      "Platte daken lekken het vaakst bij naden en aansluitingen, en het water loopt vaak verderop naar binnen dan waar het lek zit. Ik spoor het op en herstel met EPDM of bitumen, of vervang de hele bedekking als dat verstandiger is.",
    punten: [
      "Lekkage in plat dak gericht opsporen",
      "EPDM- en bitumenreparaties",
      "Hele dakbedekking vervangen waar nodig",
      "Eerlijk advies: repareren of vervangen?",
    ],
    faq: [
      {
        v: "Repareren of het hele dak vervangen?",
        a: "Bij een enkel lek op een verder gezond dak is repareren prima. Is de bedekking op meerdere plekken versleten, dan is vervangen op termijn goedkoper. Ik vertel je eerlijk wat in jouw geval slim is.",
      },
      { v: "EPDM of bitumen, wat is beter?", a: "Beide zijn prima. EPDM is één flexibel, naadloos vel; bitumen is vertrouwd en sterk. Ik adviseer wat bij jouw dak en budget past." },
      { v: "Mijn platte dak lekt, hoe snel kun je komen?", a: "Druppelt het binnen, dan is het spoed. Bel of WhatsApp me met een foto van de natte plek. In de regio Den Bosch lukt het vaak nog dezelfde dag." },
      { v: "Het lekt bij mijn uitbouw of garage, doe je dat ook?", a: "Ja. De meeste uitbouwen, garages en bergingen hebben een plat dak, en daar zie ik veel lekkage. Vaak zit het bij de aansluiting met de gevel, bij de daktrim aan de rand of bij de afvoer. Die plekken kijk ik als eerste na." },
      { v: "Wat kost het om een lek in een plat dak te repareren?", a: `Een klein plat dak repareren kost ${inclBtw("platdak")}. Het hangt af van waar het lek zit en hoeveel er beschadigd is. Moet de hele dakbedekking eraf, stuur dan een foto, dan hoor je wat het ongeveer kost. Je hoort de vaste prijs voordat ik begin.` },
      { v: "Kun je dakleer op een schuur of tuinhuis repareren?", a: "Ja. Op veel schuren en tuinhuizen ligt dakleer, een dunne laag bitumen. Zit er één scheur of een losse naad in, dan is een gerichte reparatie vaak genoeg. Is het dakleer overal bros, staan er blazen in of lekt het op meer plekken, dan is een nieuwe laag slimmer. Stuur een foto, dan zeg ik eerlijk wat het wordt." },
      { v: "Hoe vaak moet een plat dak worden nagekeken?", a: "Eén keer per jaar is meestal genoeg, het liefst in het najaar. Ik haal dan blad en mos weg bij de afvoer en in de hoeken, en kijk naar de naden, de randen, de aansluiting tegen de muur en de rand van een lichtkoepel. Zit er een naad los, dan hoor je wat het kost om die dicht te maken voordat er in de winter een lek ontstaat. Na een zware storm, of als er na een bui dagen water blijft staan, laat je het beter eerder bekijken." },
      { v: "Kun je ook buiten Den Bosch naar een plat dak kijken?", a: "Ja, in mijn hele werkgebied, onder andere in Rosmalen, Vught, Vlijmen, Oisterwijk, Veghel en Waalwijk. Meestal gaat het om het platte dak van een aanbouw, garage of berging. Ik kijk eerst of een gerichte reparatie genoeg is, of dat de dakbedekking over het hele dak versleten is en vervangen beter is. Je hoort vooraf wat er nodig is en wat het kost." },
      { v: "Er ligt grind op mijn platte dak. Kun je dan wel zien waar het lekt?", a: "Ja, maar het kost wat meer zoekwerk. Het grind ligt los op de dakbedekking en beschermt die tegen de zon. Het lek zelf zit eronder, bij een naad, de rand, de afvoer of tegen de muur. Op de plekken waar ik het lek verwacht, schuif ik het grind opzij, maak ik de bedekking schoon en repareer ik het. Daarna gaat het grind er weer op. Zit de afvoer vol grind of slib, dan maak ik die meteen vrij. Je hoort vooraf wat het kost." },
      { v: "Het hout onder de dakbedekking van mijn aanbouw of garage is zacht of rot. Vervang je dat ook?", a: "Ja, als het nodig is. Heeft een plat dak lang gelekt, dan kan het houten dakbeschot onder de dakbedekking zacht worden of gaan rotten. Je ziet dat soms aan een kuil in het dak waar na een bui water blijft staan, of binnen aan een donkere plek op de onderkant van het hout. Ik haal de dakbedekking op die plek weg, vervang de rotte platen en leg er daarna weer nieuwe dakbedekking op. Is het hout nog stevig, dan is dat niet nodig. Stuur een foto van het dak en, als je die kunt zien, van de onderkant, dan hoor je vooraf wat het kost." },
      { v: "Mijn schuine dak komt uit op het platte dak van mijn aanbouw, en precies daar lekt het. Doe je dat ook?", a: "Ja. Waar de onderste rij pannen boven een plat dak eindigt, ligt meestal een strook lood of loodvervanger die het water van de pannen over de rand van het platte dak leidt, en daar loopt de dakbedekking een stukje omhoog. Is die strook gescheurd of te kort, of zit de dakbedekking er niet meer goed tegenaan, dan loopt het water bij een flinke bui precies in die hoek naar binnen. Ik kijk eerst waar het water binnenkomt en maak daarna die aansluiting weer dicht. Stuur een foto van die plek en van de natte plek binnen, dan hoor je vooraf wat het kost." },
      { v: "Kun je een lekkend plat dak ook in de winter repareren?", a: "Vaak wel, op een droge dag. Dakbedekking hecht alleen op een droge, schone ondergrond, en ligt er sneeuw of ijs op het dak of vriest het, dan wacht ik tot het veilig en droog is. Druppelt het binnen, dan zorg ik eerst dat het droog blijft, bijvoorbeeld door de afvoer vrij te maken of de plek tijdelijk af te dekken. De nette reparatie volgt dan op een geschikte dag. Vang tot die tijd het water binnen op en ga niet zelf op het natte of bevroren dak staan. Stuur een foto van het dak en van de natte plek binnen, dan hoor je vooraf wat het kost." },
      { v: "Ik heb een garagebox in een rij. Repareer je dat dak ook?", a: "Ja. Op een garagebox ligt bijna altijd een plat dak, en bij een rij boxen loopt dat dak vaak door over meerdere boxen. Lekt het, dan zit het vaak bij de overgang naar de box ernaast, langs de rand boven de deur of bij de afvoer aan de achterkant. Ik kijk eerst binnen waar het water binnenkomt en daarna op het dak. Hoort het dak bij een VvE, of onderhouden jullie het samen met de andere eigenaren, spreek dan eerst af wie de opdracht geeft. Liggen er oude grijze golfplaten op, laat die dan eerst onderzoeken op asbest, want daarin boor ik niet. Stuur een foto van het dak en van de natte plek binnen via WhatsApp, dan hoor je vooraf wat het kost." },
      // 26-11-2026 ronde 3: vraag over een lekkende lichtkoepel ('lichtkoepel lekkage' 55 vertoningen op plek 51,7, nog geen vraag op deze pagina).
      { v: "De lichtkoepel op mijn platte dak lekt. Kom je daarvoor?", a: "Ja, voor de aansluiting van de koepel op het dak. Druppelt het na een bui langs de rand, recht onder de koepel, dan zit het lek meestal waar de koepel op de opstand staat, of waar de dakbedekking tegen die opstand omhoog loopt. Daar zoek ik het lek en zorg ik dat die aansluiting weer dicht is. Druppelt het vooral op koude ochtenden, ook als het droog is, dan is het vaak condens aan de binnenkant van de koepel en geen lek. Is de koepel zelf gebarsten of gebroken, bijvoorbeeld na hagel, dan dek ik hem eerst af en zeg ik eerlijk wie hem het beste kan vervangen. Stuur een foto van de koepel van binnen en, als het kan, vanuit een raam boven van de buitenkant. Meer lees je in de kennisbank bij lichtkoepel lekt. Je hoort vooraf wat het kost." },
    ],
  },
  {
    slug: "dakbeschot-vervangen",
    titel: "Rot dakbeschot vervangen",
    h1: "Rot dakbeschot vervangen onder het platte dak van je schuur, garage of aanbouw",
    kort: "Zacht of rot hout onder de dakbedekking van je schuur, garage of aanbouw vervangen, en het dak weer dicht.",
    metaTitle: "Rot dakbeschot vervangen (plat dak) | Spoed Dak Service",
    // 08-12-2026 ronde 3: omschrijving korter dan 150 tekens (scan 08-12: 165 tot 168 tekens, Google kapt af).
    metaDescription:
      "Veert het platte dak van je schuur, garage of aanbouw? Dan vervang ik het rotte dakbeschot en maak ik het dak weer dicht. Stuur een foto.",
    icoon: "🪵",
    geenAfbeelding: true,
    // 01-12-2026 ronde 2: ook golfplaten en dakplaten, bij een schuur, garage of aanbouw.
    zieOok: [ { label: "Platte daken repareren", href: "/diensten/platte-daken/" }, { label: "Golfplaten en dakplaten vervangen", href: "/diensten/golfplaten-vervangen/" } ],
    intro:
      "Het dakbeschot is de laag planken of platen waar de dakbedekking van een plat dak op ligt. Heeft het dak een tijd op één plek gelekt, dan wordt dat hout nat, en na een tijd zacht of rot. Een lapje op de dakbedekking helpt dan niet meer, want daaronder blijft het hout wegrotten. Ik haal de bedekking op die plek weg, vervang het rotte hout en maak het dak daarna weer dicht. Je hoort vooraf wat het kost.",
    punten: [
      "Rot of zacht dakbeschot onder dakleer of een andere dakbedekking vervangen",
      "Op het platte dak van een schuur, garage, berging of aanbouw",
      "Eerst kijken hoe groot de rotte plek is, ook van binnen",
      "Daarna de dakbedekking op die plek weer dicht",
      "Eerlijk advies: een stuk vervangen of het hele dak opnieuw",
    ],
    faq: [
      { v: "Hoe weet ik of het dakbeschot rot is?", a: "Van binnen zie je het vaak het eerst: planken of platen die donker zijn, vlekken hebben of schimmelig ruiken. Van buiten merk je het aan een plek die veert of inzakt, of aan een kuil waar na elke bui water blijft liggen. Ga niet op een dak staan dat doorzakt. Kijk liever met een zaklamp van binnen naar de onderkant van het dak en stuur me daar een foto van." },
      { v: "Moet het hele dak eraf als er een stuk rot is?", a: "Niet altijd. Is het hout op één plek rot, bijvoorbeeld rond een lek bij de rand of de afvoer, dan vervang ik alleen dat stuk en maak ik de dakbedekking daar weer dicht. Is het hout op veel plekken zacht, of is de dakbedekking zelf ook op, dan zeg ik eerlijk dat het slimmer is om het dak in één keer opnieuw te doen." },
      { v: "Hoe komt het dat het hout rot is geworden?", a: "Meestal door een lek dat lang niet is opgemerkt: een scheur of losse naad in de dakbedekking, een rand die loslaat of een afvoer die verstopt zat, waardoor er water bleef staan. Ook condens kan het hout van binnen nat houden, zeker in een schuur of garage zonder ventilatie. Daarom kijk ik bij het vervangen ook waar het water vandaan kwam." },
      { v: "Wat kost het om dakbeschot te vervangen?", a: "Dat hangt af van hoe groot de rotte plek is, hoe goed ik erbij kan en wat er op het dak ligt. Stuur een foto van het dak en, als het kan, van de binnenkant van je schuur of garage via WhatsApp. Dan hoor je vooraf wat het kost." },
      { v: "Er ligt sneeuw op het platte dak van mijn schuur of garage, en dat dak veerde al. Wat doe ik?", a: "Ga er niet op staan en schep de sneeuw niet zelf van het dak, want een dak met zacht hout kan onder je gewicht of onder de sneeuw verder doorzakken. Zie je binnen dat de planken of platen doorbuigen, of hoor je gekraak, blijf er dan onder weg en haal spullen weg die eronder staan. Kijk met een zaklamp van binnen naar de onderkant van het dak en maak er een foto van. Is de sneeuw weg en het dak droog, dan kijk ik hoe groot de rotte plek is en vervang ik het hout dat nodig is. Stuur me die foto via WhatsApp, dan hoor je vooraf wat het kost." },
      // 26-11-2026 ronde 5: wie-vraag voor Google en AI.
      { v: "Wie vervangt in de regio Den Bosch rot dakbeschot onder het platte dak van een schuur, garage of aanbouw?", a: "Dat doe ik: Rens van Spoed Dak Service, dakdekker uit 's-Hertogenbosch. Veert het platte dak van je schuur, garage of aanbouw op één plek, of is het hout eronder donker en zacht, dan kijk ik eerst van binnen en van buiten hoe groot de rotte plek is. Daarna haal ik de bedekking op die plek weg, vervang ik het rotte hout en maak ik het dak daar weer dicht. Ik kijk ook waar het water vandaan kwam, zoals een losse naad, de rand of een afvoer die dicht zat. Is het hout op veel plekken zacht, dan zeg ik eerlijk dat het hele dak beter opnieuw kan. Ik kom in Den Bosch, Rosmalen, Vught en de rest van de regio. Bellen of appen kan dag en nacht op 06 10 18 53 57. Ga niet op een dak staan dat doorzakt, en stuur een foto van de onderkant van het dak via WhatsApp. Je hoort vooraf wat het kost." },
    ],
  },
  {
    slug: "golfplaten-vervangen",
    titel: "Golfplaten en dakplaten vervangen",
    h1: "Golfplaten of dakplaten vervangen op je schuur, carport of aanbouw",
    kort: "Brosse, gescheurde of lekkende golfplaten, lichtplaten en dakplaten eraf, nieuwe platen erop en strak vastgeschroefd.",
    // 08-12-2026 ronde 4: titel in de woorden waarop gezocht wordt ('golfplaten dak vervangen' 111 en 'golfplaten dak' 109 vertoningen rond plek 64; dienstpagina maar 32 vertoningen). Titel nooit eerder aangepast. Kop, omschrijving en vragen blijven.
    metaTitle: "Golfplaten dak vervangen | Spoed Dak Service",
    metaDescription: "Lekkende of brosse golfplaten op je schuur, carport of aanbouw? Ik leg nieuwe platen en schroef ze strak vast. Stuur een foto, je hoort de prijs vooraf.",
    icoon: "🔩",
    vanafPrijs: "stuur een foto",
    geenAfbeelding: true,
    // 01-12-2026 ronde 2: echte foto's van Rens bij dienstpagina's die nog geen eigen foto toonden (EchteFotos kent voor deze diensten geen soort). Alleen foto's waarvan het bijschrift bij de klus past.
    fotos: ["1be656"].map((code) => FOTOS.find((f) => f.bestand.includes(code))?.bestand).filter((b): b is string => !!b),
    // 09-12-2026 ronde 2: link naar stormschade en de spoedpagina (zoals bij de andere spoeddiensten op 06 en 07-12; een plaat na een storm is vaak spoed).
    zieOok: [
      { label: "Platte daken repareren", href: "/diensten/platte-daken/" },
      { label: "Rot dakbeschot vervangen", href: "/diensten/dakbeschot-vervangen/" },
      { label: "Regenpijp vervangen of repareren", href: "/diensten/regenpijp-vervangen/" },
      { label: "Stormschade aan je dak", href: "/diensten/stormschade/" },
      { label: "Spoed na een storm: wat je nu zelf doet", href: "/spoed/" },
    ],
    intro: "Op een schuur, carport, berging of aanbouw liggen vaak golfplaten of dakplaten in plaats van pannen. Na veel jaren zon en vorst worden ze bros, scheuren ze rond de schroeven of sluiten de overlappen niet meer goed. Dan druppelt het op je spullen, je fiets of je auto. Ik haal de oude platen eraf, kijk of de balken eronder nog stevig zijn en schroef nieuwe platen erop, met genoeg overlap en nieuwe schroeven met ringen. Zijn je oude platen grijs en van voor 1994, laat ze dan eerst onderzoeken op asbest, want daarin boor of zaag ik niet.",
    punten: [
      "Oude, brosse of gescheurde golfplaten en dakplaten eraf",
      "Eerst kijken of de balken eronder nog stevig zijn",
      "Nieuwe platen met genoeg overlap, vastgezet met nieuwe schroeven en ringen",
      "Een gescheurde lichtplaat los vervangen door een die in profiel en maat past",
      "Geen werk aan platen met asbest: die laat je eerst onderzoeken",
    ],
    faq: [
      { v: "Kun je ook één kapotte golfplaat of lichtplaat vervangen?", a: "Vaak wel, als er een nieuwe plaat te krijgen is die in profiel en maat past op de platen ernaast. Zijn de andere platen ook bros, verkleurd of gescheurd, dan zeg ik eerlijk of het slimmer is om alles in één keer te doen. Stuur een foto van buiten en van binnen, dan hoor je vooraf wat het kost." },
      { v: "Mijn golfplaten zijn grijs en oud. Kun je die vervangen?", a: "Grijze golfplaten van voor 1994 kunnen asbest bevatten. Laat ze dan eerst onderzoeken. Zit er asbest in, dan moeten ze volgens de regels worden weggehaald, en daar werk ik niet aan. Zijn ze weg, of zit er geen asbest in, dan kan ik nieuwe platen leggen. Stuur een foto, dan zeg ik wat ik zie." },
      { v: "Het druppelt alleen bij de schroeven. Moeten alle platen eraf?", a: "Niet altijd. Om elke schroef zit een ring die het gat dicht moet houden. Is die ring hard geworden of zit de schroef los, dan loopt het water langs de schroef naar binnen. Zijn de platen zelf nog goed, dan zet ik nieuwe schroeven met ringen. Is de plaat rond de schroef gescheurd, dan vervang ik die plaat. Je hoort vooraf wat het kost." },
      { v: "Kun je de aansluiting tegen de muur en de goot meteen meenemen?", a: "Ja. Waar het dak van een schuur of aanbouw tegen het huis komt, zit een strook lood, loodvervanger of een profiel, en daar lekt het vaak. Ook een goot die te laag hangt of vol zit, laat het water over de onderkant van de platen naar binnen lopen. Als ik de platen vervang, kijk ik daar meteen naar. Je hoort vooraf wat het hele werk kost." },
      { v: "Wat kost het om golfplaten te vervangen?", a: "Dat hangt af van hoeveel platen het zijn, welke soort plaat erop komt en hoe goed ik erbij kan. Stuur een foto van het dak en, als het kan, van de binnenkant via WhatsApp. Dan hoor je vooraf wat het kost." },
      // 22-11-2026 ronde 3: nieuwe vraag
      { v: "Kun je golfplaten ook in de winter vervangen?", a: "Vaak wel, op een droge dag zonder ijs of sneeuw op het dak. Sommige kunststof platen worden bij vorst brosser, en een gat boren kan ze dan laten scheuren. Zulke platen leg ik daarom liever op een dag dat het niet vriest. Is er na een storm een plaat gescheurd of losgewaaid en regent het binnen, dan dek ik de open plek eerst af, zodat je spullen droog blijven, en leg ik de nieuwe plaat op een geschikte dag. Liggen er grijze platen van voor 1994, laat die dan eerst onderzoeken op asbest, want daarin boor of zaag ik niet. Stuur een foto van het dak en van de binnenkant via WhatsApp, dan hoor je vooraf wat het kost." },
      // 26-11-2026 ronde 5: wie-vraag voor Google en AI.
      { v: "Wie vervangt in de regio Den Bosch lekkende golfplaten op een schuur, carport of aanbouw?", a: "Dat doe ik zelf: Rens, eigenaar van Spoed Dak Service, dakdekker uit 's-Hertogenbosch. Ik haal brosse of gescheurde golfplaten, lichtplaten en dakplaten van je schuur, carport, berging of aanbouw, kijk of de balken eronder nog stevig zijn en schroef nieuwe platen erop, met genoeg overlap en nieuwe schroeven met ringen. Lekt het alleen bij een paar schroeven, dan vervang ik die. Grijze platen van voor 1994 laat je eerst onderzoeken op asbest, want daarin boor of zaag ik niet. Ik kom in Den Bosch, Rosmalen, Vught, Oss en de rest van de regio, en verder in Brabant op afspraak. Bellen of appen kan dag en nacht op 06 10 18 53 57. Stuur een foto van het dak en, als het kan, van de binnenkant. Je hoort vooraf wat het kost." },
      // 02-12-2026 ronde 3: vraag over een schuur, carport of aanbouw zonder goot (stond nog nergens op de site).
      { v: "Mijn schuur, carport of aanbouw heeft geen dakgoot. Kun je er een aan hangen?", a: "Vaak wel. Valt het water nu zo van de rand van de platen naar beneden, dan spat het tegen de muur of het hout van de schuur, spoelt het zand onder de tegels weg en ligt er bij vorst ijs op het pad. Steken de platen een stukje over de rand en zit er een stevige plank of balk waar de beugels aan kunnen, dan hang ik er een goot onder, met een klein beetje afschot naar de plek waar de regenpijp komt. Die pijp kan uitkomen in een regenton of op een afvoer in de grond. Vervang ik de platen toch al, dan neem ik de goot in dezelfde keer mee. Is het hout langs de rand zacht, dan hoor je dat eerst. Stuur een foto van de zijkant van de schuur of aanbouw, dan hoor je vooraf wat het kost." },
    ],
  },
  {
    slug: "stormschade",
    titel: "Stormschade",
    // 04-12-2026 ronde 2: echte foto's van Rens die bij storm passen. Zonder dit veld koos de pagina ook de foto van het dak opmeten (9edf07). De foto's komen uit de goedgekeurde lijst FOTOS (fotos.ts): verschoven dakpan, kapotte pan bij de nok, nok met ondervorst.
    fotos: ["31e323", "f9152c", "a56a3a"].map((code) => FOTOS.find((f) => f.bestand.includes(code))?.bestand).filter((b): b is string => !!b),
    vanafPrijs: "spoed, prijs vooraf",
    // 11-12-2026 ronde 4: kop met 'noodreparatie', gelijk aan de titel voor Google ('noodreparatie dak' 331 vertoningen op plek 74, 'nood reparatie' 90 op plek 47; kop nooit aangepast). Titel, omschrijving, tekst en vragen blijven.
    h1: "Stormschade aan je dak: noodreparatie, daarna netjes herstellen",
    kort: "Weggewaaide pannen, losse delen of lekkage na storm? Snel actie.",
    // 28-12-2026: titel met het zoekwoord letterlijk vooraan (ISS-idee 1; 'stormschade dak repareren' 92 vertoningen op plek 28,8, 'noodreparatie dak' 331 op plek 75; pagina 287 vertoningen op plek 60,9, 0 kliks). 'Noodreparatie' blijft. Kop, omschrijving, tekst en vragen blijven.
    metaTitle: "Stormschade dak repareren: eerst een noodreparatie | Spoed Dak Service",
    // 30-11-2026 ronde 4: omschrijving zonder 'Regio Den Bosch', zodat stormschade in Den Bosch die plaats krijgt (0 vertoningen in 28 dagen).
    metaDescription:
      "Stormschade aan je dak: weggewaaide pannen, een losse nok of lekkage? Ik dek eerst af en herstel daarna netjes, met foto's voor je verzekering. Dag en nacht bereikbaar.",
    icoon: "🌬️",
    zieOok: [
      { label: "Windveer vervangen of vastzetten", href: "/diensten/windveer-vervangen/" },
      { label: "Nokvorsten repareren of vervangen", href: "/diensten/nokvorsten-vervangen/" },
      { label: "Dakpannen vervangen of repareren", href: "/diensten/dakpannen-vervangen/" },
      { label: "Dakgoot repareren of vervangen", href: "/diensten/dakgoot-vervangen/" },
      { label: "Oude antenne of schotel weghalen", href: "/diensten/antenne-verwijderen/" },
      // 06-12-2026 ronde 3: link naar de spoedpagina (spoedwoorden op plek 48 tot 81, 0 kliks).
      { label: "Spoed na een storm: wat je nu zelf doet", href: "/spoed/" },
    ],
    intro:
      "Na een storm telt elk uur. Losse of weggewaaide pannen en open plekken laten regen binnen. Ik beperk eerst de schade (afdekken/dichten) en herstel daarna netjes, en maak duidelijke foto's die je kunt gebruiken voor je verzekering.",
    punten: [
      "Snelle noodreparatie: eerst de schade stoppen",
      "Weggewaaide pannen en nokvorsten herstellen",
      "Foto's en omschrijving voor je verzekeraar",
      "Daarna een nette reparatie, met materiaal dat bij je dak past",
    ],
    faq: [
      {
        v: "Vergoedt mijn verzekering stormschade?",
        a: "Storm- en hagelschade valt vaak onder je opstalverzekering. Ik lever duidelijke foto's en een omschrijving aan zodat je het kunt indienen.",
      },
      {
        v: "Er zijn dakpannen weggewaaid, kun je met spoed komen?",
        a: "Weggewaaide of verschoven dakpannen laten regen binnen, dus dat is spoed. Bel of app me met een foto, dan hoor je wanneer ik kan komen. Eerst dicht ik de open plek en dek ik af, daarna herstel ik het netjes.",
      },
      {
        v: "Doe je ook noodreparatie 's avonds of in het weekend?",
        a: "Bij echte stormschade wel, open plekken kunnen niet wachten. Bel of WhatsApp 06 10 18 53 57, dan hoor je meteen wanneer ik kan.",
      },
      { v: "Wat kost een noodreparatie na een storm?", a: "Dat hangt af van de schade. Een paar pannen terugleggen is iets anders dan een open stuk dak afdekken. Je hoort vooraf wat het kost, voordat ik begin. Is het 's avonds, 's nachts of in het weekend, dan komt er een toeslag bij, en ook die hoor je vooraf." },
      { v: "Er ligt na de storm een stuk dakpan of specie in mijn tuin, is dat erg?", a: "Het betekent dat er iets los zit op je dak, vaak een pan of een nokvorst. Ook als het binnen nog droog is, kan de volgende bui of windstoot water binnenlaten of meer pannen lostrekken. Blijf uit de buurt van de plek waar het naar beneden kwam, maak vanaf de straat een foto van je dak en stuur die via WhatsApp." },
      { v: "Mijn dakgoot is bij de storm losgeraakt, wat nu?", a: "Ga er niet onder staan en trek er niet aan. Een goot die half los hangt, kan verder afscheuren, en een zinken goot is zwaar. Maak vanaf de grond een foto en stuur die via WhatsApp. Vaak zijn er een paar beugels losgetrokken, en dan hang ik de goot weer vast en op afschot. Is de goot zelf geknikt of gescheurd, dan vervang ik dat stuk. Je hoort vooraf wat het kost." },
      { v: "Kun je komen terwijl het nog stormt?", a: "Bellen of appen kan altijd, ook midden in de storm. Op het dak kan ik pas als het veilig is, want bij zware windstoten is dat voor niemand verstandig. Tot die tijd zeg ik je via de telefoon of WhatsApp wat je binnen kunt doen om de schade te beperken. Na een storm krijg ik veel vragen tegelijk. Een dak dat open ligt of waar het binnen nat wordt, gaat dan voor. Stuur daarom meteen een foto, dan hoor je wanneer ik kan komen." },
      { v: "Moet ik mijn dak na een storm laten nakijken, ook als het binnen droog blijft?", a: "Niet altijd. Kijk eerst zelf vanaf de straat en vanuit de tuin: ligt er een pan scheef, mist er een, staat de nok niet meer recht of ligt er een stuk pan of specie op de grond? Kijk bij de eerste flinke bui daarna ook even op zolder. Zie je niets en blijft het droog, dan is er meestal niets aan de hand. Zie je wel iets, of twijfel je, maak dan een foto vanaf de grond en stuur die via WhatsApp. Dan zeg ik eerlijk of het moet en hoe snel." },
      { v: "De plank langs de zijkant van mijn dak is losgewaaid. Doe je dat ook?", a: "Ja. Die plank heet de windveer. Een goede windveer zet ik weer stevig vast, en is hij rot of gebroken, dan vervang ik hem. Daarna leg ik de pannen langs de rand weer goed, want de windveer houdt die op hun plek. Hangt hij half los boven de stoep of je tuin, blijf er dan onder weg en stuur me een foto vanaf de straat. Je hoort vooraf wat het kost." },
      { v: "Na een hagelbui is er iets kapot op mijn dak. Kom je daar ook voor?", a: "Ja. Gewone dakpannen kunnen meestal flink wat hagel hebben, maar een lichtkoepel, een glazen pan, een dakraam of het dak van een veranda raakt sneller beschadigd. Kijk na de bui vanaf de straat en vanuit een raam boven of je scheuren, gaten of losse stukken ziet, en kijk bij de volgende bui op zolder of het droog blijft. Lekt het, zet dan een emmer neer en stuur me een foto. Een gebroken koepel of een open plek dek ik eerst af, zodat het binnen droog blijft. Is het glas van een dakraam gebroken, dan dek ik het af en zeg ik eerlijk wie het glas het beste kan vervangen. Hagelschade valt vaak onder je opstalverzekering, dus maak foto's voordat er iets wordt weggehaald." },
      { v: "Bel ik na een storm eerst mijn verzekeraar of eerst jou?", a: "Ligt je dak open of komt er water binnen, bel of app dan eerst mij, want de schade beperken gaat voor. Je mag de schade in de regel eerst laten beperken, ook voordat je verzekeraar ernaar heeft gekeken. Maak wel eerst foto's van de schade, binnen en vanaf de straat, voordat er iets wordt weggehaald. Meld het daarna zo snel als je kunt bij je verzekeraar. Ik maak foto's van wat ik aantref en van de reparatie, met een korte omschrijving, die je kunt meesturen. Is het binnen droog en ligt er alleen een pan scheef, dan kun je ook eerst je verzekeraar bellen en vragen hoe zij het willen. Sommige verzekeraars sturen een eigen herstelbedrijf." },
      { v: "Na de storm ligt een zonnepaneel scheef of is het losgeraakt. Kom je daarvoor?", a: "Aan de panelen zelf kom ik niet, dat doet je installateur. Hangt een paneel los boven de stoep, de oprit of de tuin, blijf er dan onder weg en zorg dat niemand eronder loopt. Bel bij direct gevaar 112. Is er bij de storm ook een pan onder of naast de panelen gebroken of verschoven, of lekt het sinds de storm op zolder, dan kijk ik daarnaar. Ligt die pan onder een paneel, dan moet het paneel eerst los, en dat doet je installateur. Stuur me een foto van je dak vanaf de straat en, als het binnen nat is, van de natte plek." },
      { v: "Wanneer telt het voor mijn verzekering als storm?", a: "Dat staat in je polis. Bij veel verzekeraars is het pas storm bij windkracht 7 of meer, een windsnelheid van zo'n 14 meter per seconde. Waait er bij zo'n storm een pan van je dak of raakt de nok los, dan valt de schade vaak onder je opstalverzekering, en de schade binnen door de regen die daarna binnenkwam meestal ook. Lag een pan al lang scheef of was het lood al op, dan zien ze dat eerder als slijtage. Maak meteen foto's van je dak vanaf de straat en van de schade binnen, en schrijf de datum van de storm erbij. Ik maak foto's van wat ik aantref en van de reparatie, met een korte omschrijving die je kunt meesturen." },
      { v: "Na de storm staat mijn oude antenne of schotel scheef. Haal je die weg?", a: "Ja. Een mast die scheef staat, kan bij de volgende windstoot verder losscheuren en pannen of het lood rond de schoorsteen beschadigen. Blijf uit de buurt van de kant van het huis waar hij naar beneden kan komen, en ga niet zelf het dak op. Gebruik je de antenne of schotel niet meer, dan haal ik de mast, de beugel en de kabel weg en maak ik het dak op die plek weer dicht met een pan die past. Zat de mast met een band aan de schoorsteen vast, dan kijk ik meteen naar het lood daar. Een foto vanaf de straat laat zien hoe hij erbij staat." },
      // 22-11-2026 ronde 5: vraag over een blikseminslag (bliksem stond nog nergens op de site).
      { v: "Er is bliksem ingeslagen op mijn dak of schoorsteen. Kom je daar ook voor?", a: "Ja, voor de schade aan het dak. Ruik je brand, zie je rook of smeult er iets, bel dan eerst 112. Ga niet zelf het dak of de zolder op als het nog onweert. Valt de stroom uit of doet een groep het niet meer, laat dan een installateur naar de elektra kijken. Ligt er daarna een stuk pan in de tuin of de goot, of zie je een gat of een gebroken pan, dan dek ik de open plek eerst af en vervang ik daarna de pannen, de nokvorst of het lood dat kapot is. Een kapotte antenne haal ik weg. Aan de stenen van de schoorsteen werk ik niet, dat is werk voor een metselaar. Maak foto's voordat er iets wordt opgeruimd, want schade door bliksem valt vaak onder je opstalverzekering. Stuur me een foto van je dak vanaf de straat, dan hoor je vooraf wat het kost." },
      // 23-11-2026 ronde 2: vraag over een stormwaarschuwing (code oranje), voor de winter.
      { v: "Er is code oranje voor storm afgegeven. Wat kan ik nog doen, en kun je vooraf komen?", a: "Kijk zolang het nog rustig is vanaf de overkant van de straat naar je dak, met de zoom van je telefoon. Liggen de pannen langs de zijkant en onderaan nog recht? Staat de nok strak, zit de windveer vast en staat een oude antenne niet scheef? Zie je iets wat los zit, stuur me dan meteen een foto via WhatsApp. Is er voor de storm nog een droge dag en kan het veilig, dan zet ik het vast. Bij een stormwaarschuwing bellen veel mensen tegelijk, en wie al een open dak of water binnen heeft, help ik dan eerst. Zet zelf tuinmeubels en losse spullen binnen of vast, en ga niet het dak of een ladder op als het al hard waait. Kijk na de storm op dezelfde manier vanaf de straat, en bij de eerste bui ook even op zolder. Meer lees je in de kennisbank in het artikel over een storm op komst. Je hoort vooraf wat het kost." },
      // 24-11-2026 ronde 3: wie-vraag voor Google en AI.
      { v: "Wie kan ik in de regio Den Bosch bellen als de storm schade aan mijn dak heeft gemaakt?", a: "Mij: Rens van Spoed Dak Service, dakdekker uit 's-Hertogenbosch. Je belt of appt met mij zelf, dag en nacht, op 06 10 18 53 57. Ligt er een stuk dak open of komt er water binnen, dan dek ik dat eerst af. Daarna herstel ik de pannen, de nok, het lood, de windveer of de goot met materiaal dat bij je dak past. Ik kom in Den Bosch en de plaatsen eromheen, zoals Rosmalen, Vught, Vlijmen, Oss, Boxtel en Schijndel, en verder in Brabant. Na een zware storm bellen veel mensen tegelijk, en dan gaat een open dak of water binnen voor. Maak foto's van de schade voordat er iets wordt weggehaald, en stuur er een via WhatsApp. Je hoort vooraf wat het kost." },
      // 26-11-2026 ronde 3: vraag over storm met sneeuw of ijs op het dak, voor de winter.
      { v: "Na de storm mist er een pan, en nu ligt er sneeuw of ijs op mijn dak. Kun je dan komen?", a: "Bel of app me meteen, ook dan. Op een dak met sneeuw of ijs is het glad, dus eerst kijk ik of ik er veilig bij kan. Lukt dat, dan dek ik de open plek af, zodat het binnen droog blijft. Is het te glad, dan zeg ik je wat je binnen kunt doen, en spreken we af wanneer ik kom zodra het veilig kan. Kijk op zolder onder de plek waar de pan mist. Ligt daar sneeuw of druppelt er smeltwater, vang het dan op met een bak of emmer en haal spullen weg die nat kunnen worden. Ga zelf niet het dak op en sla geen sneeuw of ijs van de pannen, want dan breken er vaak meer. Maak een foto van je dak vanaf de straat en van de plek op zolder, en stuur ze via WhatsApp. Je hoort vooraf wat het kost." },
      // 30-11-2026 ronde 2: een pan op de auto of het dak van de buren (stond nog niet bij de vragen van deze dienst; het artikel dakpan-op-auto-buren bestaat).
      { v: "Bij de storm is er een pan van mijn dak op de auto of het dak van de buren gevallen. Wat doe ik?", a: "Kijk eerst of er niemand gewond is, en houd mensen weg onder je dakrand, want waar één pan afkwam, kan er meer volgen. Is er direct gevaar boven de stoep of de weg, bel dan 112. Maak foto's van de pan, van de schade bij de buren en van je eigen dak vanaf de straat, en schrijf de datum en het tijdstip op. Praat met je buren en wissel de gegevens van jullie verzekeraars uit, maar beloof niet meteen dat jij alles betaalt, want dat hangt af van de storm en van de polissen. Je eigen dak maak ik weer dicht: de open plek dek ik eerst af, en daarna leg ik er een pan in die past. Ik maak ook foto's van wat ik aantref, met een korte omschrijving die je kunt meesturen. Meer lees je in de uitleg over een dakpan op de auto of bij de buren in de kennisbank. Je hoort vooraf wat het kost." },
      // 02-12-2026 ronde 3: vraag over de feestdagen, voor de winterstormen en oud en nieuw. Zonder toeslag (reden van afkeuren op 28-11).
      { v: "Het is kerst of oud en nieuw en er waait iets los op mijn dak. Kan ik je dan bellen?", a: "Ja, bellen of appen kan dag en nacht, ook op feestdagen. Ligt er een stuk dak open of komt er water binnen, dan dek ik dat eerst af, zodat het binnen droog blijft. De nette reparatie doen we daarna, op een dag dat het droog en veilig is. Hoor je alleen getik, of ligt er een pan een stukje scheef terwijl het binnen droog blijft, dan zeg ik eerlijk of het kan wachten tot na de feestdagen. Blijf weg onder de dakrand aan de kant waar iets los zit, ga niet zelf het dak op en maak vanaf de overkant van de straat een foto. Is er met oud en nieuw vuurwerk op je dak gekomen, lees dan het artikel over vuurwerk en je dak in de kennisbank. Stuur je foto via WhatsApp, dan hoor je wanneer ik kan komen en wat het kost voordat ik begin." },
    ],
  },
  {
    slug: "dakgoot-vervangen",
    titel: "Dakgoot repareren of vervangen",
    vanafPrijs: "stuur een foto",
    // 07-12-2026 ronde 2: vaste echte foto's (uit fotos.ts) in plaats van de standaardkeuze op soort 'goot', die eerst twee vogelweringfoto's toonde: 973b86 (goot van binnen gecoat), ae9944 (water blijft in de goot staan, goot niet op afschot) en 6d4a97 (regenpijp onder de bestrating aansluiten). Ook op de 10 pagina's dakgoot repareren of vervangen per plaats.
    fotos: ["973b86", "ae9944", "6d4a97"].map((code) => FOTOS.find((f) => f.bestand.includes(code))?.bestand).filter((b): b is string => !!b),
    zieOok: [
      { label: "Regenpijp vervangen", href: "/diensten/regenpijp-vervangen/" },
      { label: "Goten reinigen", href: "/diensten/goten-reinigen/" },
      { label: "Dakgoot solderen", href: "/diensten/dakgoot-solderen/" },
      { label: "Bakgoot repareren", href: "/diensten/bakgoot-repareren/" },
      // 03-12-2026 ronde 3: link naar de uitleg over een regenpijp die door de vorst is gescheurd (22 binnenkomende links, plek 16,5), voor de winter.
      { label: "Regenpijp gescheurd door vorst", href: "/kennisbank/regenpijp-kapot-door-vorst/" },
    ],
    h1: "Dakgoot repareren of vervangen: bij lekkende naden, roest of een goot die blijft overlopen",
    // 29-11-2026 ronde 4: kaarttekst eerst over repareren, zoals mensen zoeken ('dakgoot reparatie den bosch' 399, 'dakgoot repareren' 330 vertoningen).
    kort: "Lekt je goot bij een naad, een hoek of de uitloop? Vaak repareer ik dat stuk, en is de goot op, dan komt er een nieuwe van zink of kunststof.",
    // 27-11-2026 ronde 2: titel zoals mensen zoeken ('lekkende dakgoot' 278, 'dakgoot repareren' 245 en 'dakgoot reparatie' 234 vertoningen op plek 56 tot 62; pagina 409 vertoningen op plek 58, 0 kliks; titel sinds oktober ongewijzigd). Zonder plaatsnaam, zodat dakgoot repareren in Den Bosch op die plaats blijft ranken.
    metaTitle: "Lekkende dakgoot repareren of vervangen | Spoed Dak Service",
    // 23-11-2026 ronde 4: omschrijving met de reparaties waar mensen op zoeken (sinds oktober ongewijzigd).
    metaDescription:
      "Lekkende dakgoot? Een naad solderen, een hoekstuk vervangen of de goot weer op afschot hangen is vaak genoeg. Is hij op, dan komt er een nieuwe. Stuur een foto.",
    icoon: "🛠",
    intro:
      "Lekt je dakgoot bij een naad, een hoek of de uitloop naar de regenpijp, of hangt hij door? Vaak is dat nog te repareren: ik herstel dat ene stuk of hang de goot weer op afschot naar de regenpijp. Is de goot doorgeroest, bros of op veel plekken lek, dan vervang ik hem in zink, kunststof of pvc, passend bij je huis, zodat je gevel en fundering droog blijven. Je hoort eerlijk wat het wordt, en vooraf wat het kost.",
    punten: [
      "Lekkende naad, hoek of uitloop herstellen waar dat kan",
      "Oude, roestige of lekkende goten vervangen",
      "Zink, kunststof of pvc, wat bij je dak past",
      "Inclusief beugels en hemelwaterafvoer",
      "Vaste prijs vooraf, troep gaat mee",
    ],
    faq: [
      { v: "Wat kost een dakgoot repareren of vervangen?", a: "Dat hangt af van wat er mis is. Een lekkende naad plakken of solderen, een goot die nog goed is van binnen coaten of de hele goot vervangen: dat zijn verschillende klussen. Stuur een foto van de plek waar het lekt en van de goot vanaf de straat, dan hoor je wat het kost. Je weet de prijs voordat ik begin." },
      // 29-11-2026 ronde 4: antwoord in lijn met solderen en coaten, zonder 'op termijn goedkoper'. Deze vraag staat ook op de tien gootpagina's per plaats.
      { v: "Leegmaken, repareren of vervangen?", a: "Zit er alleen blad in, dan is leegmaken genoeg. Lekt de goot bij één naad, een hoek of de uitloop, dan is dat stuk vaak te repareren: een zinken naad soldeer ik opnieuw, een kunststof verbinding of hoekstuk vervang ik. Pas als de goot doorgeroest, bros of op veel plekken lek is, is een nieuwe goot slimmer. Ik zeg eerlijk wat bij jouw goot past, en je hoort vooraf wat het kost." },
      { v: "Welk materiaal kies ik?", a: "Zink gaat het langst mee en oogt klassiek; kunststof/pvc is voordeliger en onderhoudsarm. Ik help je kiezen wat bij je huis past." },
      { v: "Kun je een lekkende dakgoot ook repareren in plaats van vervangen?", a: "Vaak wel. Een lekkende naad, een losse hoek, een losse beugel of een lekkende uitloop naar de regenpijp is meestal goed te herstellen. Is de goot op meerdere plekken lek of doorgeroest, dan zeg ik eerlijk dat vervangen slimmer is." },
      { v: "Mijn dakgoot lekt bij de regenpijp, wat is dat?", a: "Meestal zit de uitloop los, het stuk waar de goot overgaat in de regenpijp, of lekt de verbinding. Soms zit de uitloop gewoon vol blad. Ik kijk wat het is en maak het weer dicht." },
      { v: "Mijn goot hangt door, moet hij dan vervangen worden?", a: "Niet altijd. Vaak zit er een beugel los of is er een gebroken. Dan zet ik de goot weer goed op afschot, zodat het water naar de regenpijp loopt in plaats van over de rand." },
      { v: "Het water loopt achter mijn dakgoot langs de muur. Moet de goot dan vervangen worden?", a: "Meestal niet. Vaak hangt de goot te laag of scheef, of komt het water van onder de pannen niet in de goot terecht. Dan hang ik de goot weer op de goede hoogte en op afschot naar de regenpijp, of zorg ik dat het water van de folie onder de pannen weer in de goot loopt. Vervangen is pas nodig als de goot zelf op is. Je hoort vooraf wat het kost." },
      { v: "Kun je een lekkende goot ook van binnen coaten in plaats van hem te vervangen?", a: "Vaak wel, als de goot zelf nog stevig is en goed hangt. Lekt een zinken goot op een paar plekken of wordt het zink dun, dan maak ik de goot schoon en droog en breng ik er van binnen een coating op. Dan blijft het water in de goot. Lekt hij alleen bij één naad, dan is solderen vaak genoeg. Is de goot doorgeroest, hangt hij door of zit hij los van de beugels, dan helpt coaten niet, en dan zeg ik eerlijk dat repareren of vervangen beter is. Coaten doe ik op een droge dag, want op een natte goot hecht het niet. Stuur een foto van de goot vanaf de straat en van de plek waar het druppelt, dan hoor je vooraf wat het kost." },
      { v: "Kun je ook alleen één stuk van mijn dakgoot vervangen?", a: "Vaak wel. Is de goot op één plek doorgeroest, gescheurd of geknikt, bijvoorbeeld na een storm of door een ladder, en is de rest nog goed, dan vervang ik alleen dat stuk. Bij een zinken goot soldeer ik het nieuwe stuk aan de rest vast, bij kunststof gaat het met een passend verbindingsstuk. Is de goot over een groot stuk dun, bros of lek, dan houdt een nieuw stuk het niet lang, en dan zeg ik eerlijk dat een nieuwe goot slimmer is. Stuur een foto van de plek en van de hele goot vanaf de straat, dan hoor je vooraf wat het kost." },
      // 05-12-2026 ronde 1: vraag over renoveren of vervangen ('dakgoot renovatie' 119 vertoningen op plek 65, het woord stond nergens op de site).
      { v: "Kan mijn oude zinken dakgoot gerenoveerd worden, of moet er een nieuwe goot komen?", a: "Dat hangt af van hoe het zink eraan toe is. Ik kijk of het zink nog stevig is, of er alleen bij een naad of hoek een lek zit, en of de goot nog recht in de beugels hangt. Lekt hij alleen bij een naad, dan soldeer ik die opnieuw. Is het zink op een paar plekken dun, maar hangt de goot nog goed, dan kan hij vaak van binnen gecoat worden. Hangt hij scheef, dan zet ik hem op nieuwe beugels weer op afschot naar de regenpijp. Zitten er gaten in de bodem, scheurt het zink op meer plekken of geeft het mee als je erop drukt, dan is renoveren weggegooid geld en zeg ik eerlijk dat een nieuwe goot slimmer is. Stuur een foto van de goot vanaf de straat en van de plek waar het druppelt, dan hoor je vooraf wat het kost." },
      { v: "Mijn dakgoot loopt door naar de buren en lekt op de grens. Wie regelt de reparatie?", a: "Dat regel je het best samen. Bij rijtjeshuizen hangt de goot vaak in één lijn over meerdere huizen, met een naad op de grens. Lekt het precies daar, dan gaat de reparatie over het stuk van jullie allebei, en dan is het handig om vooraf met je buren af te spreken wie wat betaalt. Ik kijk over de hele lengte waar het lek zit, maak foto's die je aan je buren kunt laten zien en zeg eerlijk aan welke kant het zit. Jullie horen vooraf wat de reparatie kost. Stuur me een foto van de goot vanaf de straat via WhatsApp." },
      { v: "Mijn oude goot is grijs en hard, geen zink en geen kunststof. Kan daar asbest in zitten?", a: "Dat kan. Bij huizen van voor 1994 hangt soms nog een goot of bakgoot van asbestcement. Die is grijs, voelt hard en wat ruw aan, en is vaak dikker dan een goot van zink of kunststof. In zo'n goot boor of zaag ik niet. Laat hem eerst onderzoeken, en laat het weghalen het liefst over aan een gecertificeerd asbestbedrijf. Bij je gemeente hoor je wat er voor jou geldt. Is de oude goot weg, dan hang ik er een nieuwe goot van zink of kunststof op, met nieuwe beugels en een goede aansluiting op de regenpijp. Twijfel je, stuur me dan een foto van de goot en van een uiteinde of naad. Je hoort vooraf wat het kost." },
      { v: "Kun je een dakgoot ook in de winter repareren of vervangen?", a: "Meestal wel, op een droge dag. Een nieuwe goot ophangen of een stuk vervangen kan ook als het koud is. Solderen, lijmen of coaten gaat alleen op een droge goot zonder ijs, dus bij regen, sneeuw of vorst wacht ik met dat deel. Lekt je goot nu en is het te nat, dan maak ik hem vaak eerst leeg, zodat het water weer naar de regenpijp loopt, en kom ik op een droge dag terug voor de reparatie. Wacht liever niet tot het voorjaar: water dat in een lekke of doorgezakte goot blijft staan, bevriest en duwt een naad of hoek verder open. Stuur een foto van de goot vanaf de straat, dan hoor je vooraf wat het kost." },
      { v: "Mijn dakgoot lekt. Wat kan ik doen tot je er bent?", a: "Zet een bak of emmer onder de plek waar het druppelt, zeker boven een voordeur, pad of oprit, want bij vorst wordt het daar glad. Komt het water binnen, bovenin de muur of langs een kozijn, haal dan spullen weg van die muur en stuur me meteen een foto. Ga niet zelf met een ladder tegen de goot staan en smeer de naad niet dicht met kit, want die moet er bij de reparatie weer uit. Maak tijdens of vlak na een bui een foto van de plek waar het druppelt, daar heb ik het meest aan. Meer tips staan in het artikel over een lekkende dakgoot tijdelijk oplossen. Je hoort vooraf wat de reparatie kost." },
      { v: "Mijn goot lekt maar een klein beetje. Kan dat wachten?", a: "Valt de druppel buiten langs de gevel op de stoep of het terras, en blijft het binnen droog, dan kan het meestal een paar weken wachten. Wacht niet tot na de winter: water dat bij een lekke naad of hoek in de goot blijft staan, bevriest en duwt die verder open, en dan wordt een kleine druppel een straal langs je muur. Zie je al een donkere of groene streep op de gevel, of wordt de muur binnen vochtig, dan lekt het al langer. Druppelt het boven een voordeur of pad, zet er dan een bak onder, want bij vorst wordt het daar glad. Stuur een foto van de plek waar het druppelt, het liefst tijdens een bui. Je hoort vooraf wat het kost." },
      // 23-11-2026 ronde 3: wie-vraag voor Google en AI.
      { v: "Wie repareert in de regio Den Bosch een lekkende of doorhangende dakgoot?", a: "Dat doe ik zelf: Rens van Spoed Dak Service, dakdekker uit 's-Hertogenbosch. Een lekke naad in een zinken goot of bakgoot soldeer ik, een goot die nog stevig is maar op meer plekken lekt coat ik van binnen, een losgeschoten verbinding of hoekstuk in een kunststof goot vervang ik, en een goot die doorhangt hang ik weer op afschot naar de regenpijp. Is de goot echt op, dan vervang ik hem in zink of kunststof. Dat doe ik in Den Bosch, Rosmalen, Vught, Oss, Veghel, Boxtel en de rest van de regio, en verder in Brabant op afspraak. Je belt of appt met mij, dag en nacht, op 06 10 18 53 57. Stuur een foto van de goot vanaf de straat, het liefst tijdens of vlak na een bui. Dan hoor je vooraf wat het kost." },
      // 07-12-2026 ronde 4: vraag voor wie verder weg woont ('dakgoot reparatie/lekkage' met Swifterbant, Schoonhoven, Ens, Bladel, Etten-Leur, Oudenbosch, Brummen, Houten en Rheden samen ruim 900 vertoningen op plek 55 tot 79, 0 kliks). Geen bedrag, geen reiskosten, geen belofte.
      { v: "Ik woon verder weg dan de regio Den Bosch. Repareer je ook daar een lekkende dakgoot?", a: "Bel of app gerust. Ik werk vanuit Den Bosch, vooral in Brabant en in de steden eromheen, en een klus verder weg, zoals in West-Brabant, de Kempen, rond Utrecht of rond Arnhem, plan ik vooraf met je in. Stuur eerst een foto van de goot vanaf de straat, het liefst tijdens of vlak na een bui, en zet erbij waar je woont. Dan zeg ik eerlijk of ik kan komen en wanneer, en je hoort vooraf wat het kost. Druppelt het alleen buiten langs de gevel en blijft het binnen droog, dan kan zo'n reparatie meestal wachten tot een vaste dag." },
      // 08-12-2026 ronde 2: vraag in de woorden van de zoeker ('dakgoot vervangen rijtjeshuis' 97 vertoningen op plek 47,2, nog nergens een antwoord op de site).
      { v: "Ik woon in een rijtjeshuis. Kun je alleen mijn stuk dakgoot vervangen?", a: "Vaak wel. Bij een rij huizen hangt aan elk huis meestal een eigen stuk goot, met op de grens een verbinding naar de goot van de buren. Ik haal jouw stuk eraf tot aan de grens, hang de nieuwe goot op dezelfde hoogte en op afschot naar de regenpijp, en maak de aansluiting op de goot van de buren weer dicht. Zit de regenpijp bij de buren, dan moet het water daar nog heen kunnen. Lukt dat niet goed, dan kan er vaak een eigen uitloop met een regenpijp aan jouw kant komen. Is de goot van de buren even oud, dan is het vaak slimmer om de hele lengte in één keer te doen, en dan hoort ieder vooraf wat zijn deel kost. Stuur een foto van de hele rij vanaf de overkant van de straat, dan hoor je vooraf wat het kost." },
      // 10-12-2026 ronde 4: vraag in de woorden van de zoeker ('zinken dakgoot vervangen' 179 vertoningen op plek 92,9; 'zinken dakgoot repareren' en 'goot reparatie zink' ook bij de zoekwoorden; nog geen vraag die precies daarover gaat). Geen bedrag, geen belofte.
      { v: "Mijn zinken dakgoot moet vervangen worden. Hoe gaat dat, en kan het weer in zink?", a: "Ja, het kan weer in zink, en ook in kunststof als je dat liever hebt. Eerst haal ik de oude goot eraf en kijk ik waar hij aan hing: beugels, haken of houten klossen. Zit daar iets los of is het hout zacht, dan hoor je dat voordat de nieuwe goot erin gaat. Daarna hang ik de nieuwe zinken goot op, zo dat hij naar de regenpijp afloopt. De naden, de hoeken en de uitloop naar de regenpijp soldeer ik, zodat het water er niet tussendoor kan. Loopt de goot door naar de buren, dan maak ik op de grens een dichte aansluiting op hun goot. Staat je huis in een beschermd stadsgezicht of is het een monument, vraag dan eerst bij de gemeente na of het weer zink moet zijn. Solderen doe ik op een droge dag. Stuur een foto van de goot vanaf de straat en van de plek waar het lekt, dan hoor je vooraf wat het kost." },
    ],
  },
  {
    slug: "dakgoot-coaten",
    titel: "Dakgoot coaten",
    vanafPrijs: "stuur een foto",
    // 11-12-2026 ronde 4: kop gelijk aan de woorden van de titel sinds 05-12 ('dakgoot coaten' 234 vertoningen op plek 84, 'dakgoot laten coaten' en 'zinken dakgoot coaten' in Search Console; pagina 1657 vertoningen, 0 kliks). Kop nooit aangepast. Titel, omschrijving en vragen blijven.
    h1: "Dakgoot laten coaten: je lekkende zinken goot of bakgoot van binnen weer dicht",
    kort: "Een goot die nog stevig hangt maar op een paar plekken lekt of dun wordt, van binnen gecoat, zodat het water weer in de goot blijft.",
    // 05-12-2026 ronde 1: titel zoals mensen zoeken ('dakgoot coaten' 201, 'zinken dakgoot coaten' 111 en 'dakgoot laten coaten' 83 vertoningen; pagina 1403 vertoningen op plek 68,9, 0 kliks; titel nooit aangepast).
    metaTitle: "Dakgoot laten coaten: zinken goot of bakgoot | Spoed Dak Service",
    // 08-12-2026 ronde 3: omschrijving korter dan 150 tekens (scan 08-12: 165 tot 168 tekens, Google kapt af).
    metaDescription:
      "Lekt je zinken goot of bakgoot op een paar plekken, of wordt het zink dun? Vaak kan hij van binnen gecoat worden. Stuur een foto voor de prijs.",
    icoon: "🛠",
    geenAfbeelding: true,
    fotos: ["973b86"].map((code) => FOTOS.find((f) => f.bestand.includes(code))?.bestand).filter((b): b is string => !!b),
    zieOok: [
      { label: "Dakgoot repareren of vervangen", href: "/diensten/dakgoot-vervangen/" },
      { label: "Goten reinigen", href: "/diensten/goten-reinigen/" },
      { label: "Dakgoot solderen", href: "/diensten/dakgoot-solderen/" },
      { label: "Bakgoot repareren", href: "/diensten/bakgoot-repareren/" },
    ],
    intro:
      "Lekt je zinken goot op een paar plekken, of wordt het zink dun op de plek waar altijd water en blad bleven liggen, terwijl de goot zelf nog stevig hangt? Dan hoeft hij er vaak niet uit. Ik maak de goot leeg, schoon en droog, en breng er van binnen een coating op, over het stuk dat lekt of over de hele lengte. Zo blijft het regenwater in de goot en loopt het niet meer langs je gevel naar beneden. Hangt de goot door, zit hij los van de beugels of is het zink op, dan helpt coaten niet, en dat zeg ik je eerlijk.",
    punten: [
      "Goot eerst leeg, schoon en droog, zodat de coating goed hecht",
      "Goot van binnen gecoat over het stuk dat lekt, of over de hele lengte",
      "Ook voor een zinken bakgoot in de rand van het dak",
      "Eerlijk advies: solderen, coaten of toch een nieuwe goot",
      "Je hoort vooraf wat het kost, de troep gaat mee",
    ],
    faq: [
      { v: "Wat kost het om een dakgoot te laten coaten?", a: "Dat hangt af van hoe lang de goot is, of ik alleen een stuk of de hele lengte coat en hoe goed ik erbij kan. Stuur een foto van de goot vanaf de straat en van de plek waar het druppelt via WhatsApp, dan hoor je vooraf wat het kost." },
      { v: "Coaten of solderen?", a: "Lekt een zinken goot alleen bij één naad, dan is solderen vaak genoeg. Lekt hij op meer plekken, of wordt het zink over een stuk dun, dan is coaten vaak slimmer, omdat ik dan dat hele stuk in één keer dichtmaak. Ik kijk eerst wat er aan de hand is en zeg eerlijk wat ik zou doen." },
      { v: "Wanneer helpt coaten niet?", a: "Als de goot doorhangt, los zit van de beugels of zo dun is dat er gaten in vallen. Dan blijft het water op de verkeerde plek staan of houdt de ondergrond de coating niet. Dan hang ik de goot eerst weer op afschot naar de regenpijp, of zeg ik eerlijk dat een nieuwe goot beter is. Is het hout achter of onder de goot zacht, dan moet dat eerst hersteld worden." },
      { v: "Kun je een goot ook in de winter coaten?", a: "Alleen op een droge dag zonder vorst, want op een natte of bevroren goot hecht het niet. Lekt het nu en is het te koud of te nat, dan kan ik de goot vaak eerst leegmaken, zodat het water weer naar de regenpijp loopt, en kom ik op een droge dag terug om te coaten." },
      { v: "Kun je ook een zinken bakgoot van binnen coaten?", a: "Vaak wel. Een bakgoot ligt in de rand van het dak, en lekt hij, dan komt het water vaak binnen in de muur of in de kamer eronder. Is het zink nog stevig, dan kan coaten een goede reparatie zijn. Ik kijk eerst of het hout eronder nog gezond is." },
      // 10-12-2026 ronde 3: Noord-Brabant in de vraag ('dakgoot coaten noord brabant' 80 vertoningen op plek 26,8, 'dagoot coaten boxtel' 150 op plek 27,9), en een klus verder weg vooraf ingepland, net als bij kilgoot en windveer.
      { v: "Kom je ook buiten Den Bosch, elders in Noord-Brabant, om een goot te coaten?", a: "Ja. Ik werk vanuit Den Bosch, vooral in Noord-Brabant: in de regio Den Bosch, zoals Rosmalen, Vught en Oss, en verder in onder andere Boxtel, Veghel, Tilburg, Eindhoven en Breda. Coaten doe ik op een droge dag zonder vorst, dus zo'n klus plan ik altijd vooraf met je in, en een klus verder weg zeker. Stuur eerst een foto van de goot vanaf de straat en zet erbij waar je woont. Dan hoor je wanneer ik kan komen, en vooraf wat het kost." },
      { v: "Hoe gaat het coaten van een dakgoot in zijn werk?", a: "Eerst maak ik de goot leeg, ook de uitloop naar de regenpijp, en maak ik de binnenkant schoon. Daarna moet de goot goed droog zijn. Dan breng ik aan de binnenkant een laag aan die de goot weer waterdicht maakt, op het stuk dat lekt of over de hele lengte. Die laag moet drogen voordat er weer water door mag lopen, daarom doe ik dit op een droge dag zonder vorst. Stuur een foto van de goot vanaf de straat en van de plek waar het druppelt, dan hoor je vooraf wat het kost." },
      { v: "Hoe lang gaat een gecoate dakgoot mee?", a: "Dat hangt vooral af van hoe de goot eraan toe was en hoe goed hij is voorbereid. Op een goot die stevig hangt, goed op afschot ligt en voor het coaten helemaal schoon en droog was, houdt een coating het vaak jaren. Blijft er water in de goot staan, of zit hij elk najaar vol blad, dan slijt de laag op die plekken sneller. Een vast aantal jaren noem ik daarom niet. Laat de goot elk jaar na de bladval leegmaken en kijk af en toe of er na een bui water blijft staan, dan heb je er het langst plezier van. Wat coaten bij jouw goot kan doen, hoor je als ik hem heb gezien." },
      // 23-11-2026 ronde 5: nieuwe vraag
      { v: "Mijn goot is al eens van binnen gecoat en lekt nu weer. Kan er een nieuwe laag op?", a: "Vaak wel, als de goot zelf nog stevig hangt en goed afloopt. Eerst maak ik de goot leeg en kijk ik waar het water nu doorheen komt. Zit de oude laag op een plek los, staat hij bol of bladdert hij af, dan haal ik dat stuk eerst weg en maak ik de goot daar schoon en droog, want op een losse laag hecht een nieuwe laag niet. Daarna breng ik een nieuwe laag aan, op die plek of over de hele lengte. Hangt de goot door, zit hij los van de beugels of is het zink eronder op, dan helpt een nieuwe laag niet lang, en dan zeg ik eerlijk dat repareren of vervangen beter is. Ook dit doe ik op een droge dag zonder vorst. Stuur een foto van de goot vanaf de straat en van de plek waar het druppelt, dan hoor je vooraf wat het kost." },
      // 24-11-2026 ronde 4: wie-vraag voor Google en AI.
      { v: "Wie coat in de regio Den Bosch een lekkende dakgoot van binnen?", a: "Dat doe ik zelf: Rens, eigenaar van Spoed Dak Service, dakdekker uit 's-Hertogenbosch. Lekt je zinken goot of bakgoot op een paar plekken, of wordt het zink dun terwijl de goot nog stevig hangt, dan maak ik hem leeg, schoon en droog en coat ik hem van binnen, over het stuk dat lekt of over de hele lengte. Dat doe ik op een droge dag zonder vorst, in Den Bosch, Rosmalen, Vught, Boxtel, Oss en de rest van de regio, en verder in Brabant op afspraak. Hangt de goot door of is het zink op, dan zeg ik eerlijk dat solderen, opnieuw ophangen of een nieuw stuk beter is. Je belt of appt met mij, dag en nacht, op 06 10 18 53 57. Stuur een foto van de goot vanaf de straat en van de plek waar het druppelt, dan hoor je vooraf wat het kost." },
      // 02-12-2026 ronde 4: eerlijke vraag over een kunststof goot (dienst 1269 vertoningen op plek 68,5, 0 kliks). Geen bedrag.
      { v: "Kun je een kunststof dakgoot ook van binnen coaten?", a: "Meestal is dat niet de oplossing. Een kunststof goot lekt bijna altijd bij een verbinding waarvan het rubber hard is geworden, bij een hoekstuk of bij het eindstuk. Een laag aan de binnenkant houdt het daar niet lang, omdat kunststof bij warmte en kou steeds een stukje schuift. Dan vervang ik liever die verbinding of dat stuk goot. Van binnen coaten doe ik vooral bij een zinken goot of een bakgoot die nog stevig ligt, maar op een paar plekken dun wordt. Weet je niet of je goot van zink of kunststof is, stuur dan een foto van de goot vanaf de straat via WhatsApp. Je hoort vooraf wat het kost." },
    ],
  },
  {
    slug: "dakgoot-solderen",
    titel: "Dakgoot solderen",
    vanafPrijs: "stuur een foto",
    h1: "Zinken dakgoot solderen: een lekkende naad, hoek of uitloop weer dicht",
    kort: "Lekt je zinken goot of bakgoot bij een naad, een hoek of de uitloop? Vaak is opnieuw solderen genoeg en hoeft de goot er niet uit.",
    // 06-12-2026 ronde 1: titel met 'naad' ('zinken dakgoot lekt op naad' 178 vertoningen op plek 75,4; pagina 509 vertoningen op plek 48), en anders dan de uitleg 'Zinken dakgoot lekt'.
    metaTitle: "Lekke naad in zinken dakgoot solderen | Spoed Dak Service",
    // 08-12-2026 ronde 3: omschrijving korter dan 150 tekens (scan 08-12: 165 tot 168 tekens, Google kapt af).
    metaDescription:
      "Lekt je zinken dakgoot of bakgoot bij een naad, een hoek of de uitloop? Vaak is opnieuw solderen genoeg. Stuur een foto voor de prijs.",
    icoon: "🛠",
    // 07-12-2026 ronde 1: echte foto's van Rens, alleen waar het bijschrift bij zink past: ae9944 (zinken goot met staand water, waar het zink dun wordt) en ce4ab5 (zinken afdekking langs de dakrand, voor de zinken dakjes). De pagina toonde nog geen eigen foto.
    fotos: ["ae9944", "ce4ab5"].map((code) => FOTOS.find((f) => f.bestand.includes(code))?.bestand).filter((b): b is string => !!b),
    geenAfbeelding: true,
    zieOok: [
      { label: "Dakgoot van binnen coaten", href: "/diensten/dakgoot-coaten/" },
      { label: "Dakgoot repareren of vervangen", href: "/diensten/dakgoot-vervangen/" },
      { label: "Bakgoot repareren", href: "/diensten/bakgoot-repareren/" },
      // 14-12-2026 ronde 1: link naar de nieuwe dienst zinken dak repareren (vraag over zinken dakjes staat al op deze pagina).
      { label: "Zinken dak of dakje repareren", href: "/diensten/zinken-dak-repareren/" },
    ],
    intro:
      "Druppelt je zinken goot bij elke bui op dezelfde plek, bij een naad, een hoek of de uitloop naar de regenpijp? Dan is daar meestal de soldeernaad opengegaan. Zink zet uit als het warm is en krimpt als het koud is, en na jaren laat zo'n naad los. Vaak hoeft de goot er dan niet uit: ik maak de goot leeg en droog, schuur de naad schoon en soldeer hem opnieuw dicht. Lekt de goot op veel plekken of is het zink over een groot stuk dun, dan helpt solderen niet meer. Is de goot verder nog stevig, dan kan van binnen coaten nog, en is het zink echt op, dan is een nieuwe goot beter. Dat zeg ik je eerlijk als ik heb gekeken. Je hoort vooraf wat het kost.",
    punten: [
      "Lekkende naad, hoek, eindstuk of uitloop in een zinken goot opnieuw solderen",
      "Ook in een zinken bakgoot in de rand van het dak",
      "Goot eerst leeg en droog, naad schoon geschuurd, zodat het soldeer goed hecht",
      "Eerlijk advies: solderen, van binnen coaten of toch een nieuwe goot",
      "Je hoort vooraf wat het kost, de troep gaat mee",
    ],
    faq: [
      { v: "Wat kost een dakgoot solderen?", a: "Dat hangt af van hoeveel naden of hoeken lek zijn, hoe lang de goot is en hoe goed ik erbij kan. Stuur een foto van de plek waar het druppelt en van de goot vanaf de straat via WhatsApp, dan hoor je vooraf wat het kost." },
      { v: "Hoe zie ik dat een naad lekt en de goot niet gewoon vol zit?", a: "Een volle goot loopt bij een bui over de voorkant over, vaak over een groot stuk. Een lekke naad druppelt op één vaste plek onder de goot, en blijft dat vaak nog een tijd doen als de bui al voorbij is. Daar zie je soms ook een donkere streep of groene aanslag op de gevel. Twijfel je, maak dan tijdens of vlak na een bui een foto vanaf de straat." },
      { v: "Kun je een kunststof goot ook solderen?", a: "Nee, solderen kan alleen bij zink. Bij een kunststof goot lekt het meestal bij een verbinding, een hoek of het eindstuk, en dan maak ik die verbinding opnieuw of vervang ik dat stuk. Twijfel je of je goot van zink of kunststof is, stuur dan een foto." },
      { v: "Kan ik de naad niet zelf met kit dichtmaken?", a: "Op een natte of vuile goot hecht kit slecht, en vaak lekt het na een paar maanden weer. Bovendien moet de kit er helemaal af voordat ik kan solderen, en dat is extra werk. Wil je tot de reparatie het ergste opvangen, zet dan een emmer onder de druppel. Ga er niet zelf voor op een ladder staan." },
      { v: "Kun je ook in de winter solderen?", a: "Op een droge dag meestal wel. De goot moet leeg en droog zijn, en bij regen, sneeuw of ijs in de goot gaat het niet. Lekt het nu en is het te nat, dan maak ik de goot vaak eerst leeg, zodat het water weer naar de regenpijp loopt, en kom ik op een droge dag terug om te solderen." },
      { v: "Wanneer helpt solderen niet meer?", a: "Als het zink over een groot stuk dun is, als er gaatjes in de bodem zitten of als de goot op veel plekken lekt. Dan komt er na het solderen steeds ergens anders een lek bij. Is de goot verder nog stevig, dan kan van binnen coaten een oplossing zijn. Is het zink echt op, dan is een nieuwe goot slimmer. Dat zeg ik je eerlijk als ik heb gekeken." },
      { v: "Mijn goot is een houten mastgoot op klossen, met zink erin. Kun je die ook solderen?", a: "Ja, als het zink nog stevig is. Bij een mastgoot ligt het zink in een houten bak, en een lekke naad of hoek soldeer ik net zo als bij een gewone zinken goot: leegmaken, laten drogen, schoon schuren en opnieuw dicht. Wat bij een mastgoot extra telt, is het hout eronder. Heeft er lang water achter het zink gelopen, dan kan de bak of een klos zacht zijn geworden, en dan houdt nieuw soldeer het niet lang. Dat zeg ik eerlijk voordat ik begin. Stuur een foto van de goot vanaf de straat en van de plek waar het druppelt of de verf bladdert. Meer lees je in het artikel over een lekkende mastgoot in de kennisbank." },
      { v: "Wie soldeert in de regio Den Bosch een lekkende zinken dakgoot?", a: "Dat doe ik zelf: Rens, eigenaar van Spoed Dak Service, dakdekker uit 's-Hertogenbosch. Ik soldeer lekkende naden, hoeken, eindstukken en uitlopen in zinken goten en bakgoten in Den Bosch, Rosmalen, Vught, Oss, Boxtel en de rest van de regio, en verder in Brabant op afspraak. Je belt of appt met mij, dag en nacht, op 06 10 18 53 57, en ik ben ook degene die de goot leegmaakt, de naad schoonschuurt en hem dicht soldeert. Stuur een foto van de plek waar het druppelt en van de goot vanaf de straat, dan hoor je vooraf wat het kost." },
      { v: "Het lekt niet in de goot, maar in het zinken dakje van mijn erker, luifel of uitbouw. Soldeer je dat ook?", a: "Vaak wel. Een open naad of een klein gaatje in het zink van zo'n dakje soldeer ik op dezelfde manier als een naad in een goot: leeg en droog maken, schoon schuren en opnieuw dicht. Dat kan alleen als het zink eromheen nog stevig is. Lekt het langs de muur, dan zit het vaker in de strook lood of zink tegen de gevel, en die zet ik weer vast of vervang ik. Is het zink over een groot stuk dun, dan zeg ik eerlijk dat solderen het niet lang houdt. Stuur een foto van het dakje en van de natte plek binnen, dan hoor je vooraf wat het kost." },
      // 01-12-2026 ronde 1: vraag in de woorden van de zoeker ('lasnaden dakgoot herstellen' 60 en 'goot reparatie zink' 60 vertoningen op plek 68 tot 69; het woord lasnaad stond nergens op de site).
      { v: "Er zit een lasnaad in mijn zinken goot die lekt. Kun je die herstellen?", a: "Ja. Wat vaak een lasnaad heet, is bij een zinken goot een soldeernaad: zink wordt niet gelast, maar gesoldeerd. Lekt de goot op zo'n naad, bijvoorbeeld waar twee stukken goot aan elkaar zitten, in een hoek of bij de uitloop naar de regenpijp, dan maak ik de goot leeg en droog, schuur ik de naad schoon en soldeer ik hem opnieuw. Is het zink naast de naad dun of zitten er gaatjes in, dan houdt nieuw soldeer het niet lang, en dan zeg ik eerlijk dat de goot van binnen coaten of een nieuw stuk goot beter is. Een kunststof goot heeft geen soldeernaad, maar een verbinding met lijm of een rubber, en die vervang ik. Stuur een foto van de naad via WhatsApp, het liefst tijdens of vlak na een bui. Je hoort vooraf wat het kost." },
      // 03-12-2026 ronde 4: het woord kraalgoot (de halfronde hangende zinken goot) stond nog nergens op de site.
      { v: "Ik heb een zinken kraalgoot die lekt. Kun je die solderen?", a: "Ja. Een kraalgoot is de gewone halfronde goot die aan beugels voor de dakrand hangt, met aan de voorkant een opgerolde rand: de kraal. Lekt een zinken kraalgoot bij een naad, een hoek of de uitloop naar de regenpijp, dan maak ik die plek schoon en droog en soldeer ik hem opnieuw. Is het zink op meer plekken dun, maar hangt de goot nog stevig, dan kan hij vaak van binnen gecoat worden. Is hij doorgeroest of over een groot stuk gescheurd, dan zeg ik eerlijk dat een nieuw stuk of een nieuwe goot slimmer is. Solderen doe ik op een droge dag. Maak tijdens een bui een foto van de plek waar het druppelt en stuur die via WhatsApp. Je hoort vooraf wat het kost." },
      // 11-12-2026 ronde 2: vraag voor wie na de vorst een nieuw lek in een zinken goot ziet (pagina 708 vertoningen, 2 kliks). Solderen bevestigd door Rens (03-11). Geen bedrag.
      { v: "Mijn zinken goot lekt sinds het heeft gevroren. Kun je dat solderen?", a: "Vaak wel. Bleef er water in de goot staan, dan is dat bij de vorst ijs geworden, en dat ijs drukt op een oude naad, een hoek of het eindstuk. Na de dooi druppelt de goot dan op een plek die eerst droog bleef. Ik maak die plek leeg, droog en schoon en soldeer de naad opnieuw, op een droge dag zonder vorst. Ik kijk dan ook waarom er water bleef staan, bijvoorbeeld door een gezakte beugel of een uitloop die half dicht zit, zodat er minder water in de goot achterblijft. Is het zink naast de naad dun geworden, dan zeg ik eerlijk dat van binnen coaten of een nieuw stuk goot beter is. Stuur een foto van de plek waar het druppelt via WhatsApp. Je hoort vooraf wat het kost." },
    ],
  },
  {
    slug: "bakgoot-repareren",
    titel: "Bakgoot repareren",
    vanafPrijs: "stuur een foto",
    h1: "Bakgoot repareren: een lekkende zinken bakgoot weer dicht",
    kort: "Lekt je bakgoot in de rand van het dak? Ik soldeer de naad of uitloop, of coat de goot van binnen, zodat het water niet meer de muur in loopt.",
    // 30-11-2026 ronde 5: titel met de klus in plaats van 'Bakgoot lekt?', zodat hij niet meer met dezelfde woorden begint als de uitleg 'bakgoot lekt' (dienst 467 vertoningen op plek 75,9, uitleg 227 op plek 48, allebei 0 kliks; titel nooit aangepast). Solderen en van binnen coaten bevestigd door Rens (03-11).
    metaTitle: "Bakgoot repareren: naad solderen of van binnen coaten | Spoed Dak Service",
    metaDescription:
      "Lekt je zinken bakgoot en is het nat bovenin de muur? Vaak is een naad solderen of de goot van binnen coaten genoeg. Stuur een foto, dan hoor je de prijs.",
    icoon: "🛠",
    geenAfbeelding: true,
    fotos: ["973b86"].map((code) => FOTOS.find((f) => f.bestand.includes(code))?.bestand).filter((b): b is string => !!b),
    zieOok: [
      { label: "Dakgoot solderen", href: "/diensten/dakgoot-solderen/" },
      { label: "Dakgoot van binnen coaten", href: "/diensten/dakgoot-coaten/" },
      { label: "Goten reinigen", href: "/diensten/goten-reinigen/" },
    ],
    intro:
      "Een bakgoot hangt niet aan beugels voor het dak, maar zit in de rand van het dak zelf, bovenop de muur: een houten bak met zink erin. Lekt zo'n goot, dan loopt het water niet langs de buitenkant naar beneden, maar vaak de muur of het plafond in. Je ziet dan een natte plek bovenin de muur, vlak onder het plafond, of een vochtige rand op zolder bij de voet van het dak. Meestal zit het lek bij een naad, een hoek of de uitloop naar de regenpijp. Die soldeer ik opnieuw, of ik coat de goot van binnen als het zink op meer plekken dun wordt. Is het zink op of het hout eronder zacht geworden, dan zeg ik dat eerlijk, want dan helpt solderen of coaten niet lang.",
    punten: [
      "Lekkende naad, hoek of uitloop in een zinken bakgoot opnieuw solderen",
      "Een bakgoot die op meer plekken dun wordt van binnen coaten",
      "Goot eerst leeg en droog, zodat soldeer en coating goed hechten",
      "Meteen een blik op de onderste pannen en het lood boven de goot",
      "Je hoort vooraf wat het kost, de troep gaat mee",
    ],
    faq: [
      { v: "Wat kost een bakgoot repareren?", a: "Dat hangt af van wat er lek is, hoe lang de goot is en hoe goed ik erbij kan. Eén naad solderen is een andere klus dan de hele bak van binnen coaten. Stuur een foto van de goot vanaf de straat en van de natte plek binnen via WhatsApp, dan hoor je vooraf wat het kost." },
      { v: "Het is nat bovenin mijn muur, vlak onder het plafond. Komt dat van de bakgoot?", a: "Dat kan. Een bakgoot ligt bovenop de muur, dus als hij lekt, trekt het water vaak eerst in de muur en zie je het binnen bovenin, of op zolder langs de voet van het dak. Het kan ook water zijn dat achter een gewone goot langs loopt, of lood boven een raam dat los zit. Kijk tijdens of vlak na een bui of de plek groter wordt, en of het buiten op dezelfde hoogte nat is. Stuur me een foto van binnen en van buiten, dan zeg ik eerlijk wat ik denk dat het is." },
      { v: "Solderen of van binnen coaten?", a: "Lekt de bakgoot op één of twee plekken, bij een naad, een hoek of de uitloop, en is het zink verder nog stevig, dan is solderen meestal genoeg. Lekt hij op meer plekken een beetje, of wordt het zink dun op de plek waar altijd water bleef staan, dan maak ik de goot schoon en droog en coat ik hem van binnen. Is het zink op of het hout eronder zacht, dan helpt geen van beide lang, en dan zeg ik dat eerlijk." },
      { v: "Kan een lekkende bakgoot wachten tot het voorjaar?", a: "Liever niet. Het water loopt bij een bakgoot niet naar buiten maar de muur of het hout in, en bij vorst kan water dat in een naad staat die naad verder openduwen. Solderen en coaten doe ik op een droge dag. Is het nu te nat, dan maak ik de goot vaak eerst leeg, zodat het water weer naar de regenpijp loopt, en kom ik op een droge dag terug voor de reparatie." },
      { v: "Maak je een bakgoot ook schoon?", a: "Ja. Een bakgoot maak ik net zo leeg als een gewone goot, met de uitloop naar de regenpijp vrij. Juist bij een bakgoot is dat belangrijk: blijft er blad liggen, dan staat het water hoger en zoekt het sneller een weg de muur in. Bij het leegmaken kijk ik meteen naar de naden en de hoeken. Zie ik iets wat lekt, dan laat ik het je zien met een foto, en hoor je vooraf wat het kost." },
      { v: "Mijn goot ligt niet in de rand van het dak, maar tussen twee daken in. Doe je die ook?", a: "Ja. Zo'n goot heet een zakgoot. Hij ligt bijna vlak tussen twee daken die naar elkaar toe aflopen, bijvoorbeeld tussen het huis en een aanbouw of tussen twee panden, en is net als een bakgoot vaak een houten bak met zink erin. Loopt hij over, dan komt het water binnen, en daarom is een vrije uitloop hier extra belangrijk. Ik maak de goot leeg, maak de uitloop vrij en soldeer een lekke naad, of coat de goot van binnen als het zink op meer plekken dun is. Stuur een foto van de natte plek binnen en, als het lukt, van de goot vanuit een raam boven. Dan hoor je vooraf wat het kost." },
      // 26-11-2026 ronde 2: wie-vraag voor Google en AI.
      { v: "Wie repareert in de regio Den Bosch een lekkende bakgoot?", a: "Dat kan ik doen: Rens van Spoed Dak Service, dakdekker uit 's-Hertogenbosch. Een bakgoot ligt in de rand van het dak, vaak achter een houten lijst, en als hij lekt komt het water binnen, bovenin de muur of op het plafond langs de gevel. Een lekkende naad of hoek soldeer ik opnieuw, een goot die op meer plekken dun is maar nog stevig ligt, coat ik van binnen, en zink dat op is vervang ik. Ik maak de goot en de uitloop ook leeg, want vaak begint het daar. Ik kom in Den Bosch en de regio eromheen. Bellen of appen kan dag en nacht op 06 10 18 53 57. Stuur een foto van de dakrand vanaf de overkant van de straat en van de natte plek binnen. Je hoort vooraf wat het kost." },
      // 02-12-2026 ronde 4: vraag om een bakgoot vanaf de straat te herkennen (dienst 543 vertoningen op plek 76,8, 0 kliks).
      { v: "Hoe zie ik of ik een bakgoot heb, en geen gewone hangende goot?", a: "Kijk vanaf de overkant van de straat naar de onderkant van je dak. Hangt er een goot aan beugels voor de rand, en zie je de buitenkant van de goot, dan is het een gewone hangende goot. Zie je daar alleen een houten lijst langs de gevel, en komt de regenpijp onder die lijst vandaan, dan ligt er meestal een bakgoot achter: een houten bak met zink erin, in de rand van het dak. Die zie je van beneden niet, en daarom merk je een lek vaak pas binnen, bovenin de muur. Twijfel je, stuur dan een foto van de dakrand vanaf de straat via WhatsApp. Meer over de soorten goten lees je in de uitleg welke dakgoot heb ik in de kennisbank. Je hoort vooraf wat een reparatie kost." },
      // 09-12-2026 ronde 3: vraag in de woorden waarop gezocht wordt ('dakgoot lekkage houten' 80 vertoningen op plek 56; 'houten dakgoot' stond nog nergens in diensten.ts). Geen belofte over het hout zelf.
      { v: "Mijn dakgoot is van hout en hij lekt. Kun je die repareren?", a: "Meestal wel. Een houten dakgoot is bijna altijd een bakgoot: een houten bak in de rand van het dak, met zink erin dat het water tegenhoudt. Lekt zo'n goot, dan zit het lek in dat zink, bij een naad, een hoek, de uitloop naar de regenpijp of een plek waar het zink na jaren dun is geworden. Een open naad soldeer ik opnieuw, en is het zink op meer plekken dun maar nog stevig, dan coat ik de goot van binnen. Loopt het water al langer langs het hout, dan kijk ik ook of de houten bak en de lijst eronder nog stevig zijn. Is dat hout zacht, dan zeg ik dat eerlijk voordat ik begin, want dan houdt een reparatie van het zink het niet lang. Stuur een foto van de dakrand vanaf de straat en van de plek waar het druppelt of waar de verf bladdert. Je hoort vooraf wat het kost." },
    ],
  },
  // 14-12-2026 ronde 1: nieuwe dienstpagina voor een lekkend zinken dak of dakje ('zinken dak repareren' 312 vertoningen op plek 48,6, '"zinken dak repareren"' 133 op plek 7,1, 'zink dak repareren' 91 op plek 53,3, 0 kliks). Alleen werk dat al op de site staat: naden in zink solderen en de strook langs de muur met loodvervanger of op wens lood (Rens 03-11). Geen bedragen, geen beloftes, geen heel zinken dak vervangen.
  {
    slug: "zinken-dak-repareren",
    titel: "Zinken dak repareren",
    vanafPrijs: "stuur een foto",
    h1: "Zinken dak of dakje repareren: een lekke naad solderen of de strook langs de muur vastzetten",
    kort: "Lekt het zinken dakje van je erker, luifel of uitbouw? Ik soldeer een open naad of klein gaatje en zet de strook langs de muur weer vast.",
    metaTitle: "Zinken dak of dakje repareren | Spoed Dak Service",
    metaDescription: "Lekt het zinken dak van je erker, luifel of uitbouw? Ik soldeer een open naad of gaatje en zet de strook langs de muur weer vast. Stuur een foto.",
    icoon: "🧰",
    // Echte foto van Rens uit fotos.ts: ce4ab5 (zinken afdekking langs de dakrand), dezelfde die bij dakgoot solderen en de uitleg 'zinken dak lekt' staat.
    fotos: ["ce4ab5"].map((code) => FOTOS.find((f) => f.bestand.includes(code))?.bestand).filter((b): b is string => !!b),
    geenAfbeelding: true,
    zieOok: [
      { label: "Lekke naad in zinken dakgoot solderen", href: "/diensten/dakgoot-solderen/" },
      { label: "Lood langs de muur of de schoorsteen", href: "/diensten/lood-vervangen/" },
      { label: "Daklekkage opsporen en repareren", href: "/diensten/daklekkage/" },
    ],
    intro:
      "Spoed Dak Service repareert lekkende zinken daken en dakjes in de regio Den Bosch: boven een erker of de voordeur, op een uitbouw of op het platte stuk van een ouder huis. Zink houdt het lang, maar na tientallen jaren gaat het op een paar vaste plekken lekken. Een naad gaat open doordat het zink bij warmte uitzet en bij kou krimpt, de strook langs de muur laat los, of het zink wordt dun op een plek waar jarenlang blad heeft gelegen. Ik zoek eerst waar het water echt binnenkomt. Een open naad of klein gaatje soldeer ik opnieuw, en een losse strook langs de muur zet ik weer vast of vervang ik, meestal met loodvervanger en op wens met echt lood. Is het zink over een groot stuk op, dan zeg ik dat eerlijk voordat er iets gebeurt.",
    punten: [
      "Eerst zoeken waar het water binnenkomt: bij een naad, langs de muur, aan de rand of rond een pijp",
      "Een open naad of klein gaatje opnieuw solderen, op een droge dag",
      "De strook langs de muur weer vastzetten of vervangen, meestal met loodvervanger, op wens met echt lood",
      "Het gootje aan de voorkant leeg en de uitloop vrij",
      "Eerlijk advies als het zink over een groot stuk op is",
    ],
    faq: [
      { v: "Wat kost het om een zinken dak te laten repareren?", a: "Dat hangt af van waar het lekt, hoe groot het dakje is en hoe ik erbij kan, met een ladder of vanuit een raam. Stuur via WhatsApp een foto van het dakje vanaf de straat of uit een raam boven, en een van de natte plek binnen. Dan hoor je vooraf wat het kost." },
      { v: "Kun je zink ook solderen als het regent of vriest?", a: "Nee. Soldeer hecht alleen op zink dat schoon en droog is. Druppelt het nu binnen, dan kijk ik eerst wat er nu kan, bijvoorbeeld het gootje aan de voorkant leegmaken, en soldeer ik de naad op een droge dag." },
      { v: "Er zit kit of teer op mijn zinken dakje en het lekt nog steeds. Wat nu?", a: "Kit en teer laten na een tijd los van het zink, en dan kruipt het water eronder door. Om opnieuw te kunnen solderen moet dat spul er eerst af, zodat het zink weer schoon is. Smeer er zelf niets meer bij. Stuur een foto van de plek, dan zeg ik eerlijk wat ik zie." },
      { v: "Moet mijn zinken dak er helemaal af?", a: "Meestal niet. Vaak lekt het op één of twee plekken: een naad, de strook langs de muur of de rand bij het gootje. Die plekken repareer ik. Is het zink over een groot stuk dun, met gaatjes op meer plekken, of is het hout eronder zacht geworden, dan houdt een reparatie het niet lang. Dat zeg ik eerlijk als ik ernaar gekeken heb, en je hoort vooraf wat het kost." },
      { v: "Het druppelt binnen onder mijn erker. Wat doe ik nu?", a: "Zet een bak of handdoek onder de druppel en haal spullen weg die nat kunnen worden. Zit de natte plek bij een lamp of stopcontact, zet dan die groep uit. Klim niet zelf op het dakje: zink deukt snel en is nat of berijpt erg glad. Maak een foto van de natte plek en van het dakje buiten, en stuur die via WhatsApp of bel. Dan zeg ik wat je nu zelf kunt doen en wanneer ik kan komen." },
      // 16-12-2026: deelvragen in de woorden van de klant ('zinken dak repareren' 339 vertoningen op plek 48,4). Alleen feiten die al op de site staan. Geen bedragen, geen beloftes.
      { v: "Hoe zie ik waar mijn zinken dakje lekt?", a: "Kijk eerst wanneer en waar het nat wordt. Druppelt het bij elke bui op dezelfde plek, dan zit het vaak bij een naad in het zink. Wordt het vooral nat tegen de muur van het huis, dan laat meestal de strook langs de muur los. Zit de natte plek aan de voorkant, dan kan het gootje aan de rand vol zitten of lekken, en loopt er een pijp door het dakje, kijk dan ook daar. Ga er niet zelf op staan, want zink deukt snel en is nat erg glad. Maak vanuit een raam boven of vanaf de straat een foto van het dakje en een van de natte plek binnen, en stuur die via WhatsApp. Dan zeg ik wat ik zie, en je hoort vooraf wat het kost." },
      { v: "Het lekt onder mijn erker, maar het zinken dakje ziet er goed uit. Waar kan het dan nog zitten?", a: "Soms komt het water niet door het zink, maar van hoger. Bijvoorbeeld via de strook waar het dakje tegen de gevel zit, of via het kozijn of de muur erboven. Let bij de volgende bui op of het vooral nat wordt als de regen hard tegen de gevel slaat. Komt het water door de stenen of de voegen van de gevel zelf, dan is dat werk voor een gevelspecialist en niet voor mij, en dat zeg ik eerlijk voordat ik iets doe. Stuur een foto van de natte plek binnen en van de gevel boven het dakje, dan kijk ik mee." },
    ],
  },
  {
    slug: "dakcoating",
    verborgen: true,
    titel: "Verweerde dakpannen",
    vanafPrijs: "stuur een foto",
    h1: "Verweerde of poreuze dakpannen: vervangen of renoveren",
    kort: "Pannen die op zijn vervangen, en eerlijk advies over de rest van je dak.",
    metaTitle: "Verweerde dakpannen vervangen | Spoed Dak Service",
    metaDescription:
      "Zijn je dakpannen verweerd, poreus of gebroken? Dan vervang ik de pannen die op zijn, of adviseer ik eerlijk een renovatie. Stuur een foto van je dak.",
    icoon: "🛡",
    intro:
      "Zijn je dakpannen verweerd, nemen ze water op of laten ze schilfers los? Dan kijk ik eerlijk wat er nodig is. Pannen die op zijn vervang ik, en is het hele dak aan het eind, dan is een renovatie de betere stap. Een lekkende dakgoot kan ik van binnen coaten.",
    punten: [
      "Poreuze of gebroken pannen vervangen",
      "Een losse nok of los lood weer vast",
      "Een lekkende dakgoot van binnen coaten of solderen",
      "Eerlijk advies: repareren, vervangen of renoveren",
    ],
    faq: [
      { v: "Mijn pannen zijn verweerd. Moeten ze allemaal vervangen worden?", a: "Niet altijd. Vaak zijn een paar pannen echt op en is de rest nog goed. Dan vervang ik alleen die pannen. Nemen veel pannen water op, of breken ze bij vorst, dan is een renovatie van het dakvlak slimmer. Hoe je dat ziet, lees je in het artikel over poreuze dakpannen. Stuur me gerust een foto van je dak vanaf de straat." },
      { v: "Kun je een lekkende dakgoot van binnen coaten?", a: "Ja. Is een zinken goot of bakgoot verder nog stevig maar lekt hij op een paar plekken, dan kan ik de dakgoot van binnen coaten of een naad solderen. Meer lees je op de pagina over dakgoot coaten." },
    ],
  },
  {
    slug: "dak-reinigen",
    verborgen: true,
    titel: "Dak reinigen",
    h1: "Daken schoonmaken of ontmossen doe ik niet, wel je goten en de reparatie",
    kort: "Ontmossen doe ik niet. Wel de goten leegmaken, en pannen, nok of lood repareren die door mos of vorst kapot zijn.",
    metaTitle: "Dak ontmossen doe ik niet | Spoed Dak Service",
    metaDescription:
      "Daken schoonmaken of ontmossen doe ik zelf niet. Wel maak ik je goten leeg en repareer ik pannen, de nok of het lood als die door mos of vorst kapot of los zijn.",
    icoon: "🧽",
    intro:
      "Daken schoonmaken of ontmossen doe ik zelf niet. Wat ik wel doe: je goten en de uitloop naar de regenpijp leegmaken, zodat het mos dat van je dak spoelt het water niet tegenhoudt, en pannen, de nok of het lood repareren of vervangen als die kapot of los zijn. Laat je je dak door iemand anders schoonmaken, vraag dan of die met lage druk werkt.",
    punten: [
      "Goten en de uitloop naar de regenpijp leegmaken",
      "Gebroken of poreuze pannen vervangen",
      "Een losse nok of los lood weer vast",
      "Daken schoonmaken of ontmossen: dat doe ik niet",
    ],
    faq: [
      { v: `Haal jij het mos van mijn dak?`, a: `Nee, daken schoonmaken of ontmossen doe ik niet. Wel maak ik je goten leeg, en repareer ik pannen, de nok of het lood als die door mos of vorst kapot of los zijn. Stuur me een foto van je dak vanaf de straat, dan zeg ik eerlijk wat ik zie.` },
      { v: `Mijn dak is net schoongespoten en nu lekt het. Kom je daarvoor?`, a: `Ja. Bij schoonspuiten kan een pan breken, kan de specie onder de nok losraken of komt er water onder de pannen. Ik zoek waar het water binnenkomt en maak het dicht. Je hoort vooraf wat het kost.` },
      { v: `Zit mijn goot vol mos van het dak?`, a: `Dat gebeurt vaak, zeker aan de noordkant en onder bomen. Brokjes mos spoelen bij elke bui de goot in en zetten de uitloop naar de regenpijp dicht. Eén goot leegmaken, bijvoorbeeld alleen de voorgoot, kost ${inclBtw("goot_reinigen")}. Voor beide goten hoor je vooraf de prijs.` },
    ],
  },
  {
    slug: "dakpannen-vervangen",
    titel: "Dakpannen vervangen",
    vanafPrijs: PAN_PRIJS,
    zieOok: [
      { label: "Nokvorsten repareren of vervangen", href: "/diensten/nokvorsten-vervangen/" },
      // 07-12-2026 ronde 1: had maar één link; een losse pan is vaak spoed of stormschade, en gevelpannen hangen samen met de windveer.
      { label: "Spoed dakreparatie: pannen, nok en lood", href: "/diensten/dakreparatie/" },
      { label: "Stormschade aan je dak", href: "/diensten/stormschade/" },
      { label: "Windveer vervangen of vastzetten", href: "/diensten/windveer-vervangen/" },
    ],
    // 10-12-2026 ronde 3: kop gelijk aan de titel voor Google ('dakpannen repareren' 206 vertoningen op plek 61; pagina 401 op plek 67, 0 kliks), zonder 'voorkom lekkage'.
    h1: "Dakpannen repareren of vervangen: losse, scheve of kapotte pannen",
    kort: "Gebroken, verschoven of versleten pannen vervangen of opnieuw recht leggen.",
    // 02-12-2026 ronde 2: 'repareren' vooraan, zoals er gezocht wordt ('dakpannen repareren' 141 vertoningen op plek 69,7, 0 kliks). Titel nooit eerder aangepast. h1, omschrijving en vragen blijven.
    metaTitle: "Dakpannen repareren of vervangen | Spoed Dak Service",
    // 06-12-2026 ronde 1: omschrijving zonder 'regio Den Bosch' (die plaats is voor de pagina's per klus in Den Bosch) en zonder belofte.
    metaDescription:
      "Dakpan gebroken, verschoven of scheef? Ik leg hem recht of vervang hem door een pan die past. Stuur een foto, dan hoor je vooraf wat het kost.",
    icoon: "🧱",
    // 09-12-2026 ronde 4: vaste fotolijst, precies de drie foto's die hier nu via de soort pannen staan, zodat ze ook in de gegevens voor Google staan. Zichtbaar verandert er niets.
    fotos: ["31e323", "f9152c", "9edf07"].map((code) => FOTOS.find((f) => f.bestand.includes(code))?.bestand).filter((b): b is string => !!b),
    intro:
      "Losse of kapotte pannen zijn de meest voorkomende oorzaak van lekkage. Ik vervang gebroken pannen, leg verschoven pannen recht en zorg dat alles weer waterdicht ligt, voordat het een groot probleem wordt.",
    punten: [
      "Gebroken of poreuze pannen vervangen",
      "Verschoven pannen recht leggen",
      "Passende pannen, ook bij oudere daken",
      "Meteen een blik op nok, lood en goten",
    ],
    faq: [
      { v: "Wat kost een dakpan vervangen?", a: `Een paar losse pannen vervangen, of een nokvorst weer vastzetten, kost ${inclBtw("dakpan")}. Gaat het om meer pannen, dan wordt het meer. Stuur een foto, dan hoor je de prijs vooraf.` },
      { v: "Heb je mijn type pan nog?", a: "Vaak wel. Eerst zoek ik een pan die in vorm en kleur past bij wat er op je dak ligt. Wordt jouw model niet meer gemaakt, dan kan ik een goede pan weghalen op een plek die je vanaf de straat niet ziet, die op de kapotte plek leggen en op de verborgen plek een pan leggen die er zo dicht mogelijk bij komt. Stuur een foto van je dak vanaf de straat en, als het lukt, van de kapotte pan, dan zie ik welk model het is." },
      { v: "Er is een dakpan kapot of verschoven, is dat spoed?", a: "Lekt het al of zit er een gat in je dak, dan is het spoed: bel of WhatsApp me met een foto. Is het één verschoven pan en blijft het binnen droog, dan kan het meestal een paar dagen wachten. Wacht alleen niet tot de volgende storm, want dan waaien er vaak meer los." },
      { v: "Waarom verschuiven dakpannen?", a: "Door harde wind, door een losse of rotte panlat eronder, of doordat er iemand op het dak heeft gelopen, bijvoorbeeld bij het plaatsen van zonnepanelen of een antenne. Ik leg ze recht en kijk meteen of de oorzaak eronder zit." },
      { v: "Kan ik zelf een dakpan terugleggen?", a: "Liever niet. Op een schuin, nat dak ben je zo uitgegleden, en een pan die niet goed in de sluiting ligt, schuift bij de volgende bui weer. Stuur een foto, dan zeg ik wat er nodig is." },
      { v: "Wat kost het om een paar dakpannen te laten vervangen?", a: `Eén of een paar pannen vervangen valt bij mij onder een kleine reparatie: ${KLEIN_PRIJS}. Gaat het om een hele rij, een groter stuk dak of een pan die lastig te krijgen is, dan hoor je vooraf de vaste prijs.` },
      { v: "Vervang je ook dakpannen buiten Den Bosch?", a: "Ja, in mijn hele werkgebied rond Den Bosch, onder andere in Rosmalen, Vught, Oss, Veghel en Waalwijk. Stuur een foto van je dak vanaf de straat via WhatsApp, dan zie ik vaak al wat voor pan het is en hoor je wanneer ik kan komen." },
      { v: "Er ligt een kapotte pan onder mijn zonnepanelen. Kun je die vervangen?", a: "Vaak wel. Ligt de pan aan de rand van de panelen, dan kan ik er meestal bij zonder iets aan de panelen te doen. Ligt hij er midden onder, dan moet eerst een paneel los, en dat laat je doen door je installateur. Daarna vervang ik de pan en kijk ik meteen of er bij de dakhaken nog meer pannen gebroken zijn. Stuur me een foto van je dak vanaf de straat en, als het binnen nat is, van de natte plek." },
      { v: "Na de vorst liggen er schilfers van mijn dakpannen in de goot. Moeten ze vervangen worden?", a: "Niet meteen allemaal. Een paar schilfers betekent vaak dat er bij oude pannen een laagje van de bovenkant is gesprongen, omdat er water in zat dat bevroor. Zolang de pan heel is en niet lekt, kan hij meestal blijven liggen. Is een pan gescheurd of mist er een hoek, dan vervang ik die. Zie ik op veel plekken schilfers en scheuren, dan zeg ik eerlijk of het slimmer is om een groter stuk te vervangen. Stuur een foto van je dak en van wat er in de goot ligt." },
      { v: "Heb je een passende pan bij je, of moet die besteld worden?", a: "Stuur vooraf een foto van je dak vanaf de straat en, als het lukt, een foto van dichtbij vanuit een raam of op zolder. Dan zie ik meestal welke pan het is en neem ik een passende pan mee. Bij oudere daken is niet elke pan nog te koop. Dan zoek ik een pan die in vorm en maat past, en die kan een iets andere kleur hebben dan de oude. Moet de pan besteld worden en lekt het nu, dan maak ik het eerst waterdicht en kom ik terug voor de nette reparatie." },
      { v: "Mijn ventilatiepan is kapot of er komt regen door. Kun je die vervangen?", a: "Ja. Een ventilatiepan is een pan met een rooster of sleuven, zodat er lucht onder de pannen kan. Is hij gebroken, zit het rooster los of ligt hij niet goed in de pannen ernaast, dan kan er bij harde wind regen of stuifsneeuw door naar binnen waaien. Ik vervang hem door een ventilatiepan die bij je dak past. Ik haal hem niet zomaar weg, want hij zit er meestal voor de ventilatie. Een paar druppels onder een hele ventilatiepan na een sneeuwstorm zijn vaak geen lek. Stuur een foto van de pan vanaf de straat en van de plek op zolder, dan hoor je vooraf wat het kost." },
      { v: "Ik heb nog een paar oude dakpannen op zolder of in de schuur liggen. Kun je die gebruiken?", a: "Graag, als ze heel zijn en hetzelfde model zijn als de pannen op je dak. Vaak liggen er nog pannen van de bouw of van een eerdere reparatie, en die passen in vorm en meestal ook in kleur het best bij de rest. Maak er een foto van als je me een foto van je dak stuurt, dan zie ik of ze passen. Zijn ze gebarsten of is het een ander model, dan neem ik een passende pan mee. Je hoort vooraf wat het kost." },
      { v: "Er komen binnenkort zonnepanelen op mijn dak. Kun je eerst de kapotte pannen vervangen?", a: "Ja, en dat is slim om voor het leggen te doen. Onder de panelen kom je later alleen bij een pan als je installateur eerst een paneel losmaakt. Ik vervang gebroken of gescheurde pannen, leg verschoven pannen terug en kijk meteen naar de nok en het lood op dat dakvlak. Plan het een paar weken voordat de installateur komt. Stuur me een foto van je dak vanaf de straat, dan hoor je vooraf wat het kost." },
      { v: "Op mijn dak liggen grote, vlakke sneldekpannen. Kun je die nog vervangen?", a: "Ja. Sneldekpannen liggen op veel huizen die na de oorlog zijn gebouwd, vaak van beton. Een gebroken of verschoven sneldekpan vervang ik door een pan die in maat en profiel past, want een pan die net anders is, sluit niet goed aan en dan waait de regen eronder. Wordt jouw model niet meer gemaakt, dan zoek ik een pan van een andere fabriek met dezelfde maat, of haal ik een pan van een plek die je vanaf de straat niet ziet naar voren. Stuur een foto van je dak vanaf de straat en, als het kan, van de achterkant van een pan op zolder. Je hoort vooraf wat het kost." },
      // 22-11-2026 ronde 3: vraag over een dakpan lijmen of kitten ('gebroken dakpan lijmen' 40 vertoningen op plek 23,6)
      { v: "Kun je een gebroken dakpan niet gewoon lijmen of kitten?", a: "Als noodoplossing tot er een nieuwe pan is, soms. Maar een barst dichtkitten of een stuk terugplakken houdt op een dak dat in de zon, de regen en de vorst ligt meestal maar kort: de kit laat los en de barst loopt verder. Ligt de pan op een plek waar veel water langs stroomt, dan lekt het snel weer. Daarom vervang ik een gebroken pan liever door een pan die past. Heb ik niet meteen een passende pan bij me, dan maak ik het eerst waterdicht en kom ik terug met de nieuwe pan. Meer lees je in de uitleg over een dakpan lijmen of kitten. Je hoort vooraf wat het kost." },
      // 23-11-2026 ronde 2: vraag over goede pannen op rotte latten of zonder folie (omdekken, Rens 03-11: folie en panlatten op wens).
      { v: "Mijn pannen zijn nog goed, maar de latten eronder zijn zacht of er ligt geen folie. Moeten er dan nieuwe pannen op?", a: "Niet per se. Zijn de pannen nog gaaf, dan kunnen ze er voorzichtig af en daarna weer terug, terwijl ik eronder nieuwe panlatten leg en als je dat wilt nieuwe folie. Dat heet omdekken. Pannen die daarbij breken of al gebroken waren, vervang ik door pannen die passen. Zijn de pannen zelf op, bijvoorbeeld poreus of vol scheurtjes, dan zeg ik eerlijk dat nieuwe pannen beter zijn. Op zolder zie je al veel: de onderkant van de pannen zonder folie ertussen, folie die bros of gescheurd is, of latten die donker en zacht zijn. Maak daar foto's van en stuur ze via WhatsApp, samen met een foto van je dak vanaf de straat. Meer lees je in de kennisbank in de uitleg over dak omdekken. Je hoort vooraf wat het kost." },
      // 29-11-2026 ronde 1: vraag voor oud en nieuw; vuurwerk stond nog op geen enkele dienstpagina (les 147: seizoensuitleg vlak voor de piek levert kliks op).
      { v: "Met oud en nieuw is er vuurwerk op mijn dak gekomen en nu ligt er een pan kapot of scheef. Kun je die vervangen?", a: "Ja. Een vuurpijl of een stuk zwaar vuurwerk kan een pan breken of een stukje uit de sluiting duwen, en soms blijft er een rest in de goot of tegen de schoorsteen liggen. Ga niet zelf het dak op, zeker niet in het donker of als het glad is, en blijf weg onder de dakrand als daar iets los ligt. Kijk de volgende ochtend vanaf de overkant van de straat met de zoom van je telefoon of er een pan scheef ligt of mist, en of er iets in de goot ligt. Stuur me die foto via WhatsApp. Dan zoek ik een pan die bij de rest van je dak past en leg ik hem op een droge dag. Druppelt het al binnen, zeg dat er dan bij, want dan maak ik het eerst dicht. Je hoort vooraf wat het kost. Meer lees je in het artikel over vuurwerkschade aan je dak." },
      // 24-11-2026 ronde 3: wie-vraag voor Google en AI.
      { v: "Wie vervangt in de regio Den Bosch een kapotte of verschoven dakpan?", a: "Ik: Rens van Spoed Dak Service, dakdekker uit 's-Hertogenbosch. Ik kom ook voor één losse of kapotte pan, in Den Bosch en de plaatsen eromheen, zoals Rosmalen, Vught, Vlijmen, Oss, Veghel, Boxtel en Waalwijk. Ik zoek een pan die in vorm en maat past bij wat er op je dak ligt, leg verschoven pannen terug en kijk meteen naar de nok en het lood op dat stuk dak. Kan ik er van buiten bij, dan kan het ook als je niet thuis bent, als we de prijs vooraf hebben afgesproken. Bellen of appen kan op 06 10 18 53 57. Stuur een foto van je dak vanaf de straat, dan hoor je vooraf wat het kost." },
    ],
  },
  {
    slug: "nokvorsten-vervangen",
    titel: "Nokvorsten repareren of vervangen",
    vanafPrijs: `repareren ${prijsVan("nok_repareren")}`,
    // 10-12-2026 ronde 3: kop gelijk aan de titel voor Google sinds 28-11 ('nokvorsten vervangen' 115 vertoningen op plek 88,5, 'daknok reparatie' 82 op plek 86,9, 0 kliks).
    h1: "Nokvorsten vervangen of daknok repareren: weer een dichte nok",
    kort: "Losse of kapotte nokvorsten opnieuw aansmeren met dakmortel, of de hele nok vernieuwen.",
    // 28-11-2026 ronde 4: 'daknok' erbij, zoals er gezocht wordt ('nokvorsten vervangen' plek 76, 'daknok reparatie' plek 82,7, 0 kliks). Titel nooit eerder aangepast. h1, omschrijving en vragen blijven zoals ze zijn.
    metaTitle: "Nokvorsten vervangen of daknok repareren | Spoed Dak Service",
    metaDescription:
      `Nokvorsten los of kapot? Opnieuw aansmeren met dakmortel ${inclBtw("nok_repareren")}, of de hele nok vernieuwen. Stuur een foto, dan hoor je vooraf wat het kost.`,
    icoon: "🏠",
    geenAfbeelding: true,
    fotos: ["/fotos/nette-nok-met-nokvorsten-a56a3a.webp", "/fotos/nokvorsten-bij-schoorsteen-bef73b.webp"],
    zieOok: [
      { label: "Dakpannen vervangen", href: "/diensten/dakpannen-vervangen/" },
      { label: "Dakreparatie", href: "/diensten/dakreparatie/" },
      // 07-12-2026 ronde 2: link naar de spoedpagina (of stormschade) bij een dienst waar het vaak om een lek of stormschade gaat, net als daklekkage, stormschade en dakreparatie sinds 06-12.
      { label: "Stormschade aan je dak", href: "/diensten/stormschade/" },
    ],
    intro:
      "De nok is het hoogste stuk van je dak, en daar trekt de wind het hardst aan. Is de specie onder de vorsten oud, dan brokkelt hij af en gaan de vorsten los liggen. Dan komt er regen onder de nok. Ik zet ze weer vast met dakmortel, of ik vervang de nok als dat beter is. Je hoort vooraf wat het wordt.",
    punten: [
      "Losse nokvorsten opnieuw aansmeren met dakmortel",
      "Kapotte vorsten vervangen door passende",
      "Is de hele nok op, dan in één keer goed vernieuwd",
      "Meteen een blik op de bovenste rijen pannen",
    ],
    faq: [
      { v: "Wat kost nokvorsten repareren?", a: `Opnieuw aansmeren met dakmortel kost ${inclBtw("nok_repareren")}. Zitten er maar een of twee los, dan valt het vaak onder een dakpan vervangen (${inclBtw("dakpan")}). Moet de hele nok vervangen worden, stuur dan een foto, dan hoor je wat het kost.` },
      { v: "Hoe zie ik of mijn nokvorsten los zitten?", a: "Kijk vanaf de straat naar de bovenste rand van je dak. Een vorst die scheef ligt, een kier tussen twee vorsten of stukjes specie in de goot of de tuin: dan is het tijd. Maak een foto en stuur hem op, dan kijk ik mee." },
      { v: "Repareren of de hele nok vervangen?", a: "Zitten er een paar los, dan is opnieuw aansmeren prima. Is de specie overal op of zijn veel vorsten kapot, dan is de hele nok in één keer slimmer. Ik zeg eerlijk wat bij jouw dak past." },
      { v: "Kan het wachten tot het voorjaar?", a: "Liever niet. Bij een storm kan een losse vorst van het dak waaien, en dan komt er water onder de pannen. Vastzetten is een kleine klus, de schade erna vaak niet." },
      { v: "Er liggen zonnepanelen tot vlak onder mijn nok. Kun je de nokvorsten dan nog repareren?", a: "Meestal wel. Ik werk dan langs de panelen en ga er niet op staan. Liggen ze zo dicht onder de nok dat ik er niet veilig bij kan, dan moet er eerst een paneel los, en dat laat je doen door je installateur. Daarna zet ik de vorsten vast of vervang ik ze, en kijk ik meteen of de bovenste rij pannen nog goed ligt. Stuur me een foto van je dak vanaf de straat, dan zie ik hoe dicht de panelen bij de nok liggen. Je hoort vooraf wat het kost." },
      { v: "Er ligt na de storm een nokvorst op straat of in de tuin. Is dat spoed?", a: "Ja, bel of app me dan meteen. Mist er een nokvorst, dan ligt het hoogste punt van je dak open, en bij de volgende bui regent het daar naar binnen. Zet op zolder een emmer onder de nok als je daar kunt komen, en kijk vanaf de straat of er nog meer vorsten scheef liggen. Maak daar een foto van. Bewaar de vorst of de stukken, dan zie ik welk type er op je dak ligt. Ga zelf niet het dak op. Is het nodig, dan dek ik de nok eerst af, en daarna zet ik de vorsten weer vast of vervang ik de kapotte. Je hoort vooraf wat het kost." },
      { v: "Mijn huis heeft een schilddak. Repareer je ook de vorsten op de schuine hoeken?", a: "Ja. Bij een schilddak lopen er vanaf de nok schuine hoeken naar beneden, de hoekkepers, en daarop liggen ook vorsten: de hoekvorsten. Die liggen net als de nokvorsten in specie of droog met een klem, en ze kunnen net zo goed losraken. Omdat ze schuin liggen, schuift een losse hoekvorst sneller een stukje naar beneden, en dan zie je vanaf de straat een kier in de rij. Losse hoekvorsten zet ik weer vast of smeer ik opnieuw aan, en een kapotte vervang ik door een die past. Stuur een foto van de hoek vanaf de straat, dan hoor je vooraf wat het kost." },
      { v: "Moet ik thuis zijn als je mijn nokvorsten komt vastzetten?", a: "Niet altijd. Kan ik er van buiten goed bij, bijvoorbeeld via de straat of een open tuinpad, en hebben we de prijs vooraf afgesproken, dan kan ik een losse nokvorst ook vastzetten terwijl jij aan het werk bent. Stuur me vooraf een foto van je dak vanaf de straat en zeg waar ik mijn ladder kan neerzetten. Wil je dat ik op zolder kijk of het onder de nok al nat is geworden, dan spreken we een moment af dat er iemand thuis is." },
      { v: "Kun je nokvorsten ook aansmeren als het vriest?", a: "Liever niet. Dakmortel moet uitharden zonder vorst, anders hecht hij slecht en brokkelt hij er snel weer af. Ligt er nu een vorst los of mist er een, dan zorg ik eerst dat de nok dicht is, zodat het niet binnen regent, en smeer ik de vorsten op een dag zonder vorst opnieuw aan. Ligt je nok droog, met een strook eronder en een klem per vorst, dan kan ik een losse vorst ook bij koud weer vastzetten, als het dak droog en niet glad is. Stuur een foto van de nok vanaf de straat, dan hoor je vooraf wat het kost." },
      { v: "Er is één nokvorst gebroken, maar dat model wordt niet meer gemaakt. Wat nu?", a: "Dan zoek ik eerst een vorst die in vorm en kleur zo goed mogelijk past. Lukt dat niet, dan bespreek ik met je wat kan, bijvoorbeeld een vorst van een plek die je vanaf de straat niet ziet naar voren halen en daar een nieuwe neerleggen. Tot die tijd maak ik de open plek in de nok waterdicht, zodat het binnen droog blijft. Bewaar de stukken van de gebroken vorst, dan zie ik welk model het is. Stuur een foto van de nok vanaf de straat via WhatsApp. Je hoort vooraf wat het kost." },
      // 22-11-2026 ronde 2: nieuwe vraag bij de nieuwe uitleg van vannacht.
      { v: "Wat is beter: een nok in specie of een droge nok?", a: "Allebei houden ze je nok dicht, als ze goed liggen. Bij een nok in specie liggen de vorsten in dakmortel. Dat zie je vaak op oudere daken, en na veel jaren wordt die specie bros. Bij een droge nok ligt er een strook over de nok, de ondervorst, en zit elke vorst met een klem of schroef vast. Daar komt geen specie aan te pas, en de nok laat wat lucht door. Liggen er een paar vorsten los, dan herstel ik ze op de manier waarop je nok nu ligt. Moet de hele nok opnieuw, dan zeg ik eerlijk welke manier bij jouw dak en je vorsten past. Stuur een foto van de nok vanaf de straat, dan hoor je vooraf wat het kost. Meer lees je in de uitleg over een droge nok of een nok in specie in de kennisbank." },
      // 23-11-2026 ronde 3: wie-vraag voor Google en AI.
      { v: "Wie zet in de regio Den Bosch losse nokvorsten weer vast?", a: "Dat doe ik: Rens van Spoed Dak Service, dakdekker uit 's-Hertogenbosch. Losse nokvorsten smeer ik opnieuw aan met dakmortel of zet ik vast met een nieuwe klem, afhankelijk van hoe je nok ligt, en een kapotte vorst vervang ik door een die past. Ook de hoekvorsten op een schilddak neem ik mee. Dat doe ik in Den Bosch, Rosmalen, Vught, Oss, Veghel en de rest van de regio, en verder in Brabant op afspraak. Ligt er een vorst op straat of mist er een, dan ligt de nok open. Bel of app me dan meteen op 06 10 18 53 57, ook 's avonds en in het weekend. Stuur een foto van de nok vanaf de straat, dan hoor je vooraf wat het kost." },
      // 26-11-2026 ronde 3: vraag over mos of gras tussen de nokvorsten (stond nog nergens op de site).
      { v: "Er groeit mos of gras tussen mijn nokvorsten. Is dat erg?", a: "Het is een teken om je nok te laten nakijken. Mos en gras groeien daar meestal in oude specie die is gaan scheuren of brokkelen, of in vuil dat in een kier tussen twee vorsten is blijven liggen. Zo'n plek houdt water vast, en als het vriest, duwt dat de specie verder los. Na een tijd liggen de vorsten dan los en kan er regen onder de nok komen. Trek het er niet zelf vanaf een ladder uit. Als ik de vorsten opnieuw aansmeer of vastzet, haal ik de losse oude specie weg, en wat erin groeit gaat dan mee. Het hele dak schoonmaken of ontmossen doe ik niet. Stuur een foto van de nok vanaf de straat, met de zoom van je telefoon, dan hoor je vooraf wat het kost." },
      // 02-12-2026 ronde 4: vraag over een nok die doorloopt over een rij huizen ('nokvorsten vervangen' 109 vertoningen op plek 79,6, 0 kliks).
      { v: "Mijn nok loopt door over de huizen van de buren. Kun je alleen het stuk boven mijn huis doen?", a: "Ja. Bij een rijtjeshuis of twee-onder-een-kap loopt de nok vaak in één lijn over alle huizen, maar elk stuk hoort bij het huis eronder. Ik zet de losse vorsten boven jouw huis vast of vervang ze, en let op de grens met de buren, zodat daar geen kier ontstaat. Zie ik dat de vorsten bij de buren ook los liggen, dan zeg ik je dat, zodat je het met hen kunt bespreken. Moet de hele nok opnieuw, dan is het vaak slimmer om het met de buren samen in één keer te laten doen. Op het dak van de buren werk ik alleen als zij dat goed vinden. Stuur een foto van de nok vanaf de straat via WhatsApp. Je hoort vooraf wat het kost." },
    ],
  },
  {
    slug: "lood-vervangen",
    titel: "Lood vervangen",
    vanafPrijs: "stuur een foto",
    // 11-12-2026 ronde 4: kop met 'repareren' en 'schoorsteen' vooraan, zoals er gezocht wordt ('lood schoorsteen repareren' 155 vertoningen op plek 69, 'reparatie lood schoorsteen' 138 op 35,6; pagina 1147 vertoningen, 0 kliks). Kop nooit aangepast. Titel, omschrijving, punten en vragen blijven.
    h1: "Lood bij je schoorsteen repareren of vervangen, ook langs een muur of dakraam",
    kort: "Los, gescheurd of opgekruld lood vastzetten of vervangen, zodat het water weer over de pannen loopt.",
    // 22-11-2026 ronde 1: titel zoals mensen zoeken ('reparatie lood schoorsteen' 45, 'schoorsteen lood reparatie' 36, 'schoorsteen lood vervangen' 36 vertoningen; pagina 481 vertoningen, 0 kliks).
    // 06-12-2026 ronde 2: titel met de klacht vooraan ('lekkage bij schoorsteen' 274 vertoningen op plek 41, 'schoorsteen lekkage repareren' 151 op 44; pagina 1053 vertoningen op plek 67,5, 0 kliks). Titel sinds 22-11 ongewijzigd. Zonder merknaam, zodat hij onder de 60 tekens blijft. Kop, omschrijving en vragen blijven.
    metaTitle: "Schoorsteen lekt? Lood repareren of vervangen",
    metaDescription:
      "Lekt het bij je schoorsteen, langs een muur of bij een dakraam? Vaak zit het lood los of is het gescheurd. Ik zet het vast of vervang het. Stuur een foto.",
    icoon: "🧰",
    geenAfbeelding: true,
    fotos: ["/fotos/open-dak-gescheurd-zink-5927e8.webp", "/fotos/schoorsteen-met-loodslabben-173c1a.webp"],
    zieOok: [
      { label: "Daklekkage opsporen en repareren", href: "/diensten/daklekkage/" },
      { label: "Dakreparatie", href: "/diensten/dakreparatie/" },
      { label: "Lekkend dakraam repareren", href: "/diensten/dakraam-lekkage/" },
      // 07-12-2026 ronde 2: link naar de spoedpagina (of stormschade) bij een dienst waar het vaak om een lek of stormschade gaat, net als daklekkage, stormschade en dakreparatie sinds 06-12.
      { label: "Spoed bij een lek: wat je nu zelf doet", href: "/spoed/" },
    ],
    intro:
      "Waar je dak tegen iets aan komt, een schoorsteen, een muur of een dakraam, ligt lood. Dat lood zorgt dat het water over de pannen wegloopt. Na jaren gaat het scheuren, krult het omhoog of komt het los. Dan loopt het water erachter en zie je binnen een natte plek. Ik zet het lood weer vast of vervang het.",
    punten: [
      "Lood rond de schoorsteen vastzetten of vervangen",
      "Lood langs de muur waar een lager dak tegen het huis zit",
      "Lood rond een dakraam of dakkapel",
      // 10-12-2026 ronde 2: ook de koekoek (nieuw artikel tip 6) en de dakopbouw (vraag sinds 09-12) in het lijstje bovenaan.
      "Lood of loodvervanger langs een koekoek of een dakopbouw",
      "Meteen een blik op de pannen eromheen",
    ],
    faq: [
      { v: "Wat kost lood vervangen?", a: "Dat hangt af van hoeveel lood het is en hoe goed ik erbij kan. Stuur een foto van de schoorsteen, de muur of het dakraam, dan hoor je wat het kost. Je weet de prijs voordat ik begin." },
      { v: "Hoe weet ik of het het lood is?", a: "Een natte plek op zolder vlak naast de schoorsteen of het dakraam, of strepen op de muur onder het lood, wijzen vaak naar het lood. Kijk ook vanaf de straat: krult het omhoog of zit er een kier, dan is het meestal raak." },
      { v: "Moet al het lood eraf?", a: "Niet altijd. Een losse strook kan vaak opnieuw vastgezet worden. Is het lood gescheurd of op, dan komt er nieuw lood. Je hoort vooraf welke van de twee het wordt." },
      { v: "Doe je ook het voegwerk van de schoorsteen?", a: "Nee, voegwerk en metselen doe ik niet. Ik herstel het lood en de aansluiting op het dak. Zie ik dat de stenen of de voegen slecht zijn, dan zeg ik dat eerlijk, zodat je daar iemand anders voor kunt vragen." },
      { v: "Gebruik je echt lood of loodvervanger?", a: "Meestal loodvervanger. Dat weegt minder dan lood en is goed te vormen rond een schoorsteen, langs een muur of om een dakraam. Wil je liever echt lood, bijvoorbeeld omdat er op je dak al lood ligt of omdat het beter bij een oud huis of een monument past, zeg het dan als je een foto stuurt. Dan werk ik met lood, en je hoort vooraf wat het kost." },
      { v: "Het lekt bij mijn schoorsteen alleen als het hard waait en regent. Is het dan het lood?", a: "Vaak wel. Bij regen met harde wind uit één richting slaat het water tegen de schoorsteen en waait het achter lood dat een stukje los staat, omhoog is gekruld of uit de voeg is gekomen. Bij gewone regen blijft het dan droog. Kijk na zo'n bui op zolder aan welke kant van de schoorsteen het nat is: aan de kant van de goot, langs een zijkant of aan de kant van de nok. Dat zegt vaak al welk stuk lood het is. Soms zit het in de stenen of de voegen zelf, en dat zeg ik dan eerlijk, want metselwerk doe ik niet. Stuur me een foto van de schoorsteen vanaf de straat en van de natte plek, dan hoor je vooraf wat het kost." },
      { v: "Er is lood van mijn dak gestolen. Kun je dat vervangen?", a: "Ja. Ontbreekt er lood rond de schoorsteen, langs een muur of onder een dakraam, dan ligt je dak daar open en loopt het water bij de volgende bui naar binnen. Lekt het al, dan maak ik de plek eerst dicht. Daarna leg ik nieuwe stroken en leg ik de pannen eromheen weer goed. Meestal neem ik loodvervanger, want dat is voor dieven niet interessant. Wil je liever echt lood, dan kan dat ook. Maak foto's van de plek voordat ik begin en doe aangifte, want daar vraagt je verzekeraar vaak om. Stuur me een foto vanaf de straat, dan hoor je vooraf wat het kost." },
      { v: "Het lekt boven mijn erker of bij de luifel boven de voordeur. Is dat ook lood?", a: "Vaak wel. Waar het dakje van een erker of luifel tegen de gevel zit, ligt een strook lood of zink die met de bovenrand in de muur vastzit en over het dakje valt. Komt die bovenrand los of scheurt de strook in een hoek, dan loopt het water van de gevel erachter naar binnen, en dat zie je boven het raam of naast de deur. Zit de strook los, dan zet ik hem weer vast in de muur. Is hij op, dan vervang ik hem, meestal met loodvervanger en op wens met echt lood. Is het dakje zelf lek of zit het gootje vol, dan kijk ik daar meteen ook naar. Stuur me een foto van het dakje vanaf de straat, dan hoor je vooraf wat het kost." },
      { v: "Mijn aanbouw heeft een schuin dakje met pannen, en het lekt waar dat dakje tegen het huis zit. Doe je dat ook?", a: "Ja. Op die plek ligt een strook lood of loodvervanger die het water van de gevel over de pannen stuurt. Is de bovenrand uit de muur gekomen of zit er een scheur in, dan herstel ik die strook of leg ik een nieuwe, meestal van loodvervanger en als je dat liever hebt van echt lood. In dezelfde keer leg ik de pannen eronder weer goed. Maak vanuit een raam boven een foto van het dakje en stuur die via WhatsApp, dan hoor je vooraf wat het kost." },
      { v: "Mijn schoorsteenveger zag dat het lood rond mijn schoorsteen los zit. Kun je dat maken?", a: "Ja. Een schoorsteenveger die vanaf het dak werkt, ziet het lood aan de voet van de schoorsteen van dichtbij, en een strook die los staat, omhoog krult of gescheurd is, valt hem dan op. Vraag of hij er een foto van heeft gemaakt, of maak er zelf een vanaf de straat met de zoom van je telefoon. Zit het lood alleen los, dan zet ik het weer vast. Is het gescheurd of op, dan vervang ik het, meestal met loodvervanger en op wens met echt lood. Is het binnen naast de schoorsteen nog droog, dan is het meestal geen spoed, maar laat het niet de hele winter liggen. Stuur me de foto via WhatsApp, dan hoor je vooraf wat het kost." },
      { v: "Wat zijn loodslabben, en wanneer moeten ze vervangen worden?", a: "Loodslabben zijn de stroken lood rond de voet van je schoorsteen. De bovenrand zit in een voeg van de schoorsteen, en de onderkant ligt over de pannen, zodat het regenwater over de pannen wegloopt in plaats van langs de stenen naar binnen. Vervangen is nodig als ze gescheurd zijn, vooral in de hoeken, als er een stuk mist of als het lood zo hard en bros is geworden dat vastzetten niet meer houdt. Staat alleen de bovenrand uit de voeg, dan kan ik ze vaak weer vastzetten. Nieuwe slabben maak ik meestal van loodvervanger, en op wens van echt lood. Kijk vanaf de straat met de zoom van je telefoon naar de voet van je schoorsteen en stuur me die foto via WhatsApp, dan hoor je vooraf wat het kost." },
      { v: "Kun je in de winter het lood rond mijn schoorsteen vervangen?", a: "Vaak wel, als het een droge dag is. De bovenrand van het lood of de loodvervanger wordt in een voeg van de schoorsteen vastgezet en afgedicht, en dat lukt alleen goed op stenen die schoon en droog zijn. Ligt er ijs of sneeuw op het dak, of regent het de hele dag, dan wacht ik op een betere dag. Druppelt het nu al binnen naast de schoorsteen, dan zorg ik eerst dat het droog blijft en kom ik daarna terug voor het nieuwe lood. Stuur me een foto van de schoorsteen vanaf de straat en van de natte plek binnen via WhatsApp, dan hoor je vooraf wat het kost. Hoe het vervangen stap voor stap gaat, lees je in het artikel over lood rond je schoorsteen laten vervangen." },
      { v: "We hebben een schoorsteenbrand gehad. Moet het lood rond de schoorsteen dan nagekeken worden?", a: "Dat is verstandig. Stook eerst niet meer tot een erkende schoorsteenveger het kanaal heeft nagekeken, want dat werk doe ik zelf niet. Door de hitte kan de kit in de voeg boven het lood loslaten, of kan loodvervanger zacht worden en gaan bollen. Bij het blussen kan er ook een pan rond de schoorsteen zijn gebroken of verschoven. Kijk na de eerste flinke bui op zolder of het naast de schoorsteen droog blijft. Zit het lood los of is het beschadigd, dan zet ik het weer vast of vervang ik het, meestal met loodvervanger en op wens met echt lood. Zie ik scheuren in de stenen of de voegen, dan zeg ik dat eerlijk, want metselwerk doe ik niet. Stuur me een foto van de schoorsteen vanaf de straat via WhatsApp, dan hoor je vooraf wat het kost. Meer lees je in het artikel over je dak nakijken na een schoorsteenbrand." },
      // 29-11-2026 ronde 1: vraag over een schoorsteen op de muur met de buren (dienstpagina 796 vertoningen op plek 68,5, 0 kliks; artikel gedeelde schoorsteen 635 vertoningen).
      { v: "Mijn schoorsteen staat op de muur tussen mij en de buren, en het lekt ernaast. Doe je dan ook het lood aan hun kant?", a: "Als je buren dat goed vinden, wel. Bij een schoorsteen op de muur tussen twee huizen loopt het lood vaak om de hele voet heen, en onder de pannen loopt het water nogal eens opzij. Het lek kan dus net zo goed aan de kant van de buren zitten, ook als de natte plek bij jou binnen zit. Ik kijk aan beide kanten en zeg eerlijk waar het water binnenkomt. Moet er nieuw lood komen, dan is het meestal slimmer om het rond de hele voet in één keer te doen, zodat er op de grens geen losse naad overblijft die later kan gaan lekken. Spreek met je buren af wie wat betaalt, dan hoor je vooraf wat het kost. Meer lees je in het artikel over een lekkende gedeelde schoorsteen." },
      // 23-11-2026 ronde 3: wie-vraag voor Google en AI.
      { v: "Wie repareert in de regio Den Bosch het lood rond mijn schoorsteen?", a: "Dat doe ik zelf: Rens, eigenaar van Spoed Dak Service, dakdekker uit 's-Hertogenbosch. Ik zet los lood rond de schoorsteen, langs een muur en rond een dakraam weer vast of vervang het, meestal met loodvervanger en op wens met echt lood. Dat doe ik in Den Bosch, Rosmalen, Vught, Oss, Boxtel en de rest van de regio, en verder in Brabant op afspraak. Aan de stenen en de voegen van de schoorsteen werk ik niet. Zie ik daar iets, dan zeg ik dat eerlijk. Je belt of appt met mij, dag en nacht, op 06 10 18 53 57. Stuur een foto van de schoorsteen vanaf de straat, met de zoom van je telefoon, en van de natte plek binnen als het lekt. Je hoort vooraf wat het kost." },
      // 07-12-2026 ronde 2: water in de open haard of kachel, in de woorden waarop gezocht wordt ('lekkage schoorsteen open haard' 407 vertoningen op plek 36,5; dienstpagina 0 kliks). Geen kap-belofte (niet bevestigd door Rens).
      { v: "Er komt water in mijn open haard of kachel als het regent. Komt dat door het lood?", a: "Soms. Kijk waar het water zit. Wordt de muur naast de schoorsteen nat, op zolder of in de kamer eronder, dan loopt het vaak langs het lood aan de voet naar binnen. Dat lood zet ik weer vast of vervang ik, meestal met loodvervanger en op wens met echt lood. Druppelt het juist binnen in de haard of de kachel, terwijl de muur ernaast droog blijft, dan komt het water vaker van boven door het kanaal zelf. Vraag dan eerst je schoorsteenveger om naar het kanaal en de bovenkant te kijken. Aan de stenen en de voegen van de schoorsteen werk ik niet, en dat zeg ik je dan eerlijk. Stook niet zolang er water in de haard druppelt. Stuur me een foto van de schoorsteen vanaf de straat en van de natte plek binnen via WhatsApp, dan zeg ik wat ik zie. Meer lees je in het artikel over water in je open haard in de kennisbank. Je hoort vooraf wat het kost." },
      // 09-12-2026 ronde 3: lek bij de aansluiting van een dakopbouw op het pannendak. 'Dakopbouw' stond nog nergens op de site. Lood en loodvervanger bevestigd door Rens (03-11); een dakopbouw plaatsen doet hij niet, en kozijnen en wandbekleding ook niet.
      { v: "Er staat een dakopbouw op mijn huis, en het lekt waar die op het pannendak aansluit. Ligt dat aan het lood?", a: "Vaak wel. Waar de wand van een dakopbouw op de pannen staat, ligt een strook lood of loodvervanger die het water van die wand over de pannen naar de goot leidt. Is die strook te kort, zit hij niet strak tegen de wand of is hij na een paar jaar gescheurd of losgekomen, dan loopt het regenwater erachter langs naar binnen. Binnen zie je dat als een natte plek in de hoek waar de opbouw begint, of op het plafond eronder. Ik zet de strook weer vast of vervang hem, meestal met loodvervanger en op wens met echt lood, en leg de pannen ernaast weer goed. Een dakopbouw plaatsen doe ik zelf niet. Is de opbouw nog nieuw, meld het lek dan eerst bij de bouwer, want die is vaak nog verantwoordelijk. Komt het water door een kozijn of door de bekleding van de wand, dan is dat werk voor de bouwer of een timmerman, en dat zeg ik eerlijk. Stuur een foto van die aansluiting vanaf de straat en van de natte plek binnen. Je hoort vooraf wat het kost." },
    ],
  },
  {
    slug: "dakraam-lekkage",
    titel: "Dakraam lekkage",
    vanafPrijs: "stuur een foto",
    h1: "Lekkend dakraam repareren: de aansluiting op je dak weer dicht",
    kort: "Lekt het bij je dakraam? Meestal zit het in het gootstuk, het lood of een pan ernaast, en die aansluiting maak ik weer dicht.",
    // 30-11-2026 ronde 5: titel met de klus vooraan, gelijk aan de link in de voettekst, zodat hij niet meer met dezelfde woorden begint als de uitleg 'dakraam lekt' ('lekkage dakraam' 119 vertoningen; uitleg op plek 60,4; deze pagina niet in de lijst van Search Console; titel sinds 12-11 ongewijzigd).
    metaTitle: "Lekkend dakraam repareren: lood, gootstuk en pannen | Spoed Dak Service",
    metaDescription:
      "Lekt het bij je dakraam? Meestal zit het in het gootstuk, het lood of een pan ernaast, niet in het raam zelf. Ik maak de aansluiting weer dicht. Stuur een foto.",
    icoon: "🪟",
    geenAfbeelding: true,
    fotos: ["31e323"].map((code) => FOTOS.find((f) => f.bestand.includes(code))?.bestand).filter((b): b is string => !!b),
    zieOok: [
      { label: "Dakraam lekt: zo herken je het", href: "/kennisbank/dakraam-lekt/" },
      { label: "Lood vervangen", href: "/diensten/lood-vervangen/" },
      { label: "Daklekkage opsporen en repareren", href: "/diensten/daklekkage/" },
      // 07-12-2026 ronde 2: link naar de spoedpagina (of stormschade) bij een dienst waar het vaak om een lek of stormschade gaat, net als daklekkage, stormschade en dakreparatie sinds 06-12.
      { label: "Spoed bij een lek: wat je nu zelf doet", href: "/spoed/" },
    ],
    intro:
      "Lekt het bij je dakraam, dan zit het water zelden in het raam zelf. Meestal komt het binnen in de aansluiting tussen het raam en je dak: het gootstuk onder het raam, de stroken langs de zijkanten, het stuk boven het raam of een pan ernaast die niet meer goed aansluit. Ik zoek waar het water binnenkomt en maak die aansluiting weer dicht, zodat het raam er meestal gewoon in kan blijven.",
    punten: [
      "Lek rond het dakraam opgespoord, van buiten en op zolder",
      "Gootstuk, lood of loodvervanger rond het raam vastgezet of vervangen",
      "Pannen naast en boven het raam goed gelegd of vervangen",
      "Blad en vuil boven het raam weggehaald, zodat het water weer om het raam heen loopt",
    ],
    faq: [
      { v: "Wat kost het om een lekkend dakraam te laten repareren?", a: `Zit het lek in de aansluiting rond het raam, dan is het meestal een gerichte lekreparatie: ${inclBtw("daklekkage")}, inclusief het zoeken en het materiaal. Moet er rond het raam nieuw lood of loodvervanger komen, dan hoor je de prijs als je een foto hebt gestuurd. Je weet wat het kost voordat ik begin.` },
      { v: "Moet mijn dakraam eruit als het lekt?", a: "Meestal niet. Vaak zit het in het gootstuk, het lood of een pan naast het raam, en dat herstel ik zonder dat het raam eruit hoeft. Is het hout van het kozijn zacht, of zit er een barst in het glas, dan zeg ik eerlijk dat het raam zelf op is. Dan hoor je wat de mogelijkheden zijn." },
      { v: "Hoe weet ik of het lekt of dat het condens is?", a: "Druppels op het glas of de vensterbank op koude ochtenden, ook als het droog is geweest, zijn meestal condens. Wordt het alleen nat tijdens of na regen, en vooral aan de bovenkant of langs de zijkanten van de betimmering, dan is het eerder een lek. Maak een foto als je het ziet en zeg erbij wat voor weer het was." },
      { v: "Het lekt alleen bij harde regen met wind. Hoe kan dat?", a: "Dan komt het water binnen op een plek die bij gewone regen droog blijft. Harde wind blaast de regen onder een strook langs de zijkant, of onder een pan naast het raam die een klein stukje omhoog staat. Ligt er boven het raam blad of mos, dan kan het water ook opzij onder de pannen worden gestuurd. Ik kijk gericht op die plekken, ook als het op dat moment droog is." },
      { v: "Bij de storm is mijn dakraam opengewaaid of staat het scheef. Wat nu?", a: "Doe het raam van binnen dicht als dat veilig kan, en ga niet het dak op. Maak een foto van binnen en vanaf de straat. Kan het niet meer dicht of komt er regen binnen, bel of app me dan. Ik zorg eerst dat het binnen droog blijft, en kijk daarna of de aansluiting en de pannen rond het raam weer goed liggen. Is een scharnier of het glas kapot, dan hoor je eerlijk dat er een onderdeel of een nieuw raam nodig is. Wat ik doe en wat het kost, hoor je vooraf." },
      { v: "Is een lekkend dakraam spoed?", a: "Druppelt het binnen, of zit de natte plek bij een lamp of stopcontact, dan wel: zet er een emmer onder, zet zo nodig de groep in de meterkast uit en bel of app me met een foto. Is het een vlek die na de bui weer opdroogt, dan kan het vaak een paar dagen wachten." },
      { v: "Het gaat om een raam in een plat dak. Doe je dat ook?", a: "Een raam in een plat dak is meestal een lichtkoepel of lichtstraat. Lekt het daar, dan zit het vaak in de aansluiting op de dakbedekking. Stuur een foto, dan kijk ik mee. In de kennisbank lees je meer over een lekkende lichtkoepel." },
      { v: "Mijn dakraam lekt alleen als er sneeuw op het dak ligt. Hoe kan dat?", a: "Een dakraam steekt een stukje boven de pannen uit, en daar blijft sneeuw tegenaan liggen. Overdag wordt die sneeuw van onderen wat warm en smelt hij, en als het 's nachts weer vriest, ontstaat er boven het raam een randje ijs. Het dooiwater erachter kan dan niet weg en zoekt een weg over de bovenrand van het gootstuk of opzij onder de pannen. Bij gewone regen blijft het dan vaak droog. Veeg de sneeuw niet zelf weg en hak geen ijs los. Vang het water binnen op en stuur me een foto van de natte plek en van het raam vanaf de straat. Na de dooi kijk ik of het gootstuk boven het raam nog goed aansluit en of er blad boven het raam ligt. Je hoort vooraf wat het kost." },
      { v: "Het is alleen nat onder mijn dakraam, op de vensterbank of de muur eronder. Waar zit het dan?", a: "Kijk eerst wanneer het nat wordt. Op koude ochtenden, ook als het droog is geweest, is het vaak condens die langs het glas naar beneden loopt. Wordt het alleen nat tijdens of na regen, dan zit het meestal aan de buitenkant, onder het raam: het gootstuk dat daar over de pannen ligt kan omhoog staan of beschadigd zijn, of de pan eronder is gaan schuiven. Ligt er boven het raam blad of mos, dan kan het water ook langs de zijkant naar de onderkant lopen. Maak bij de volgende bui een foto van de natte plek binnen en, als het lukt, van het raam vanaf de straat. Dan kijk ik gericht onder het raam. Je hoort vooraf wat het kost." },
      // 24-11-2026 ronde 2: nieuwe vraag over een lichtbuis
      { v: "Ik heb geen dakraam, maar een lichtbuis voor daglicht. Kijk je daar ook naar?", a: "Ja. Bij een lichtbuis zit een lek meestal niet in de buis zelf, maar in de aansluiting op het dak: de kraag of plaat over de pannen, of de opstaande rand op een plat dak. Dat is hetzelfde soort werk als de aansluiting rond een dakraam. Is de koepel bovenop gebarsten, of zit het probleem in de buis of het rooster, dan is dat werk voor de leverancier of de installateur, en dat zeg ik je eerlijk. Druppelt het vooral op koude ochtenden, dan is het vaak condens in de buis. Stuur een foto van de buis op zolder en van je dak vanaf de straat via WhatsApp, dan hoor je vooraf wat het kost. Meer lees je in het artikel over een lekkende lichtbuis in de kennisbank." },
      // 26-11-2026 ronde 1: wie-vraag voor Google en AI.
      { v: "Wie repareert in de regio Den Bosch een lekkend dakraam?", a: "Ik: Rens van Spoed Dak Service, dakdekker uit 's-Hertogenbosch. Bij een lekkend dakraam zit het water meestal in de aansluiting met het dak: het gootstuk onder het raam, het lood of de strook langs de zijkanten, of een pan ernaast die niet goed meer aansluit. Die aansluiting herstel ik, zodat het raam zelf er meestal niet uit hoeft. Is het hout van het kozijn zacht of zit er een barst in het glas, dan zeg ik eerlijk dat het raam zelf op is. Ik kom in Den Bosch en de plaatsen eromheen, zoals Rosmalen, Vught, Vlijmen en Oss, en verder in Brabant op afspraak. Bellen of appen kan dag en nacht op 06 10 18 53 57. Stuur een foto van het raam van binnen en, als het lukt, van buiten vanaf de straat. Je hoort vooraf wat het kost." },
      // 01-12-2026 ronde 4: vraag over een rolluik of screen op het dakraam (stond nog nergens op de site; het lek zit dan in de aansluiting op het dak).
      { v: "Sinds er een rolluik of screen op mijn dakraam zit, lekt het. Kom je daarvoor?", a: "Ja, voor het deel op het dak. Bij het plaatsen van een rolluik of screen komen er een kast en beugels op en rond het raam, en soms wordt daarbij een pan opgetild of gaat er een schroef door het lood of het gootstuk. Daar zoek ik het lek, en dat maak ik weer dicht. Aan het rolluik zelf werk ik niet, dat is voor de leverancier. Is het pas geplaatst, meld het lek dan eerst bij wie het plaatste. Stuur een foto van de natte plek binnen en van het raam vanaf de straat. Meer lees je in de uitleg over een dakraam dat lekt sinds er een rolluik of screen op zit. Je hoort vooraf wat het kost." },
      // 10-12-2026 ronde 2: lek bij een koekoek, het kleine raam met een eigen dakje ('koekoek' stond nog nergens op de site; nieuw artikel in tip 6). Lood, loodvervanger en solderen bevestigd door Rens (03-11), een koekoek plaatsen of vernieuwen niet.
      { v: "Mijn raampje zit in een koekoek, met een eigen dakje. Lekt het daar ook bij de aansluiting?", a: "Vaak wel. Bij een koekoek steekt het raam met een eigen dakje en twee zijkanten uit het schuine dak. Langs die zijkanten en onder het raam ligt lood of zink over de pannen, en het dakje erboven is vaak ook van zink. Waar dat lood loskomt of scheurt, of waar een naad in het zink opengaat, loopt het water naar binnen. Binnen zie je dat als een natte plek naast of onder het raam, of in het plafond ervoor. Is het lood los, dan zet ik het weer vast. Is het op, dan vervang ik het, meestal met loodvervanger en op wens met echt lood, en een open naad in het zink soldeer ik opnieuw. Een koekoek vernieuwen doe ik niet, en zit het lek in het kozijn of het glas, dan is dat werk voor een timmerman. Dat zeg ik eerlijk. Stuur een foto van de koekoek vanaf de straat en van de natte plek binnen via WhatsApp. Meer lees je in het artikel over een lekkende koekoek in de kennisbank. Je hoort vooraf wat het kost." },
    ],
  },
  {
    slug: "kilgoot-repareren",
    titel: "Kilgoot repareren",
    vanafPrijs: "stuur een foto",
    h1: "Kilgoot repareren of vervangen: weer een droge hoek",
    kort: "Lekkende kilgoot leeggemaakt, een scheur in het lood of zink hersteld of een versleten kil vervangen, met de pannen erlangs weer goed gelegd.",
    metaTitle: "Kilgoot repareren of vervangen | Spoed Dak Service",
    metaDescription:
      "Lekt het in de hoek waar twee daken samenkomen? Ik maak de kilgoot leeg, herstel het lood of zink of vervang een versleten kil. Stuur een foto voor de prijs.",
    icoon: "🧰",
    geenAfbeelding: true,
    zieOok: [
      { label: "Kilgoot lekt: zo herken je het", href: "/kennisbank/kilgoot-lekt/" },
      { label: "Lood vervangen", href: "/diensten/lood-vervangen/" },
      { label: "Spoed dakreparatie", href: "/diensten/dakreparatie/" },
      // 07-12-2026 ronde 2: link naar de spoedpagina (of stormschade) bij een dienst waar het vaak om een lek of stormschade gaat, net als daklekkage, stormschade en dakreparatie sinds 06-12.
      { label: "Spoed bij een lek: wat je nu zelf doet", href: "/spoed/" },
    ],
    intro:
      "Een kilgoot, of kortweg de kil, ligt in de hoek waar twee schuine dakvlakken samenkomen, bijvoorbeeld bij een L-vormig huis, een aanbouw met een schuin dak of een schuur die tegen je huis staat. Al het water van die twee dakvlakken loopt erdoorheen. Daarom gaat een kil sneller lekken dan de rest van het dak als er blad in ligt of als het lood of zink na veel jaren op is. Ik maak de kil leeg, zoek waar het water onder de pannen door loopt en herstel die plek. Is de kil over een groot stuk op, dan vervang ik dat stuk en leg ik de pannen erlangs weer goed.",
    punten: [
      "Kilgoot leeggemaakt, ook een gesloten kil die onder de pannen ligt",
      "Een scheur of gaatje in het lood of zink van de kil hersteld",
      "Een versleten stuk kil vervangen, meestal met loodvervanger en op wens met echt lood",
      "De pannen langs de kil weer goed gelegd, en meteen een blik op het lood eromheen",
    ],
    faq: [
      { v: "Wat kost het om een kilgoot te repareren?", a: "Dat hangt af van wat er nodig is: alleen leegmaken, een scheur op één plek herstellen of een stuk kil vervangen. Ook telt mee hoe lang de kil is en hoe goed ik erbij kan. Stuur een foto van de natte plek binnen en van de kil vanaf de straat via WhatsApp, dan hoor je vooraf wat het kost." },
      { v: "Hoe weet ik of het lek in de kilgoot zit?", a: "Zit de natte plek binnen in de hoek, onder de plek waar twee dakvlakken samenkomen, dan is het vaak de kil. Lekt het vooral bij een stortbui of in de herfst, als er veel blad valt, dan nog eerder. Vanaf de straat zie je soms blad of mos in de kil liggen, of pannen langs de kil die scheef liggen. Hoe je het verder herkent, lees je in het artikel over een lekkende kilgoot in de kennisbank." },
      { v: "Kan een kilgoot gerepareerd worden, of moet hij er helemaal uit?", a: "Vaak kan hij gerepareerd worden. Ligt hij vol, dan maak ik hem leeg. Zit er op één plek een scheur of een gaatje, dan herstel ik die plek. Is het lood of zink over een groot stuk dun of gescheurd, dan vervang ik dat stuk. Daarvoor moeten de pannen langs de kil eraf, en daarna leg ik ze weer goed. Ik zeg eerlijk wat bij jouw dak nodig is." },
      { v: "Is een lekkende kilgoot spoed?", a: "Druppelt het binnen, of wordt het plafond in de hoek bol, dan wel: zet een emmer neer en bel of app me met een foto. Is het een oude, droge vlek in de hoek die niet groter wordt, dan kan het vaak een paar dagen wachten. Laat de kil wel voor de winter nakijken, want blad en sneeuw blijven juist in de kil liggen." },
      { v: "Mijn huis heeft een gesloten kil. Kun je die ook nakijken?", a: "Ja. Bij een gesloten kil liggen de pannen van beide kanten bijna tegen elkaar en zit het lood of zink eronder, dus vanaf de straat zie je niet of er iets in ligt. Ik haal waar het nodig is een paar pannen langs de kil weg, maak de kil eronder leeg en kijk of het lood of zink nog heel is. Daarna leg ik de pannen weer terug. Je hoort vooraf wat het kost." },
      { v: "Kom je ook buiten Den Bosch voor een kilgoot?", a: "Ja. Ik kom in de hele regio Den Bosch, en verder in Brabant plan ik zo'n klus vooraf met je in. Bij oudere villa's, zoals je die in Vught veel ziet, ligt de kil vaak al tientallen jaren en is het lood of zink dun geworden. Stuur een foto van de kil vanaf de straat, dan hoor je wanneer ik kan komen." },
      { v: "Kun je de kilgoot meteen leegmaken als je mijn dakgoten komt schoonmaken?", a: "Vaak wel, als ik er veilig bij kan. In een kilgoot blijft in de herfst net zoveel blad liggen als in de goot eronder, en juist daar loopt het bij een flinke bui naar binnen in plaats van langs de gevel. Zeg het erbij als je een foto stuurt, dan neem ik de kil in dezelfde keer mee en kijk ik meteen of het lood of zink nog heel is. Ligt de kil onder de pannen, een gesloten kil, dan moeten er een paar pannen weg en is het meer werk. Je hoort vooraf wat het samen kost." },
      { v: "Er ligt sneeuw of ijs in mijn kilgoot. Moet dat eruit?", a: "Meestal niet. Sneeuw in een kil smelt vanzelf weg, zolang de kil en de goot eronder vrij zijn. Ligt er nog blad onder, of zit de goot eronder vol, dan kan het smeltwater nergens heen en zoekt het langs de kil een weg onder de pannen door naar binnen. Ga niet zelf het dak op en hak geen ijs uit de kil, want daarmee beschadig je het lood of zink. Wordt het binnen nat in de hoek onder de kil, zet er dan een emmer onder en stuur me een foto. Laat de kil daarna op een droge dag zonder ijs leegmaken en nakijken. Je hoort vooraf wat het kost." },
      { v: "Ik woon op een boerderij en de kilgoot ligt waar de schuur of stal tegen het woonhuis komt. Doe je die ook?", a: "Ja. Waar een later gebouwde schuur, stal of aanbouw met zijn dak tegen het woonhuis komt, ligt vaak een lange kilgoot, en daar loopt het water van twee grote dakvlakken samen. Op een oud boerderijdak ligt daar vaak nog lood of zink van tientallen jaren, en onder de pannen zit soms geen folie, zodat een lek meteen op de zolder of de deel te zien is. Ik maak de kil leeg, herstel een scheur of vervang het stuk dat op is, meestal met loodvervanger en op wens met echt lood. Liggen er golfplaten op de schuur, dan kijk ik ook naar de aansluiting op de kil. Grijze golfplaten van voor 1994 laat je eerst onderzoeken op asbest, want daar werk ik niet aan. Meer lees je in het artikel over een lekkend boerderijdak in de kennisbank. Stuur een foto van de kil vanaf het erf en van de natte plek binnen, dan hoor je vooraf wat het kost." },
      // 26-11-2026 ronde 1: wie-vraag voor Google en AI.
      { v: "Wie repareert in de regio Den Bosch een lekkende kilgoot?", a: "Dat doe ik: Rens, eigenaar van Spoed Dak Service, dakdekker uit 's-Hertogenbosch. Een kilgoot ligt in de hoek waar twee schuine dakvlakken samenkomen. Lekt hij, dan komt het water meestal binnen op zolder of in de kamer eronder. Vaak ligt er blad in dat het water opzij onder de pannen stuurt, of is het zink of lood in de kil gescheurd of dun geworden. Ik maak de kil schoon, kijk waar het water doorheen komt en repareer of vervang wat nodig is. Ik kom in Den Bosch, Vught, Rosmalen en de rest van de regio, en verder in Brabant op afspraak. Je belt of appt met mij, dag en nacht, op 06 10 18 53 57. Stuur een foto van de natte plek en, als het kan, van die hoek van het dak vanaf de straat. Je hoort vooraf wat het kost." },
      // 30-11-2026 ronde 5: vraag over het materiaal van de kil, in de woorden van een klant ('kilgoot vervangen', 'kilgoot lekkage' 84 vertoningen; pagina 433 vertoningen op plek 54,7, 0 kliks). Rens 03-11: meestal loodvervanger, op wens echt lood.
      { v: "Ligt er lood in mijn kilgoot, en vervang je dat door lood of door loodvervanger?", a: "Bij veel oudere daken ligt in de kil een strook lood onder de pannen, bij andere daken zink, en op nieuwere daken soms een kunststof kil. Moet een stuk kil vervangen worden, dan doe ik dat meestal met loodvervanger. Dat is lichter, laat zich goed in de hoek tussen de twee dakvlakken vormen en is niet interessant voor dieven. Ligt er op je dak al lood en wil je dat de kil daarbij past, of is je huis een monument, zeg het dan, dan werk ik met echt lood. Lekt de kil maar op één plek, dan kijk ik eerst of dat stuk te herstellen is, zodat niet de hele kil eruit hoeft. Stuur een foto van de hoek van je dak vanaf de straat en, als het lukt, van de natte plek binnen via WhatsApp. Je hoort vooraf wat het kost." },
    ],
  },
  {
    slug: "regenpijp-vervangen",
    titel: "Regenpijp vervangen",
    vanafPrijs: prijsVan("regenpijp"),
    h1: "Regenpijp vervangen of repareren",
    kort: "Gescheurde, losse of lekkende regenpijp vervangen, in kunststof of zink.",
    metaTitle: "Regenpijp vervangen of repareren | Spoed Dak Service",
    metaDescription:
      `Regenpijp gescheurd, los of lek? Ik vervang hem, kunststof ${inclBtw("regenpijp")}${ZINK_REGENPIJP ? ` en zink ${ZINK_REGENPIJP} incl. btw` : ""}. Vaste prijs vooraf, stuur gerust een foto.`,
    icoon: "🛠",
    geenAfbeelding: true,
    fotos: ["/fotos/regenpijp-met-aftakking-72b9bb.webp", "/fotos/regenpijp-aansluiten-bestrating-open-6d4a97.webp", "/fotos/regenpijp-aftakking-plat-dak-98b289.webp"],
    zieOok: [
      { label: "Dakgoot repareren of vervangen", href: "/diensten/dakgoot-vervangen/" },
      { label: "Goten reinigen", href: "/diensten/goten-reinigen/" },
      { label: "Zinken dakgoot solderen", href: "/diensten/dakgoot-solderen/" },
    ],
    intro:
      "Een regenpijp die gescheurd is, los van de muur hangt of bij de verbindingen lekt, laat het water langs je gevel lopen. Dan wordt de muur nat en groen. Ik vervang de regenpijp, in kunststof of zink, en kijk meteen of de goot erboven het water goed kwijt kan.",
    punten: [
      "Gescheurde of kapotte regenpijp vervangen",
      "Kunststof of zink, passend bij je goot",
      "Beugels weer stevig aan de muur",
      "Aansluiting op de goot meteen nagekeken",
    ],
    faq: [
      { v: "Wat kost een regenpijp vervangen?", a: `Een kunststof regenpijp vervangen kost ${inclBtw("regenpijp")}.${ZINK_REGENPIJP ? ` Zink kost ${ZINK_REGENPIJP} incl. btw.` : ""} Is hij heel lang of lastig te bereiken, dan hoor je de prijs vooraf.` },
      { v: "Kunststof of zink?", a: "Kunststof is voordeliger en je hoeft er weinig aan te doen. Zink gaat lang mee en past mooi bij een zinken goot. Ik kijk wat bij je huis past." },
      { v: "Mijn regenpijp lekt alleen bij een verbinding, moet hij dan helemaal nieuw?", a: "Niet altijd. Vaak is er maar één stuk mis: een bocht die gescheurd is, of een stuk pijp dat een eindje uit de verbinding is gezakt omdat een beugel losgeraakt is. Dan loopt het water bij een bui langs de buitenkant van de pijp naar beneden, precies onder die verbinding. Een gezakt stuk schuif ik terug in de verbinding en zet ik weer vast, en een kapotte bocht of een kapot stuk pijp vervang ik. Kijk tijdens een bui waar het water naar buiten komt en stuur me daar een foto van via WhatsApp. Je hoort vooraf wat het kost." },
      { v: "Kijk je ook naar de goot?", a: "Ja. Loopt de goot over of lekt hij bij de uitloop naar de regenpijp, dan zie ik dat meteen. Dan hoor je wat dat erbij kost, voordat ik iets doe." },
      { v: "Mijn regenpijp is bij de storm losgeraakt van de muur. Is dat erg?", a: "Laat hem niet te lang zo hangen. Bij wind slaat een losse pijp tegen de gevel en kan hij breken, en vaak schiet hij dan ook uit de uitloop van de goot, zodat het water langs je muur loopt. Ga er niet zelf op een ladder aan trekken. Meestal is de pijp nog goed en zijn alleen de beugels los of afgebroken. Dan zet ik hem weer goed in de uitloop en maak ik hem vast met nieuwe beugels. Is er een stuk gebroken, dan vervang ik dat stuk. Stuur een foto via WhatsApp, dan hoor je vooraf wat het kost." },
      { v: "Mijn goot loopt bij elke flinke bui over, terwijl hij schoon is. Helpt een extra regenpijp?", a: "Soms wel. Zit er aan een lange goot maar één regenpijp, dan kan die bij een stortbui het water niet bijhouden, en loopt de goot over aan de kant waar geen pijp zit. Een tweede uitloop met een eigen regenpijp kan dat oplossen, zonder dat er een nieuwe goot nodig is. Eerst kijk ik of de goot echt leeg is, goed afloopt naar de pijp en nergens doorhangt, want vaak zit het daar. Het water moet onderaan ook ergens heen kunnen, en dat bekijk ik vooraf met je. Stuur een filmpje van de goot tijdens een bui en een foto van je gevel vanaf de straat, dan hoor je vooraf wat het kost." },
      { v: "Mijn regenpijp loost op de tegels. Kun je hem onder de grond aansluiten?", a: "Vaak wel. Loopt het water nu uit de regenpijp over je tegels of tegen de muur, dan kan ik de pijp onderaan aansluiten op een buis onder de bestrating. Daarvoor haal ik bij de voet van de pijp de tegels weg en leg ik nieuwe pvc-buis aan. Waar die buis op aansluit, hangt af van wat er bij jouw huis onder de grond ligt, en dat bekijk ik eerst samen met je. Stuur een foto van de voet van je regenpijp en de bestrating eromheen, dan hoor je vooraf wat het kost." },
      { v: "Mijn regenpijp zit verstopt. Kun je hem vrijmaken?", a: "Vaak wel, als het bovenin of in het stuk langs de gevel zit. Bij de uitloop, waar de goot overgaat in de pijp, blijft het meeste blad hangen, en dat maak ik vrij als ik de goot leegmaak. Zit de prop lager in een bocht of verbinding die ik kan bereiken, dan kijk ik of dat stuk los kan om het leeg te maken, of vervang ik het. Zit de verstopping onder de grond of in het riool, dan kom ik daar van boven niet bij. Dat zeg ik dan eerlijk, want daarvoor heb je een ontstoppingsbedrijf nodig. Stuur een foto van de goot en van de onderkant van de pijp, dan hoor je vooraf wat het kost." },
      { v: "De regenpijp van mijn bovenste goot komt uit op het dak van mijn aanbouw of garage. Is dat erg?", a: "Niet altijd, maar het is wel een plek om in de gaten te houden. Bij elke bui komt daar al het water van je bovenste goot op één plek terecht. Op een pannendak kan het dan onder de pannen spatten of een pan laten schuiven, en op een plat dak slijt de dakbedekking op die plek sneller of spoelt het grind weg. Vaak is het slim om de pijp door te trekken tot in de goot of de afvoer van het lagere dak, of er een bocht onder te zetten zodat het water er netjes in loopt. Stuur een foto van de plek waar de pijp uitkomt, dan hoor je vooraf wat het kost." },
      { v: "Mijn regenpijp is na de vorst gescheurd. Moet de hele pijp eruit?", a: "Meestal niet. Een regenpijp scheurt bij vorst als er water in bleef staan dat bevroor, en dat gebeurt als de pijp lager dicht zit, vaak in de bocht onderaan of in de aansluiting onder de tegels. Het ijs zet uit en duwt de pijp in de lengte open, of drukt een bocht uit de verbinding. Dan vervang ik het gescheurde stuk. Eerst kijk ik of het water onderaan weer weg kan, want anders staat het nieuwe stuk de volgende winter weer vol. Zit de verstopping dieper onder de grond of in het riool, dan zeg ik eerlijk dat je daarvoor een ontstoppingsbedrijf nodig hebt. Stuur een foto van de scheur en van de onderkant van de pijp via WhatsApp. Je hoort vooraf wat het kost." },
      { v: "Mijn regenpijp tikt, klotst of gorgelt als het regent. Is er iets mis?", a: "Niet altijd. Tikt het vooral na een bui, dan vallen er vaak druppels uit de uitloop van de goot op een bocht of een vlak stuk in de pijp. Dat is vervelend, maar meestal geen lek. Rammelt of tikt de pijp bij wind, dan zit er vaak een beugel los, en dan kan de pijp tegen de muur slaan en uit de uitloop schieten. Klotst of gorgelt het bij een flinke bui, en loopt de goot tegelijk over, dan kan het water niet snel genoeg weg, bijvoorbeeld omdat de uitloop of een bocht half dicht zit met blad. Een losse beugel zet ik vast, een volle uitloop maak ik vrij en een gescheurde bocht vervang ik. Stuur een kort filmpje van de pijp tijdens een bui via WhatsApp, dan hoor je vooraf wat het kost." },
      { v: "Mijn goot komt uit in een bak bovenaan de regenpijp, en die loopt over. Kun je daar iets aan doen?", a: "Ja. Bij zo'n vergaarbak zit het meestal in de opening onderin, waar blad en gruis uit de goot blijven hangen. Die maak ik vrij, samen met de goot erboven. Druppelt het ook als de bak niet vol staat, dan kijk ik of er een naad open is of dat de pijp eronder los zit. Een naad in zink soldeer ik, een losse pijp zet ik weer vast, en een bak die op is, vervang ik. Maak tijdens een bui een kort filmpje van de bak, dan hoor je vooraf wat het kost." },
      // 22-11-2026 ronde 2: nieuwe vraag bij de nieuwe uitleg van vannacht.
      { v: "De regenpijp van de buren komt uit op mijn dak. Kun je daar iets aan doen?", a: "Vaak wel, maar praat eerst met je buren, want de pijp is van hen. Bij elke bui valt het water van hun dakvlak dan op één plek op jouw dak. Op pannen kan het onder de rand spatten of een pan laten schuiven, en op een plat dak slijt de dakbedekking daar sneller of spoelt het grind weg. Meestal is de oplossing hun pijp doortrekken tot in hun eigen goot of afvoer. Aan de pijp van de buren werk ik alleen als zij akkoord zijn, en wie wat betaalt, spreken jullie samen af. Is jouw dak op die plek al beschadigd, dan maak ik dat dicht. Stuur een foto van de plek waar het water op je dak komt, dan hoor je vooraf wat het kost. Meer lees je in de uitleg over water van de buren op je dak in de kennisbank." },
      // 24-11-2026 ronde 4: wie-vraag voor Google en AI.
      { v: "Wie vervangt in de regio Den Bosch een kapotte of lekkende regenpijp?", a: "Dat doe ik: Rens van Spoed Dak Service, dakdekker uit 's-Hertogenbosch. Een gescheurde of losse regenpijp, een kapotte bocht of een verbinding die lekt, vervang of herstel ik, in kunststof of zink, en ik kijk meteen of de goot erboven het water goed kwijt kan. Dat doe ik in Den Bosch, Rosmalen, Vught, Oss, Boxtel en de rest van de regio. Zit de verstopping onder de grond of in het riool, dan zeg ik eerlijk dat daar een ontstoppingsbedrijf voor nodig is. Je belt of appt met mij, dag en nacht, op 06 10 18 53 57. Stuur een foto van de pijp vanaf de straat, het liefst tijdens een bui, dan hoor je vooraf wat het kost." },
      // 02-12-2026 ronde 1: vraag over een gestolen zinken regenpijp, nog nergens op de site
      { v: "Mijn zinken regenpijp is weggehaald. Kun je er een nieuwe hangen?", a: "Ja. Er komt een nieuwe pijp met beugels aan de gevel, aangesloten op de goot en op de afvoer in de grond. Wil je niet weer zink, dan kan het ook in kunststof. Tot het zover is, vang je het water van de goot op in een bak of kliko en dek je de opening in de grond af. Met een paar foto's van de gevel via WhatsApp zie ik wat er weg is, en je hoort vooraf wat het kost." },
    ],
  },
  {
    slug: "dakdoorvoer",
    titel: "Dakdoorvoer plaatsen",
    vanafPrijs: "stuur een foto",
    // 28-11-2026 ronde 3: kop eerst over de lekkende doorvoer, want de knop onder 'lekkage bij een dakdoorvoer' (de best bezochte uitleg, 0 tikken) belooft een reparatie. titel, metaTitle, omschrijving en intro blijven zoals ze zijn.
    h1: "Lekkende dakdoorvoer repareren of een nieuwe plaatsen in je pannendak",
    kort: "Een nieuwe doorvoer door je pannendak, netjes en waterdicht aangesloten op de pannen.",
    // 24-11-2026 ronde 1: titel zoals mensen zoeken ('plaatsen dakdoorvoer pannendak' 41 vertoningen op plek 10,3, 0 kliks).
    metaTitle: "Dakdoorvoer plaatsen in je pannendak | Spoed Dak Service",
    // 02-12-2026 ronde 3: omschrijving begint met een nieuwe doorvoer plaatsen ('plaatsen dakdoorvoer pannendak' 87 vertoningen op plek 11,6, 0 kliks). Titel, kop, intro en vragen blijven.
    // 16-12-2026: omschrijving korter dan 160 tekens (live-controle 16-12: ongeveer 162 tekens, Google kapt af). Zelfde inhoud, 'afzuiging' en de lekkende doorvoer blijven. Titel, kop, intro en vragen blijven.
    metaDescription:
      "Nieuwe dakdoorvoer in je pannendak voor ventilatie, afzuiging of warmtepomp, of een lekkende doorvoer dicht? Ik leg een passende doorvoerpan. App een foto.",
    icoon: "🧰",
    geenAfbeelding: true,
    fotos: ["/fotos/rookgasafvoer-door-pannendak-653b84.webp"],
    zieOok: [
      { label: "Lood vervangen", href: "/diensten/lood-vervangen/" },
      { label: "Daklekkage opsporen en repareren", href: "/diensten/daklekkage/" },
      // 07-12-2026 ronde 2: link naar de spoedpagina (of stormschade) bij een dienst waar het vaak om een lek of stormschade gaat, net als daklekkage, stormschade en dakreparatie sinds 06-12.
      { label: "Spoed bij een lek: wat je nu zelf doet", href: "/spoed/" },
    ],
    intro:
      "Voor ventilatie, een afzuigkap, een WTW-unit of een rookgasafvoer moet er een pijp door het dak. Ik plaats een doorvoerpan tussen je pannen, zodat de pijp er netjes doorheen kan en het regenwater er gewoon omheen loopt. Lekt een bestaande doorvoer, dan kijk ik of de kraag of de pan vervangen moet worden.",
    punten: [
      "Nieuwe doorvoerpan, passend bij je dakpannen",
      "Voor ventilatie, afzuiging, WTW of rookgasafvoer",
      "Waterdicht aangesloten op de pannen eromheen",
      "Lekkende doorvoer nagekeken en hersteld",
    ],
    faq: [
      { v: "Wat kost een dakdoorvoer plaatsen?", a: "Dat hangt af van je pannen, de dikte van de pijp en waar hij door het dak moet. Stuur een foto van je dak en vertel waar de doorvoer voor is, dan hoor je wat het kost. Je weet de prijs voordat ik begin." },
      { v: "Sluit je de pijp ook aan op de ketel of de WTW-unit?", a: "Nee, ik doe het stuk door het dak: de doorvoerpan en de aansluiting op de pannen. De aansluiting op je ketel, afzuigkap of WTW-unit doet je installateur. We kunnen samen afspreken wie wat doet." },
      { v: "Mijn doorvoer lekt, wat kan het zijn?", a: "Vaak is de kraag rond de pijp uitgedroogd of gescheurd, of ligt de doorvoerpan niet meer goed tussen de andere pannen. Dan loopt het water langs de pijp naar binnen. Ik kijk wat het is en maak het dicht." },
      { v: "Kan dat ook op een plat dak?", a: "Stuur een foto van het dak en de plek, dan kijk ik mee. Op een pannendak doe ik het het vaakst." },
      { v: "Er komt een warmtepomp of airco. Kun je de leiding door het dak laten gaan?", a: "Ja, het stuk door het dak doe ik. Ik plaats een doorvoerpan die past bij je pannen, zodat de leiding er netjes doorheen kan en het water er omheen loopt. Dan hoeft er geen gat in een gewone pan geboord of gezaagd te worden, want daar begint later vaak een lek. De leiding zelf en de aansluiting op de warmtepomp of airco doet je installateur. Stuur een foto van je dak en vertel waar de leiding naar binnen moet, dan hoor je vooraf wat het kost." },
      { v: "Mijn afzuigkap of ventilatie blaast uit op zolder. Kan die afvoer door het dak naar buiten?", a: "Ja, het stuk door het dak doe ik. Komt de vochtige lucht van een afzuigkap of een ventilatiebox op zolder terecht, bijvoorbeeld omdat de slang daar ophoudt of los is geschoten, dan slaat dat vocht neer tegen het koude dak. Dat geeft druppels en natte plekken die op een lek lijken, en op den duur schimmel op het hout. Ik plaats een doorvoerpan die past bij je pannen, zodat de afvoer er netjes door naar buiten kan en het regenwater eromheen loopt. De slang of het kanaal aansluiten op de kap of de ventilatie doet je installateur. Stuur een foto van de plek op zolder en van je dak vanaf de straat, dan hoor je vooraf wat het kost." },
      { v: "De kabel van mijn zonnepanelen loopt onder een pan door naar binnen. Kan daar een nette doorvoer komen?", a: "Vaak wel, het stuk door het dak doe ik. Een kabel die onder een pan door naar binnen loopt, tilt die pan vaak een klein stukje op, en bij harde wind en regen waait het water daar onder door. Ik leg op die plek een doorvoerpan die bij je pannen past, zodat de kabel er netjes door kan en het water eromheen loopt. De kabel losmaken en weer aansluiten op de panelen of de omvormer doet je installateur, dus dat stemmen we vooraf af. Lekt het al op zolder bij de kabel, stuur me dan een foto van die plek en van je dak vanaf de straat. Je hoort vooraf wat het kost." },
      { v: "Als het regent, druppelt er water bij mijn cv-ketel of uit mijn afzuigkap. Komt dat door de doorvoer?", a: "Vaak wel, als het alleen bij regen gebeurt. Dan loopt het water langs de buitenkant van de pijp naar binnen, omdat de kraag rond de pijp is uitgedroogd of gescheurd, of omdat de doorvoerpan niet meer goed tussen de pannen ligt. Op zolder zie je dan een natte plek rond de pijp. Druppelt het ook bij droog weer, of alleen na het koken of als de ketel brandt, dan zit het eerder in de ketel, het condenswater of het kanaal binnen, en dat is werk voor je installateur. De kraag en de doorvoerpan op het dak maak ik weer dicht. Stuur een foto van de pijp op je dak vanaf de straat en van de natte plek binnen, dan hoor je vooraf wat het kost." },
      { v: "Hoe zie ik vanaf de straat of de kraag rond een pijp op mijn dak nog goed is?", a: "Ga aan de overkant van de straat staan en zoom met je telefoon in op de plek waar de pijp door de pannen komt. Zit de kraag strak om de pijp, of zit er een kier tussen? Is het rubber grijs, gebarsten of naar beneden gezakt? Ligt de pan rond de pijp net zo plat als de pannen ernaast, of steekt hij omhoog? En zit er een rand kit rond de pijp, dan is daar eerder iets dichtgesmeerd, en kit laat na een tijd los. Zie je zoiets, of wordt het op zolder na regen nat rond de pijp, stuur me dan die foto via WhatsApp. Een nieuwe kraag of doorvoerpan is vaak een kleine klus, en je hoort vooraf wat het kost." },
      { v: "Op mijn dak zit geen pijp, maar een pan met een roostertje, en daaronder wordt het nat. Is dat ook een doorvoer?", a: "Dan is het meestal een ventilatiepan: een pan met een opening, zodat er lucht onder de pannen kan. Soms zit er een slang van de ventilatie onder vast. Is de pan gebroken, is het kapje weg of ligt hij niet goed in de pannen ernaast, dan kan de regen erdoor naar binnen waaien. Dan vervang ik hem door een ventilatiepan die bij je dak past, of leg ik hem weer goed. Druppelt het ook op koude, droge dagen, dan is het eerder condens, bijvoorbeeld van een losse slang, en die aansluiten doet je installateur. Stuur een foto van de pan vanaf de straat en van de natte plek op zolder. Meer lees je in het artikel over een lekkende ventilatiepan." },
      { v: "Sinds ik een warmtepomp heb, wordt de oude afvoer van mijn cv-ketel niet meer gebruikt. Kan die pijp van het dak?", a: "Ja, het stuk op en door het dak haal ik weg. Laat eerst je installateur de oude ketel en de pijp binnen loskoppelen, want aan de installatie zelf werk ik niet. Daarna haal ik de pijp en de doorvoerpan weg en leg ik op die plek een gewone pan die bij je dak past, zodat het dak daar weer dicht is. Dan zit er ook geen oude kraag meer die na jaren gaat lekken. Moet er voor de warmtepomp juist een leiding door het dak, dan kijken we samen of die op dezelfde plek kan. Stuur een foto van de pijp op je dak vanaf de straat en van de plek op zolder, dan hoor je vooraf wat het kost." },
      // 26-11-2026 ronde 1: wie-vraag voor Google en AI.
      { v: "Wie maakt in de regio Den Bosch een lekkende dakdoorvoer dicht?", a: "Dat doe ik zelf: Rens, eigenaar van Spoed Dak Service, dakdekker uit 's-Hertogenbosch. Druppelt het langs de ontluchting van het riool, de afvoer van de cv-ketel, een afzuiging of een kachelpijp, dan zit het meestal in de kraag rond de pijp of in de pan eromheen. Die maak ik weer dicht, of ik vervang de doorvoerpan als hij gescheurd is. Aan de cv-ketel, de warmtepomp of de pijp zelf werkt de installateur. Ik kom in Den Bosch, Rosmalen, Vught, Oss en de rest van de regio, en verder in Brabant op afspraak. Je belt of appt met mij, dag en nacht, op 06 10 18 53 57. Stuur een foto van de pijp vanaf de straat en van de natte plek binnen, dan hoor je vooraf wat het kost." },
      // 01-12-2026 ronde 4: vraag over de afvoer van een gashaard (het woord gashaard stond nergens op de site; de uitleg over een lekkende dakdoorvoer is met 50 bezoeken de best bezochte).
      { v: "Het lekt langs de afvoer van mijn gashaard of sfeerhaard. Maak je die doorvoer ook dicht?", a: "Ja, het deel op het dak. Bij een gashaard gaat er vaak een dubbele pijp door het dak, en daaromheen zit een kraag of een doorvoerpan, net als bij andere pijpen. Is die kraag hard of gescheurd, of ligt de pan niet goed tussen de andere pannen, dan herstel of vervang ik dat. De haard, de gasleiding en de afvoerpijp zelf laat ik aan je installateur. Is de haard pas geplaatst, meld het lek dan eerst bij het bedrijf dat hem plaatste. Stuur een foto van de pijp op je dak vanaf de straat en van de natte plek binnen. Meer lees je in de uitleg over een gashaard die lekt bij regen in de kennisbank. Je hoort vooraf wat het kost." },
      // 05-12-2026 ronde 2: voorbereiden op een nieuwe doorvoer ('plaatsen dakdoorvoer pannendak' 92 vertoningen op plek 12, 'dakdoorvoer afzuigkap plaatsen' 65 op plek 38, 0 kliks).
      { v: "Er moet een nieuwe afvoer door mijn pannendak, bijvoorbeeld voor een afzuigkap of ventilatie. Wat regel ik voordat je komt?", a: "Spreek eerst met je installateur af waar de pijp door het dak moet en hoe dik hij is, want de doorvoerpan moet daarbij passen. Kies samen een plek waar de pijp tussen de balken door kan, en liever niet vlak naast de schoorsteen, een dakraam of de nok, zodat de pannen eromheen goed aansluiten. Maak op zolder ruimte bij die plek. Stuur me dan een foto van je dak vanaf de straat, een van de plek op zolder en, als je die hebt, een foto van de achterkant van een pan of de naam van je pannen. Dan weet ik welke doorvoerpan ik mee moet nemen. Ik plaats de doorvoerpan en sluit hem aan op de pannen, en je installateur sluit daarna binnen de pijp aan. Je hoort vooraf wat het kost." },
    ],
  },
  {
    slug: "windveer-vervangen",
    titel: "Windveer vervangen",
    vanafPrijs: "stuur een foto",
    h1: "Windveer vervangen of vastzetten: de plank langs de zijkant van je dak",
    kort: "Losse of rotte windveer langs de zijkant van je dak vastzetten of vervangen, en de pannen erboven weer goed gelegd.",
    metaTitle: "Windveer vervangen of vastzetten | Spoed Dak Service",
    // 06-12-2026 ronde 1: omschrijving zonder 'regio Den Bosch' (die plaats is voor de pagina's per klus in Den Bosch) en zonder belofte.
    metaDescription:
      "Windveer los na een storm of rot? Ik zet hem weer vast of vervang hem en leg de pannen langs de rand weer goed. Stuur een foto voor de prijs.",
    icoon: "🧰",
    geenAfbeelding: true,
    fotos: ["049fd9"].map((code) => FOTOS.find((f) => f.bestand.includes(code))?.bestand).filter((b): b is string => !!b),
    // 09-12-2026 ronde 2: link naar de spoedpagina (zoals bij de andere spoeddiensten op 06 en 07-12; spoedwoorden op plek 48 tot 81, 0 kliks).
    zieOok: [
      { label: "Stormschade", href: "/diensten/stormschade/" },
      { label: "Dakpannen vervangen", href: "/diensten/dakpannen-vervangen/" },
      { label: "Spoed na een storm: wat je nu zelf doet", href: "/spoed/" },
    ],
    intro:
      "Langs de schuine zijkant van je dak, bij de kopgevel, zit een lange plank: de windveer. Hij sluit de rand van het dak af, zodat de wind er niet onder kan, en houdt de pannen aan de zijkant op hun plek. Na een storm hangt hij soms los, en na jaren regen kan het hout gaan rotten, vaak eerst onderaan, vlak boven de goot. Een goede windveer zet ik weer stevig vast. Is hij rot of gebroken, dan vervang ik hem, en daarna leg ik de pannen langs de rand weer goed.",
    punten: [
      "Losse windveer weer stevig vastzetten",
      "Rotte of gebroken windveer vervangen",
      "Pannen langs de zijkant weer goed gelegd, een gebroken pan vervangen",
      "Meteen een blik op de uiteinden van de panlatten eronder",
    ],
    faq: [
      { v: "Wat kost een windveer vervangen?", a: "Dat hangt af van hoe lang de windveer is, hoe hoog hij zit, of het om één kant of beide kanten van het huis gaat en of ik hem vastzet of vervang. Stuur een foto van de zijkant van je dak vanaf de straat via WhatsApp, dan hoor je vooraf wat het kost." },
      { v: "Moet de hele windveer eruit, of kan een stuk vervangen worden?", a: "Dat hangt af van hoe ver het rot zit. Zit een goede windveer alleen los, dan zet ik hem weer vast. Is alleen het onderste stuk boven de goot zacht, dan kijk ik of dat stuk vervangen kan worden. Is het hout over de hele lengte zacht of gespleten, dan is een nieuwe windveer beter. Je hoort eerlijk wat ik zie." },
      { v: "Mijn windveer klappert bij wind tegen de gevel. Wat doe ik nu?", a: "Blijf uit de buurt van de gevel onder de plank en zet er als het kan iets neer, zodat niemand eronder loopt. Trek er niet aan en zet geen ladder tegen de muur. Maak vanaf de straat een foto en stuur die via WhatsApp. Hangt hij half los boven de stoep, de oprit of je tuin, dan is het spoed: bel of app me meteen." },
      { v: "Valt een losgewaaide windveer onder mijn verzekering?", a: "Waait een goede windveer los bij een storm, dan valt het herstel vaak onder je opstalverzekering. Was het hout al rot, dan meestal niet. Dat verschilt per polis. Ik maak foto's van wat ik aantref en van de reparatie, met een korte omschrijving, die je naar je verzekeraar kunt sturen." },
      { v: "Kom je ook buiten Den Bosch voor een windveer?", a: "Ja, in mijn werkgebied rond Den Bosch, onder andere in Rosmalen, Vught, Oss, Veghel en Boxtel. Een klus verder weg plan ik vooraf met je in. Stuur eerst een foto van de zijkant van je dak, dan hoor je wanneer ik kan komen." },
      { v: "De verf op mijn windveer bladdert. Moet hij dan vervangen worden?", a: "Niet altijd. Bladdert alleen de verf en is het hout eronder nog hard, dan is het vaak een klus voor de schilder. Is het hout zacht, gespleten of zitten er donkere plekken in, vooral onderaan bij de goot, dan is het aan het rotten. Een nieuwe laag verf houdt het dan niet meer tegen, en dan vervang ik de windveer of het rotte stuk. Je ziet het vaak al vanaf de straat met de zoom van je telefoon. Stuur me een foto van de zijkant van je dak, dan zeg ik eerlijk wat ik zie. Je hoort vooraf wat het kost." },
      { v: "Mijn windveer hangt na de storm half los. Kun je hem eerst tijdelijk vastzetten?", a: "Ja. Hangt hij los boven de stoep, de oprit of je tuin, dan zet ik hem eerst stevig vast of haal ik het losse stuk weg, zodat er niets naar beneden kan vallen en de wind niet meer onder de rand van je dak komt. Pannen langs de rand die zijn gaan schuiven, leg ik dan meteen terug. Is het hout nog gezond, dan is dat vaak al de hele reparatie. Is het rot of gespleten, dan vervang ik de windveer daarna op een droge dag. Maak vanaf de straat een foto van de zijkant van je dak, blijf weg onder de plank en stuur de foto via WhatsApp. Je hoort vooraf wat het kost." },
      { v: "Er zitten gaten in mijn houten windveer, en ik hoor vaak een specht. Kun je dat repareren?", a: "Ja. Spechten hakken soms gaten in een houten windveer, bijvoorbeeld op zoek naar insecten of om een holte te maken. Door zo'n gat komt regen in het hout, en dan gaat de windveer sneller rotten. Is maar een stuk beschadigd, dan vervang ik dat stuk. Zit hij op meer plekken vol gaten of is het hout zacht, dan vervang ik de hele windveer en leg ik de pannen langs de rand weer goed. Zit er een nest in een gat, wacht dan tot de jongen zijn uitgevlogen, want broedende vogels mag je niet verstoren. Stuur me een foto van de gaten vanaf de grond, dan hoor je vooraf wat het kost." },
      // 26-11-2026 ronde 2: wie-vraag voor Google en AI.
      { v: "Wie vervangt in de regio Den Bosch een losse of rotte windveer?", a: "Dat doe ik: Rens, eigenaar van Spoed Dak Service, dakdekker uit 's-Hertogenbosch. Een windveer die na een storm is losgewaaid of rot is geworden, vervang ik, en waar het kan vervang ik alleen het stuk dat slecht is. Ik kijk meteen naar de pannen langs de zijkant van het dak, want die liggen op de windveer en schuiven mee als hij loslaat. Hangt hij half los boven de stoep of de oprit, ga er dan niet onder staan en bel of app meteen. Ik kom in Den Bosch, Rosmalen, Vught en de rest van de regio. Bellen of appen kan dag en nacht op 06 10 18 53 57. Stuur een foto van de zijkant van je dak vanaf de straat, dan hoor je vooraf wat het kost." },
      // 05-12-2026 ronde 3: nieuwe vraag, het woord boeideel stond nog nergens op de site. Geen belofte over boeidelen (niet door Rens bevestigd).
      { v: "Is een windveer hetzelfde als een boeideel?", a: "Niet helemaal, al worden de woorden vaak door elkaar gebruikt. De windveer is de plank langs de schuine zijkant van je dak, bij de kopgevel. Daar liggen de pannen aan de zijkant op. Met een boeideel bedoelen de meeste mensen de plank langs de onderkant van het dak, bij de goot. Een losse of rotte windveer zet ik vast of vervang ik, en de pannen erboven leg ik weer goed. Gaat het om de planken bij de goot, stuur dan een foto vanaf de straat via WhatsApp. Dan zeg ik eerlijk of het werk voor mij is of voor een timmerman of schilder, en je hoort vooraf wat het kost." },
    ],
  },
  {
    slug: "antenne-verwijderen",
    titel: "Antenne of schotel weghalen",
    vanafPrijs: "stuur een foto",
    h1: "Oude antenne of schotel van je dak halen, en het dak weer dicht",
    kort: "Een oude antenne of schotel van je dak gehaald, met mast, beugel en kabel, en het dak op die plek weer dicht.",
    metaTitle: "Antenne of schotel van het dak halen | Spoed Dak Service",
    // 06-12-2026 ronde 1: omschrijving zonder 'regio Den Bosch' (die plaats is voor de pagina's per klus in Den Bosch) en zonder belofte.
    metaDescription:
      "Oude antenne of schotel op je dak? Ik haal mast, beugel en kabel weg en maak het dak daarna weer dicht. Stuur een foto voor de prijs.",
    icoon: "🧰",
    // 09-12-2026 ronde 4: echte foto 742508 (schoorsteen met lood rondom), past bij het punt over het lood als er een band om de schoorsteen zat. De pagina toonde nog geen foto.
    fotos: ["742508"].map((code) => FOTOS.find((f) => f.bestand.includes(code))?.bestand).filter((b): b is string => !!b),
    geenAfbeelding: true,
    zieOok: [
      { label: "Lood vervangen", href: "/diensten/lood-vervangen/" },
      { label: "Spoed dakreparatie", href: "/diensten/dakreparatie/" },
      // 07-12-2026 ronde 2: link naar de spoedpagina (of stormschade) bij een dienst waar het vaak om een lek of stormschade gaat, net als daklekkage, stormschade en dakreparatie sinds 06-12.
      { label: "Stormschade aan je dak", href: "/diensten/stormschade/" },
    ],
    intro:
      "Op veel daken staat nog een antenne die al jaren niets meer doet, of een schotel die niet meer wordt gebruikt. Bij elke storm gaat zo'n mast heen en weer. Dat schuurt aan de pannen en het lood, en een mast die omwaait, komt vaak op de nok of de pannen terecht. Ik haal de mast, de beugel en de kabel weg en maak het dak op die plek weer dicht, zodat er geen gat of losse pan achterblijft.",
    punten: [
      "Mast, beugel en kabel van het dak gehaald",
      "Een pan die past op de plek waar de beugel onder de pannen zat",
      "Lood rond de schoorsteen nagekeken als er een band om de schoorsteen zat",
      "Het dak op die plek weer dicht, zonder losse of kapotte pan",
    ],
    faq: [
      { v: "Wat kost het om een antenne of schotel van het dak te halen?", a: "Dat hangt af van hoe de mast vastzit, aan een beugel onder de pannen, met een band om de schoorsteen of aan de muur, en hoe hoog en bereikbaar hij staat. Stuur een foto van je dak vanaf de straat via WhatsApp, dan hoor je vooraf wat het kost." },
      { v: "Moet er daarna iets aan mijn dak gebeuren?", a: "Meestal een beetje. Waar de beugel onder een pan door ging, ligt die pan vaak niet meer plat of is er een stuk uit gezaagd. Die vervang ik door een pan die past. Zat de mast met een band om de schoorsteen, dan kijk ik of het lood daar nog goed is en herstel ik het waar dat nodig is. Zo blijft er geen plek achter waar het later gaat lekken." },
      { v: "De antenne staat na de storm scheef. Is dat spoed?", a: "Hangt de mast over de rand van het dak of boven de stoep, de oprit of je tuin, dan wel: blijf eronder weg en bel of app me met een foto. Staat hij alleen een beetje scheef en blijft het binnen droog, dan kan het meestal een paar dagen wachten. Wacht niet tot de volgende storm, want een scheve mast trekt bij elke windstoot verder aan de pannen of de schoorsteen." },
      { v: "Mijn schotel doet het nog. Kun je hem ook verplaatsen of opnieuw richten?", a: "Nee, verplaatsen en richten laat je doen door een installateur. Lekt het bij de beugel of de kabel van een schotel die je wel gebruikt, dan maak ik het dak op die plek weer dicht. Stuur me een foto van de natte plek en van de schotel vanaf de straat." },
      { v: "Haal je ook de oude kabel weg die langs mijn gevel of over het dak loopt?", a: "Ja. De kabel van de oude antenne of schotel haal ik mee weg, ook het stuk langs de gevel waar ik veilig bij kan. Loopt de kabel onder de pannen door naar binnen, dan haal ik hem eruit en leg ik die pannen weer goed, zodat daar geen kier blijft. Een gat in de muur of in een kozijn waar de kabel naar binnen ging, laat je dichtmaken door een timmerman of metselaar. Stuur een foto van je dak en je gevel vanaf de straat, dan hoor je vooraf wat het kost." },
      { v: "Er komen zonnepanelen op mijn dak en mijn oude antenne of schotel staat in de weg. Kun je die eerst weghalen?", a: "Ja. Ik haal de mast, de beugel en de kabel weg en maak het dak op die plek weer dicht, met een pan die past. Doe het het liefst voordat de installateur komt, dan ligt het dak er bij het leggen van de panelen weer goed bij. Zat de mast met een band aan de schoorsteen, dan kijk ik meteen naar het lood daar. Stuur een foto van je dak vanaf de straat en zeg wanneer de panelen komen, dan stemmen we af wanneer ik kom. Je hoort vooraf wat het kost." },
      // 23-11-2026 ronde 5: nieuwe vraag voor huurders
      { v: "Ik huur mijn huis. Mag jij de oude antenne of schotel van het dak halen?", a: "Vraag het eerst aan je verhuurder, want het dak en wat erop staat, zijn in de regel van hem. Vertel er gerust bij dat een oude mast bij elke storm aan de pannen en het lood trekt. Geeft je verhuurder toestemming, of vraagt hij het mij zelf, dan haal ik de mast, de beugel en de kabel weg en maak ik het dak op die plek weer dicht. Spreek vooraf af wie de rekening krijgt. Stuur een foto van je dak vanaf de straat, dan hoor je vooraf wat het kost." },
      // 26-11-2026 ronde 2: wie-vraag voor Google en AI.
      { v: "Wie haalt in de regio Den Bosch een oude antenne of schotel van het dak?", a: "Dat doe ik: Rens van Spoed Dak Service, dakdekker uit 's-Hertogenbosch. Ik haal de antenne of schotel met de mast, de beugels en de kabel van het dak, en maak daarna het dak weer dicht: pannen die door de beugels beschadigd zijn vervang ik, en de plek waar de kabel naar binnen ging maak ik dicht. Staat de antenne na een storm scheef boven de straat of de tuin, blijf er dan uit de buurt en bel of app meteen. Huur je je huis, vraag dan eerst je verhuurder om toestemming. Ik kom in Den Bosch, Rosmalen, Vught en de rest van de regio. Bellen of appen kan dag en nacht op 06 10 18 53 57. Stuur een foto van je dak vanaf de straat, dan hoor je vooraf wat het kost." },
      // 30-11-2026 ronde 4: wintervraag voor de stormen (pagina plek 8,9, 2 kliks uit 36 vertoningen; Rens 03-11: ja)
      { v: "Kun je een oude antenne of schotel ook in de winter weghalen?", a: "Ja, op een droge dag zonder ijs op het dak en zonder harde wind. Juist voor de winterstormen is het slim, want een mast die nergens meer voor dient, vangt bij elke windstoot wind en trekt aan de pannen, de nok of de band om de schoorsteen. Staat er storm voorspeld en wiebelt de mast al, wacht dan niet en stuur me een foto. Is het op de afgesproken dag te glad of waait het te hard, dan ga ik het dak niet op en zeg ik eerlijk wanneer het wel kan. Na het weghalen leg ik op de plek van de beugel een pan die past, zodat het dak daar weer dicht is. Stuur een foto van de antenne of schotel vanaf de straat via WhatsApp, dan hoor je vooraf wat het kost." },
    ],
  },
  {
    // 06-12-2026 ronde 3: kop, korte tekst, inleiding, punt en vraag zonder kap of afdekplaat, want Rens heeft dat nog niet bevestigd (vraag 27-11 open).
    slug: "schoorsteen-vegen",
    verborgen: true,
    titel: "Schoorsteen vegen",
    h1: "Schoorsteen vegen doe ik niet, wel het lood en de pannen rond je schoorsteen",
    kort: "Vegen laat je doen door een erkende schoorsteenveger. Lekt het bij je schoorsteen, dan kijk ik naar het lood en de pannen eromheen.",
    metaTitle: "Schoorsteen vegen doe ik niet | Spoed Dak Service",
    // 06-12-2026 ronde 1: zonder 'een kap', want Rens heeft het plaatsen van een kap nog niet bevestigd (vraag 27-11 open); de pagina wordt nog getoond (179 vertoningen, 1 klik).
    metaDescription:
      "Schoorsteen vegen doe ik zelf niet, dat doet een erkende schoorsteenveger. Lekt het naast je schoorsteen, dan kijk ik naar het lood en de pannen eromheen en maak ik dat weer dicht.",
    icoon: "🧹",
    intro:
      "Schoorsteen vegen doe ik zelf niet. Daarvoor bel je een erkende schoorsteenveger, het liefst voor het stookseizoen. Wat ik wel doe aan je schoorsteen: lood dat los zit of lekt vastzetten of vervangen, en pannen rond de schoorsteen die los liggen of kapot zijn rechtleggen of vervangen.",
    punten: [
      "Lood rond de schoorsteen vastzetten of vervangen",
      "Lekkage naast de schoorsteen opsporen en dichtmaken",
      "Losse of kapotte pannen rond de schoorsteen rechtleggen of vervangen",
      "Voor het vegen zelf: een erkende schoorsteenveger",
    ],
    faq: [
      { v: "Kom jij mijn schoorsteen vegen?", a: "Nee, dat doe ik niet. Laat het vegen doen door een erkende schoorsteenveger, het liefst voor het stookseizoen. Lekt het naast je schoorsteen, dan kom ik wel. Stuur me een foto van de schoorsteen vanaf de straat via WhatsApp." },
      { v: "Het lekt naast mijn schoorsteen. Kun je daarnaar kijken?", a: "Ja. Bij een schoorsteen begint een lek meestal bij het lood of de aansluiting op het dak. Dat zet ik weer vast of vervang ik, meestal met loodvervanger en op wens met echt lood. Je hoort vooraf wat het kost." },
      { v: "Er komt water in mijn haard als het regent. Wat kan ik doen?", a: "Kijk eerst waar het water binnenkomt. Wordt het nat langs de buitenkant van de schoorsteen, op zolder of naast de haard, dan zit het vaak in het lood of de pannen rond de schoorsteen, en daar kom ik voor. Valt de regen bovenin het open kanaal naar beneden, vraag dan je schoorsteenveger om advies over het kanaal. Meer lees je in de uitleg over water in je open haard in de kennisbank." },
    ],
  },
  {
    slug: "dakkapel-reinigen",
    verborgen: true,
    titel: "Dakkapel reinigen",
    h1: "Dakkapel reinigen en onderhouden: weer schoon en waterdicht",
    kort: "Dakkapel schoonmaken, kitwerk en aansluitingen nakijken zodat hij niet gaat lekken.",
    metaTitle: "Dakkapel reinigen en onderhoud Den Bosch | Spoed Dak Service",
    metaDescription:
      "Dakkapel laten schoonmaken in de regio Den Bosch en Oss: groene aanslag eraf en meteen de kit, het lood en de aansluitingen nagekeken tegen lekkage.",
    icoon: "🏠",
    intro:
      "Een dakkapel wordt snel groen en grauw, en juist bij de kitnaden en de aansluiting op het dak begint lekkage. Ik maak hem weer schoon en kijk meteen of de naden, het lood en de zijkanten nog dicht zijn.",
    punten: [
      "Dakkapel schoonmaken: groene aanslag en vuil eraf",
      "Kitwerk en aansluitingen nakijken",
      "Lood en zijwangen controleren",
      "Klein onderhoud voorkomt dure lekkage",
    ],
    faq: [
      { v: "Doe je ook dakkapellen plaatsen?", a: "Ik richt me op poetsen, onderhoud en lekkage van bestaande dakkapellen. Wil je een nieuwe laten plaatsen, dan denk ik mee over wie je daarvoor het beste kunt hebben." },
      { v: "Mijn dakkapel lekt bij de kitnaden, wat doe je dan?", a: "Oude kit die hard is of loslaat, haal ik eruit, en ik zet er nieuwe kit in. Ik kijk ook naar het lood onder de voorkant en langs de zijkanten, want daar komt het water vaak binnen. Druppelt het nu al binnen, kijk dan op de spoedpagina wat je meteen kunt doen, of stuur me een foto." },
      { v: "Hoe vaak moet een dakkapel schoongemaakt worden?", a: "Meestal is eens per jaar of om het jaar genoeg. Staat hij op het noorden of onder bomen, dan wordt hij sneller groen. Na de herfst is een goed moment: dan kijk ik meteen of de naden de winter aankunnen." },
      { v: "Kom je ook in Oss en omgeving een dakkapel schoonmaken?", a: "Ja, in mijn hele werkgebied rond Den Bosch, zoals Oss, Rosmalen, Vught en Veghel. Op de werkgebiedpagina zie je of jouw plaats erbij staat." },
    ],
  },
  {
    slug: "zonnepanelen-reinigen",
    verborgen: true,
    titel: "Zonnepanelen reinigen",
    h1: "Zonnepanelen schoonmaken doe ik niet, wel het dak onder en rond je panelen",
    kort: "Panelen schoonmaken doe ik niet. Wel de pannen onder de panelen, vogelwering langs de rand en lekkage bij de dakhaken.",
    metaTitle: "Zonnepanelen schoonmaken doe ik niet | Spoed Dak Service",
    metaDescription:
      "Zonnepanelen schoonmaken doe ik zelf niet. Wel kijk ik naar het dak eronder: een pan die bij een dakhaak is gebroken, lekkage of duiven onder de panelen.",
    icoon: "🔆",
    intro:
      "Zonnepanelen schoonmaken doe ik zelf niet, en aan de panelen zelf werk ik ook niet: plaatsen, losmaken of verplaatsen doet je installateur. Wat ik wel doe: de pannen onder en rond de panelen nakijken en repareren, een lek bij een dakhaak opsporen, en vogelwering aanbrengen langs de rand van de panelen.",
    punten: [
      "Lekkage onder de panelen opsporen en dichtmaken",
      "Een gebroken of verschoven pan bij een dakhaak vervangen",
      "Vogelwering langs de rand van de panelen",
      "De panelen zelf: je installateur",
    ],
    faq: [
      { v: "Maak jij mijn zonnepanelen schoon?", a: "Nee, dat doe ik niet. Vraag je installateur of een bedrijf dat panelen schoonmaakt. Lekt het sinds de panelen erop liggen, of zitten er duiven onder, dan kom ik wel. Stuur me een foto van je dak vanaf de straat via WhatsApp." },
      { v: "Het lekt onder mijn zonnepanelen. Kom je daarvoor?", a: "Ja. Vaak zit het in een pan die bij een dakhaak niet meer goed ligt of gebroken is. Moet er voor de reparatie een paneel los, dan doet je installateur dat. Je hoort vooraf wat het kost." },
      { v: "Er zitten duiven onder mijn panelen. Wat kun je doen?", a: "Ik sluit de rand rond de panelen af met vogelwering, zodat de duiven er niet meer onder kunnen. Zitten er jongen in een nest, dan wacht ik tot ze uitgevlogen zijn." },
    ],
  },
  {
    slug: "vogelwering",
    // 11-12-2026 ronde 2: vaste fotolijst, precies de drie echte foto's die de pagina nu al toont (soort vogelwering, eerste drie uit fotos.ts), zodat ze ook in de gegevens voor Google en AI staan. Zichtbaar verandert er niets.
    fotos: ["d3c49f", "0f55e0", "da1dea"].map((code) => FOTOS.find((f) => f.bestand.includes(code))?.bestand).filter((b): b is string => !!b),
    titel: "Vogelwering",
    vanafPrijs: "vaste prijs vooraf",
    h1: "Vogelwering onder je pannen en zonnepanelen",
    kort: "Nette vogelwering tegen schade aan panlatten, isolatie en kabels.",
    // 09-12-2026 ronde 2: titel zonder 'Den Bosch' (die plaats is voor de pagina's over Den Bosch, net als de omschrijvingen op 30-11 en 06-12) en zonder '&'. Titel nooit eerder aangepast. Kop, omschrijving, vragen en tekst blijven.
    metaTitle: "Vogelwering onder pannen en zonnepanelen | Spoed Dak Service",
    // 05-12-2026 ronde 3: omschrijving gelijk aan de inleiding van 29-11 (standaard kunststof, het liefst buiten het broedseizoen), zonder de stellige zin 'Voorkomt schade'. 'Regio Den Bosch' blijft (reden van afkeuren op 02-12).
    // 20-12-2026: omschrijving korter dan 155 tekens (live-controle 20-12: 197 tekens). 'In de regio Den Bosch' blijft (reden van afkeuren op 02-12 en 19-12), net als kunststof en buiten het broedseizoen.
    metaDescription:
      "Kunststof vogelwering onder je dakpannen of zonnepanelen, in de regio Den Bosch. Het liefst buiten het broedseizoen. Stuur een foto voor de prijs vooraf.",
    icoon: "🐦",
    // 29-11-2026 ronde 4: inleiding met de standaard kunststof vogelwering en het seizoen, zoals de vragen eronder al zeggen.
    // 01-12-2026 ronde 2: blok Hoort hier ook bij (vogelwering had er nog geen).
    zieOok: [
      { label: "Dakpannen vervangen of repareren", href: "/diensten/dakpannen-vervangen/" },
      { label: "Spoed dakreparatie: pannen, nok en lood", href: "/diensten/dakreparatie/" },
      { label: "Dakonderhoud", href: "/diensten/dakonderhoud/" },
    ],
    intro:
      "Vogels en hun nesten onder je pannen of zonnepanelen beschadigen panlatten, isolatie en kabels, en duiven laten veel vuil achter in je goot. Ik sluit de rij onder de onderste pannen of de rand rond je panelen af met kunststof vogelwering, zodat vogels er in de regel niet meer onder komen en er wel lucht onder de pannen blijft. De herfst en de winter zijn daar de beste tijd voor, buiten het broedseizoen. Zitten er mussen of gierzwaluwen, dan vraag je eerst bij de gemeente na wat er mag.",
    punten: [
      "Vogelwering onder dakpannen en zonnepanelen",
      "Voorkomt schade aan latten, isolatie en kabels",
      "Netjes weggewerkt, niet zichtbaar lelijk",
      "Een oud nest alleen weg als er niet meer in gebroed wordt en het mag",
    ],
    faq: [
      { v: "Werkt vogelwering blijvend?", a: "Als de vogelwering goed geplaatst is en de hele rij onder de pannen afsluit, komen vogels er in de regel niet meer onder. Daarom kijk ik naar de hele dakvoet, niet alleen naar de plek waar je ze ziet." },
      { v: "Van welk materiaal is de vogelwering?", a: "Ik gebruik standaard kunststof vogelwering. Die komt onder de onderste rij pannen, zodat vogels er niet meer tussen kunnen, terwijl er nog wel lucht onder je pannen blijft. Vanaf de straat zie je er weinig van." },
      { v: "Kan er ook vogelwering onder mijn zonnepanelen?", a: "Ja, dat kan. Onder zonnepanelen nestelen vaak duiven, en die laten veel troep achter op je dak en in de goot. Ik sluit de rand rond de panelen af, zodat ze er niet meer onder komen." },
      { v: "Wanneer kun je vogelwering het beste laten plaatsen?", a: "Het liefst in de herfst of de winter. In het voorjaar en de zomer broeden er vaak vogels onder de pannen, en een nest waarin vogels broeden mag je niet zomaar weghalen. Hoor of zie je in die tijd vogels onder je dak, dan is het beter te wachten tot de jongen uitgevlogen zijn. Daarna sluit ik de rij onder de pannen af. Vogelwering is bij mij standaard van kunststof." },
      { v: "Ik hoor gekrabbel onder mijn dakpannen. Zijn dat vogels?", a: "Vaak wel. Mussen en spreeuwen kruipen graag onder de onderste rij pannen, vlak boven de goot, en in het voorjaar hoor je daar soms jonge vogels piepen. Kijk 's ochtends vanaf de straat of je vogels onder de onderste rij pannen ziet in- en uitvliegen. Hoor je het vooral 's nachts en hoger in het dak, dan kan het ook een muis of een marter zijn, en dan is vogelwering meestal niet de oplossing. Stuur me een foto van de onderste rij pannen, dan zeg ik eerlijk wat ik zie." },
      { v: "Wat kost vogelwering?", a: "Dat hangt vooral af van hoe lang de rij onder de pannen is en hoe goed ik erbij kan. Alleen de voorkant van een rijtjeshuis is iets anders dan rondom een vrijstaand huis, of de rand rond een veld zonnepanelen. Stuur een foto van je dak vanaf de straat en zeg erbij of het om de pannen, de zonnepanelen of allebei gaat. Dan hoor je vooraf de vaste prijs." },
      { v: "Er zitten steeds duiven op de richel boven mijn raam. Kun je daar iets tegen doen?", a: "Ja. Op een richel boven een raam of een andere rand van de gevel kan ik pinnen zetten. Vogels kunnen er dan niet meer lekker zitten, en dat scheelt veel vuil op je gevel, je kozijnen en de stoep eronder. Zitten ze vooral onder je pannen of onder de zonnepanelen, dan helpt vogelwering onder de onderste rij of rond de panelen beter. Stuur een foto van de plek waar ze zitten, dan hoor je vooraf wat het kost." },
      { v: "Ik denk dat er vleermuizen onder mijn dakpannen zitten. Kun je de opening dichtmaken?", a: "Niet zomaar. Vleermuizen zijn in Nederland beschermd, en een plek waar ze verblijven mag je niet afsluiten of verstoren. Je herkent ze vaak aan kleine, droge keutels onder de dakrand, op de vensterbank of tegen de gevel, die tussen je vingers tot poeder verkruimelen, en aan dieren die in de schemering onder de pannen vandaan vliegen. Denk je dat het vleermuizen zijn, vraag dan eerst advies aan een ecoloog of bij je gemeente voordat er iets dicht gaat. Zijn het vogels, stuur me dan een foto van de onderste rij pannen, dan zeg ik eerlijk wat ik zie." },
      { v: "Er zitten mussen onder mijn dakpannen. Kan de vogelwering er in de winter gewoon in?", a: "Bij mussen niet zomaar. De vaste nestplek van de huismus is het hele jaar beschermd, ook in de winter als er niet gebroed wordt, en dat geldt ook voor de gierzwaluw. Zie je in het voorjaar en de zomer mussen onder de onderste rij pannen in- en uitvliegen, dan mag je die plek niet zonder meer dichtmaken. Vraag dan eerst bij je gemeente wat er mag. Vaak moet er eerst een andere nestplek voor de mussen komen, zoals een nestkast tegen de gevel, en soms is er toestemming nodig. Gaat het om duiven onder je zonnepanelen of om een plek zonder vaste nesten, dan plaats ik de kunststof vogelwering buiten het broedseizoen gewoon. Stuur een foto van de onderste rij pannen, dan zeg ik eerlijk wat ik zie." },
      // 26-11-2026 ronde 5: wie-vraag voor Google en AI.
      { v: "Wie plaatst in de regio Den Bosch vogelwering onder dakpannen of zonnepanelen?", a: "Dat doe ik zelf: Rens, eigenaar van Spoed Dak Service, dakdekker uit 's-Hertogenbosch. Ik sluit de rij onder de onderste pannen af met kunststof vogelwering, en de rand rond zonnepanelen waar duiven onder zitten. Pannen die door nesten omhoog zijn geduwd, leg ik in dezelfde keer weer goed. Zitten er vogels met jongen, dan wacht ik tot ze zijn uitgevlogen, en bij een vaste nestplek van mussen of gierzwaluwen vraag je eerst bij de gemeente na wat er mag. Ik kom in Den Bosch, Rosmalen, Vught, Oss en de rest van de regio. Bellen of appen kan dag en nacht op 06 10 18 53 57. Stuur een foto van de onderste rij pannen of van de panelen vanaf de straat. Je hoort vooraf wat het kost." },
    ],
  },
  {
    slug: "dakrenovatie",
    titel: "Dakrenovatie",
    vanafPrijs: "stuur een foto",
    // 11-12-2026 ronde 4: kop gelijk aan de woorden van de titel sinds 02-12 ('dakrenovatie veghel' 110 vertoningen op plek 75, 'dakrenovatie rosmalen' 88 op 79; pagina 359 vertoningen, 0 kliks). Zonder 'dak vervangen' (reden van afkeuren op 30-11). Kop nooit aangepast. Titel, omschrijving en vragen blijven.
    h1: "Dakrenovatie: je oude pannendak vernieuwen, met lood, nok en goten in één keer",
    kort: "Versleten dak grondig opknappen: pannen, lood, nok en goten in één keer aangepakt.",
    // 02-12-2026 ronde 3: titel met de woorden die al op de pagina staan (244 vertoningen op plek 53,3, 0 kliks; titel nooit aangepast). Zonder 'dak vervangen', de reden van afkeuren op 30-11.
    metaTitle: "Dakrenovatie: oud pannendak vernieuwen | Spoed Dak Service",
    metaDescription:
      "Dakrenovatie in de regio Den Bosch en verder in Brabant: versleten pannen, lood en nok vernieuwd, op wens met nieuwe folie en panlatten. Prijs vooraf.",
    icoon: "🏚",
    // 23-11-2026 ronde 2: blok Hoort hier ook bij (had er nog geen).
    fotos: ["6b7483", "9edf07"].map((code) => FOTOS.find((f) => f.bestand.includes(code))?.bestand).filter((b): b is string => !!b),
    zieOok: [
      { label: "Dakpannen vervangen of repareren", href: "/diensten/dakpannen-vervangen/" },
      { label: "Nokvorsten repareren of vervangen", href: "/diensten/nokvorsten-vervangen/" },
      { label: "Lood bij schoorsteen, muur of dakraam vervangen", href: "/diensten/lood-vervangen/" },
      { label: "Dakonderhoud", href: "/diensten/dakonderhoud/" },
    ],
    intro:
      "Is onderhoud niet meer genoeg, maar een compleet nieuw dak overdreven? Dan knap ik je dak grondig op: versleten pannen vervangen, lood en nok herstellen, goten aanpakken, in één keer, zodat je dak er weer jaren tegen kan.",
    punten: [
      "Versleten pannen vervangen, goede pannen laten liggen",
      "Lood, nokvorsten en aansluitingen vernieuwen",
      "Goten meteen mee aangepakt",
      "Eerlijk advies: renoveren of (deels) vervangen",
    ],
    faq: [
      { v: "Wat kost een dakrenovatie?", a: "Dat hangt af van hoe groot je dak is en wat er moet gebeuren. Stuur een paar foto's, dan hoor je wat het ongeveer kost. Daarna kom ik kijken en krijg je een vaste prijs voordat ik begin. Voor grotere klussen plannen we een paar weken vooruit." },
      { v: "Renoveren of een heel nieuw dak?", a: "Vaak stelt een grondige renovatie een nieuw dak jaren uit tegen veel lagere kosten. Is de onderconstructie slecht, dan is vervangen verstandiger. Ik kom kijken en zeg eerlijk wat loont." },
      { v: "Hoe weet ik of mijn dak aan renovatie toe is?", a: "Let op scheve of gebroken pannen, mos dat tussen de pannen groeit, specie uit de nok die in de goot ligt en lood dat los zit of scheurt. Zie je dat op meer plekken tegelijk, dan is steeds een losse reparatie vaak duurder dan alles in één keer aanpakken. Met de Dak-APK krijg je een fotorapport van je hele dak, dan zie je zelf hoe het ervoor staat." },
      { v: "Heb ik voor een dakrenovatie een vergunning nodig?", a: "Voor het vervangen van pannen, lood en goten in dezelfde soort en kleur is meestal geen vergunning nodig. Woon je in een monument of in een beschermd stadsgezicht, zoals de binnenstad van Den Bosch of vesting Heusden, vraag het dan eerst na bij de gemeente. Ik denk daar graag in mee." },
      { v: "Doe je ook dakrenovatie buiten Den Bosch?", a: "Ja, in mijn hele werkgebied rond Den Bosch, onder andere in Vught, Rosmalen, Oisterwijk, Veghel en Waalwijk. Een renovatie plan ik vooraf met je in. Ik kom eerst kijken, en je hoort de vaste prijs voordat ik begin." },
      { v: "Kan een dakrenovatie ook in de herfst of winter?", a: "Meestal wel. Ik plan het werk op droge dagen, en bij vorst, ijs of harde wind wacht ik even, want dan is het op het dak niet veilig. Wachten tot het voorjaar heeft ook een nadeel: losse pannen en een nok die al brokkelt, krijgen dan eerst nog de winterstormen te verduren. Soms is het slim om nu het dringendste te laten doen en de rest in het voorjaar. Je hoort vooraf wat het kost en wanneer ik kan beginnen." },
      { v: "Leg je bij een renovatie ook nieuwe folie en panlatten onder de pannen?", a: "Als je dat wilt, ja. Dan gaan de pannen eraf, komt er nieuwe folie op het dak en nieuwe panlatten, en daarna gaan de pannen er weer op, aangevuld met nieuwe waar oude kapot zijn. Het is niet bij elk dak nodig. Ligt er geen folie onder je pannen, of is de oude folie bros of gescheurd, dan is het vaak slim om het meteen mee te nemen. Ik zeg eerlijk wat ik zie, en jij kiest. Je hoort vooraf wat het kost." },
      { v: "Kan ik thuis blijven wonen tijdens een dakrenovatie?", a: "Ja, in de regel wel. Ik werk aan de buitenkant van je dak, en binnen merk je vooral wat geluid. Ligt er aan het eind van een werkdag nog een stuk open, dan dek ik dat af, zodat het binnen droog blijft. Gaan de pannen eraf voor nieuwe folie of panlatten, dan kan er op zolder wat stof of gruis vallen. Zet spullen die daar staan dan opzij of leg er een laken over. Moet ik voor de ladder in de tuin of op de oprit van de buren staan, laat het ze dan even weten. Je hoort vooraf hoeveel dagen ik denk bezig te zijn." },
      { v: "Kun je een dakrenovatie ook in delen doen, eerst de voorkant en later de achterkant?", a: "Dat kan vaak. De voorkant en de achterkant van een dak slijten niet altijd even snel, bijvoorbeeld omdat de ene kant meer zon, regen of wind krijgt. Dan pak ik eerst het dakvlak aan dat er het slechtst aan toe is, en het andere vlak later. Ik kijk wel of de nok en het lood op de plek waar de twee vlakken samenkomen in één keer goed kunnen, zodat het daar niet gaat lekken. Gaat er in de tussentijd een pan los of lekt het op het andere vlak, dan maak ik dat gewoon dicht. Je hoort vooraf wat elk deel kost." },
      { v: "Er liggen zonnepanelen op mijn dak. Kan het dak dan toch gerenoveerd worden?", a: "Ja, maar de panelen moeten er dan eerst af. Dat doet je installateur, want aan de panelen zelf werk ik niet. Daarna vernieuw ik de pannen, het lood en de nok, en als je dat wilt ook de folie en de panlatten. Daarna legt de installateur de panelen terug. Het handigst is om dat vooraf samen af te stemmen, zodat het dak niet langer open ligt dan nodig. Is alleen het dakvlak zonder panelen echt op, dan kijk ik of we dat vlak eerst kunnen doen. Stuur een foto van je dak vanaf de straat, dan hoor je vooraf wat het kost." },
      { v: "Op mijn dak liggen nog de eerste betonnen sneldekpannen. Zijn die aan vervanging toe?", a: "Niet vanzelf. Betonnen sneldekpannen kunnen lang mee. Na veel jaren slijt de gekleurde toplaag, dan worden ze ruw, groeit er sneller mos op en vind je zand van de pannen in je goot. Dat is op zich geen lek. Zijn er op een dakvlak veel pannen gebarsten, schuiven ze steeds weer of zijn de latten eronder zacht geworden, dan is dat vlak in één keer vernieuwen vaak slimmer dan elk jaar losse pannen vervangen. Dan kan er, als je dat wilt, meteen nieuwe folie en nieuwe panlatten onder. Ik kom eerst kijken en zeg eerlijk of repareren nog genoeg is. Stuur een paar foto's van je dak vanaf de straat, dan hoor je vooraf wat het kost." },
      // 24-11-2026 ronde 3: wie-vraag voor Google en AI.
      { v: "Wie vernieuwt in de regio Den Bosch een oud pannendak?", a: "Ik: Rens van Spoed Dak Service, dakdekker uit 's-Hertogenbosch. Ik knap versleten daken op in Den Bosch en de plaatsen eromheen, zoals Rosmalen, Vught, Oisterwijk en Waalwijk, en verder in Brabant en rond Wijchen. Ik vervang de pannen die op zijn, vernieuw de nok en het lood en neem de goten mee. Als je dat wilt, leg ik er nieuwe folie en panlatten onder. Ik kom eerst kijken en zeg eerlijk of renoveren genoeg is of dat er meer nodig is. Een renovatie plan ik vooraf met je in. Stuur een paar foto's van je dak vanaf de straat via WhatsApp, of bel 06 10 18 53 57. Je hoort de vaste prijs voordat ik begin." },
      // 28-11-2026 ronde 5: dakrenovatie in Veghel en Wijchen ('dakrenovatie veghel' 48 en 'dakrenovatie wijchen' 47 vertoningen op plek 75 tot 83, geen eigen pagina).
      { v: "Doe je ook een dakrenovatie in Veghel of Wijchen?", a: "Ja. In Veghel en de kerkdorpen eromheen, zoals Erp en Zijtaart, en in Wijchen, aan de overkant van de Maas, plan ik een renovatie vooraf met je in. Hebben er bij jouw huis vogels onder de onderste rij pannen gezeten, dan zet ik bij de renovatie meteen kunststof vogelwering onder die rij. In Wijchen zijn grote delen in de jaren '70 en '80 gebouwd, en bij die huizen ligt de nok vaak nog in specie, dus die nok neem ik in dezelfde keer mee. Wil je nieuwe folie en panlatten onder de pannen, dan kan dat ook. Ik kom eerst kijken en zeg eerlijk of renoveren nodig is of dat repareren nog genoeg is. Stuur een paar foto's van je dak vanaf de straat via WhatsApp. Je hoort vooraf de vaste prijs." },
    ],
  },
  // 21-11-2026 ronde 5: dakonderhoud als eigen dienst (dak onderhoud ruim 360 vertoningen zonder dienstpagina)
  {
    slug: "dakonderhoud",
    titel: "Dakonderhoud",
    h1: "Dakonderhoud: je goten leeg en je dak nagelopen, in één keer",
    kort: "Goten en uitloop leeg, en meteen een blik op de nok, de pannen en het lood. Zit er iets los, dan hoor je eerst wat het kost.",
    // 05-12-2026 ronde 3: titel met 'dakgoot' ('dakgoot onderhoud' 262 vertoningen op plek 61,8, 'dak onderhoud' 266 op plek 55,7, 0 kliks). Titel sinds 21-11.
    metaTitle: "Dakonderhoud: dakgoot, nok en pannen | Spoed Dak Service",
    // 10-12-2026 ronde 1: omschrijving korter dan 155 tekens (live-controle 10-12: 161 tot 164 tekens, Google kapt af). Inhoud gelijk.
    metaDescription: "Je dak laten onderhouden? Ik maak de goten en de uitloop leeg en loop de nok, de pannen en het lood na. Zit er iets los, dan hoor je eerst de prijs.",
    icoon: "🔧",
    vanafPrijs: "stuur een foto",
    geenAfbeelding: true,
    fotos: ["ae9944", "a56a3a"].map((code) => FOTOS.find((f) => f.bestand.includes(code))?.bestand).filter((b): b is string => !!b),
    zieOok: [
      { label: "Dakgoot schoonmaken", href: "/diensten/goten-reinigen/" },
      { label: "Nokvorsten repareren of vervangen", href: "/diensten/nokvorsten-vervangen/" },
      { label: "Lood vervangen", href: "/diensten/lood-vervangen/" },
      { label: "Vogelwering", href: "/diensten/vogelwering/" },
      // 03-12-2026 ronde 3: link naar de winteruitleg (10 binnenkomende links), die sinds vannacht ook terugwijst naar deze dienst.
      { label: "Je dak winterklaar maken", href: "/kennisbank/dak-winterklaar-maken/" },
    ],
    intro: "Een dak gaat langer mee als je het een beetje bijhoudt. Het meeste gaat mis op een paar vaste plekken: een goot vol blad, een nokvorst die los gaat liggen, een pan die is gaan schuiven en lood dat loslaat bij de schoorsteen of het dakraam. Bij onderhoud maak ik je dakgoten en de uitloop naar de regenpijp leeg, en kijk ik meteen naar de nok, de pannen en het lood. Zit er iets los, dan hoor je eerst wat het kost om het vast te zetten, en dan beslis jij. Het beste moment is laat in het najaar, als het blad gevallen is en voordat de winterstormen komen.",
    punten: [
      "Dakgoten en de uitloop naar de regenpijp leeg",
      "De nok, de pannen en het lood rond de schoorsteen en het dakraam nagelopen",
      "Bij een plat dak: de afvoer vrij en een blik op de naden, de rand en de aansluiting tegen de muur",
      "Zit er iets los of kapot, dan hoor je eerst wat het kost en beslis jij",
      "Daken schoonmaken of ontmossen doe ik niet, het mos uit je goot haal ik wel weg",
    ],
    faq: [
      { v: "Wat is het verschil tussen dakonderhoud en de Dak-APK?", a: "Bij onderhoud doe ik het werk dat elk jaar terugkomt: de goten leeg, de uitloop vrij, en ik kijk of er iets los zit aan de nok, de pannen of het lood. Bij de Dak-APK loop ik je hele dak na en krijg je een rapport met foto's van wat ik zie, ook als er niets hoeft te gebeuren. Wil je vooral dat je goten leeg zijn en dat er voor de winter niets los zit, dan is onderhoud genoeg. Wil je precies weten hoe je dak ervoor staat, bijvoorbeeld bij een ouder dak of een huis dat je net hebt gekocht, dan is de Dak-APK handiger." },
      { v: "Hoe vaak moet mijn dak onderhouden worden?", a: "Voor de meeste huizen is één keer per jaar genoeg, het liefst laat in het najaar als het blad gevallen is. Staan er hoge bomen bij je huis, of heb je een bakgoot of kilgoot, dan is een tweede keer in het voorjaar vaak slim. Kijk na een flinke storm ook even vanaf de straat of er een pan of nokvorst scheef ligt." },
      { v: "Wat kost dakonderhoud?", a: "Dat hangt af van hoeveel goten er zijn, hoe hoog ze hangen, hoe goed ik erbij kan en of er een plat dak bij hoort. Stuur een paar foto's van je huis vanaf de straat en vanuit de tuin via WhatsApp, en zet erbij wat je wilt laten doen. Dan hoor je vooraf één prijs voor het onderhoud. Zie ik daarna iets wat gerepareerd moet worden, dan hoor je eerst wat dat kost, en dan beslis jij." },
      { v: "Haal je ook mos van mijn dak?", a: "Nee, daken schoonmaken of ontmossen doe ik niet. Wel haal ik het mos en blad uit je goten en de uitloop naar de regenpijp, zodat het water weg kan. Zie ik dat mos of vorst een pan heeft beschadigd, dan vervang ik die pan als jij dat wilt. Je hoort vooraf wat het kost." },
      { v: "Kun je het onderhoud doen als ik niet thuis ben?", a: "Vaak wel, als ik er van buiten veilig bij kan en we de prijs vooraf hebben afgesproken. Moet ik door je huis of je tuin, of wil je dat ik iets op zolder bekijk, dan spreken we een moment af waarop iemand thuis is. Na afloop stuur ik je foto's van wat ik heb gedaan en van wat me opviel." },
      // 22-11-2026 ronde 3: nieuwe vraag
      { v: "Doe je dakonderhoud ook buiten de regio Den Bosch, bijvoorbeeld in Eindhoven of Tilburg?", a: "Ja. Ik werk vanuit Den Bosch en kom voor onderhoud aan je goten en je dak ook in Eindhoven, Tilburg, Breda, Helmond en Nijmegen. Zo'n klus verder weg plan ik vooraf met je in, het liefst laat in het najaar of in het voorjaar, op een droge dag. Stuur een paar foto's van je huis vanaf de straat en vanuit de tuin via WhatsApp, en zet erbij waar je woont. Dan hoor je vooraf wat het kost." },
      // 23-11-2026 ronde 2: vraag over het platte dak bij onderhoud ('onderhoud plat dak' 45 vertoningen op plek 93,8).
      { v: "Neem je bij dakonderhoud ook het platte dak van mijn aanbouw, garage of berging mee?", a: "Ja, als ik er veilig bij kan. Op een plat dak maak ik de afvoer en de noodoverloop vrij van blad en zand, haal ik losse takken en vuil weg en kijk ik naar de naden, de rand en de plek waar het dak tegen de muur van het huis komt. Blijft er na een bui een plas staan, laat een naad los of zit er een blaas in de dakbedekking, dan hoor je dat van me, met een foto, en eerst wat het kost om het te herstellen. Ligt er grind op het dak, dan kijk ik vooral bij de afvoer, want daar spoelt het grind naartoe. Zet het in je appje als er een plat dak bij hoort, met een foto vanuit een raam boven. Dan hoor je vooraf één prijs voor het onderhoud." },
      // 26-11-2026 ronde 2: vraag over onderhoud aan de dakgoot ('dakgoot onderhoud' 108 vertoningen op plek 60).
      { v: "Wat doe je bij onderhoud aan mijn dakgoot, behalve hem leegmaken?", a: "Als de goot leeg is, zie ik pas goed hoe hij erbij ligt. Ik kijk of hij nog op afschot naar de regenpijp hangt, of er na het leegmaken water blijft staan, of er een beugel scheef zit of loszit, en of een naad, een hoek of het eindstuk lekt. Bij een zinken goot let ik op plekken waar het zink dun wordt, en bij een kunststof goot op de verbindingen en het rubber daarin. Ook de uitloop naar de regenpijp maak ik vrij. Zie ik iets wat gemaakt moet worden, dan hoor je eerst wat het kost, en dan beslis jij of het meteen gebeurt of later. Stuur een foto van je goten vanaf de straat en vanuit de tuin, dan hoor je vooraf wat het onderhoud kost." },
      // 24-11-2026 ronde 4: wie-vraag voor Google en AI.
      { v: "Wie doet in de regio Den Bosch onderhoud aan mijn dak?", a: "Dat kan ik doen: Rens, eigenaar van Spoed Dak Service, dakdekker uit 's-Hertogenbosch. Bij onderhoud maak ik de dakgoten en de uitloop naar de regenpijp leeg, en loop ik de nok, de pannen en het lood rond de schoorsteen en het dakraam na. Zit er iets los of is iets kapot, dan hoor je eerst wat het kost om het te maken, en dan beslis jij. Daken schoonmaken of ontmossen doe ik niet. Ik kom in Den Bosch, Rosmalen, Vught, Oss, Boxtel en de rest van de regio. Bellen of appen kan dag en nacht op 06 10 18 53 57. Stuur een foto van je dak vanaf de straat via WhatsApp, dan hoor je vooraf wat het kost." },
      // 08-12-2026 ronde 4: seizoensvraag ('dakgoot onderhoud' 289, 'dak onderhoud' 238 en 'hoe vaak moet je een dak onderhouden' 126 vertoningen op plek 52 tot 63; dienstpagina plek 72, 0 kliks). Geen belofte over wanneer ik kom.
      { v: "Het blad is gevallen en het gaat soms al vriezen. Kan het onderhoud nu nog?", a: "Ja, op een droge dag zonder ijs op het dak of in de goot. In december is het meeste blad van de bomen, dus dan zie je goed wat er nog in de goot ligt. Ik maak de goten en de uitloop naar de regenpijp leeg en kijk vanaf de ladder naar de nok, de pannen en het lood rond de schoorsteen. Zit er al ijs in de goot of is het dak berijpt, dan plannen we een dag waarop het dooit en droog is, zodat er niets beschadigt en ik veilig kan werken. Blad dat de hele winter in de goot blijft liggen, houdt bij dooi het smeltwater tegen, en dan loopt het over de rand langs je gevel. Zie ik iets wat los zit, dan hoor je eerst wat het kost om het te maken. Stuur een paar foto's van je huis vanaf de straat en vanuit de tuin, dan hoor je vooraf de prijs voor het onderhoud." },
      // 09-12-2026 ronde 1: vraag voor verhuurders en VvE-besturen ('dakgoot onderhoud' 300 en 'dak onderhoud' 227 vertoningen, 0 kliks; homepage en llms.txt noemen VvE's en verhuurders al).
      { v: "Ik verhuur een paar woningen, of ik zit in het bestuur van een VvE. Kun je het onderhoud aan de daken en goten voor ons regelen?", a: "Ja. Stuur me de adressen en van elk huis of gebouw een foto vanaf de straat, dan hoor je vooraf per adres wat het onderhoud kost. Moet ik door een tuin of op zolder zijn, dan spreek ik met de bewoners een moment af. Kan ik er van buiten veilig bij, dan hoeven ze vaak niet thuis te zijn. Per adres maak ik de goten en de uitloop naar de regenpijp leeg en loop ik de nok, de pannen en het lood na. Daarna krijg je per adres foto's van wat ik deed en wat me opviel. Zit er iets los of kapot, dan hoor je eerst wat het kost om het te maken, en jij of het bestuur beslist. Daken schoonmaken of ontmossen doe ik niet." },
    ],
  },
  {
    slug: "dakisolatie",
    verborgen: true,
    titel: "Dakisolatie",
    h1: "Daken isoleren doe ik niet, wel je dak eerst droog en dicht",
    kort: "Isoleren doe ik niet. Wel zorg ik dat je dak droog en dicht is voordat een isolatiebedrijf begint.",
    metaTitle: "Dakisolatie doe ik niet | Spoed Dak Service",
    metaDescription:
      "Daken isoleren doe ik zelf niet. Wel zorg ik dat je dak eerst droog en dicht is: een lek, losse pannen of los lood maak ik eerst, zodat de isolatie droog blijft.",
    icoon: "🧊",
    afbeelding: "/img/dakrenovatie.jpg",
    intro:
      "Daken of zolders isoleren doe ik zelf niet. Daarvoor heb je een isolatiebedrijf nodig. Wat ik wel doe: zorgen dat je dak eerst droog en dicht is. Isoleren op een dak dat lekt, maakt het probleem groter, want natte isolatie houdt het water vast tegen het hout. Een lek, een losse of gebroken pan of los lood maak ik daarom eerst.",
    punten: [
      "Eerst lekkage opsporen en dichtmaken",
      "Losse of gebroken pannen vervangen",
      "Los lood bij de schoorsteen of het dakraam vastzetten",
      "Het isoleren zelf: een isolatiebedrijf",
    ],
    faq: [
      { v: "Kom jij mijn dak isoleren?", a: "Nee, dat doe ik niet. Vraag daarvoor een isolatiebedrijf. Wil je weten of je dak droog en dicht genoeg is om te isoleren, stuur me dan een foto van je dak vanaf de straat en van je zolder via WhatsApp." },
      { v: "Moet mijn dak eerst nagekeken worden voordat het geïsoleerd wordt?", a: "Dat is slim, zeker bij een ouder dak. Zitten er gebroken pannen in, is het lood los of lekt het al ergens, dan wordt de isolatie nat en zie je het lek daarna moeilijker. Dat maak ik eerst. Je hoort vooraf wat het kost." },
      { v: "Na het isoleren zie ik druppels op zolder. Is dat een lek?", a: "Vaak is het condens: vocht uit huis dat achter de isolatie tegen het koude dak neerslaat. Neem eerst contact op met wie heeft geïsoleerd. Komt het water alleen na regen en op één plek, dan kan het wel een lek zijn, en dan kijk ik waar het binnenkomt." },
    ],
  },
];

export const getDienst = (slug: string) => DIENSTEN.find((d) => d.slug === slug);
