// 27-12-2026: per plaats wat er in de goot komt en wanneer hij leeg moet, voor de pagina's dakgoot schoonmaken per plaats. Alleen feiten die al op die pagina's (hook en vragen in matrix.ts) staan, in eigen korte woorden, en geen zinnen uit GOOT_WIJK_TABEL herhalen. Geen ervaring per wijk, geen prijzen, geen beloftes.
export type SchoonRij = { waar: string; inGoot: string; wanneer: string; href?: string; label?: string };
export type SchoonTabel = { kop: string; rijen: SchoonRij[]; onder: string };

const ONDER = "Weet je niet wat er in je goot ligt? Maak vanaf de straat een foto van je goot, het liefst tijdens of vlak na een bui, en stuur die via WhatsApp of bel. Ga zelf niet op de ladder. Je hoort vooraf wat het kost.";

export const SCHOON_WIJK_TABEL: Record<string, SchoonTabel> = {
  "den-bosch": {
    kop: "Wat ligt er in je goot in Den Bosch? Zo zie je wanneer hij leeg moet",
    rijen: [
      { waar: "De Muntel en de Vliert", inGoot: "Blad van de oude straatbomen, dat in de winter een natte, zware laag wordt waar mos in gaat groeien.", wanneer: "Het liefst als de meeste bomen in je straat kaal zijn, onder oude straatbomen vaak eind november of begin december. Loopt hij nu al over bij een bui, wacht dan niet.", href: "/kennisbank/hoe-vaak-dakgoot-reinigen/", label: "Hoe vaak je goot leeg moet" },
      { waar: "Maaspoort en Empel", inGoot: "Fijn zand en gruis van betonpannen die ruw worden, met wat mos erdoor, vooral bij de uitloop naar de regenpijp.", wanneer: "Een dun laagje is gewone slijtage. Haal ik veel gruis of brokjes pan uit de goot, dan kijk ik ook naar het dakvlak erboven.", href: "/kennisbank/zand-in-dakgoot/", label: "Zand of korrels in je dakgoot" },
      { waar: "Huizen van voor de oorlog in de Muntel en het Zand", inGoot: "Blad en mos in een bakgoot achter een houten lijst, die je vanaf de stoep niet ziet.", wanneer: "Ik haal het vuil er voorzichtig uit, want oud zink is vaak dun, en kijk meteen of er een naad of hoek open staat.", href: "/diensten/bakgoot-repareren/", label: "Bakgoot repareren" },
      { waar: "De binnenstad", inGoot: "Blad en mos in een goot achter de gevel of tussen twee panden, waar je niet in kijkt.", wanneer: "Ik kijk eerst hoe ik er veilig bij kom. Moet ik over het dak van de buren, dan spreken we dat vooraf met hen af. Bij een appartement of bovenwoning regelt vaak de VvE of de eigenaar het.", href: "/kennisbank/dakgoot-schoonmaken-huurder-of-verhuurder/", label: "Goot schoonmaken: huurder of verhuurder?" },
      { waar: "Boschveld en de Kruiskamp", inGoot: "Blad in een goot die soms in één stuk doorloopt langs de rij.", wanneer: "Op één dag samen met de buren, zodat het blad bij de volgende bui niet weer jouw kant op spoelt. Ieder hoort vooraf zijn eigen prijs." },
      { waar: "Engelen en Bokhoven", inGoot: "Blad van de bomen langs de dijk, in een lage goot aan dijkhuizen en oude boerderijen.", wanneer: "Na de bladval, want dan ligt hij snel vol. Heeft een schuur of stal een eigen goot, dan neem ik die mee als je dat vraagt." },
      { waar: "Overal, als er stro of veertjes in de goot liggen", inGoot: "Nestmateriaal van mussen of spreeuwen onder de onderste rij pannen.", wanneer: "Zijn de jongen uitgevlogen, dan leg ik de pannen weer goed en sluit ik de rij af met kunststof vogelwering.", href: "/diensten/vogelwering/", label: "Vogelwering" },
    ],
    onder: ONDER,
  },
  // 27-12-2026: Vught ('dakgoot schoonmaken vught' 343 vertoningen op plek 44,9; pagina 471 op plek 37,9, 0 kliks). Alleen feiten uit de hook en de vragen van die pagina in matrix.ts, in andere woorden dan de goottabel van Vught.
  vught: {
    kop: "Wat ligt er in je goot in Vught? Zo zie je wanneer hij leeg moet",
    rijen: [
      { waar: "Langs de lanen, onder eiken en beuken", inGoot: "Blad dat lang aan de bomen blijft, vaak tot in december.", wanneer: "Laat in het najaar. Laat je hem in oktober doen, dan ligt hij in januari vaak alweer vol.", href: "/kennisbank/hoe-vaak-dakgoot-reinigen/", label: "Hoe vaak je goot leeg moet" },
      { waar: "Villa's met een kil tussen twee dakvlakken", inGoot: "Blad in de kil, die je vanaf de straat niet ziet.", wanneer: "Zeg het als je belt, dan neem ik de kil mee als ik er veilig bij kan en kijk ik of het lood erin nog heel is.", href: "/diensten/kilgoot-repareren/", label: "Kilgoot repareren" },
      { waar: "De bosrand bij de IJzeren Man en de Vughtse Heide, en Helvoirt", inGoot: "Het hele jaar door wat naalden, die met zand en mos een vaste mat worden bij de uitloop.", wanneer: "Vaker dan één keer per jaar. Ik maak dan ook de uitloop en het bovenste stuk van de regenpijp vrij.", href: "/kennisbank/bladvanger-dakgoot/", label: "Bladvanger of gaas in je dakgoot" },
      { waar: "Onder eiken en esdoorns", inGoot: "Eikels en zaadjes die in het natte blad wortel schieten.", wanneer: "Voordat het plantje groter wordt. Ik haal het met wortel en al weg en kijk of de goot daar nog dicht is.", href: "/kennisbank/planten-in-dakgoot/", label: "Planten in je dakgoot" },
      { waar: "Kunststof goten onder veel bomen", inGoot: "Nat blad dat zo zwaar wordt dat de goot tussen twee beugels gaat hangen.", wanneer: "Eerst leeg, want dan zie je hoe hij echt hangt. Daarna zet ik een losse beugel goed en hang ik de goot weer op afschot.", href: "/kennisbank/dakgoot-hangt-door/", label: "Dakgoot hangt door" },
      { waar: "Rijtjes in Vught-Noord", inGoot: "Blad in de voorgoot en in de achtergoot.", wanneer: "Bij de achtergoot kom ik vaak via een achterom of een poort. Een berging met een plat dak neem ik mee als je dat vraagt." },
    ],
    onder: ONDER,
  },
  // 27-12-2026: Rosmalen (1 klik uit 10 vertoningen op plek 17,6, thuisbasis). Alleen feiten uit de hook en de vragen van die pagina in matrix.ts.
  rosmalen: {
    kop: "Wat ligt er in je goot in Rosmalen? Zo zie je wanneer hij leeg moet",
    rijen: [
      { waar: "Molenhoek, Sparrenburg en de andere wijken uit de jaren 60 en 70", inGoot: "Grijze brokjes specie van de nok, die samen met blad bij de uitloop blijven hangen.", wanneer: "Na de bladval, en eerder als de goot bij een flinke bui al overloopt. Vind ik veel specie, dan kijk ik naar de nok en hoor je wat ik zie, maar ik doe niets zonder dat jij ja zegt.", href: "/diensten/nokvorsten-vervangen/", label: "Nokvorsten repareren of vervangen" },
      { waar: "De Groote Wielen, bij een plat dak of een aanbouw", inGoot: "Blad en zand in de afvoer in de rand van het platte dak.", wanneer: "Kijk na een bui vanuit een raam of er een plas blijft staan. Zeg het als je belt, dan neem ik die afvoer mee.", href: "/kennisbank/water-blijft-staan-op-plat-dak/", label: "Water blijft staan op je platte dak" },
      { waar: "De Groote Wielen, met zonnepanelen tot vlak boven de goot", inGoot: "Blad, en soms takjes en veren als er duiven onder de panelen zitten.", wanneer: "Ik werk vanaf de ladder langs de goot en ga niet op de panelen staan. Moet er een paneel los, dan is dat werk voor je installateur.", href: "/kennisbank/duiven-onder-zonnepanelen/", label: "Duiven onder je zonnepanelen" },
      { waar: "Rijtjes in Molenhoek en Sparrenburg", inGoot: "Blad in een goot die in één lijn langs de hele rij loopt.", wanneer: "Ik maak jouw stuk leeg met de uitloop naar jouw regenpijp. Doen de buren mee, dan kan dat in dezelfde keer, en ieder hoort vooraf zijn eigen prijs." },
      { waar: "Als het gaat vriezen", inGoot: "Specie en blad die bij de uitloop een prop worden.", wanneer: "Zolang de goot niet bevroren is, kan hij nog leeg. Zit hij al vast, dan kom ik als het weer ontdooid is. Wrik zo'n prop niet zelf los.", href: "/kennisbank/dakgoot-schoonmaken-in-de-winter/", label: "Dakgoot schoonmaken in de winter" },
    ],
    onder: ONDER,
  },
  // 27-12-2026: Veghel ('dakgoot schoonmaken veghel' 211 vertoningen op plek 30,1; pagina 500 op plek 45,9, 0 kliks). Alleen feiten uit de hook en de vragen van die pagina in matrix.ts. Waalwijk, Boxtel, Oss en de rest blijven zonder tabel als vergelijking.
  veghel: {
    kop: "Wat ligt er in je goot in Veghel? Zo zie je wanneer hij leeg moet",
    rijen: [
      { waar: "Goten met een kunststof rooster of borstel over de hele lengte", inGoot: "Zaadjes, gruis van de pannen en mos die door het rooster zakken, terwijl het grove blad erbovenop blijft liggen.", wanneer: "Ook als de goot van beneden schoon lijkt. Ik haal het rooster of de borstel eruit, maak de goot eronder leeg en leg alles weer terug.", href: "/kennisbank/bladvanger-dakgoot/", label: "Bladvanger of gaas in je dakgoot" },
      { waar: "Twee-onder-een-kappers en vrijstaande huizen in Mariaheide en de andere kerkdorpen", inGoot: "Blad in de lage goot van de garage of berging, waar soms de regenpijp van het grote dak op uitkomt.", wanneer: "Houd die goot goed leeg, zeker na de bladval, want hij krijgt bij een bui het water van twee daken. Ik neem hem mee als ik je goten leegmaak.", href: "/diensten/regenpijp-vervangen/", label: "Regenpijp vervangen of repareren" },
      { waar: "Boerderijen in Erp, Zijtaart en Mariaheide", inGoot: "Blad van de bomen op het erf in een lange goot met soms maar één regenpijp, en in de goot van de schuur.", wanneer: "Na de herfst. Ik maak de goten van begin tot eind leeg en kijk of een lange goot nog goed afloopt. Zet in je bericht ook de goot van de schuur.", href: "/kennisbank/dakgoot-hangt-door/", label: "Dakgoot hangt door" },
      { waar: "Zinken goten onder een rooster", inGoot: "Vuil dat er jaren onder bleef liggen, waardoor het zink op die plek dun wordt.", wanneer: "Zie ik onder het rooster een lek of een dunne plek, dan hoor je eerst wat ik zie en wat het kost. Eén naad soldeer ik, en is het zink op een paar plekken dun, dan kan de goot van binnen gecoat worden.", href: "/diensten/dakgoot-coaten/", label: "Dakgoot coaten" },
    ],
    onder: ONDER,
  },
};
