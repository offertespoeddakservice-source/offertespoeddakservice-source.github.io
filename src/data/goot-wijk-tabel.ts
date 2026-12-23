// 23-12-2026: per plaats welke dakgoot waar hangt en waar hij vaak lekt, voor de pagina's dakgoot repareren of vervangen per plaats. Alleen feiten die al op die pagina's (hook en vragen in matrix.ts) of in WIJK_TABEL staan. Geen ervaring per wijk, geen prijzen, geen beloftes.
export type GootRij = { waar: string; goot: string; lek: string; href?: string; label?: string };
export type GootTabel = { kop: string; rijen: GootRij[]; onder: string };

const ONDER = "Weet je niet welke goot je hebt, of staat je wijk er niet bij? Stuur tijdens of vlak na een bui een foto van je goot vanaf de straat via WhatsApp, of bel. Dan zeg ik wat ik zie, en je hoort vooraf wat het kost.";

export const GOOT_WIJK_TABEL: Record<string, GootTabel> = {
  "den-bosch": {
    kop: "Welke goot heb je in Den Bosch? Zo zie je waar hij vaak lekt",
    rijen: [
      { waar: "De binnenstad", goot: "Zinken goten aan oude panden dicht op elkaar, soms één goot tussen twee panden. De binnenstad is beschermd stadsgezicht.", lek: "Bij een naad, de uitloop of de goot tussen de panden. Ik herstel hem het liefst met materiaal dat bij het pand past. Wil je een ander materiaal, vraag dan eerst bij de gemeente na wat mag.", href: "/kennisbank/gedeelde-dakgoot-lekt/", label: "Dakgoot met de buren lekt" },
      { waar: "De Muntel en de Vliert", goot: "Huizen uit de jaren 20 en 30, vaak nog met zinken goten, soms als bakgoot achter een houten lijst.", lek: "Bij de naden, de hoeken en de uitloop naar de regenpijp. Een open naad soldeer ik. Is het zink nog goed maar lekt hij op meer plekken, dan kan ik de goot van binnen coaten.", href: "/diensten/dakgoot-solderen/", label: "Dakgoot solderen" },
      { waar: "Boschveld en de Kruiskamp", goot: "Rijtjes waar de goot vaak zonder onderbreking langs meerdere huizen loopt.", lek: "Op de grens met de buren, of op jouw stuk als dat op is. Dan vervang ik alleen jouw stuk, met een nette overgang naar de goot van de buren.", href: "/kennisbank/dakgoot-vervangen-rijtjeshuis/", label: "Dakgoot vervangen bij een rijtjeshuis" },
      { waar: "Maaspoort en Empel", goot: "Vaker kunststof goten.", lek: "Meestal in een verbinding of een losse beugel. Tikt de goot steeds op dezelfde plek, dan zit hij daar vaak te vast of is een verbinding losgeschoten. Dat herstel ik, meestal zonder nieuwe goot.", href: "/kennisbank/kunststof-dakgoot-lekt/", label: "Kunststof dakgoot lekt" },
      { waar: "Engelen en Bokhoven", goot: "Lage dijkhuizen en oude boerderijen aan de Maas, met een goot die laag en vaak onder de bomen langs de dijk hangt.", lek: "In de herfst zit hij snel vol, en dan loopt hij bij een bui over. Leegmaken is dan vaak genoeg.", href: "/werkgebied/den-bosch/goten-reinigen/", label: "Dakgoot schoonmaken in Den Bosch" },
    ],
    onder: ONDER,
  },
  rosmalen: {
    kop: "Welke goot heb je in Rosmalen? Zo zie je waar hij vaak lekt",
    rijen: [
      { waar: "Sparrenburg, Hondsberg en de andere wijken uit de jaren 60 en 70", goot: "Aan een deel van de rijtjes nog een zinken goot op houten gootklossen.", lek: "Waar een klos zacht wordt, zakt de goot een stukje en blijft na een bui water staan. Daar slijt het zink het snelst en gaat een naad lekken. Een open naad soldeer ik. Is een klos zacht, dan hoor je dat voordat ik verder ga.", href: "/diensten/dakgoot-solderen/", label: "Dakgoot solderen" },
      { waar: "Rijtjes waar het zink al vervangen is", goot: "Een kunststof goot.", lek: "Zitten de beugels te ver uit elkaar, dan buigt hij na een paar warme zomers door en loopt hij bij een flinke bui over op de laagste plek. Vaak hang ik hem opnieuw op afschot, met beugels op de goede afstand.", href: "/kennisbank/dakgoot-hangt-door/", label: "Dakgoot hangt door" },
      { waar: "De Maliskamp en Kruisstraat", goot: "Meer vrijstaande huizen en boerderijen, vaak met een lange goot langs het hele dak en soms een tweede goot aan een schuur of garage.", lek: "Waar zo'n lange goot in het midden is gaan hangen, blijft na een bui water staan, en daar gaat hij het eerst lekken.", href: "/diensten/dakgoot-vervangen/", label: "Dakgoot repareren of vervangen" },
      { waar: "De Groote Wielen", goot: "Jonge huizen, vaak met een kunststof goot.", lek: "Bij een verbinding waarvan het rubber is uitgedroogd, of een goot die zonder blad overloopt omdat hij niet goed op afschot hangt. Is je huis pas een paar jaar oud, kijk dan eerst of de bouwer het nog moet oplossen.", href: "/kennisbank/kunststof-dakgoot-lekt/", label: "Kunststof dakgoot lekt" },
    ],
    onder: ONDER,
  },
  vught: {
    kop: "Welke goot heb je in Vught? Zo zie je waar hij vaak lekt",
    rijen: [
      { waar: "De villawijken langs de Taalstraat en richting de Loonsebaan", goot: "Lange zinken goten, vaak als bakgoot achter een houten lijst, onder hoge bomen.", lek: "Waar het blad lang in de goot blijft liggen, wordt het zink na jaren dun en gaan de naden lekken. Lekt hij op één naad of hoek, dan herstel ik dat stuk. Is het zink over een groot stuk dun, dan is een nieuw stuk beter.", href: "/diensten/bakgoot-repareren/", label: "Bakgoot repareren" },
      { waar: "Oudere villa's en herenhuizen zonder goot aan de voorkant", goot: "Een bakgoot in de rand van het dak, of een verholen goot hoger in het dakvlak.", lek: "Het water komt binnen, bovenin de muur of op zolder, en niet langs de gevel. Vaak is de uitloop vrijmaken of een naad opnieuw solderen genoeg.", href: "/kennisbank/verholen-goot-lekt/", label: "Verholen goot lekt" },
      { waar: "Vught-Noord", goot: "Rijtjes, vaker met een kunststof goot.", lek: "In een verbinding waarvan het rubber hard is geworden, of waar de goot bij vorst een stukje uit is geschoven. Dan vervang ik dat verbindingsstuk. Hangt hij door, dan zet ik hem weer op afschot naar de regenpijp.", href: "/kennisbank/kunststof-dakgoot-lekt/", label: "Kunststof dakgoot lekt" },
      { waar: "De bosrand bij de IJzeren Man en de Vughtse Heide", goot: "Goten tussen dennen en eiken.", lek: "Dennennaalden glippen langs een bladvanger en zetten de uitloop naar de regenpijp dicht. Op die plek blijft water staan, en daar gaat een zinken goot na jaren lekken. Laat hem daarom vaker dan één keer per jaar leegmaken.", href: "/werkgebied/vught/goten-reinigen/", label: "Dakgoot schoonmaken in Vught" },
      { waar: "Helvoirt", goot: "Boerderijen en brede vrijstaande huizen met een lange goot.", lek: "Al het water van dat grote dakvlak loopt naar een of twee regenpijpen. Ligt er blad bij zo'n uitloop of is er een naad open, dan zie je dat bij een flinke bui meteen.", href: "/kennisbank/dakgoot-lekt-bij-regenpijp/", label: "Dakgoot lekt bij de regenpijp" },
    ],
    onder: ONDER,
  },
  // 24-12-2026: Waalwijk en Uden (AI-overzichten 78 en 65 vertoningen, 0 kliks; 'dakgoot lekkage waalwijk' 239 vertoningen op plek 32). Alleen feiten uit de hook en de vragen van hun eigen pagina in matrix.ts, zonder wijk-ervaring.
  waalwijk: {
    kop: "Welke goot heb je in Waalwijk? Zo zie je waar hij vaak lekt",
    rijen: [
      { waar: "Oudere huizen in Besoyen en Baardwijk", goot: "De regenpijp loopt onderaan de gevel de grond in, en het water gaat onder de bestrating door naar het riool.", lek: "De goot loopt over bij de uitloop terwijl hij nergens lek is, omdat de aansluiting in de grond is gezakt of vol wortels of zand zit. Zit het vlak onder de tegels, dan kan ik hem vaak opnieuw aansluiten. Zit het dieper in het riool, dan heb je een rioolbedrijf nodig.", href: "/diensten/regenpijp-vervangen/", label: "Regenpijp vervangen of repareren" },
      { waar: "Overal in Waalwijk, na een vorstperiode", goot: "Een goot waarin water bleef staan dat is bevroren.", lek: "IJs zet uit en duwt een naad of hoekstuk open, en dat zie je pas als het dooit. Dan herstel ik die plek en hang ik de goot weer op afschot, zodat er geen water meer in blijft staan.", href: "/kennisbank/dakgoot-lekt-na-vorst/", label: "Dakgoot lekt na de vorst" },
      { waar: "De oude kernen van Sprang-Capelle en Waspik", goot: "Nog veel zinken goten, en aan boerderijen en vrijstaande huizen aan de rand van de dorpen vaak een lange goot met maar één regenpijp.", lek: "Lekt zo'n goot op één naad of hoek, dan herstel ik vaak alleen die plek.", href: "/diensten/dakgoot-solderen/", label: "Dakgoot solderen" },
    ],
    onder: ONDER,
  },
  uden: {
    kop: "Welke goot heb je in Uden? Zo zie je waar hij vaak lekt",
    rijen: [
      { waar: "De woonwijken uit de jaren 70 en 80", goot: "Aan veel huizen hangt nog de eerste kunststof goot, met stukken die destijds aan elkaar zijn gelijmd.", lek: "Na zo'n veertig jaar zon en vorst wordt een lijmnaad bros, en dan lekt de goot bij een naad of hoek. Vaak is het genoeg om dat ene stuk te vervangen. Breekt het kunststof als je erop drukt, dan is een nieuwe goot slimmer.", href: "/kennisbank/kunststof-dakgoot-lekt/", label: "Kunststof dakgoot lekt" },
      { waar: "Dezelfde wijken, waar de goot overloopt zonder dat hij vol zit", goot: "Een goot op een beugel die verbogen of doorgeroest is.", lek: "Op die plek zakt de goot een stukje, blijft het water staan en loopt het bij een flinke bui over de rand. Ik hang hem op nieuwe beugels weer op afschot naar de regenpijp.", href: "/kennisbank/dakgoot-hangt-door/", label: "Dakgoot hangt door" },
      { waar: "Oudere panden rond de Markt", goot: "Nog zinken goten.", lek: "Bij een naad, een hoek of de uitloop. Is het zink verder stevig, dan soldeer ik de naad. Is het op meer plekken dun, dan kan de goot van binnen gecoat worden.", href: "/diensten/dakgoot-solderen/", label: "Dakgoot solderen" },
      { waar: "Volkel en Odiliapeel", goot: "Meer vrijstaande huizen en boerderijen, vaak met een lange goot langs het huis of een schuur.", lek: "In de herfst raakt die lange goot vol blad en loopt hij bij een bui over. Leegmaken is dan vaak genoeg.", href: "/diensten/goten-reinigen/", label: "Dakgoot schoonmaken" },
    ],
    onder: ONDER,
  },
  boxtel: {
    kop: "Welke goot heb je in Boxtel? Zo zie je waar hij vaak lekt",
    rijen: [
      { waar: "Selissen en de andere naoorlogse wijken", goot: "Rijtjes waar de goot van het ene huis doorloopt in die van de buren, met een naad op de grens.", lek: "Op die naad, en het water komt vaak een stukje verderop naar beneden, soms bij de buren. Ik kijk over de hele lengte en laat met een foto zien aan welke kant het lek zit.", href: "/kennisbank/gedeelde-dakgoot-lekt/", label: "Dakgoot met de buren lekt" },
      { waar: "Rijtjes waar de buren al kunststof hebben en jij nog zink", goot: "Een overgangsstuk van kunststof naar zink op de grens.", lek: "Kunststof zet bij warmte en kou meer uit dan zink, en juist die overgang laat na een paar jaar los. Dan maak ik op de grens een nette overgang.", href: "/diensten/dakgoot-vervangen/", label: "Dakgoot repareren of vervangen" },
      { waar: "Zinken goten die op een paar plekken lekken", goot: "Een zinken goot die nog stevig hangt.", lek: "Lekt hij bij één naad, dan soldeer ik die liever. Lekt hij op meer plekken of is het zink over een stuk dun, dan kan ik hem van binnen coaten.", href: "/diensten/dakgoot-coaten/", label: "Dakgoot coaten" },
      { waar: "De oude kern en de straten richting de Dommel", goot: "Erkers en luifels met een eigen klein gootje, vaak van zink.", lek: "Bij een naad of hoek, of het gootje zit vol blad en loopt over tegen de gevel. Wordt het binnen nat boven het raam, dan kijk ik ook naar de strook lood waar het dakje tegen de gevel zit.", href: "/diensten/zinken-dak-repareren/", label: "Zinken dakje of luifel repareren" },
    ],
    onder: ONDER,
  },
  // 24-12-2026: Oss en Veghel ('dakgoot lekkage oss' plek 9,7 tot 16,2; gootpagina Veghel plek 9,5, 'dakgoot lekkage veghel' 260 vertoningen, 0 kliks). Alleen feiten uit de hook en de vragen van hun eigen pagina in matrix.ts. Oisterwijk en Sint-Michielsgestel blijven zonder tabel, als vergelijking.
  oss: {
    kop: "Welke goot heb je in Oss? Zo zie je waar hij vaak lekt",
    rijen: [
      { waar: "Ussen en andere naoorlogse wijken", goot: "Bij een deel van de rijtjeshuizen loopt de regenpijp niet buiten langs de gevel, maar binnen in de muur of door een kast naar beneden.", lek: "Bij de aansluiting van de uitloop op die pijp, of de uitloop zit vol blad. Buiten zie je niets, binnen wordt het nat bovenin de muur of in de kast op de overloop. Dat los ik boven bij de goot op. Lekt de pijp zelf verderop in de muur, dan heb je eerder een loodgieter nodig.", href: "/kennisbank/regenpijp-in-de-muur-lekt/", label: "Regenpijp in de muur lekt" },
      { waar: "De Ruwaard en Schadewijk", goot: "Rijtjes waar de goot vaak doorloopt naar de buren.", lek: "Is alleen jouw stuk op, dan vervang ik dat stuk en sluit ik het netjes aan op de goot van de buren, zodat het op de grens niet gaat lekken.", href: "/kennisbank/gedeelde-dakgoot-lekt/", label: "Dakgoot met de buren lekt" },
      { waar: "Berghem en Geffen", goot: "Vrijstaande huizen en twee-onder-een-kappers met naast het huis een garage of berging met een eigen, lagere goot.", lek: "Bij een naad of hoek van die lage goot, die vaak net zo oud is als de goot van het huis. Een naad in zink soldeer ik, bij kunststof vervang ik het hoek- of verbindingsstuk.", href: "/diensten/dakgoot-solderen/", label: "Dakgoot solderen" },
    ],
    onder: ONDER,
  },
  veghel: {
    kop: "Welke goot heb je in Veghel? Zo zie je waar hij vaak lekt",
    rijen: [
      { waar: "Erp en Boerdonk", goot: "Langgevelboerderijen en oude woonboerderijen met een lange, lage goot over de hele voorgevel, en vaak een tweede goot aan de schuur of stal ernaast.", lek: "In het midden, waar zo'n goot na veel jaren tussen de haken door zakt en na een bui water blijft staan. Ik hang hem opnieuw op, met extra haken waar dat nodig is. Is hij op die plek dun of roestig, dan vervang ik dat stuk.", href: "/kennisbank/dakgoot-hangt-door/", label: "Dakgoot hangt door" },
      { waar: "De nieuwere huizen in Veghel zelf", goot: "Vooral kunststof goten, die uitzetten als het warm is en krimpen bij vorst.", lek: "Na een paar jaar schiet een hoekstuk of eindstuk los. Vaak is het genoeg om de goot weer op afschot te hangen of één hoekstuk te vervangen.", href: "/kennisbank/kunststof-dakgoot-lekt/", label: "Kunststof dakgoot lekt" },
      { waar: "Zinken goten en bakgoten die nog stevig hangen", goot: "Zink dat op een paar plekken dun is of kleine gaatjes heeft.", lek: "Lekt hij op één naad, dan soldeer ik die liever. Is hij op een paar plekken dun, dan kan ik hem van binnen coaten, op een droge dag als het niet vriest.", href: "/diensten/dakgoot-coaten/", label: "Dakgoot coaten" },
    ],
    onder: ONDER,
  },
};
