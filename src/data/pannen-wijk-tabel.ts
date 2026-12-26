// 26-12-2026: per plaats welk pannendak waar ligt en wat er vaak los of kapot gaat, voor de pagina's dakreparatie per plaats. Alleen feiten die al op die pagina's (hook en vragen in matrix.ts) staan, in eigen korte woorden. Geen ervaring per wijk, geen prijzen, geen beloftes.
export type PannenRij = { waar: string; dak: string; wat: string; href?: string; label?: string };
export type PannenTabel = { kop: string; rijen: PannenRij[]; onder: string };

const ONDER = "Staat je wijk er niet bij, of weet je niet wat er op je dak ligt? Maak vanaf de overkant van de straat een foto van je dak met de zoom van je telefoon, en stuur die via WhatsApp of bel. Ga zelf niet het dak op. Je hoort vooraf wat het kost.";

export const PANNEN_WIJK_TABEL: Record<string, PannenTabel> = {
  "den-bosch": {
    kop: "Welk pannendak heb je in Den Bosch? Zo zie je wat er vaak los of kapot gaat",
    rijen: [
      { waar: "Den Bosch-Zuid en de Graafsewijk", dak: "Huizen uit de jaren 20 en 30, vaak met een steil pannendak. Soms ligt er een model pan dat niet meer gemaakt wordt.", wat: "Een gebroken pan valt op zo'n dak direct op. Ik zoek een pan die in vorm en kleur aansluit. Lukt dat niet, dan leg ik een goede pan van een plek die je vanaf de straat niet ziet op de kapotte plek.", href: "/diensten/dakpannen-vervangen/", label: "Dakpannen repareren of vervangen" },
      { waar: "Dezelfde oude huizen, gezien vanaf zolder", dak: "Op een deel ervan liggen de pannen nog direct op de panlatten, zonder folie eronder.", wat: "Smalle streepjes daglicht horen daar vaak bij. Zie je een grotere driehoek licht, of is het hout na een bui nat, dan ligt er meestal een pan scheef of is er een gebroken.", href: "/kennisbank/licht-tussen-dakpannen/", label: "Licht tussen je dakpannen" },
      { waar: "Maaspoort en Empel", dak: "Daken uit de jaren 80 en 90, met langs de schuine zijkant gevelpannen die met een schroef of haak vastzitten.", wat: "Is die schroef of haak doorgeroest, dan tilt een harde windstoot de pan op, en na de storm ligt hij scheef of in de tuin. Ik zet hem opnieuw vast en vervang wat gebroken is.", href: "/kennisbank/gevelpannen-los/", label: "Gevelpannen los na storm" },
      { waar: "De binnenstad", dak: "Hoge panden aan smalle straten, soms een monument.", wat: "Vaak kom ik via een dakraam, een dakluik of een plat dak aan de achterkant bij de pannen. Kan dat niet veilig, dan hoor je vooraf dat er een steiger of hoogwerker nodig is. Bij een monument of een ander model pan vraag je eerst bij de gemeente na wat mag.", href: "/kennisbank/dak-monument-repareren/", label: "Dak van een monument repareren" },
      { waar: "Nuland en Vinkel", dak: "Sinds 2015 deel van de gemeente 's-Hertogenbosch. In de dorpskern gewone pannendaken, aan de rand boerderijen en vrijstaande huizen met een groot dakvlak.", wat: "In de kern gaat bij harde wind meestal een pan of vorst schuiven. Een groot dakvlak aan de rand vangt de volle wind, en daar trekt het vooral aan de nok en de randen.", href: "/diensten/nokvorsten-vervangen/", label: "Nokvorsten repareren of vervangen" },
    ],
    onder: ONDER,
  },
  // 26-12-2026: Vught ('dakreparatie vught' 191 vertoningen op plek 57,7; pagina 679 op plek 48,1, 0 kliks). Alleen feiten uit de hook en de vragen van die pagina in matrix.ts.
  vught: {
    kop: "Welk pannendak heb je in Vught? Zo zie je wat er vaak los of kapot gaat",
    rijen: [
      { waar: "Vooroorlogse villa's", dak: "Vaak een schilddak, dat aan alle vier de kanten schuin afloopt, met hoekvorsten op de hoeken en vorsten op de nok. Op oudere daken liggen die nog in specie.", wat: "Wordt de specie bros, dan gaat bij harde wind een vorst schuiven en loopt de regen langs de hoek naar binnen. Eén losse vorst zet ik weer vast. Is de specie overal op, dan leg ik de nok en de hoeken opnieuw.", href: "/diensten/nokvorsten-vervangen/", label: "Nokvorsten repareren of vervangen" },
      { waar: "Oudere daken zonder folie", dak: "Pannen die direct op de panlatten liggen, zonder folie of beschot eronder.", wat: "Rot er na veel jaren een lat, dan zakt een rij pannen en zie je vanaf de straat een golf in het dak. Meestal hoeft dan niet het hele dak eraf: ik vervang de lat en leg de pannen weer recht.", href: "/diensten/dakpannen-vervangen/", label: "Dakpannen repareren of vervangen" },
      { waar: "Villa's met keramische pannen", dak: "Soms een model pan dat niet meer gemaakt wordt, en soms is het huis een monument.", wat: "Ik zoek een pan die in vorm en kleur past, of ik leg een goede pan van de achterkant op de kapotte plek. Bij een monument vraag je eerst bij de gemeente Vught na wat mag.", href: "/kennisbank/dak-monument-repareren/", label: "Dak van een monument repareren" },
      { waar: "Vught-Noord", dak: "Gewone rijtjeshuizen met een pannendak.", wat: "Ook één scheve of gebroken pan is de moeite waard: door één open plek komt bij elke bui water op de latten en de folie. Een verschoven pan schuif ik terug, een gebroken pan vervang ik door een die past.", href: "/kennisbank/dakpan-kapot-of-verschoven/", label: "Dakpan kapot of verschoven" },
    ],
    onder: ONDER,
  },
  // 26-12-2026: Rosmalen (plaatspagina 139 AI-vertoningen, 0 kliks; 'daklekkage rosmalen' plek 41,9). Alleen feiten uit de hook en de vragen van die pagina in matrix.ts, zonder dorpen van de gemeente Oss.
  rosmalen: {
    kop: "Welk pannendak heb je in Rosmalen? Zo zie je wat er vaak los of kapot gaat",
    rijen: [
      { waar: "Oudere huizen met een nieuwe warmtepomp of airco", dak: "Soms gaan de leidingen van de buitenunit door een pan waar een gat in is gemaakt.", wat: "Is die doorvoer niet goed afgewerkt, dan loopt de regen langs de leiding naar binnen, en dat zie je vaak pas weken later op zolder. Is de leiding net geplaatst, bel dan eerst de installateur. Anders vervang ik de pan door een passende doorvoerpan.", href: "/diensten/dakdoorvoer/", label: "Dakdoorvoer plaatsen of herstellen" },
      { waar: "Hoekhuizen in Sparrenburg en Molenhoek", dak: "Een houten windveer langs de schuine zijkant van het dak.", wat: "Laat de windveer los of wordt het hout zacht, dan gaan de pannen erboven bij harde wind schuiven. Een goede windveer zet ik vast, een rotte vervang ik, en daarna zet ik de pannen weer vast.", href: "/diensten/windveer-vervangen/", label: "Windveer vervangen" },
      { waar: "Rijtjes in Molenhoek en Sparrenburg", dak: "Op een deel ligt nog het eerste pannendak, met een nok in specie.", wat: "Een scheve pan bereik ik meestal met een ladder vanaf de voortuin of via een achterom. Komt er bij elke storm iets los of brokkelt de nok over de hele lengte af, dan zeg ik eerlijk of vernieuwen slimmer is.", href: "/diensten/dakrenovatie/", label: "Dakrenovatie" },
      { waar: "De Groote Wielen", dak: "Een pannendak met zonnepanelen erop.", wat: "Ligt een pan naast de panelen of in de rij erboven of eronder, dan kan ik er meestal bij. Ligt hij echt onder een paneel, dan haalt je installateur dat paneel eerst los, want aan de panelen zelf werk ik niet.", href: "/kennisbank/lekkage-bij-zonnepanelen/", label: "Lekkage bij zonnepanelen" },
    ],
    onder: ONDER,
  },
  // 27-12-2026: Veghel (pagina 561 vertoningen op plek 57,5, 'dakreparatie veghel' 117 op plek 32,6, 0 kliks). Alleen feiten uit de hook en de vragen van die pagina in matrix.ts, in eigen korte woorden, zonder zinnen letterlijk over te nemen. Vlijmen, Waalwijk, Oss en Boxtel blijven zonder tabel als vergelijking.
  veghel: {
    kop: "Welk pannendak heb je in Veghel? Zo zie je wat er vaak los of kapot gaat",
    rijen: [
      { waar: "Bolken en de andere woonwijken", dak: "Rijtjeshuizen met een pannendak, vaak zonder vogelwering onder de onderste rij.", wat: "Mussen en spreeuwen duwen met hun nest de onderste pannen omhoog, en dan waait de regen eronder. Buiten het broedseizoen leg ik de pannen weer goed en zet ik er kunststof vogelwering onder.", href: "/diensten/vogelwering/", label: "Vogelwering" },
      { waar: "Rijen waar de buren hun dak al lieten vernieuwen", dak: "Op de grens twee soorten pannen naast elkaar, met een overgang die het water moet tegenhouden.", wat: "Die overgang gaat na een paar jaar nogal eens open. Ik kijk aan beide kanten, en zit het aan de kant van de buren, dan zeg ik dat eerlijk.", href: "/kennisbank/lekkage-na-dakwerk-buren/", label: "Lekt het sinds de buren hun dak lieten doen?" },
      { waar: "Rijtjes en twee-onder-een-kappers", dak: "Een nok die nog in specie ligt.", wat: "Wordt de specie bros, dan zie je brokjes in de goot of ligt een nokvorst scheef. Ik leg losse vorsten opnieuw vast, of leg een droge nok met klemmen als dat beter past.", href: "/diensten/nokvorsten-vervangen/", label: "Nokvorsten repareren of vervangen" },
      { waar: "Boerderijen en vrijstaande huizen in Erp, Eerde en Zijtaart", dak: "Vaak een groot dak.", wat: "Moet er elk jaar wel ergens een pan terug, dan kan een heel dakvlak vernieuwen slimmer zijn. Zulk werk plannen we ruim vooruit, en ik zeg eerst eerlijk of repareren nog genoeg is.", href: "/diensten/dakrenovatie/", label: "Dakrenovatie" },
    ],
    onder: ONDER,
  },
  // 27-12-2026: Oisterwijk (pagina 399 vertoningen op plek 50, 0 kliks). Alleen feiten uit de hook en de vragen van die pagina in matrix.ts, in eigen korte woorden.
  oisterwijk: {
    kop: "Welk pannendak heb je in Oisterwijk? Zo zie je wat er vaak los of kapot gaat",
    rijen: [
      { waar: "De lanen met hoge bomen vlak naast het dak", dak: "Pannen waar een tak overheen hangt.", wat: "De tak schuurt bij elke windvlaag, slijt de toplaag van de pannen weg of duwt ze uit de sluiting, en dan waait de regen eronder. Ik leg ze terug en vervang wat gebroken is. De boom laat je snoeien door een hovenier of boomverzorger.", href: "/kennisbank/tak-of-boom-op-dak/", label: "Tak of boom op je dak" },
      { waar: "Oude villa's met klimop of wilde wingerd tegen de gevel", dak: "Ranken die over de dakrand onder de onderste pannen kruipen.", wat: "Ze tillen de pannen langzaam op. Ik haal de ranken eronder vandaan en leg de pannen weer goed. Trek ze er niet zelf vanaf de ladder uit, want dan trek je de pannen mee.", href: "/kennisbank/klimop-op-dak-of-in-dakgoot/", label: "Klimop op je dak of in je goot" },
      { waar: "Daken in de schaduw", dak: "Oude pannen die na een bui lang vochtig blijven.", wat: "Na een nacht met vorst kan zo'n pan schilferen of een haarscheurtje krijgen. Een gebarsten pan vervang ik door een die in vorm en kleur past. Daken ontmossen doe ik niet.", href: "/kennisbank/vorstschade-dakpannen/", label: "Vorstschade aan dakpannen" },
      { waar: "Boerderijen bij Haaren en Moergestel", dak: "Een groot pannendak in het open land, en een schuur waar de pannen vaak direct op de latten liggen.", wat: "De wind pakt vooral de nok en de pannen langs de rand. Op de schuur kijk ik of de latten onder een gebroken pan nog goed zijn. Golfplaten van voor 1994 laat je eerst op asbest onderzoeken.", href: "/diensten/nokvorsten-vervangen/", label: "Nokvorsten repareren of vervangen" },
      { waar: "Huizen onder de bomen met een houten windveer", dak: "Een windveer die groen wordt en waarvan de verf loslaat.", wat: "Is het hout nog hard, dan is schilderen vaak genoeg. Brokkelt het af of hangt een plank los, dan vervang ik de windveer en zet ik de pannen langs de zijkant weer vast.", href: "/diensten/windveer-vervangen/", label: "Windveer vervangen" },
    ],
    onder: ONDER,
  },
};
