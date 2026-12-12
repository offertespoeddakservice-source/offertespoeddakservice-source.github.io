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
  // 13-12-2026: Eindhoven, Helmond en Breda, alleen feiten van hun eigen pagina's, zonder spoedbelofte.
  eindhoven: {
    kop: "Welk huis heb je in Eindhoven? Zo zie je waar een lek vaak begint",
    rijen: [
      { waar: "Het Villapark in Stratum, en Philipsdorp", huis: "Villa's en herenhuizen van voor de oorlog, met een steil pannendak, lood rond de schoorsteen en zinken goten.", lek: "Meestal in het oude lood rond de schoorsteen of in een naad van de zinken goot.", href: "/werkgebied/eindhoven/daklekkage/", label: "Daklekkage in Eindhoven" },
      { waar: "Woensel-Noord", huis: "Vooral rijtjes uit de jaren 60, 70 en 80.", lek: "Bij nokvorsten die nog in specie liggen en losraken, of bij een goot die is gaan doorhangen en bij een flinke bui overloopt.", href: "/diensten/nokvorsten-vervangen/", label: "Nokvorsten repareren of vervangen" },
    ],
    onder: "Eindhoven is voor mij zo'n 40 minuten rijden, dus een klus plannen we vooraf samen in. Stuur een foto van de natte plek en van je dak vanaf de straat via WhatsApp, dan hoor je eerlijk wanneer ik kan komen en vooraf wat het kost.",
  },
  helmond: {
    kop: "Welk huis heb je in Helmond? Zo zie je waar een lek vaak begint",
    rijen: [
      { waar: "De oude straten rond het centrum", huis: "Oudere woningen uit de tijd dat Helmond draaide op textiel, soms met een zinken bakgoot in de rand van het dak.", lek: "Bij een gescheurde naad of dun geworden zink in die bakgoot.", href: "/diensten/bakgoot-repareren/", label: "Bakgoot repareren" },
      { waar: "Stiphout en Mierlo-Hout", huis: "Oude dorpen die aan Helmond zijn vastgegroeid, met nog veel oudere huizen met een schoorsteen.", lek: "Vaak in het lood rond die schoorsteen.", href: "/werkgebied/helmond/daklekkage/", label: "Daklekkage in Helmond" },
      { waar: "Brandevoort", huis: "Vrij nieuwe huizen in een ouderwetse stijl, met steile pannendaken en veel hoeken en kilgoten.", lek: "In de kilgoten tussen de daken, waar in de herfst blad blijft liggen.", href: "/diensten/kilgoot-repareren/", label: "Kilgoot repareren" },
      { waar: "Brouwhuis, Rijpelberg en Dierdonk", huis: "Grote woonwijken. Brouwhuis en Rijpelberg zijn vanaf de jaren 70 gebouwd.", lek: "Bij de kraag of de doorvoerpan rond een ventilatie- of cv-pijp die door de pannen steekt.", href: "/diensten/dakdoorvoer/", label: "Lekkende dakdoorvoer" },
    ],
    onder: "Helmond is voor mij zo'n 40 minuten rijden, dus een klus plannen we vooraf samen in. Stuur een foto van de natte plek en van je dak vanaf de straat via WhatsApp, dan hoor je eerlijk wanneer ik kan komen en vooraf wat het kost.",
  },
  breda: {
    kop: "Welk huis heb je in Breda? Zo zie je waar een lek vaak begint",
    rijen: [
      { waar: "Ginneken en Boeimeer", huis: "Huizen van rond 1930, met de zinken goot in de rand van het dak.", lek: "In die goot: een losse naad, of zink dat dun is geworden. Het water komt dan binnen in de gevel en niet langs de buitenkant.", href: "/werkgebied/breda/daklekkage/", label: "Daklekkage in Breda" },
      { waar: "De Heuvel en het Brabantpark", huis: "Wijken uit de jaren 50 en 60, met veel rijtjeshuizen en portiekwoningen.", lek: "Bij de rijtjes vaak bij het lood rond de schoorsteen en bij de nok in oude specie. Bij de portiekwoningen eerder bij de afvoer of de rand van het platte dak, en dat regelt meestal de VvE.", href: "/kennisbank/dak-jaren-50-huis-lekt/", label: "Het dak van een huis uit de jaren 50" },
      { waar: "Prinsenbeek, Teteringen, Bavel en Ulvenhout", huis: "Veel vrijstaande huizen en twee-onder-een-kappers met een groot pannendak, vaak met een aanbouw of garage ertegen.", lek: "Bij de strook lood of zink waar de aanbouw tegen het huis zit, die na veel jaren loslaat, en bij de nok en de pannen langs de zijkant.", href: "/diensten/lood-vervangen/", label: "Lood repareren of vervangen" },
    ],
    onder: "Breda is voor mij zo'n 40 minuten rijden, dus een klus plannen we vooraf samen in. Stuur een foto van de natte plek en van je dak vanaf de straat via WhatsApp, dan hoor je eerlijk wanneer ik kan komen en vooraf wat het kost.",
  },
  // 13-12-2026: Tilburg en Uden, alleen feiten van hun eigen pagina's. De tien andere plaatspagina's houden bewust geen tabel, als vergelijking.
  tilburg: {
    kop: "Welk huis heb je in Tilburg? Zo zie je waar een lek vaak begint",
    rijen: [
      { waar: "Het Goirke, Korvel en de Hasselt", huis: "Arbeiderswoningen van rond 1900 tot 1930, in lange rijen met een laag pannendak en een schoorsteen per huis.", lek: "Meestal bij het lood rond de schoorsteen of bij een pan die is gaan schuiven. De goot loopt vaak in één stuk langs meerdere huizen, met een naad op de grens met de buren.", href: "/werkgebied/tilburg/daklekkage/", label: "Daklekkage in Tilburg" },
      { waar: "De Reeshof", huis: "Grotendeels gebouwd in de jaren 80 en 90.", lek: "Eerder bij de nok, bij de kraag rond een pijp door het dak of bij een gootverbinding die los is geraakt.", href: "/diensten/dakdoorvoer/", label: "Lekkende dakdoorvoer" },
      { waar: "Udenhout", huis: "Aan de rand van de Loonse en Drunense Duinen, met veel bomen in en rond het dorp.", lek: "Na een storm bij de pannen en de goot onder een tak die op het dak is gevallen. Zo'n grote tak laat je eerst weghalen door een boomverzorger.", href: "/diensten/stormschade/", label: "Stormschade aan je dak" },
    ],
    onder: "Tilburg is voor mij zo'n half uur rijden, en Udenhout en Berkel-Enschot liggen het dichtstbij. Een klus die kan wachten plannen we samen in. Stuur een foto van de natte plek en van je dak vanaf de straat via WhatsApp, dan hoor je eerlijk wanneer ik kan komen en vooraf wat het kost.",
  },
  uden: {
    kop: "Welk huis heb je in Uden? Zo zie je waar een lek vaak begint",
    rijen: [
      { waar: "Rond de Markt", huis: "Winkelpanden met een plat dak op de winkel of het magazijn, vaak met een woning erboven.", lek: "Bij de afvoer, de rand en de plek waar het platte dak tegen de muur van de bovenwoning komt.", href: "/werkgebied/uden/daklekkage/", label: "Daklekkage in Uden" },
      { waar: "De woonwijken", huis: "Ruim opgezette wijken met schuine pannendaken, waar bladval en mos de goten snel vullen.", lek: "Bij een verschoven of gebroken pan, een losse nokvorst, of een goot die vol zit en overloopt.", href: "/diensten/dakpannen-vervangen/", label: "Dakpannen repareren of vervangen" },
      { waar: "Volkel en Odiliapeel", huis: "Boerderijen en vrijstaande huizen, vaak met een lange goot.", lek: "In de herfst raakt die lange goot vol blad en loopt hij bij een bui over. Een lekke naad soldeer ik.", href: "/werkgebied/uden/dakgoot-vervangen/", label: "Dakgoot repareren in Uden" },
    ],
    onder: "Uden is voor mij zo'n 25 minuten rijden. Stuur een foto van de natte plek en van je dak vanaf de straat via WhatsApp, dan hoor je wanneer ik kan komen en vooraf wat het kost.",
  },
};
