// 27-12-2026: per plaats waar de storm het dak het eerst pakt en wat je dan doet, voor de pagina's stormschade per plaats. Alleen feiten die al op die pagina's (hook en vragen in matrix.ts) staan, in eigen korte woorden. Geen ervaring per wijk, geen prijzen, geen beloftes.
export type StormRij = { waar: string; dak: string; wat: string; href?: string; label?: string };
export type StormTabel = { kop: string; rijen: StormRij[]; onder: string };

export const STORM_WIJK_TABEL: Record<string, StormTabel> = {
  // 27-12-2026: Den Bosch (stormschade na twee maanden nog niet in de paginalijst van Search Console). Alleen feiten uit de hook en de vragen van die pagina in matrix.ts.
  "den-bosch": {
    kop: "Waar pakt de storm je dak in Den Bosch het eerst? Zo zie je waar je na een storm kijkt",
    rijen: [
      { waar: "De binnenstad", dak: "Smalle, hoge panden met een steil dak en een topgevel aan de straat, vaak tegen het pand van de buren.", wat: "De pannen langs de rand van de topgevel en de rij vlak onder de nok. Valt er iets op de stoep, houd mensen dan weg onder je dakrand, en bel 112 als er iets los hangt dat kan vallen. Een open plek dek ik eerst af, ook als die op de grens met de buren ligt.", href: "/diensten/stormschade/", label: "Stormschade aan je dak" },
      { waar: "De Muntel, het Zand en de Graafsewijk", dak: "Huizen van voor de oorlog met een steil dak, vaak zonder folie onder de pannen en soms met een bakgoot achter een houten lijst.", wat: "Kijk eerst naar het lood aan de voet van de schoorsteen, dan naar de rand en de rij onder de nok. Ligt er een tak of een stuk pan in de bakgoot, dan kan het water bij de volgende bui de muur in lopen. Kijk na de eerste bui op zolder of het hout droog is gebleven.", href: "/kennisbank/stormschade-eerste-hulp/", label: "Stormschade: eerste hulp" },
      { waar: "Maaspoort en Empel", dak: "Daken aan de kant van de Maas, waar de wind over open land vrij spel heeft, met gevelpannen die met een schroef of haak vastzitten.", wat: "Een nokvorst op oude specie, een pan naast een dakraam, of een gevelpan waarvan de schroef of haak is doorgeroest. Ik zet ze weer vast, waar nodig met een stormhaak.", href: "/kennisbank/gevelpannen-los/", label: "Gevelpannen los na storm" },
      { waar: "Bergingen en aanbouwen met een plat dak in Maaspoort en Empel", dak: "Een plat dak met dakbedekking en een rand of trim.", wat: "Is de dakbedekking losgewaaid, ga er dan niet op staan en leg er geen stenen of tegels op. Maak vanuit een raam boven een foto. Een open stuk dek ik eerst af, zodat het binnen droog blijft.", href: "/kennisbank/plat-dak-losgewaaid-na-storm/", label: "Plat dak losgewaaid na storm" },
      { waar: "Bij een dakraam", dak: "Een dakraam in het pannendak.", wat: "Klapt het raam bij een windstoot open, dan tilt de wind soms ook de pannen ernaast op. Is het glas stuk of zit een scharnier los, dan heb je de leverancier van het raam nodig. De pannen en het lood om het raam maak ik weer dicht.", href: "/diensten/dakraam-lekkage/", label: "Lekkend dakraam repareren" },
    ],
    onder: "Ligt er iets op straat of zit er een gat in je dak? Blijf beneden, ga niet zelf het dak op en maak vanaf de overkant van de straat een foto. Stuur die via WhatsApp of bel, dag en nacht. Een open plek dek ik eerst af, en je hoort vooraf wat het kost.",
  },
};
