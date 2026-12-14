// 15-12-2026: keuzetabel 'Wat zie je? / Wat is het meestal? / Wat doe je nu?' onder de tekst van veelbezochte uitleg die nog geen tik op Bellen of WhatsApp kreeg. Alleen feiten die al in het artikel staan. Geen bedragen, geen beloftes. Een link wijst eerst naar de dienstpagina (les 223).
export type TabelRij = { a: string; b: string; c: string; link?: string; href?: string };
export type ArtikelTabel = { kop: string; kolommen: [string, string, string]; rijen: TabelRij[]; onder: string; bijgewerkt: string };
export const ARTIKEL_TABEL: Record<string, ArtikelTabel> = {
  // 15-12-2026: lekkage bij een dakdoorvoer, de best bezochte uitleg (55 bezoeken in 28 dagen, 44 kliks op plek 5,9, 0 tikken).
  "lekkage-bij-dakdoorvoer": {
    kop: "Waar lekt het bij je pijp? Zo zie je wat het meestal is",
    kolommen: ["Wat zie je?", "Wat is het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Een natte plek bovenaan de pijp, waar hij door het dak gaat, alleen bij of vlak na regen", b: "De rubberen kraag rond de pijp is uitgedroogd, gescheurd of gezakt", c: "Ik vervang de kraag of de doorvoerpan.", link: "dakdoorvoer plaatsen of herstellen", href: "/diensten/dakdoorvoer/" },
      { a: "Het lekt sinds een storm, of sinds er iemand op het dak heeft gestaan", b: "De doorvoerpan is gebarsten of verschoven", c: "Ik leg een passende doorvoerpan.", link: "dakdoorvoer plaatsen of herstellen", href: "/diensten/dakdoorvoer/" },
      { a: "Rond de pijp zit een rand kit die loslaat", b: "De kier is ooit dichtgekit, en kit houdt maar een paar jaar", c: "Geen nieuwe laag kit: ik vervang de kraag of de doorvoerpan.", link: "dakdoorvoer plaatsen of herstellen", href: "/diensten/dakdoorvoer/" },
      { a: "Druppels verspreid over de hele pijp, ook op droge, koude dagen", b: "Condens in de pijp, geen lek", c: "Dan helpt een reparatie op het dak niet.", link: "condens of lekkage op zolder", href: "/kennisbank/condens-of-lekkage-op-zolder/" },
      { a: "Het druppelt binnen uit een verbinding van de pijp van de cv-ketel", b: "Een lek in de pijp zelf", c: "Dat is werk voor je installateur. De aansluiting op het dak maak ik wel dicht." },
      { a: "Het lekt sinds er een leiding van een warmtepomp of airco door het dak gaat", b: "De leiding gaat door of onder een gewone pan", c: "Is hij net geplaatst, vraag dan eerst de installateur. Anders maak ik de doorvoer dicht.", link: "lekkage sinds de warmtepomp of airco", href: "/kennisbank/lekkage-warmtepomp-of-airco/" },
      { a: "Water rond een pijp op een plat dak", b: "De manchet in de dakbedekking laat los, of de dakbedekking rond de pijp is gescheurd", c: "Stuur een foto van de pijp en het dak eromheen, dan kijk ik mee.", link: "platte daken", href: "/diensten/platte-daken/" },
    ],
    onder: "Twijfel je bij welke rij jij hoort? Stuur een foto van de pijp op je dak vanaf de straat en van de natte plek binnen via WhatsApp. Je hoort vooraf wat het kost.",
    bijgewerkt: "2026-12-15",
  },
};
