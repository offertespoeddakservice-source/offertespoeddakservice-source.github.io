// 13-12-2026: per plaats welk soort huis waar staat, en waar een lek bij zo'n huis vaak begint. Alleen feiten die al op de plaatspagina of de pagina's per klus van die plaats staan. Geen ervaring per wijk, geen prijzen, geen beloftes.
export type WijkRij = { waar: string; huis: string; lek: string; href?: string; label?: string };
export type WijkTabel = { kop: string; rijen: WijkRij[]; onder: string };

const ONDER = "Staat jouw wijk er niet bij, of twijfel je? Stuur een foto van de natte plek en van je dak vanaf de straat via WhatsApp, of bel. Dan zeg ik wat ik zie, en je hoort vooraf wat het kost.";

export const WIJK_TABEL: Record<string, WijkTabel> = {
  "den-bosch": {
    kop: "Welk huis heb je in Den Bosch? Zo zie je waar een lek vaak begint",
    rijen: [
      { waar: "De binnenstad", huis: "Monumenten en oude panden dicht op elkaar, met steile pannendaken. De binnenstad is beschermd stadsgezicht.", lek: "Bij lood en zinken goten die er vaak al tientallen jaren liggen, ook bij de goten tussen de panden. Ik herstel met materiaal dat past bij wat er ligt.", href: "/werkgebied/den-bosch/daklekkage/", label: "Daklekkage in Den Bosch" },
      { waar: "De Muntel, het Zand, de Graafsewijk en de Vliert", huis: "Veel huizen van voor de oorlog, vaak met een steil pannendak en een schoorsteen.", lek: "Bij het lood rond de schoorsteen, en bij de goot, die bij een deel van deze huizen in de rand van het dak ligt.", href: "/kennisbank/jaren-30-huis-dak-lekt/", label: "Het dak van een jaren 30-huis" },
      { waar: "Boschveld en de Kruiskamp", huis: "Rijtjes van kort na de oorlog, vaak zonder folie onder de pannen en met de nok nog in specie.", lek: "Bij een pan die is gaan schuiven of is gescheurd, bij brokkelende specie onder de nok, of bij oud lood rond de schoorsteen.", href: "/werkgebied/den-bosch/dakreparatie/", label: "Dakreparatie in Den Bosch" },
      { waar: "Maaspoort en Empel", huis: "Grotendeels gebouwd vanaf de jaren 80, vaak met een aanbouw of berging met een plat dak.", lek: "Bij de gevelpannen langs de zijkant van het dak, en bij een naad, de rand of de afvoer van het platte dak.", href: "/diensten/platte-daken/", label: "Lekkend plat dak repareren" },
      { waar: "Engelen en Bokhoven", huis: "Lage dijkhuizen en oude boerderijen aan de Maas.", lek: "Bij de goot, die laag en vaak onder de bomen langs de dijk hangt. In de herfst zit hij snel vol, en dan loopt hij bij een bui over.", href: "/werkgebied/den-bosch/goten-reinigen/", label: "Dakgoot schoonmaken in Den Bosch" },
      { waar: "Nuland en Vinkel", huis: "Veel gezinswoningen en twee-onder-een-kappers, en op steeds meer daken zonnepanelen.", lek: "Lekt het sinds de panelen erop liggen, dan eerst bij de plek waar de kabel door het dak naar binnen gaat.", href: "/kennisbank/lekkage-bij-zonnepanelen/", label: "Lekkage bij zonnepanelen" },
    ],
    onder: ONDER,
  },
  rosmalen: {
    kop: "Welk huis heb je in Rosmalen? Zo zie je waar een lek vaak begint",
    rijen: [
      { waar: "Molenhoek en Sparrenburg", huis: "Veel rijtjeshuizen uit de jaren 60 en 70 met een schuin pannendak.", lek: "Bij de nok, bij losse pannen langs de windveer en bij de goot.", href: "/werkgebied/rosmalen/dakreparatie/", label: "Dakreparatie in Rosmalen" },
      { waar: "De Groote Wielen", huis: "De jongste wijk, grotendeels na 2000 gebouwd: jonge daken, veel zonnepanelen en veel platte daken of platte aanbouwen.", lek: "Zelden bij de pannen. Eerder waar een pijp, leiding of kabel door het dak gaat, bij de afvoer of langs de rand.", href: "/werkgebied/rosmalen/daklekkage/", label: "Daklekkage in Rosmalen" },
      { waar: "De Maliskamp en het oude dorp", huis: "Meer vrijstaande huizen met een schoorsteen.", lek: "Bij het lood rond de voet van de schoorsteen.", href: "/diensten/lood-vervangen/", label: "Lood bij de schoorsteen" },
    ],
    onder: ONDER,
  },
  vught: {
    kop: "Welk huis heb je in Vught? Zo zie je waar een lek vaak begint",
    rijen: [
      { waar: "Villa's en herenhuizen van voor de oorlog", huis: "Vaak een steil dak met keramische pannen, soms een schilddak.", lek: "Bij het oude lood rond de schoorsteen en langs de muren, in de kilgoten waar blad blijft liggen, en bij losse nok- en hoekvorsten.", href: "/werkgebied/vught/daklekkage/", label: "Daklekkage in Vught" },
      { waar: "Vught-Noord", huis: "Rijtjeshuizen, vaak met een aanbouw of berging met een plat dak.", lek: "Bij de pannen en de goot, en bij de afvoer of een naad van het platte dak, waar blad en naalden naartoe schuiven.", href: "/werkgebied/vught/dakreparatie/", label: "Dakreparatie in Vught" },
      { waar: "De bosrand bij de IJzeren Man en de Vughtse Heide", huis: "Huizen tussen dennen en eiken.", lek: "In de goot: dennennaalden glijden door een bladvanger en zetten de uitloop naar de regenpijp dicht. Loopt je goot over terwijl er weinig blad in ligt, dan zit het vaak daar.", href: "/werkgebied/vught/goten-reinigen/", label: "Dakgoot schoonmaken in Vught" },
      { waar: "Helvoirt en Cromvoirt", huis: "Veel vrijstaande huizen en oude boerderijen met een breed pannendak, vaak met hoge bomen eromheen.", lek: "Bij de nok en de pannen langs de rand van het dak, en bij een goot vol blad.", href: "/diensten/nokvorsten-vervangen/", label: "Nokvorsten repareren of vervangen" },
    ],
    onder: ONDER,
  },
  // 13-12-2026: Veghel en Oss, alleen feiten van hun eigen pagina's.
  veghel: {
    kop: "Welk huis heb je in Veghel? Zo zie je waar een lek vaak begint",
    rijen: [
      { waar: "De woonwijken uit de jaren 70 en 80", huis: "Rijtjes en twee-onder-een-kappers onder een schuin pannendak, vaak met een dakraam aan de achterkant.", lek: "Onder het dakraam: na zo'n veertig jaar is het gootstuk of het lood onder het raam vaak op, terwijl het glas nog goed is.", href: "/werkgebied/veghel/daklekkage/", label: "Daklekkage in Veghel" },
      { waar: "Dezelfde rijtjes, bij de nok en de onderste rij pannen", huis: "Daken van zo'n veertig jaar oud.", lek: "Bij nokvorsten die nog in specie liggen die na jaren bros wordt, en bij de onderste rij pannen als er vogels onder zitten.", href: "/werkgebied/veghel/dakreparatie/", label: "Dakreparatie in Veghel" },
      { waar: "Erp, Zijtaart en Eerde", huis: "Veel vrijstaande huizen en boerderijen, vaak met een schuur of oude stal.", lek: "Bij het pannendak van de schuur of bij golfplaten. In grijze golfplaten van voor 1994 kan asbest zitten, en daarin boor of zaag ik niet.", href: "/diensten/golfplaten-vervangen/", label: "Golfplaten vervangen" },
    ],
    onder: ONDER,
  },
  oss: {
    kop: "Welk huis heb je in Oss? Zo zie je waar een lek vaak begint",
    rijen: [
      { waar: "Rond het centrum, zoals Schadewijk", huis: "Oudere rijtjes en arbeiderswoningen, vaak met een schoorsteen waarin al lang niet meer gestookt wordt.", lek: "Bij het lood rond de voet van de schoorsteen. Valt er regen in het open kanaal, dan komt er na een tijd een vochtplek op de schoorsteenmuur binnen.", href: "/kennisbank/vochtplek-schoorsteen-binnen/", label: "Vochtplek op de schoorsteen binnen" },
      { waar: "De Ruwaard", huis: "Grotendeels gebouwd in de jaren 70 en 80, met veel huizen met een dakraam en een platte uitbouw.", lek: "Bij het dakraam en bij de platte uitbouw.", href: "/werkgebied/oss/daklekkage/", label: "Daklekkage in Oss" },
      { waar: "Ussen", huis: "Bij een deel van de huizen loopt de regenpijp binnen in de muur.", lek: "Bij de uitloop van de goot naar die pijp, of bij een verbinding lager in de pijp.", href: "/werkgebied/oss/dakgoot-vervangen/", label: "Dakgoot repareren in Oss" },
      { waar: "Berghem, Geffen en de dorpen langs de Maas", huis: "Meer vrijstaande huizen, dijkhuizen en oude boerderijen met een breed pannendak, vaak vrij in het open land.", lek: "Na een storm eerst bij de pannen langs de zijkant van het dak en bij de houten windveer.", href: "/diensten/windveer-vervangen/", label: "Windveer vervangen of vastzetten" },
    ],
    onder: ONDER,
  },
};
