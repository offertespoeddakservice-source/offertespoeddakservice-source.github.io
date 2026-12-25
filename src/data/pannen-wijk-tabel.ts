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
};
