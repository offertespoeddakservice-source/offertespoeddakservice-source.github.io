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
  // 15-12-2026: lekkage bij de kachelpijp (35 bezoeken in 28 dagen, 22 kliks op plek 14, 0 tikken). Feiten uit het artikel zelf.
  "lekkage-bij-kachelpijp": {
    kop: "Lekt het bij je kachelpijp? Zo zie je wat het meestal is",
    kolommen: ["Wat zie je?", "Wat is het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Een natte plek of bruine kring rond de pijp, alleen na regen, ook als de kachel al dagen uit is", b: "De kraag rond de pijp is uitgedroogd, gescheurd of los", c: "Ik vervang de kraag.", link: "dakdoorvoer plaatsen of herstellen", href: "/diensten/dakdoorvoer/" },
      { a: "De slab of de pan rond de pijp ligt niet plat tussen de pannen", b: "Het water loopt onder de slab door", c: "Ik leg de slab of de doorvoerpan opnieuw.", link: "dakdoorvoer plaatsen of herstellen", href: "/diensten/dakdoorvoer/" },
      { a: "De pijp gaat door een gewone pan, en de kier eromheen is dichtgekit", b: "De kit laat los", c: "Ik vervang die pan door een doorvoer die bij je pannen past.", link: "dakdoorvoer plaatsen of herstellen", href: "/diensten/dakdoorvoer/" },
      { a: "Vanaf de straat zie je dat de stormkraag boven de kraag gezakt of scheef is", b: "Het water loopt tussen de pijp en de kraag door", c: "De stormkraag hoort bij de kachelpijp, dus die zet je kachelinstallateur goed." },
      { a: "Bruin of zwart water dat naar rook ruikt, ook op droge dagen, vooral als je stookt", b: "Condens in de pijp, geen daklek", c: "Bel je kachelinstallateur of schoorsteenveger." },
      { a: "Je hebt een gemetselde schoorsteen en geen losse pijp", b: "Dan zit het lek vaak ergens anders", c: "Lees verder over een schoorsteen die lekt.", link: "water in je open haard of kachel", href: "/kennisbank/schoorsteen-lekt-open-haard/" },
    ],
    onder: "Stook liever niet tot je weet waar het water vandaan komt. Stuur een foto van de pijp op het dak vanaf de straat en van de natte plek binnen via WhatsApp. Je hoort vooraf wat het kost.",
    bijgewerkt: "2026-12-15",
  },
  // 15-12-2026: dakgoot lekt (3697 vertoningen op plek 45,6, 4 kliks, 1 tik). Per situatie de gootdienst eerst (les 223). Geen bedragen (Rens 03-11).
  "dakgoot-lekt": {
    kop: "Waar lekt je dakgoot? Zo zie je wat het meestal is",
    kolommen: ["Wat zie je?", "Wat is het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Het water loopt over de voorkant, over een groot stuk of midden in de goot", b: "De goot of de uitloop zit vol", c: "Ik maak de goot leeg en de uitloop vrij.", link: "dakgoot schoonmaken", href: "/diensten/goten-reinigen/" },
      { a: "Een zinken goot druppelt op één vaste plek bij een naad of hoek, ook na de bui", b: "Een naad of hoek is gaan lekken", c: "Die naad soldeer ik opnieuw, op een droge dag.", link: "dakgoot solderen", href: "/diensten/dakgoot-solderen/" },
      { a: "Kleine gaatjes of dunne plekken in een zinken goot die nog stevig hangt", b: "Het zink wordt dun", c: "Ik kan de goot van binnen coaten, zodat hij weer waterdicht is.", link: "dakgoot coaten", href: "/diensten/dakgoot-coaten/" },
      { a: "Een kunststof goot druppelt bij een verbinding of een hoekstuk", b: "Een verbinding of rubber is uitgedroogd", c: "Ik vervang de verbinding of het stuk dat kapot is.", link: "dakgoot repareren of vervangen", href: "/diensten/dakgoot-vervangen/" },
      { a: "Het druppelt waar de goot overgaat in de regenpijp", b: "De uitloop zit los of de verbinding lekt", c: "Ik zet de uitloop weer vast of vervang de verbinding. Lekt de pijp zelf, dan vervang ik dat stuk.", link: "regenpijp vervangen of repareren", href: "/diensten/regenpijp-vervangen/" },
      { a: "Na een bui blijft er water in het midden staan, of de goot hangt zichtbaar door", b: "Een beugel is los of verbogen", c: "Ik hang de goot weer op afschot naar de regenpijp.", link: "dakgoot repareren of vervangen", href: "/diensten/dakgoot-vervangen/" },
      { a: "Buiten zie je geen druppel, maar binnen is het nat bovenin de muur", b: "Het water loopt achter de goot langs de muur", c: "Dan zit het vaak in hoe de goot hangt.", link: "water achter de dakgoot", href: "/kennisbank/water-achter-dakgoot/" },
      { a: "De goot lekt op meerdere plekken of zit vol roest", b: "De goot is op", c: "Dan zeg ik dat eerlijk en vervang ik hem.", link: "dakgoot repareren of vervangen", href: "/diensten/dakgoot-vervangen/" },
    ],
    onder: "Maak tijdens of vlak na een bui vanaf de straat een foto van de plek waar het druppelt, en stuur die via WhatsApp. Dan hoor je vooraf wat het kost.",
    bijgewerkt: "2026-12-15",
  },
  // 15-12-2026: schoorsteen lekt in de open haard (862 vertoningen op plek 9,4, 17 kliks, 0 tikken). Eerst het lood, de klus van de dienst lood vervangen (1124 vertoningen, 0 kliks). Geen kap-belofte.
  "schoorsteen-lekt-open-haard": {
    kop: "Waar komt het water bij je schoorsteen vandaan? Zo zie je het",
    kolommen: ["Wat zie je?", "Wat is het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Een natte plek naast de schoorsteen, op het plafond of op zolder tegen de stenen, vooral na regen", b: "Vaak het lood of de loodvervanger rond de voet van de schoorsteen", c: "Dat zet ik weer vast of vervang ik, meestal met loodvervanger en als je dat wilt met echt lood.", link: "lood bij de schoorsteen repareren", href: "/diensten/lood-vervangen/" },
      { a: "Water in de haard zelf bij harde regen met wind, terwijl het kanaal bovenin open staat", b: "Regen die in het open kanaal valt", c: "Stuur een foto van de schoorsteen vanaf de straat, dan zeg ik eerlijk wat ik zie. Laat het kanaal ook nakijken door een schoorsteenveger." },
      { a: "Bruine of zwarte druppels die naar rook ruiken, ook op droge dagen terwijl je stookt", b: "Eerder condens of roet in het kanaal dan een lek", c: "Dat is werk voor een schoorsteenveger of je installateur." },
      { a: "Losse stenen of open voegen in de schoorsteen", b: "De stenen of voegen zelf", c: "Aan de stenen en voegen werk ik niet, dat doet een metselaar. Het lood en de pannen eromheen doe ik wel." },
      { a: "Na een storm ligt er lood of een stuk steen los", b: "Schade aan de schoorsteen door de storm", c: "Ga niet zelf het dak op. Dreigt er iets te vallen boven de stoep, bel dan 112.", link: "schoorsteen beschadigd na een storm", href: "/kennisbank/schoorsteen-na-storm/" },
    ],
    onder: "Wil je weten bij welke rij jij hoort? Maak een foto van de schoorsteen vanaf de straat en een van de natte plek binnen, en stuur ze via WhatsApp. Je hoort vooraf wat het kost.",
    bijgewerkt: "2026-12-15",
  },
  // 15-12-2026: water achter de dakgoot (1267 vertoningen op plek 20,7, 17 kliks, 1 tik). Oorzaken uit het artikel, eerst de gootdienst. Geen bedragen.
  "water-achter-dakgoot": {
    kop: "Waar komt het water achter je goot vandaan? Zo zie je het",
    kolommen: ["Wat zie je?", "Wat is het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Een natte of groene streep op de gevel direct onder de goot, terwijl de voorkant droog blijft", b: "De goot hangt te laag, zodat het water van de onderste pan achter de goot langs druipt", c: "Ik zet de goot weer op de goede hoogte en op afschot.", link: "dakgoot repareren of vervangen", href: "/diensten/dakgoot-vervangen/" },
      { a: "Het gebeurt vooral bij harde wind en regen", b: "Het water van de folie onder de pannen komt niet in de goot uit", c: "Ik zorg dat dat water weer in de goot loopt, bijvoorbeeld met een strook.", link: "dakgoot repareren of vervangen", href: "/diensten/dakgoot-vervangen/" },
      { a: "Een volle goot loopt over de achterrand naar de muur", b: "De goot hangt naar achteren of de beugels staan krom", c: "Ik hang de goot weer recht en op afschot.", link: "dakgoot repareren of vervangen", href: "/diensten/dakgoot-vervangen/" },
      { a: "Het water komt over de voorkant van de goot", b: "De goot of de uitloop zit vol", c: "Ik maak de goot leeg en de uitloop vrij.", link: "dakgoot schoonmaken", href: "/diensten/goten-reinigen/" },
      { a: "Het druppelt op één vaste plek uit de goot zelf", b: "De goot is daar lek, bij een naad, een hoek of de uitloop", c: "Waar een goot meestal lekt, staat op een rij in de uitleg.", link: "dakgoot lekt", href: "/kennisbank/dakgoot-lekt/" },
      { a: "Je goot ligt als een bak in de dakrand, achter een houten lijst, en binnen is het nat", b: "Een lekkende bakgoot", c: "Die maak ik weer dicht.", link: "bakgoot repareren", href: "/diensten/bakgoot-repareren/" },
      { a: "De goot is net vervangen en sindsdien loopt het water erachter", b: "De nieuwe goot hangt te laag, of de folie onder de pannen is ingekort", c: "Bel eerst degene die de goot heeft opgehangen. Lukt dat niet, stuur mij dan een foto." },
    ],
    onder: "Stuur een foto van de goot vanaf de straat en van de natte muur via WhatsApp. Is het hout achter de goot al zacht, dan zeg ik dat eerlijk. Je hoort vooraf wat het kost.",
    bijgewerkt: "2026-12-15",
  },
  // 15-12-2026: natte isolatie na een daklek (712 vertoningen op plek 6,5, 13 kliks, 0 tikken). Eerst het lek dicht; isoleren doet Rens niet.
  "isolatie-nat-na-lekkage": {
    kop: "Hoe nat is je isolatie? Zo zie je wat er nodig is",
    kolommen: ["Wat zie je?", "Wat is het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Het lekt nog, of het wordt na elke bui opnieuw nat", b: "Er komt nog water bij, dus drogen heeft nog geen zin", c: "Eerst moet het lek dicht. Dat doe ik.", link: "lek laten opsporen en dichtmaken", href: "/diensten/daklekkage/" },
      { a: "Een klein stuk glaswol of steenwol is kort nat geweest en ligt nog stevig", b: "Dat droogt vaak weer als er lucht bij kan", c: "Zet de zolder een paar dagen open en haal spullen weg die tegen de natte plek staan." },
      { a: "De isolatie is door en door nat, ingezakt of ruikt muf", b: "Die droogt slecht, vervangen is meestal beter", c: "Isoleren doe ik zelf niet. Laat dat stuk vervangen door een isolatiebedrijf, nadat het lek dicht is." },
      { a: "Harde platen van pir of pur, met een natte plek op het hout erachter", b: "Het water blijft achter of onder de plaat staan, tegen het dakbeschot", c: "Ik kijk waar het water binnenkomt en wat er achter de plaat gebeurt.", link: "lek laten opsporen en dichtmaken", href: "/diensten/daklekkage/" },
      { a: "Op koude ochtenden druppels op een plek waar het lek al dicht is", b: "Vaak condens op een koude, natte plek", c: "Dan lijkt het of het blijft lekken, terwijl het vocht van binnen komt.", link: "condens of lekkage op zolder", href: "/kennisbank/condens-of-lekkage-op-zolder/" },
    ],
    onder: "Maak foto's van de natte isolatie voordat je iets weghaalt, ook voor je verzekeraar. Stuur ze via WhatsApp, samen met een foto van je dak vanaf de straat. Je hoort vooraf wat het kost.",
    bijgewerkt: "2026-12-15",
  },
  // 15-12-2026: golfplaten lekken (40 bezoeken in 28 dagen, 27 kliks op plek 13,9, 0 tikken). Eerst de asbestcheck, dan de dienst golfplaten vervangen.
  "golfplaten-lekken": {
    kop: "Waar lekt je golfplatendak? Zo zie je wat het meestal is",
    kolommen: ["Wat zie je?", "Wat is het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Grijze golfplaten die er al van voor 1994 op liggen", b: "Ze kunnen asbest bevatten", c: "Laat ze eerst onderzoeken door een gecertificeerd bedrijf. In zulke platen boor of zaag ik niet." },
      { a: "Het druppelt precies onder een schroef", b: "Het rubberen ringetje onder de kop is uitgedroogd of gescheurd", c: "Bij platen zonder asbest vervang ik de schroef door een nieuwe met een nieuwe ring.", link: "golfplaten en dakplaten vervangen", href: "/diensten/golfplaten-vervangen/" },
      { a: "Het loopt langs een naad tussen twee platen, vooral bij harde wind", b: "De overlap is te klein, of het dak ligt erg flauw", c: "Stuur een foto van de naad van binnen en van het dak van buiten, dan zeg ik eerlijk wat er nodig is." },
      { a: "Het wordt vooral nat langs de muur", b: "De strook tussen de platen en de muur zit los of is nooit goed afgewerkt", c: "Bij platen zonder asbest maak ik de aansluiting op de muur opnieuw dicht.", link: "golfplaten en dakplaten vervangen", href: "/diensten/golfplaten-vervangen/" },
      { a: "Van binnen zie je een streepje licht in een plaat", b: "Een scheur, bijvoorbeeld door een tak, hagel of iemand die erop stond", c: "Bij platen zonder asbest vervang ik de plaat door een die past.", link: "golfplaten en dakplaten vervangen", href: "/diensten/golfplaten-vervangen/" },
      { a: "Druppels verspreid onder een metalen dak op koude ochtenden, ook als het droog is", b: "Condens, geen lek", c: "Ventileren helpt dan meer dan een reparatie.", link: "condens of lekkage", href: "/kennisbank/condens-of-lekkage-op-zolder/" },
    ],
    onder: "Ga nooit zelf op golfplaten staan. Stuur een foto van de plek waar het lekt en van het dak van buiten via WhatsApp. Je hoort vooraf wat het kost.",
    bijgewerkt: "2026-12-15",
  },
  // 16-12-2026: water uit je lamp of spotjes (663 vertoningen op plek 6,3, 28 kliks, 37 bezoeken, 1 tik). Feiten uit het artikel zelf, eerst de stroom. Geen bedragen, geen beloftes.
  "water-uit-lamp-plafond": {
    kop: "Water uit je lamp of spotje? Zo zie je waar het vandaan komt",
    kolommen: ["Wat zie je?", "Wat is het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Er druppelt water uit een lamp, een spotje of een rookmelder", b: "Water bij de stroom, waar het ook vandaan komt", c: "Raak niets aan en zet in de meterkast de groep van die lamp uit, of de hoofdschakelaar als je niet weet welke groep het is. Laat een installateur de lamp nakijken voordat de stroom weer aangaat." },
      { a: "De lamp zit op de bovenste verdieping, en het druppelt alleen tijdens of vlak na een bui", b: "Meestal water van het dak, de goot of een pijp door het dak", c: "Ik zoek buiten en op zolder waar het binnenkomt en maak dat dicht.", link: "lek laten opsporen en dichtmaken", href: "/diensten/daklekkage/" },
      { a: "Er zit een badkamer, toilet of keuken boven, en het druppelt ook na dagen droog weer", b: "Vaker een leiding of een lekkende douche", c: "Bel een loodgieter. Lekt het flink, draai dan ook de hoofdkraan dicht.", link: "vochtplek in het plafond", href: "/kennisbank/vochtplek-plafond/" },
      { a: "De spotjes zitten in het plafond van een aanbouw met een plat dak", b: "Water dat binnenkomt bij een naad, langs de rand of waar het platte dak tegen de muur van je huis zit", c: "Lees waar een aanbouw meestal lekt.", link: "lekkage bij de aanbouw", href: "/kennisbank/lekkage-bij-aanbouw/" },
      { a: "Spotjes in de badkamer met een koude zolder erboven, vooral na het douchen op koude dagen, ook als het droog is", b: "Condens: vochtige lucht die tegen het koude dak neerslaat", c: "Dat los je niet op het dak op.", link: "condens of lekkage op zolder", href: "/kennisbank/condens-of-lekkage-op-zolder/" },
      { a: "Het plafond rond de lamp bolt op", b: "Er staat water boven het plafond", c: "Ga er niet onder staan.", link: "plafond bolt op door lekkage", href: "/kennisbank/plafond-bolt-op-door-lekkage/" },
    ],
    onder: "Zet eerst de stroom eraf. Stuur daarna een foto van de plek en, als het lukt, van je dak vanaf de straat via WhatsApp. Ik zeg eerlijk of het van het dak lijkt te komen, en je hoort vooraf wat het kost.",
    bijgewerkt: "2026-12-16",
  },
  // 16-12-2026: vuurwerk en je dak (plek 4,7, 72 vertoningen; er wordt vooral rond de jaarwisseling op gezocht). Feiten uit het artikel zelf. Geen bedragen, geen beloftes.
  "vuurwerk-schade-dak": {
    kop: "Na oud en nieuw iets op je dak? Zo zie je wat er nodig is",
    kolommen: ["Wat zie je?", "Wat is het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Rook of vuur op je dak, in de goot of onder de pannen", b: "Brand of smeulend vuurwerk", c: "Bel meteen 112. Ga niet zelf het dak of de ladder op." },
      { a: "Een vuurpijl of een stuk karton in de goot, en bij regen loopt de goot over", b: "De uitloop naar de regenpijp zit dicht", c: "Ik haal de resten eruit en kijk of de goot nog goed afloopt.", link: "dakgoot schoonmaken", href: "/diensten/goten-reinigen/" },
      { a: "Een gebroken pan, of een stuk pan in de goot of de tuin", b: "Een pijl of een stuk vuurwerk heeft de pan geraakt", c: "Ik vervang hem door een pan die past.", link: "dakpannen vervangen", href: "/diensten/dakpannen-vervangen/" },
      { a: "Een stuk kunststof goot is gesmolten of gescheurd", b: "Een pijl die in de goot is blijven liggen", c: "Ik vervang dat stuk goot.", link: "dakgoot repareren of vervangen", href: "/diensten/dakgoot-vervangen/" },
      { a: "Een gaatje of zwarte plek in de dakbedekking van je platte dak", b: "Een zwakke plek, waar bij de volgende bui water door kan komen", c: "Kijk binnen onder die plek of het nat wordt, en stuur een foto, eventueel vanuit een raam boven.", link: "platte daken", href: "/diensten/platte-daken/" },
      { a: "Vuurwerk dat niet is afgegaan, op je dak of in de goot", b: "Vuurwerk dat nog kan afgaan", c: "Raak het niet aan en ga er niet zelf met een ladder bij staan." },
      { a: "Alleen wat troep op het dak of in de goot, en binnen blijft het droog", b: "Meestal geen spoed", c: "Dat kan vaak een paar dagen wachten. Maak wel foto's voordat er iets wordt opgeruimd." },
    ],
    onder: "Maak foto's voordat er iets wordt opgeruimd of gemaakt, ook voor je verzekeraar. Komt er water binnen, bel of app dan. Stuur een foto van je dak vanaf de straat via WhatsApp, dan hoor je vooraf wat het kost.",
    bijgewerkt: "2026-12-16",
  },
  // 16-12-2026: dak lekt bij sneeuw of vorst (566 vertoningen op plek 13,6, 11 kliks, 0 tikken), voor de winter. Feiten uit het artikel zelf. Geen bedragen, geen beloftes.
  "dak-lekt-bij-sneeuw-of-vorst": {
    kop: "Nat op zolder na sneeuw of vorst? Zo zie je wat het is",
    kolommen: ["Wat zie je?", "Wat is het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Na sneeuw met harde wind ligt er een laagje sneeuw op zolder, en bij dooi wordt het op veel plekken tegelijk nat", b: "Stuifsneeuw die tussen de pannen en onder de nok door is gewaaid", c: "Veeg of schep de sneeuw op zolder weg voordat het gaat dooien. Liggen de nokvorsten los of sluiten ze niet goed aan, dan zet ik ze weer vast.", link: "nokvorsten repareren", href: "/diensten/nokvorsten-vervangen/" },
      { a: "Bij dooi een natte plek bovenin de muur, of op het plafond langs de buitenmuur", b: "Smeltwater dat niet weg kan, omdat de goot vol of bevroren is, en dat terugloopt onder de onderste pannen", c: "Ik maak de goot leeg en kijk of hij goed afloopt naar de regenpijp.", link: "dakgoot schoonmaken", href: "/diensten/goten-reinigen/" },
      { a: "Grote ijspegels aan je dakgoot", b: "Het smeltwater kan niet weg", c: "Houd mensen weg onder de pegels, en sla ze niet zelf vanaf een ladder los.", link: "ijspegels aan je dakgoot", href: "/kennisbank/ijspegels-aan-dakgoot/" },
      { a: "Op je platte dak blijft een plas staan, en het lekt bij een naad, de rand of een lichtkoepel", b: "De afvoer zit vol blad of is bevroren", c: "Ga er niet op staan. Stuur een foto, eventueel vanuit een raam boven.", link: "water blijft staan op je platte dak", href: "/kennisbank/water-blijft-staan-op-plat-dak/" },
      { a: "Druppels aan de folie of aan de punten van spijkers, op koude, droge dagen", b: "Condens, geen lek", c: "Dat los je niet op het dak op.", link: "condens of lekkage op zolder", href: "/kennisbank/condens-of-lekkage-op-zolder/" },
      { a: "Het wordt ook bij gewone regen nat, steeds op dezelfde plek", b: "Een echt lek, bijvoorbeeld een kapotte pan", c: "Ik zoek waar het water binnenkomt en maak het dicht.", link: "lek laten opsporen en dichtmaken", href: "/diensten/daklekkage/" },
    ],
    onder: "Ga bij sneeuw of ijs niet zelf het dak of de ladder op, en giet geen heet water in een bevroren goot. Bij een oud dak zonder folie onder de pannen kun je stuifsneeuw niet helemaal tegenhouden, en dat zeg ik dan eerlijk. Stuur een foto van de natte plek en van je dak vanaf de straat via WhatsApp. Je hoort vooraf wat het kost.",
    bijgewerkt: "2026-12-16",
  },
  // 16-12-2026: dakpan kapot of verschoven (782 vertoningen op plek 19, 11 kliks, 0 tikken; 'dakpan ligt scheef' plek 20,8). Per situatie eerst de dienst (les 223). Feiten uit het artikel en de vragen. Geen bedragen.
  "dakpan-kapot-of-verschoven": {
    kop: "Wat zie je aan je dakpan? Zo zie je wat er nodig is",
    kolommen: ["Wat zie je?", "Wat is het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Een pan ligt scheef of steekt een stukje uit, maar is heel", b: "De pan is gaan schuiven, meestal door harde wind", c: "Zit de lat eronder nog vast, dan leg ik hem terug, zodat hij weer in de pannen ernaast haakt.", link: "scheve of kapotte dakpan laten rechtleggen", href: "/diensten/dakpannen-vervangen/" },
      { a: "Dezelfde pan ligt na een tijd weer scheef", b: "Er zit iets onder: een lat die los of zacht is, een vogelnest of een pan die net niet bij de rest past", c: "Dat los ik eerst op, daarna leg ik de pan terug.", link: "scheve of kapotte dakpan laten rechtleggen", href: "/diensten/dakpannen-vervangen/" },
      { a: "Een pan met een barst of een hoekje eraf, of een stuk pan in de goot of de tuin", b: "Een gebroken pan, door vorst, hagel, een tak of iemand die op het dak stond", c: "Ik vervang hem door een pan die in vorm en maat past.", link: "dakpannen vervangen", href: "/diensten/dakpannen-vervangen/" },
      { a: "Een donkere streep of een gat in de rij pannen", b: "Een pan is verschoven en je ziet de panlat eronder", c: "Laat het niet tot de volgende storm liggen, want een losse pan vangt wind.", link: "spoed dakreparatie", href: "/diensten/dakreparatie/" },
      { a: "Op zolder een streepje daglicht tussen de pannen, of na regen een natte plek op het hout of de folie", b: "Een verschoven of gebroken pan erboven, en het water komt vaak een stuk verderop binnen", c: "Lekt het al binnen, bel of app dan.", link: "spoed bij een lek", href: "/spoed/" },
      { a: "Na een storm liggen er meer pannen los, of ligt er een pan op straat", b: "Stormschade", c: "Ga niet zelf het dak op. Ik dek het eerst af en herstel het daarna.", link: "stormschade", href: "/diensten/stormschade/" },
      { a: "Op veel plekken pannen die gebroken, poreus of afgebrokkeld zijn", b: "Het gaat niet meer om een paar pannen", c: "Dan kijken we samen naar een groter stuk dak.", link: "dakrenovatie", href: "/diensten/dakrenovatie/" },
    ],
    onder: "Duw een pan niet zelf terug en plak een gebroken pan niet met kit of tape. Maak vanaf de overkant van de straat een paar foto's met de zoom van je telefoon en stuur die via WhatsApp. Je hoort vooraf wat het kost.",
    bijgewerkt: "2026-12-16",
  },
  // 16-12-2026: bakgoot lekt (445 vertoningen op plek 58,5, 1 klik, 1 tik op Bellen of WhatsApp). Per situatie eerst de gootdienst (les 223). Feiten uit het artikel. Geen bedragen (gootreparatie, Rens 03-11).
  "bakgoot-lekt": {
    kop: "Lekt je bakgoot? Zo zie je wat het meestal is",
    kolommen: ["Wat zie je?", "Wat is het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Na een flinke bui is het nat bovenin de buitenmuur of langs het plafond, en er ligt veel blad in de goot", b: "De bak of de uitloop zit vol, en het water komt hoger dan de rand van het zink", c: "Dan is leegmaken vaak genoeg.", link: "dakgoot schoonmaken", href: "/diensten/goten-reinigen/" },
      { a: "Het wordt steeds op dezelfde plek nat, onder een naad of een hoek", b: "Een naad in het zink is opengetrokken", c: "Is het zink eromheen nog goed, dan soldeer ik die naad opnieuw, op een droge dag.", link: "bakgoot repareren", href: "/diensten/bakgoot-repareren/" },
      { a: "Het wordt nat rond de plek waar de regenpijp zit", b: "De uitloop lekt, die bij een bakgoot vaak door de bodem van de goot gaat", c: "Die maak ik weer dicht.", link: "bakgoot repareren", href: "/diensten/bakgoot-repareren/" },
      { a: "Het zink is op meer plekken dun, maar de bak ligt goed en het hout eronder is stevig", b: "Het zink raakt op", c: "Dan kan ik de goot van binnen coaten, zodat hij weer waterdicht is.", link: "dakgoot coaten", href: "/diensten/dakgoot-coaten/" },
      { a: "De verf op de houten gootlijst bladdert, of het hout voelt zacht", b: "Er loopt al langer water langs het hout", c: "Wacht er niet mee. Zit het hout eronder al zacht, dan is de bak opnieuw bekleden vaak slimmer, en dat zeg ik eerlijk als ik ernaar gekeken heb.", link: "bakgoot repareren", href: "/diensten/bakgoot-repareren/" },
      { a: "Je goot hangt aan de voorkant van het dak, en het water loopt erachter langs de gevel", b: "Dan is het geen bakgoot", c: "Lees waar dat water vandaan komt.", link: "water achter de dakgoot", href: "/kennisbank/water-achter-dakgoot/" },
    ],
    onder: "Kit een bakgoot niet zelf dicht, want op nat of vuil zink hecht dat slecht. Stuur een foto van de natte plek binnen en van de dakrand vanaf de straat via WhatsApp. Je hoort vooraf wat het kost.",
    bijgewerkt: "2026-12-16",
  },
  // 17-12-2026: kan een dakdekker in de regen werken ('kan een dakdekker in de regen werken' 195 vertoningen op plek 51, artikel plek 23,8 met 2 kliks). Feiten uit het artikel zelf. Geen bedragen, geen beloftes.
  "lek-repareren-in-de-regen": {
    kop: "Kan het in de regen? Zo zie je wat nu kan en wat wacht op een droge dag",
    kolommen: ["Wat is er?", "Kan het in de regen?", "Wat doe ik?"],
    rijen: [
      { a: "Een verschoven of gebroken pan", b: "Ja, meestal: pannen leggen kan op een nat dak", c: "Ik leg de pan terug in de sluiting of vervang hem door een pan die past.", link: "spoed dakreparatie", href: "/diensten/dakreparatie/" },
      { a: "Een open plek waar een pan of nokvorst is weggewaaid", b: "Ja, meestal", c: "Ik dek de plek af en zet de afdekking stevig vast, zodat het binnen droog blijft.", link: "stormschade", href: "/diensten/stormschade/" },
      { a: "Een goot, kilgoot of afvoer van een plat dak die vol blad zit", b: "Ja, meestal", c: "Ik maak hem leeg, zodat het water weer weg kan in plaats van onder de pannen of over de rand te lopen.", link: "dakgoot schoonmaken", href: "/diensten/goten-reinigen/" },
      { a: "Lood of loodvervanger dat opnieuw vast moet, of een kitnaad", b: "Nee, dat hecht alleen op een droge, schone ondergrond", c: "Ik maak de plek eerst waterdicht en kom op een droge dag terug voor de nette reparatie.", link: "lood vervangen", href: "/diensten/lood-vervangen/" },
      { a: "Een naad in een zinken goot die gesoldeerd moet worden, of een coating in de goot", b: "Nee, alleen op een droge dag", c: "Eerst maak ik de goot leeg, zodat het water weer naar de regenpijp loopt. Het solderen of coaten volgt op een droge dag.", link: "dakgoot solderen", href: "/diensten/dakgoot-solderen/" },
      { a: "Nokvorsten die opnieuw met dakmortel moeten worden aangesmeerd", b: "Nee, alleen op een dag zonder regen en zonder vorst", c: "Ligt er een open plek bij de nok, dan dek ik die eerst af.", link: "nokvorsten repareren of vervangen", href: "/diensten/nokvorsten-vervangen/" },
      { a: "De dakbedekking van een plat dak", b: "Nee, die hecht alleen op een droge ondergrond", c: "Eerst moet het binnen droog blijven, de nette reparatie volgt op een droge dag.", link: "platte daken", href: "/diensten/platte-daken/" },
      { a: "Onweer, harde windstoten of ijs op het dak", b: "Dan ga ik het dak niet op, ook niet als het binnen lekt", c: "Ik zeg eerlijk wanneer het wel kan. Zet tot die tijd een emmer onder de druppel en blijf weg onder een plafond dat opbolt." },
    ],
    onder: "Wacht met bellen niet tot het droog is. Stuur een foto van de natte plek en, als het lukt, van je dak vanaf de straat via WhatsApp, en zeg erbij of het bij elke bui gebeurt of alleen bij harde wind. Je hoort vooraf wat beide stappen kosten.",
    bijgewerkt: "2026-12-17",
  },
  // 17-12-2026: lekkage bij de aanbouw (349 vertoningen op plek 7, 11 kliks, 16 bezoeken, 0 tikken). Feiten uit het artikel zelf. Geen bedragen.
  "lekkage-bij-aanbouw": {
    kop: "Lekt je aanbouw? Zo zie je wat het meestal is",
    kolommen: ["Wat zie je?", "Wat is het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Een natte streep op het plafond van de aanbouw, vlak langs de muur van het huis, bij elke flinke bui", b: "Het lood of zink langs de muur is losgekomen, of de dakbedekking eronder is los of gescheurd, vaak in een hoek", c: "Ik zet de strook weer goed vast of vervang hem, en maak de aansluiting langs de muur opnieuw dicht.", link: "lekkend plat dak repareren", href: "/diensten/platte-daken/" },
      { a: "Het lekt vooral als de regen tegen die gevel slaat, soms pas een dag later", b: "Water dat door de muur erboven naar beneden zakt, terwijl het dak dicht is", c: "Zit het in de voegen of de stenen, dan heb je een metselaar nodig, en dat zeg ik eerlijk." },
      { a: "Na een bui blijft er water op het dak staan, tegen de gevel aan", b: "Het dak loopt niet goed af of de afvoer zit vol, zodat de aansluiting steeds onder water staat", c: "Maak vanuit een raam boven een foto van de plas.", link: "water blijft staan op je platte dak", href: "/kennisbank/water-blijft-staan-op-plat-dak/" },
      { a: "Tussen het lood en de muur zit al kit, en het lekt nog steeds", b: "Het lek zit dan vaak in de dakbedekking onder het lood of in de muur erboven", c: "Geen nieuwe laag kit: ik kijk eerst of het water door het dak of door de muur komt.", link: "lek laten opsporen en dichtmaken", href: "/diensten/daklekkage/" },
      { a: "Het druppelt onder een veranda of overkapping met platen tegen je huis", b: "Dan zit het vaak bij de muur, bij een naad tussen de platen of in het gootje aan de voorkant", c: "Lees waar een overkapping meestal lekt.", link: "veranda of overkapping lekt", href: "/kennisbank/veranda-of-overkapping-lekt/" },
      { a: "De natte plek zit bij een lamp of stopcontact in de aanbouw", b: "Water bij de stroom", c: "Zet de stroom van die groep uit en bel of app me met een foto." },
    ],
    onder: "Kit niet zelf tussen het lood en de muur. Maak een foto van de natte plek binnen en van de muur boven de aanbouw, en stuur die via WhatsApp. Je hoort vooraf wat het kost.",
    bijgewerkt: "2026-12-17",
  },
  // 17-12-2026: water uit je afzuigkap (611 vertoningen op plek 5,3, 16 kliks, 20 bezoeken, 1 tik). Feiten uit het artikel. Eerst de dienst dakdoorvoer (les 223). Geen bedragen.
  "afzuigkap-lekt-bij-regen": {
    kop: "Water uit je afzuigkap? Zo zie je waar het vandaan komt",
    kolommen: ["Wat zie je?", "Wat is het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Er komt water uit de afzuigkap tijdens of na regen, ook als je niet hebt gekookt", b: "Regen die langs de pijp door het dak naar binnen loopt, omdat de kraag of de doorvoerpan niet meer dicht is", c: "Ik vervang de kraag of de doorvoerpan.", link: "dakdoorvoer plaatsen of herstellen", href: "/diensten/dakdoorvoer/" },
      { a: "Vanaf de straat zie je dat de pijp op je dak geen kapje meer heeft, of het kapje staat scheef na een storm", b: "De regen valt recht in de pijp", c: "Mist het kapje of is de doorvoer op, dan plaats ik een nieuwe doorvoer die bij je pannen past.", link: "dakdoorvoer plaatsen of herstellen", href: "/diensten/dakdoorvoer/" },
      { a: "Op zolder is het hout of de folie rond de pijp nat", b: "Het water komt van het dak, langs de buitenkant van de pijp", c: "Ik kijk op zolder waar het water langs de pijp loopt en daarna op het dak.", link: "lekkage bij een dakdoorvoer", href: "/kennisbank/lekkage-bij-dakdoorvoer/" },
      { a: "Alleen water na het koken, vooral als het koud is, ook als het droog is geweest", b: "Condens in het kanaal over de koude zolder", c: "Dat los je niet op het dak op. Laat het kanaal nakijken door je installateur of keukenleverancier." },
      { a: "Op zolder zit de slang van de afzuigkap los van de pijp door het dak", b: "Vochtige kooklucht blaast de zolder in en slaat neer tegen het koude dak", c: "Het kanaal en de aansluiting zijn werk voor je installateur of keukenleverancier.", link: "condens of lekkage op zolder", href: "/kennisbank/condens-of-lekkage-op-zolder/" },
      { a: "Je afzuigkap heeft geen kanaal naar buiten, en toch komt er water uit of eromheen", b: "Het druppelt van hoger: een lek in het plafond erboven, een leiding of de badkamer", c: "Stuur een foto van het plafond, dan zeg ik eerlijk of het bij het dak hoort of bij een loodgieter." },
      { a: "Het druppelt uit een rond ventiel in het plafond van de badkamer, de wc of de keuken", b: "Meestal de ventilatie van je huis: regen langs de pijp of condens in het kanaal", c: "Lees hoe je dat verschil ziet.", link: "nat plafond in de badkamer", href: "/kennisbank/lekkage-badkamer-plafond/" },
    ],
    onder: "Druppelt het bij de lampjes, laat de afzuigkap dan uit tot hij droog is. Stuur een foto van de pijp op je dak vanaf de straat en, als je erbij kunt, van het kanaal op zolder via WhatsApp. Je hoort vooraf wat het kost.",
    bijgewerkt: "2026-12-17",
  },
  // 17-12-2026: druppelen horen in je plafond (518 vertoningen op plek 7, 12 kliks, 12 bezoeken, 0 tikken). Feiten uit het artikel. Geen bedragen.
  "druppelen-horen-plafond": {
    kop: "Hoor je druppelen? Zo zie je waar het vandaan komt",
    kolommen: ["Wat hoor of zie je?", "Wat is het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Je hoort het alleen tijdens of vlak na regen, en op zolder zie je nat hout of natte isolatie", b: "Er komt water binnen dat nog op de isolatie of een balk ligt", c: "Ik kijk eerst op zolder en daarna buiten waar het water binnenkomt.", link: "lek boven je plafond laten opsporen en dichtmaken", href: "/diensten/daklekkage/" },
      { a: "Je hoort getik bij regen, maar op zolder is alles droog", b: "Regen die buiten valt op een loodslab, een metalen kap, het profiel rond een dakraam of een vensterbank", c: "Kijk bij de volgende bui uit het raam waar het water op valt." },
      { a: "Water uit de goot klettert op een vensterbank of een plat dakje eronder", b: "Een goot die lekt of overloopt", c: "Ik kijk of de goot vol zit of lekt.", link: "dakgoot repareren of vervangen", href: "/diensten/dakgoot-vervangen/" },
      { a: "Je hoort het ook als het dagen droog is, of als er iemand doucht of een kraan openstaat", b: "Een leiding of de afvoer", c: "Dan heb je een loodgieter nodig." },
      { a: "Je hoort het vooral op koude ochtenden, ook als het droog is geweest", b: "Condens tegen het koude dak of een koude pijp", c: "Dat los je niet op het dak op.", link: "condens of lekkage op zolder", href: "/kennisbank/condens-of-lekkage-op-zolder/" },
      { a: "Je hoort het boven een lamp, een stopcontact of een plafond van gipsplaat, of de plek gaat bollen of verkleuren", b: "Water dat zich boven het plafond verzamelt", c: "Zet de stroom van die kamer uit, blijf niet onder een bolling staan en bel of app me.", link: "plafond bolt op door lekkage", href: "/kennisbank/plafond-bolt-op-door-lekkage/" },
    ],
    onder: "Schrijf op wanneer je het hoort en waar in huis, en stuur dat met een foto van het plafond en van die kant van je dak vanaf de straat via WhatsApp. Je hoort vooraf wat het kost.",
    bijgewerkt: "2026-12-17",
  },
  // 17-12-2026: condens of lekkage op zolder (24 bezoeken, 372 vertoningen op plek 13,2, 7 kliks, 0 tikken). Feiten uit het artikel en de vragen. Geen bedragen.
  "condens-of-lekkage-op-zolder": {
    kop: "Condens of een lek? Zo zie je het verschil",
    kolommen: ["Wat zie je?", "Wat is het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Druppels of een natte waas verspreid over een groot deel van het hout of de folie, ook op droge dagen, vaak na een koude nacht", b: "Condens: vocht uit je eigen huis dat tegen het koude dak neerslaat", c: "Hang geen was te drogen op zolder, zet de zolder af en toe even open en houd het zolderluik dicht als je doucht of kookt." },
      { a: "Een natte plek of kring op één plek, alleen na regen, vaak bij wind uit één richting", b: "Een lek, bijvoorbeeld bij de schoorsteen, een dakraam, een doorvoer of vlak onder de nok", c: "Ik zoek waar het water echt binnenkomt, want de natte plek zit zelden precies onder het lek.", link: "lek laten opsporen en dichtmaken", href: "/diensten/daklekkage/" },
      { a: "Druppels precies onder een glazen dakpan", b: "Het kan allebei: op het koude glas slaat condens als eerste neer", c: "Lees hoe je het verschil ziet.", link: "glazen dakpan lekt", href: "/kennisbank/glazen-dakpan-lekt/" },
      { a: "Druppels of natte plekken kort nadat je dak of zolder is geïsoleerd", b: "Vaak condens achter de isolatie, omdat de folie aan de warme kant niet goed dicht zit", c: "Neem eerst contact op met wie het werk heeft gedaan." },
      { a: "Bij strenge vorst een witte laag rijp of ijs aan de binnenkant van het dak, die bij dooi gaat druppelen", b: "Bevroren condens, geen lek", c: "Zet de zolder af en toe even open en kijk of er warme, vochtige lucht van de badkamer naar boven komt." },
      { a: "Weer druppels op dezelfde plek, terwijl het lek al dicht is", b: "Natte isolatie is een koude plek, en daar slaat vocht eerder neer", c: "Lees of drogen genoeg is of dat het eruit moet.", link: "isolatie nat na een lekkage", href: "/kennisbank/isolatie-nat-na-lekkage/" },
    ],
    onder: "Twijfel je? Maak een foto van de natte plek en van het hout eromheen en stuur die via WhatsApp. Vaak kan ik dan al zeggen of het condens is of een lek. Je hoort vooraf wat het kost.",
    bijgewerkt: "2026-12-17",
  },
  // 17-12-2026: nat achter het knieschot (230 vertoningen op plek 9,9, 13 kliks, 12 bezoeken, 0 tikken). Feiten uit het artikel. Geen bedragen.
  "nat-achter-knieschot": {
    kop: "Nat achter je knieschot? Zo zie je wat het meestal is",
    kolommen: ["Wat zie je?", "Wat is het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Nat na regen, vooral bij harde wind uit één richting", b: "Water dat onder de onderste rij pannen door waait, zeker als een pan scheef ligt of er een nest onder zit", c: "Ligt een pan scheef, dan leg ik hem terug.", link: "scheve of kapotte dakpan laten rechtleggen", href: "/diensten/dakpannen-vervangen/" },
      { a: "Het druppelt vlak boven de goot naar binnen, op het hout of de folie onderaan", b: "De folie onder de pannen is onderaan ingescheurd of te kort, en komt niet in de goot uit", c: "Ik zorg dat het water weer in de goot loopt, en ik maak alleen open wat nodig is.", link: "lek laten opsporen en dichtmaken", href: "/diensten/daklekkage/" },
      { a: "Het wordt vooral nat bij een flinke bui, en de goot zit vol of hangt te laag", b: "Het water loopt terug onder de pannen of achter de goot langs", c: "Een volle goot maak ik leeg.", link: "dakgoot schoonmaken", href: "/diensten/goten-reinigen/" },
      { a: "Een nat spoor op het hout dat van hoger op het dak komt", b: "Een lek hoger op het dak, bij een dakraam, de schoorsteen of een kilgoot, dat naar beneden loopt", c: "Volg het spoor met een zaklamp naar boven en maak er foto's van, dan zoek ik gericht.", link: "lek laten opsporen en dichtmaken", href: "/diensten/daklekkage/" },
      { a: "Een vochtige waas of zwarte stipjes op een groter stuk hout, ook als het dagen droog is geweest", b: "Condens: vocht uit huis dat in de koude hoek neerslaat", c: "Lees hoe je het verschil ziet.", link: "condens of lekkage op zolder", href: "/kennisbank/condens-of-lekkage-op-zolder/" },
    ],
    onder: "Het knieschot hoeft er meestal niet uit: via het luikje zie ik vaak al genoeg. Stuur foto's van de natte plek, het hout erboven en je dak vanaf de straat via WhatsApp. Je hoort vooraf wat het kost.",
    bijgewerkt: "2026-12-17",
  },
  // 17-12-2026: veranda of overkapping lekt (580 vertoningen op plek 6,2, 9 kliks, 11 bezoeken, 0 tikken). Feiten uit het artikel. Geen bedragen.
  "veranda-of-overkapping-lekt": {
    kop: "Lekt je veranda of overkapping? Zo zie je waar het zit",
    kolommen: ["Wat zie je?", "Wat is het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Het druppelt precies langs de muur van je huis", b: "De strook lood of zink, of het profiel met kit langs de gevel, zit los of de kit is uitgedroogd", c: "Ik zet de strook weer goed vast of vervang hem.", link: "platte daken", href: "/diensten/platte-daken/" },
      { a: "Het lekt vooral als de regen tegen die muur slaat, soms pas uren later", b: "Water dat door de gevel erboven zakt", c: "Zit het in de voegen of de stenen, dan heb je een metselaar nodig, en dat zeg ik eerlijk." },
      { a: "Druppels langs een ligger, precies onder een naad tussen de platen", b: "Een rubber dat is gekrompen, of een plaat die een stukje is geschoven", c: "Ik kijk of de plaat vast kan of vervangen moet worden." },
      { a: "Groen of vocht in de kanaaltjes van een kanaalplaat", b: "De afsluiting aan de boven- of onderkant van de plaat is niet meer dicht", c: "Stuur een foto van de plaat, dan kijk ik mee." },
      { a: "Het water loopt over de voorkant, of terug onder de platen", b: "Het smalle gootje aan de voorkant zit vol, of de regenpijp in de paal is dicht", c: "Ik maak het gootje leeg, met de uitloop naar de regenpijp vrij.", link: "dakgoot schoonmaken", href: "/diensten/goten-reinigen/" },
      { a: "Druppels verspreid onder een plaat op een koude ochtend, terwijl het niet heeft geregend", b: "Condens, geen lek", c: "Dan helpt een reparatie meestal niet.", link: "condens of lekkage op zolder", href: "/kennisbank/condens-of-lekkage-op-zolder/" },
      { a: "Veel blad op de platen, vooral in de hoek tegen de muur", b: "Het water loopt niet goed naar de goot en blijft tegen de aansluiting bij de muur staan", c: "Haal het blad eraf met een zachte bezem aan een lange steel, niet staand op de platen." },
    ],
    onder: "Ga niet op de platen staan en kit de naad met de muur niet zelf dicht. Stuur een foto van de plek waar het druppelt en, als het lukt, uit een raam boven een foto van de overkapping via WhatsApp. Lekt het ook binnen in huis, bel dan. Je hoort vooraf wat het kost.",
    bijgewerkt: "2026-12-17",
  },
  // 17-12-2026: plat dak lekt bij de afvoer (372 vertoningen op plek 19,9, 13 kliks, 13 bezoeken, 0 tikken; dienstpagina 1864 vertoningen, 0 kliks). Feiten uit het artikel. Geen bedragen.
  "plat-dak-lekt-bij-afvoer": {
    kop: "Lekt je platte dak bij de afvoer? Zo zie je wat het meestal is",
    kolommen: ["Wat zie je?", "Wat is het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Na een bui staat er een plas rond de afvoer, of er ligt blad of grind op het rooster", b: "De afvoer zit half dicht, en het water zoekt een kier in de aansluiting", c: "Ik maak de afvoer, het rooster en de bak aan de gevel leeg, zodat het water weer weg kan.", link: "platte daken", href: "/diensten/platte-daken/" },
      { a: "Binnen een natte plek in de hoek waar buiten de regenpijp loopt", b: "De dakbedekking is op de rand van de uitloop losgelaten of gescheurd", c: "Ik maak die plek schoon en droog en sluit de bedekking weer goed op de uitloop aan.", link: "platte daken", href: "/diensten/platte-daken/" },
      { a: "Een natte plek bovenin de muur, vlak onder het platte dak", b: "De bak aan de gevel loopt over, of de regenpijp eronder zit dicht", c: "Ik maak de bak leeg en kijk of de regenpijp vrij is.", link: "regenpijp vervangen of repareren", href: "/diensten/regenpijp-vervangen/" },
      { a: "Een oude uitloop van zink of kunststof die gescheurd is of los zit, soms na vorst", b: "De uitloop zelf is op", c: "Dan vervang ik de uitloop.", link: "platte daken", href: "/diensten/platte-daken/" },
      { a: "De afvoer zit midden in het dak en de pijp loopt binnen naar beneden", b: "Het kan ook een verbinding in die pijp zijn", c: "Lees waar zo'n pijp lekt.", link: "regenpijp in de muur lekt", href: "/kennisbank/regenpijp-in-de-muur-lekt/" },
      { a: "De natte plek zit langs de muur van het huis of langs de rand", b: "Dan zit het meestal niet bij de afvoer", c: "Lees waar een aanbouw langs de muur lekt.", link: "lekkage bij de aanbouw", href: "/kennisbank/lekkage-bij-aanbouw/" },
    ],
    onder: "Prik niet met iets scherps in de afvoer en smeer er geen kit omheen. Maak na een bui vanuit een raam boven een foto van de afvoer en stuur die via WhatsApp. Je hoort vooraf wat het kost.",
    bijgewerkt: "2026-12-17",
  },
  // 17-12-2026: dakraam lekt ('dakraam lekt bij harde regen' 60 vertoningen op plek 33, 1 klik). Eerst de dienst lekkend dakraam (les 223). Feiten uit het artikel. Geen bedragen.
  "dakraam-lekt": {
    kop: "Lekt je dakraam? Zo zie je waar het zit",
    kolommen: ["Wat zie je?", "Wat is het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Het wordt eerst nat bovenin, bij de bovenkant van het kozijn of op het plafond erboven", b: "Water dat boven het raam binnenkomt, bij een pan die niet goed ligt of bij blad dat boven het raam blijft liggen", c: "Ik haal het blad weg en leg verschoven pannen weer recht.", link: "lekkend dakraam repareren", href: "/diensten/dakraam-lekkage/" },
      { a: "Het lekt alleen bij een flinke stortbui", b: "Het water boven het raam kan niet hard genoeg weg en stroomt over het gootstuk heen naar binnen", c: "Ik haal het blad en vuil boven het raam weg en kijk of het gootstuk goed aansluit.", link: "lekkend dakraam repareren", href: "/diensten/dakraam-lekkage/" },
      { a: "Het wordt vooral nat langs één zijkant, zeker bij wind uit die richting", b: "De wind blaast de regen langs de zijkant onder het gootstuk of een pan door", c: "Ik kijk vooral naar de aansluiting aan die kant en zet losse delen weer goed vast.", link: "lekkend dakraam repareren", href: "/diensten/dakraam-lekkage/" },
      { a: "Vanaf de straat zie je dat het lood rond het raam los staat of gescheurd is", b: "De aansluiting met het dak laat water door", c: "Waar nodig vervang ik het lood, meestal met loodvervanger en op wens met echt lood.", link: "lood vervangen", href: "/diensten/lood-vervangen/" },
      { a: "Alleen de vensterbank is nat, en het glas is aan de binnenkant beslagen op een koude ochtend", b: "Condens die langs het glas naar beneden druipt, geen lek", c: "Lees hoe je het verschil ziet.", link: "condens of lekkage op zolder", href: "/kennisbank/condens-of-lekkage-op-zolder/" },
      { a: "Het water lijkt uit het raam zelf te komen, bij de rubbers", b: "Soms zit het in de rubbers of de dichting van het raam zelf", c: "Dan zeg ik eerlijk wat er nodig is en of ik dat voor je kan oplossen." },
    ],
    onder: "Kit niet zelf rond het raam, want kit op de verkeerde plek stuurt het water de verkeerde kant op. Maak bij de volgende bui een foto van de plek waar je het water als eerste ziet en, als het lukt, van het raam vanaf de straat, en stuur die via WhatsApp. Je hoort vooraf wat het kost.",
    bijgewerkt: "2026-12-17",
  },
  // 18-12-2026: water uit je stopcontact bij regen (AI-overzichten 180 vertoningen en 0 kliks; Google 577 vertoningen op plek 8,6, 3 kliks). Eerst de groep uit, daarna per plek de klus.
  "water-uit-stopcontact-bij-regen": {
    kop: "Water uit je stopcontact? Zo zie je waar het vandaan komt",
    kolommen: ["Wat zie je?", "Wat is het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Water uit een stopcontact of schakelaar op zolder of op de bovenste verdieping, na een bui", b: "Het water komt hoger binnen, bij de goot, de dakrand, het lood of een pan, en zakt langs de buis met de draden naar beneden", c: "Zet de groep uit. Ik zoek buiten, recht boven die muur, waar het binnenkomt.", link: "daklekkage opsporen en repareren", href: "/diensten/daklekkage/" },
      { a: "Het is ook nat bovenin de muur, vlak onder de goot, of de goot loopt bij een bui over", b: "Een volle goot, of water dat achter de goot langs de muur naar binnen loopt", c: "Een goot die overloopt maak ik leeg, en een lekke naad in een zinken goot soldeer ik.", link: "dakgoot schoonmaken", href: "/diensten/goten-reinigen/" },
      { a: "Je huis heeft een bakgoot in de rand van het dak", b: "Een lekke bakgoot, waarvan het water binnen in de muur zakt", c: "Stuur een foto van de dakrand vanaf de straat.", link: "bakgoot repareren", href: "/diensten/bakgoot-repareren/" },
      { a: "Het stopcontact zit in een aanbouw, uitbouw of garage met een plat dak", b: "Een lek bij de rand van het platte dak, bij de afvoer of waar het dak tegen de muur van het huis loopt", c: "Stuur een foto van het platte dak en de muur erboven.", link: "lekkage bij de aanbouw", href: "/kennisbank/lekkage-bij-aanbouw/" },
      { a: "Het stopcontact zit beneden in een buitenmuur, zonder dak of goot vlak erboven", b: "Water door de gevel, langs een kozijn of via een buitenlamp", c: "Dat is geen werk voor een dakdekker. Zit er wel een dakje of luifel boven, lees dan verder.", link: "erker of luifel lekt", href: "/kennisbank/erker-lekt/" },
      { a: "Het druppelt ook na dagen droog weer, of er zit een badkamer, toilet of keuken boven of naast die muur", b: "Eerder een waterleiding of afvoer dan het dak", c: "Bel dan een loodgieter.", link: "lekkage: dakdekker of loodgieter?", href: "/kennisbank/lekkage-dakdekker-of-loodgieter/" },
      { a: "Het is nat in de meterkast, bij de groepenkast of langs de kabels", b: "Vaak het afdakje boven de voordeur, of water dat langs de kabels van buiten binnenkomt", c: "Raak niets aan met natte handen.", link: "water in je meterkast", href: "/kennisbank/lekkage-meterkast-bij-regen/" },
    ],
    onder: "Zet altijd eerst de groep uit en laat een installateur het stopcontact nakijken. Aan het stopcontact en de draden kom ik niet. Stuur een foto van de muur en van je dak of goot erboven vanaf de straat via WhatsApp, dan hoor je vooraf wat het kost.",
    bijgewerkt: "2026-12-18",
  },
  // 18-12-2026: dak lekt bij harde wind (478 vertoningen, 7 kliks; AI-overzichten 76 vertoningen, 2 kliks). Voor de winterstormen. Per plek eerst de dienstpagina (les 223).
  "dak-lekt-bij-harde-wind": {
    kop: "Lekt het alleen bij harde wind? Zo zie je waar het meestal zit",
    kolommen: ["Wat zie je?", "Wat is het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Nat bovenin, onder de nok, of brokjes specie in de goot", b: "De specie onder de nokvorsten is verweerd, of er ligt een vorst los", c: "Ik zet de vorsten weer vast.", link: "nokvorsten repareren of vervangen", href: "/diensten/nokvorsten-vervangen/" },
      { a: "Een natte plek midden in het dakvlak, vaak sinds een eerdere storm", b: "Een verschoven of gebroken pan", c: "Ik leg de pan terug of vervang hem door een die past.", link: "dakpannen repareren of vervangen", href: "/diensten/dakpannen-vervangen/" },
      { a: "Nat naast de schoorsteen of het dakraam, aan de kant waar de wind op stond", b: "Het lood sluit niet meer goed aan", c: "Ik zet het lood weer vast of vervang het.", link: "lood repareren of vervangen", href: "/diensten/lood-vervangen/" },
      { a: "Nat langs de schuine zijkant van het dak, bij de kopgevel", b: "Losse gevelpannen of een losse windveer, op de plek waar het dak de meeste wind vangt", c: "Ik zet de windveer en de pannen langs de rand weer vast.", link: "windveer vervangen of vastzetten", href: "/diensten/windveer-vervangen/" },
      { a: "Het lekt vlak bij de plek waar een antenne, schotel of kabel zit", b: "De mast gaat bij storm heen en weer en trekt een pan uit de sluiting of het lood rond de schoorsteen open", c: "Een oude antenne of schotel haal ik weg, en daarna maak ik het dak weer dicht.", link: "antenne of schotel weghalen", href: "/diensten/antenne-verwijderen/" },
      { a: "Je hoort bij wind getik of geklapper boven je hoofd", b: "Er zit iets los: een pan die opwipt, een nokvorst, een strook lood of de windveer", c: "Lees hoe je vindt wat het is.", link: "dakpannen klapperen bij wind", href: "/kennisbank/dakpannen-klapperen-bij-wind/" },
      { a: "Op een ouder dak komt het water direct op zolder", b: "Onder de pannen ligt geen goede waterkerende laag meer, of die is op plekken vergaan", c: "Stuur een foto van zolder en van je dak vanaf de straat." },
    ],
    onder: "Schrijf op uit welke hoek de wind kwam en hoe hard het regende, en maak een foto van de natte plek, ook als het later weer droog is. Ga bij harde wind niet zelf het dak op. Stuur de foto via WhatsApp, dan hoor je vooraf wat het kost.",
    bijgewerkt: "2026-12-18",
  },
  // 18-12-2026: dak lekt bij de nok (430 vertoningen op plek 19, 4 kliks). Eerst de dienst nokvorsten (staat nog niet tussen de pagina's met vertoningen).
  "lekkage-bij-de-nok": {
    kop: "Nat bovenin, onder de nok? Zo zie je waar het vandaan komt",
    kolommen: ["Wat zie je?", "Wat is het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Vanaf de straat zie je een nokvorst die scheef ligt, of er liggen brokjes specie in de goot", b: "Een losse nokvorst: de specie eronder is bros geworden", c: "Ik zet de vorst weer vast. Is de specie onder de hele nok op, dan zeg ik eerlijk dat de hele nok opnieuw slimmer is.", link: "nokvorsten repareren of vervangen", href: "/diensten/nokvorsten-vervangen/" },
      { a: "De vorsten liggen netjes, maar het wordt nat bij harde wind", b: "Bij een droge nok kan de strook onder de vorsten gescheurd of los zijn", c: "Is die strook gescheurd, dan vervang ik hem.", link: "nokvorsten repareren of vervangen", href: "/diensten/nokvorsten-vervangen/" },
      { a: "Nat op het hoogste punt, terwijl de nok er goed uitziet", b: "Een kapotte of verschoven pan in de bovenste rij, vlak onder de vorsten", c: "Ik vervang de pan door een die past.", link: "dakpannen repareren of vervangen", href: "/diensten/dakpannen-vervangen/" },
      { a: "Het water loopt langs een pijp die vlak bij de nok door het dak gaat", b: "De kraag rond de pijp is gescheurd", c: "Stuur een foto van de pijp op je dak.", link: "dakdoorvoer plaatsen of herstellen", href: "/diensten/dakdoorvoer/" },
      { a: "De schoorsteen staat op of vlak naast de nok", b: "Het water komt langs het lood rond de schoorsteen binnen", c: "Ik zet het lood weer vast of vervang het.", link: "lood bij de schoorsteen repareren", href: "/diensten/lood-vervangen/" },
      { a: "Druppels bovenin na een koude nacht, ook zonder regen", b: "Condens: warme, vochtige lucht uit je huis slaat neer onder de nok", c: "Dan helpt een reparatie aan de nok niet.", link: "condens of lekkage op zolder", href: "/kennisbank/condens-of-lekkage-op-zolder/" },
    ],
    onder: "Ga niet zelf de nok op, dat is het hoogste en steilste stuk van je dak. Zet een emmer onder de druppel, kijk vanaf de overkant van de straat met de zoom van je telefoon naar de nok en stuur die foto via WhatsApp. Dan hoor je vooraf wat het kost.",
    bijgewerkt: "2026-12-18",
  },
  // 18-12-2026: kunststof dakgoot lekt (645 vertoningen op plek 26, 2 kliks; AI-overzichten 99 vertoningen, 0 kliks). Gootlezers tikken het vaakst (les 305).
  "kunststof-dakgoot-lekt": {
    kop: "Lekt je kunststof goot? Zo zie je wat het meestal is",
    kolommen: ["Wat zie je?", "Wat is het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Een druppel die steeds onder dezelfde verbinding valt", b: "Het rubber in de verbinding is hard geworden, of de goot is bij kou een stukje uit de verbinding geschoven", c: "Ik vervang het verbindingsstuk.", link: "dakgoot repareren of vervangen", href: "/diensten/dakgoot-vervangen/" },
      { a: "Het lekt bij een hoek of een gelijmde naad, vaak na een paar winters", b: "Een lijmnaad kan niet meebewegen en laat los, of er komt een scheurtje naast", c: "Ik vervang het hoekstuk of maak de verbinding opnieuw.", link: "dakgoot repareren of vervangen", href: "/diensten/dakgoot-vervangen/" },
      { a: "Aan het eind van de goot loopt het water over de zijkant naar beneden", b: "Het eindstuk is losgeschoten of gescheurd", c: "Ik vervang het eindstuk.", link: "dakgoot repareren of vervangen", href: "/diensten/dakgoot-vervangen/" },
      { a: "De goot loopt halverwege over, terwijl er geen blad in ligt", b: "Hij hangt door tussen de beugels, of er is een beugel gebroken", c: "Ik zet de goot weer op afschot en zet er waar nodig een beugel bij.", link: "dakgoot hangt door", href: "/kennisbank/dakgoot-hangt-door/" },
      { a: "Het druppelt precies waar de regenpijp begint", b: "De uitloop naar de regenpijp", c: "Lees hoe je de uitloop, de bocht en de pijp uit elkaar houdt.", link: "dakgoot lekt bij de regenpijp", href: "/kennisbank/dakgoot-lekt-bij-regenpijp/" },
      { a: "Het kunststof is over de hele lengte dof en hard, en breekt als je erop drukt", b: "De goot is op", c: "Dan zeg ik eerlijk dat een nieuwe goot slimmer is.", link: "dakgoot repareren of vervangen", href: "/diensten/dakgoot-vervangen/" },
    ],
    onder: "Smeer geen kit op een verbinding en zet geen ladder tegen de goot, want koud kunststof breekt makkelijk. Maak tijdens een bui een foto of filmpje van de plek waar het druppelt en stuur die via WhatsApp. Dan hoor je vooraf wat het kost.",
    bijgewerkt: "2026-12-18",
  },
  // 18-12-2026: ijspegels aan je dakgoot (409 vertoningen op plek 8,4, 4 kliks), voor de vorst. Per plek van de pegel de klus.
  "ijspegels-aan-dakgoot": {
    kop: "IJspegels aan je goot? Zo zie je wat ze zeggen",
    kolommen: ["Wat zie je?", "Wat is het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Pegels over een flink stuk van de voorkant van de goot", b: "De goot of de uitloop naar de regenpijp zit vol blad, mos of naalden, en het water loopt over de rand", c: "Na de vorst maak ik de goot leeg en de uitloop vrij.", link: "dakgoot schoonmaken", href: "/diensten/goten-reinigen/" },
      { a: "Steeds een pegel op één vaste plek midden in de goot", b: "De goot hangt daar door en er blijft water staan", c: "Ik zet de goot weer op afschot naar de regenpijp.", link: "dakgoot repareren of vervangen", href: "/diensten/dakgoot-vervangen/" },
      { a: "Een pegel precies onder een naad, een hoek of het eindstuk", b: "Daar lekt de goot: bij zink vaak een soldeernaad, bij kunststof een verbinding", c: "Een zinken naad soldeer ik op een droge dag, een kunststof verbinding vervang ik.", link: "dakgoot solderen", href: "/diensten/dakgoot-solderen/" },
      { a: "Pegels rond de regenpijp, of ijs in de bocht onder de goot", b: "De afvoer is bevroren of verstopt", c: "Zie je na de dooi een scheur in de pijp, stuur dan een foto.", link: "regenpijp vervangen of repareren", href: "/diensten/regenpijp-vervangen/" },
      { a: "Een dikke rand ijs langs de hele goot, en daarna een natte plek laag op zolder", b: "Smeltwater van het dak bevriest bij de koude goot en loopt achter het ijs onder de onderste pannen door", c: "Laat het na de dooi nakijken.", link: "lekken bij vorst en dooi", href: "/kennisbank/dak-lekt-bij-sneeuw-of-vorst/" },
      { a: "Grote pegels boven een voordeur, stoep of pad", b: "Ze kunnen bij dooi of een windstoot naar beneden vallen", c: "Zet er iets neer zodat niemand eronder loopt, en haal ze niet zelf weg vanaf een ladder." },
    ],
    onder: "Gooi geen heet water of zout in de goot en hak het ijs niet los. Maak vanaf de straat een foto van de plek waar de pegels hangen, met de hele goot erop, en stuur die via WhatsApp. Na de vorst hoor je vooraf wat het kost.",
    bijgewerkt: "2026-12-18",
  },
  // 18-12-2026: dakgoot lekt bij de regenpijp (320 vertoningen, 5 kliks; AI-overzichten 96 vertoningen, 4 kliks). Uitloop, pijp of verstopping, elk met de eigen klus.
  "dakgoot-lekt-bij-regenpijp": {
    kop: "Lekt je goot bij de regenpijp? Zo zie je wat het is",
    kolommen: ["Wat zie je?", "Wat is het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Een druppel net onder de goot, naast de pijp, ook nog een tijdje na de bui", b: "De uitloop in de goot lekt: bij kunststof de lijm of het rubber, bij zink de soldeernaad", c: "Een kunststof uitloop maak ik opnieuw of vervang ik, een zinken uitloop soldeer ik opnieuw in de goot.", link: "dakgoot repareren of vervangen", href: "/diensten/dakgoot-vervangen/" },
      { a: "Tijdens een flinke bui spuit het water langs de pijp naar buiten", b: "De pijp is een stukje gezakt, vaak door een losse beugel, en steekt niet ver genoeg meer in de uitloop", c: "Ik zet de pijp weer goed in de uitloop en maak de beugel vast.", link: "regenpijp vervangen of repareren", href: "/diensten/regenpijp-vervangen/" },
      { a: "Het water klotst bij een bui uit de goot rond de uitloop", b: "Blad en mos in de bocht onder de goot", c: "Ik maak de goot en de uitloop leeg.", link: "dakgoot schoonmaken", href: "/diensten/goten-reinigen/" },
      { a: "Onderaan komt bijna niets uit de pijp, terwijl de goot vol staat", b: "Een verstopping in de pijp", c: "Lees hoe dat zit.", link: "verstopte regenpijp", href: "/kennisbank/verstopte-regenpijp-lekkende-dakgoot/" },
      { a: "De goot loopt alleen bij een stortbui vlak bij de pijp over, en er is niets lek", b: "Eén uitloop kan het water van een groot dak niet bijhouden", c: "Dan kijken we samen of er een tweede uitloop met een eigen pijp bij kan.", link: "dakgoot repareren of vervangen", href: "/diensten/dakgoot-vervangen/" },
      { a: "Het water komt verderop uit de pijp, bij een verbinding of een scheur", b: "De regenpijp zelf lekt", c: "Dan vervang ik dat stuk pijp.", link: "regenpijp vervangen of repareren", href: "/diensten/regenpijp-vervangen/" },
    ],
    onder: "Smeer geen kit rond de uitloop en trek niet aan de pijp. Maak tijdens een bui een foto of filmpje van de plek waar het water naar buiten komt en stuur die via WhatsApp. Dan hoor je vooraf wat het kost.",
    bijgewerkt: "2026-12-18",
  },
  // 18-12-2026: vergaarbak lekt (gaf een tik op Bellen of WhatsApp; 96 vertoningen op plek 19, 3 kliks). Per situatie de klus.
  "vergaarbak-lekt": {
    kop: "Loopt je vergaarbak over of lekt hij? Zo zie je wat het is",
    kolommen: ["Wat zie je?", "Wat is het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Bij een flinke bui loopt het water over de rand van de bak", b: "De opening naar de regenpijp zit dicht met blad, mos, zand of naalden", c: "Ik maak de bak leeg en de opening vrij, en kijk of de goot erboven ook vol zit.", link: "dakgoot schoonmaken", href: "/diensten/goten-reinigen/" },
      { a: "Het druppelt onder de bak, ook als hij niet overloopt", b: "Een naad of de bodem van een zinken bak lekt", c: "Een lekke naad soldeer ik opnieuw.", link: "dakgoot solderen", href: "/diensten/dakgoot-solderen/" },
      { a: "Het water loopt langs de buitenkant van de pijp naar beneden", b: "De pijp is uit de bak gezakt, of de bak hangt scheef door een losse beugel", c: "Ik zet de pijp weer goed en maak hem vast met beugels.", link: "regenpijp vervangen of repareren", href: "/diensten/regenpijp-vervangen/" },
      { a: "Een kunststof bak met een scheur, of een zinken bak die op is", b: "De bak moet vervangen worden", c: "Ik vervang hem, vaak samen met het stuk regenpijp eronder.", link: "regenpijp vervangen of repareren", href: "/diensten/regenpijp-vervangen/" },
      { a: "Na een vorstperiode lekt de bak op een plek die eerst droog bleef", b: "Water in de bak is bevroren en heeft een naad opengeduwd", c: "Lees ook wat vorst met je regenpijp doet.", link: "regenpijp kapot door vorst", href: "/kennisbank/regenpijp-kapot-door-vorst/" },
      { a: "Binnen wordt het nat, bovenin de muur of langs een kozijn onder de bak", b: "Het water loopt steeds op dezelfde plek tegen de muur en trekt erin", c: "Zet er een bak of handdoek neer en stuur een foto. Komt het water uit een bakgoot, lees dan verder.", link: "bakgoot lekt", href: "/kennisbank/bakgoot-lekt/" },
    ],
    onder: "Ga niet op een ladder staan om de bak zelf leeg te halen, want hij hangt vaak hoog onder de dakrand. Maak tijdens een bui vanaf de straat een foto of kort filmpje van de bak en de gevel eronder, en stuur die via WhatsApp. Dan hoor je vooraf wat het kost.",
    bijgewerkt: "2026-12-18",
  },
  // 18-12-2026: gedeelde dakgoot lekt (404 vertoningen op plek 22,6, 4 kliks; AI-overzichten 107 vertoningen, 2 kliks). Per plek op de grens de klus.
  "gedeelde-dakgoot-lekt": {
    kop: "Lekt de goot op de grens met de buren? Zo zie je waar het zit",
    kolommen: ["Wat zie je?", "Wat is het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Het druppelt op één plek rond de grens, ook nog als het gestopt is met regenen", b: "De naad of het koppelstuk op de grens", c: "Een zinken naad soldeer ik opnieuw, bij kunststof vervang ik het koppelstuk.", link: "dakgoot repareren of vervangen", href: "/diensten/dakgoot-vervangen/" },
      { a: "Op de grens zit zink aan kunststof vast, en daar lekt het", b: "Die twee zetten bij warmte en kou niet even veel uit, en de verbinding laat los", c: "Ik kijk of die verbinding opnieuw kan, of dat een ander overgangsstuk beter is.", link: "dakgoot repareren of vervangen", href: "/diensten/dakgoot-vervangen/" },
      { a: "Bij een flinke bui loopt de goot over, vaak boven de muur tussen de huizen", b: "De uitloop die jullie samen gebruiken zit vol blad", c: "Ik maak de goot rond de grens en de uitloop leeg.", link: "dakgoot schoonmaken", href: "/diensten/goten-reinigen/" },
      { a: "Na een bui blijft er water staan op de grens", b: "De goot ligt daar niet meer op één lijn, bijvoorbeeld omdat één huis nieuwe beugels kreeg", c: "Ik hang de goot weer op afschot naar de regenpijp.", link: "dakgoot repareren of vervangen", href: "/diensten/dakgoot-vervangen/" },
      { a: "Binnen is het nat bovenin de muur, langs de muur met de buren", b: "Vaak een lekkende goot op de grens", c: "Lees hoe je dat uit elkaar houdt.", link: "lekkage langs de muur met de buren", href: "/kennisbank/lekkage-muur-buren/" },
      { a: "De goot is bij jou en bij de buren even oud", b: "Dan is de hele lengte in één keer vaak handiger, met één nette verbinding op de grens", c: "Lees hoe dat gaat bij een rij huizen.", link: "nieuwe dakgoot aan een rijtjeshuis", href: "/kennisbank/dakgoot-vervangen-rijtjeshuis/" },
    ],
    onder: "Praat eerst met je buren, liefst met de foto erbij, en spreek vooraf af hoe jullie de kosten verdelen. Ik kijk naar beide kanten van de grens en zeg eerlijk aan wiens kant het lek zit. Maak vanaf de straat een foto waarop ook het stuk van de buren staat en stuur die via WhatsApp. Dan hoor je vooraf wat het kost.",
    bijgewerkt: "2026-12-18",
  },
  // 18-12-2026: dak fluit bij harde wind (tik op Bellen of WhatsApp; 375 vertoningen op plek 6,7, 6 kliks; AI-overzichten 109 vertoningen, 2 kliks). Wat onschuldig is en wat gemaakt moet worden.
  "dak-fluit-bij-harde-wind": {
    kop: "Fluit of giert het op zolder? Zo zie je waar het vandaan komt",
    kolommen: ["Wat hoor of zie je?", "Wat is het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Gefluit helemaal bovenin, over de lengte van het dak of op één plek", b: "Een kier onder de nok: de specie is verbrokkeld of een vorst ligt los", c: "Ik zet de vorst vast of smeer de vorsten opnieuw aan met dakmortel.", link: "nokvorsten repareren of vervangen", href: "/diensten/nokvorsten-vervangen/" },
      { a: "Op zolder zie je bij een pan daglicht of voel je tocht", b: "Een pan die niet goed in de sluiting ligt", c: "Ik leg de pan terug in de sluiting of vervang hem door een die past.", link: "dakreparatie", href: "/diensten/dakreparatie/" },
      { a: "Het fluit bij een ventilatiepan of bij een pijp die bovenaan open is", b: "Wind die er schuin langs blaast, meestal geen probleem", c: "Zit er een kapje los of scheef op de pijp, dan zet ik dat vast of vervang ik het.", link: "dakdoorvoer plaatsen of herstellen", href: "/diensten/dakdoorvoer/" },
      { a: "Gegier uit de schoorsteen, vooral als je hem niet meer gebruikt", b: "Een open schoorsteenkanaal, dat is op zich gewoon", c: "Zie je na een tijd vocht op de schoorsteen binnen, stuur dan een foto." },
      { a: "Het fluit langs de rand van een dakraam", b: "Het raam sluit niet helemaal, of een rubber is uitgedroogd", c: "Het raam zelf is werk voor de leverancier of een glaszetter. De aansluiting op het dak doe ik.", link: "lekkend dakraam repareren", href: "/diensten/dakraam-lekkage/" },
      { a: "Een zoemend of trillend geluid dicht bij één plek op zolder", b: "Een losse of gescheurde flap in de folie onder de pannen", c: "Lees wat je dan doet.", link: "dakfolie kapot", href: "/kennisbank/dakfolie-kapot/" },
    ],
    onder: "Gefluit uit een ventilatiepan of een open pijp hoeft niet weg. Laat het wel nakijken als je tocht of daglicht ziet, als het na een bui nat is of als het geluid er pas sinds een storm is. Ga bij wind niet het dak op. Stuur een foto via WhatsApp en schrijf erbij uit welke hoek de wind kwam, dan hoor je vooraf wat het kost.",
    bijgewerkt: "2026-12-18",
  },
  // 18-12-2026: dakgoot zelf schoonmaken (1378 vertoningen op plek 45, 6 kliks). Eerlijke keuze zelf of laten doen (ISS-idee 4), de tweede groep naar de dienst dakgoot schoonmaken (4029 vertoningen op plek 79, 0 kliks).
  "dakgoot-zelf-schoonmaken": {
    kop: "Zelf doen of laten doen? Zo zie je wat bij jouw goot past",
    kolommen: ["Hoe zit jouw goot?", "Zelf of laten doen?", "Waarom"],
    rijen: [
      { a: "Een lage goot aan een schuur, garage, berging of aanbouw", b: "Vaak prima zelf, met een trap of een korte ladder", c: "Begin bij de uitloop naar de regenpijp en duw niets de pijp in." },
      { a: "Een goot op de eerste verdieping of hoger", b: "Liever laten doen", c: "Een val van een paar meter loopt al gauw slecht af.", link: "dakgoot schoonmaken", href: "/diensten/goten-reinigen/" },
      { a: "De ladder moet op een schuin pad, in de border of tussen de struiken staan", b: "Liever laten doen", c: "Een ladder die niet stevig staat, schuift het makkelijkst weg.", link: "dakgoot schoonmaken", href: "/diensten/goten-reinigen/" },
      { a: "Je hebt een bakgoot in de rand van het dak, of een kilgoot", b: "Laten doen", c: "Een fout loopt daar niet langs de gevel, maar naar binnen.", link: "bakgoot lekt", href: "/kennisbank/bakgoot-lekt/" },
      { a: "Het regent, waait of vriest, of het wordt al donker", b: "Niet doen, ook niet bij een lage goot", c: "Natte bladeren op een sport zijn glad." },
      { a: "Na het leegmaken blijft er halverwege de goot een plas staan", b: "Leegmaken alleen is niet genoeg", c: "De goot hangt niet meer goed op afschot.", link: "dakgoot repareren of vervangen", href: "/diensten/dakgoot-vervangen/" },
    ],
    onder: "Laat je het doen, dan kijk ik terwijl ik boven ben ook naar de pannen, het lood en de goot zelf, en je hoort eerlijk wat ik zie. Stuur een foto van je huis vanaf de straat via WhatsApp, dan hoor je vooraf wat het kost.",
    bijgewerkt: "2026-12-18",
  },
  // 18-12-2026: hoe lang gaat een dakgoot mee ('hoe lang gaat een zinken dakgoot mee' 220 vertoningen op plek 41,9, 0 kliks). Eerlijke vergelijking repareren of vervangen (ISS-idee 4).
  "hoe-lang-gaat-een-dakgoot-mee": {
    kop: "Repareren of een nieuwe goot? Zo zie je wat je goot nodig heeft",
    kolommen: ["Wat zie je?", "Wat betekent het?", "Wat doe je nu?"],
    rijen: [
      { a: "De goot lekt op één naad, één hoek of bij de uitloop, en de rest is nog goed", b: "Repareren is meestal de slimste keus", c: "Ik herstel die ene plek.", link: "dakgoot repareren of vervangen", href: "/diensten/dakgoot-vervangen/" },
      { a: "De goot hangt door, omdat een beugel los of krom is", b: "Een nieuwe goot is niet nodig", c: "Ik hang hem weer op afschot. Daar kun je vaak nog jaren mee vooruit.", link: "dakgoot repareren of vervangen", href: "/diensten/dakgoot-vervangen/" },
      { a: "Een zinken goot met witte of grijze vlekken en kleine putjes in de bodem, en naden die steeds opnieuw lekken", b: "Het zink raakt op", c: "Lekt hij op meer plekken tegelijk, dan zeg ik eerlijk dat een nieuwe goot slimmer is.", link: "dakgoot repareren of vervangen", href: "/diensten/dakgoot-vervangen/" },
      { a: "Een kunststof goot die dof en hard is, met haarscheurtjes bij de hoeken en verbindingen", b: "Het kunststof raakt op", c: "Breekt het als je erop drukt, dan houdt een reparatie het meestal niet lang.", link: "kunststof dakgoot lekt", href: "/kennisbank/kunststof-dakgoot-lekt/" },
      { a: "Het hout achter of onder de goot is zacht geworden", b: "Dat moet eerst hersteld worden", c: "Anders houdt ook een nieuwe goot het niet lang." },
      { a: "Je huis is een monument, of staat in een beschermd stadsgezicht", b: "Je mag niet zomaar een ander materiaal kiezen", c: "Vraag het eerst na bij de gemeente." },
    ],
    onder: "Een vaste leeftijd is er niet: een goot waar elk jaar weken water en blad in blijft staan, slijt daar eerder dan de rest. Stuur een foto van je goot vanaf de straat via WhatsApp, dan zeg ik eerlijk of repareren nog loont, en je hoort vooraf wat het kost.",
    bijgewerkt: "2026-12-18",
  },
  // 18-12-2026: dakpannen vastzetten tegen storm (539 vertoningen op plek 23,3, 2 kliks), voor de winterstormen. Eerst de dienst dakpannen (657 vertoningen op plek 66, 0 kliks).
  "dakpannen-vastzetten-tegen-storm": {
    kop: "Waar waaien je pannen het eerst los? Zo zie je wat er nodig is",
    kolommen: ["Wat zie je?", "Wat is het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Na een storm ligt er een pan scheef of mist er een, langs de zijkant van het dak", b: "Daar trekt de wind om de hoek, en de pan lag los op de latten", c: "Ik leg de pan terug en kijk of er een stormhaak bij moet.", link: "dakpannen repareren of vervangen", href: "/diensten/dakpannen-vervangen/" },
      { a: "Een pan in de onderste rij, vlak boven de goot, is verschoven", b: "Daar kan de wind onder de pannen komen", c: "Ik leg hem terug en zet hem vast.", link: "dakpannen repareren of vervangen", href: "/diensten/dakpannen-vervangen/" },
      { a: "Pannen rond een dakraam, een schoorsteen of zonnepanelen liggen scheef", b: "Daar wordt de rij onderbroken", c: "Ik leg ze terug en zet ze vast waar dat zin heeft.", link: "dakpannen repareren of vervangen", href: "/diensten/dakpannen-vervangen/" },
      { a: "Bij elke storm waait er wel ergens een pan los, of je hoort getik en geratel boven je zolder", b: "Er liggen pannen los op de latten", c: "Op een ouder dak zonder haken laat je in elk geval de zijkanten, de onderste rij en de pannen rond een dakraam vastzetten.", link: "dakpannen klapperen bij wind", href: "/kennisbank/dakpannen-klapperen-bij-wind/" },
      { a: "Een nokvorst bovenop het dak ligt los", b: "Voor de nok gaat vastzetten anders dan met een stormhaak", c: "Lees hoe ik de nok weer vastzet.", link: "nokvorsten repareren of vervangen", href: "/diensten/nokvorsten-vervangen/" },
      { a: "Je wilt een losse pan zelf vastzetten met kit of schuim", b: "Dan zit hij muurvast", c: "Bij een volgende reparatie breken de pannen eromheen als hij eruit moet. Laat het liever doen." },
    ],
    onder: "Ga niet zelf het dak op, zeker niet als het waait. Een foto van je dak vanaf de straat zegt mij vaak al genoeg. Gaat het om een groter stuk dak, dan bespreek ik eerst met je wat zin heeft, en je hoort vooraf wat het kost.",
    bijgewerkt: "2026-12-18",
  },
  // 19-12-2026: dakdekker of loodgieter (214 vertoningen op plek 16,5, 3 kliks; AI-overzichten 42 vertoningen, 2 kliks). Feiten uit het artikel. Per situatie eerst de dienst (les 223). Geen bedragen.
  "lekkage-dakdekker-of-loodgieter": {
    kop: "Dakdekker of loodgieter? Zo zie je wie je belt",
    kolommen: ["Wat zie je?", "Waar komt het meestal vandaan?", "Wie bel je?"],
    rijen: [
      { a: "Het wordt alleen nat tijdens of vlak na een bui, of bij harde wind met regen", b: "Van buiten: het dak, de goot of een regenpijp", c: "Een dakdekker. Ik zoek waar het water binnenkomt.", link: "daklekkage repareren", href: "/diensten/daklekkage/" },
      { a: "Nat naast de schoorsteen, rond een dakraam of rond een pijp die door het dak gaat", b: "De aansluiting op het dak, zoals het lood of de kraag rond de pijp", c: "Een dakdekker.", link: "lood bij schoorsteen, muur of dakraam", href: "/diensten/lood-vervangen/" },
      { a: "Nat bovenin een buitenmuur, vlak onder het plafond", b: "Vaak de dakgoot erboven", c: "Een dakdekker.", link: "dakgoot repareren of vervangen", href: "/diensten/dakgoot-vervangen/" },
      { a: "Het wordt natter als er iemand doucht, in bad gaat of de wc doortrekt", b: "Een afvoer of leiding in huis", c: "Een loodgieter." },
      { a: "Je watermeter draait terwijl alle kranen dicht zijn, of de druk van je cv-ketel zakt steeds", b: "Een lekkende waterleiding of cv-leiding", c: "Een loodgieter of je installateur." },
      { a: "Druppels op zolder op koude, droge ochtenden, verspreid over de folie of het hout", b: "Vaak condens", c: "Geen van beiden: ventileren helpt dan meer.", link: "condens of lekkage op zolder", href: "/kennisbank/condens-of-lekkage-op-zolder/" },
    ],
    onder: "Twijfel je? Stuur me een foto van de natte plek en zet erbij wanneer het nat wordt: bij regen, bij wind of ook als het droog is. Vaak kan ik dan al zeggen of het bij mij hoort of bij een loodgieter. Je hoort vooraf wat het kost.",
    bijgewerkt: "2026-12-19",
  },
  // 19-12-2026: vochtplek in het plafond (387 vertoningen op plek 17, 4 kliks). Feiten uit het artikel. Eerst de dienst (les 223). Geen bedragen.
  "vochtplek-plafond": {
    kop: "Vochtplek in je plafond: dak, leiding of condens? Zo zie je het",
    kolommen: ["Wat zie je?", "Waar komt het meestal vandaan?", "Wat doe je nu?"],
    rijen: [
      { a: "De plek zit op de bovenste verdieping of op zolder, en wordt groter na regen", b: "Het dak", c: "Stuur een foto, dan zoek ik waar het water binnenkomt.", link: "daklekkage opsporen en repareren", href: "/diensten/daklekkage/" },
      { a: "De plek zit onder de schoorsteen, bij een dakraam of onder de nok", b: "Vaak de aansluiting van de schoorsteen of het dakraam op het dak, of de nok", c: "Dat is dakwerk.", link: "lood bij schoorsteen, muur of dakraam", href: "/diensten/lood-vervangen/" },
      { a: "De plek wordt ook groter als het al dagen droog is, en zit onder een badkamer, toilet of keuken", b: "Een leiding", c: "Bel een loodgieter. Lekt het flink, draai dan de hoofdkraan dicht." },
      { a: "Een vochtige waas of zwarte puntjes in de hoeken van het badkamerplafond", b: "Condens van het douchen", c: "Ventileren helpt dan meer dan een dakdekker.", link: "condens of lekkage op zolder", href: "/kennisbank/condens-of-lekkage-op-zolder/" },
      { a: "De plek zit in het plafond van je aanbouw", b: "Vaak de plek waar het platte dak tegen de muur van je huis zit", c: "Stuur een foto vanuit een raam boven.", link: "platte daken repareren", href: "/diensten/platte-daken/" },
      { a: "Je woont in een rijtjeshuis en de buren zien ook iets", b: "Een goot, schoorsteen of plat dak dat over meerdere huizen doorloopt", c: "Zit het lek aan hun kant, dan moet het daar gemaakt worden." },
    ],
    onder: "Schilder pas over de plek als het lek gemaakt is en het plafond helemaal droog is. Twijfel je, stuur dan een foto via WhatsApp en zet erbij wanneer de plek groter wordt. Dan zeg ik eerlijk of het van het dak komt. Je hoort vooraf wat het kost.",
    bijgewerkt: "2026-12-19",
  },
  // 19-12-2026: schimmel op zolder (561 vertoningen op plek 10,7, 7 kliks, 12 bezoeken, 0 tikken; AI-overzichten 96 vertoningen, 3 kliks). Feiten uit het artikel. Isoleren doet Rens niet. Geen bedragen.
  "schimmel-op-zolder": {
    kop: "Schimmel op zolder: lek of condens? Zo zie je het",
    kolommen: ["Wat zie je?", "Wat is het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Schimmel op één plek, met een bruine of gele rand, die na een bui donker of nat wordt", b: "Water van buiten: een lek, vaak recht boven die plek of iets hoger", c: "Ik zoek waar het water binnenkomt en maak het dicht.", link: "daklekkage opsporen en repareren", href: "/diensten/daklekkage/" },
      { a: "De schimmel zit naast de schoorsteen of rond een pijp door het dak, en wordt na regen natter", b: "Vaak het lood rond de schoorsteen of de kraag rond de pijp", c: "Dat maak ik dicht.", link: "lood bij schoorsteen, muur of dakraam", href: "/diensten/lood-vervangen/" },
      { a: "Fijne zwarte puntjes verspreid over een groot stuk dakbeschot, ook vochtig op droge dagen", b: "Meestal condens: vocht uit je huis dat tegen het koude dak neerslaat", c: "De oplossing ligt binnen, bij ventilatie en vocht. Isoleren doe ik niet.", link: "condens of lekkage op zolder", href: "/kennisbank/condens-of-lekkage-op-zolder/" },
      { a: "Schimmel in de hoeken van het dakraam, met druppels op het glas", b: "Vaak condens tegen de koude plek", c: "Wordt de wand onder het raam na een bui nat terwijl het glas droog is, dan is het eerder een lek.", link: "lekkend dakraam repareren", href: "/diensten/dakraam-lekkage/" },
      { a: "Schimmel achter het knieschot, en na een bui een plas op de vloer", b: "Eerder een lek bij de onderste rij pannen of een volle goot", c: "Stuur een foto, dan kijk ik waar het binnenkomt.", link: "nat achter het knieschot", href: "/kennisbank/nat-achter-knieschot/" },
      { a: "De schimmel komt terug nadat je hem hebt weggehaald", b: "Er blijft vocht komen", c: "Let op wanneer: na veel regen wijst het eerder naar een lek, in een koude, droge periode eerder naar condens." },
    ],
    onder: "Poets de schimmel niet weg en schilder er niet overheen zolang je niet weet waar het vocht vandaan komt. Stuur via WhatsApp een foto van dichtbij en van een afstand, en zeg erbij of de plek na een bui natter wordt. Is het condens, dan zeg ik dat eerlijk.",
    bijgewerkt: "2026-12-19",
  },
  // 19-12-2026: lekkage na dakwerk bij de buren (316 vertoningen op plek 17,3, 5 kliks; AI-overzichten 100 vertoningen, 4 kliks). Feiten uit het artikel. Per plek eerst de dienst (les 223). Geen bedragen.
  "lekkage-na-dakwerk-buren": {
    kop: "Lekt het sinds het werk bij de buren? Zo zie je waar het meestal zit",
    kolommen: ["Wat zie je?", "Waar zit het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Nat op zolder vlak langs de muur met de buren, sinds zij nieuwe pannen kregen", b: "De overgang tussen de twee soorten pannen op de grens", c: "Laat je foto's aan de buren zien en vraag wie het werk deed.", link: "lekkage langs de muur met de buren", href: "/kennisbank/lekkage-muur-buren/" },
      { a: "Nat onder de nok", b: "Waar de nieuwe nokvorsten van de buren op jouw oude nok aansluiten, of oude specie die bij het werk is losgeraakt", c: "Maak vanaf de overkant van de straat een foto van beide daken.", link: "nokvorsten repareren of vervangen", href: "/diensten/nokvorsten-vervangen/" },
      { a: "Een pan ligt scheef of is gebarsten, terwijl er aan jouw dak niet gewerkt is", b: "Er heeft iemand op gestaan", c: "Ik leg hem terug of vervang hem.", link: "dakpannen repareren of vervangen", href: "/diensten/dakpannen-vervangen/" },
      { a: "Water blijft staan in de goot op de grens, of loopt langs de muur", b: "De nieuwe verbinding met de goot van de buren lekt, of de twee stukken liggen niet op één lijn", c: "Dan kijk ik naar die verbinding.", link: "dakgoot repareren of vervangen", href: "/diensten/dakgoot-vervangen/" },
      { a: "De buren kregen zonnepanelen vlak bij de grens", b: "Een verschoven of gebroken pan, of een kabel onder de pannen", c: "Vraag eerst hun installateur om te komen kijken.", link: "lekkage bij zonnepanelen", href: "/kennisbank/lekkage-bij-zonnepanelen/" },
      { a: "Hun dakdekker komt niet, of jullie twijfelen", b: "Dan helpt het als iemand anders kijkt", c: "Ik zoek waar het water binnenkomt en maak foto's met een korte omschrijving. Wie de rekening krijgt, spreken jullie samen af.", link: "daklekkage opsporen en repareren", href: "/diensten/daklekkage/" },
    ],
    onder: "Ga niet zelf het dak op, en ook niet op een steiger die er nog van de buren staat. Lekt het nu en kan het niet wachten, dan maak ik het eerst waterdicht. Je hoort vooraf wat het kost.",
    bijgewerkt: "2026-12-19",
  },
  // 19-12-2026: dakpan lijmen of kitten (683 vertoningen op plek 19,6, 2 kliks). Eerlijke vergelijking (ISS-idee 4), feiten uit het artikel. Eerst de dienst dakpannen (673 vertoningen op plek 66, 0 kliks). Geen bedragen.
  "dakpan-lijmen-of-kitten": {
    kop: "Lijmen, kitten of een nieuwe pan? Zo zie je wat je pan nodig heeft",
    kolommen: ["Wat is er met je pan?", "Lijmen of kitten?", "Wat werkt wel?"],
    rijen: [
      { a: "Een barst of een afgebroken hoek, en het lekt binnen", b: "Houdt zelden lang: na een paar maanden laat het los", c: "Een nieuwe pan die past bij de pannen eromheen.", link: "dakpannen repareren of vervangen", href: "/diensten/dakpannen-vervangen/" },
      { a: "Een barst, maar het is binnen nog droog", b: "Bij vorst duwt ijs de barst verder open, ook onder een laagje kit", c: "Laat hem niet te lang zitten. Stuur een foto vanaf de straat.", link: "dakpannen repareren of vervangen", href: "/diensten/dakpannen-vervangen/" },
      { a: "Het lekt nu, en de pan kan pas later vervangen worden", b: "Tape of kit kan een paar dagen of weken het ergste water tegenhouden", c: "Zie het als een emmer onder de druppel: het koopt tijd, meer niet.", link: "daklek tijdelijk dichten", href: "/kennisbank/daklek-tijdelijk-dichten/" },
      { a: "De pan is gebarsten door vorst, een tak of iemand die erop stond", b: "Een gelijmde pan blijft zwak en breekt vaak net naast de naad", c: "Neemt je dak op meer plekken water op, dan kijk ik verder dan die ene pan.", link: "poreuze dakpannen", href: "/kennisbank/poreuze-dakpannen/" },
      { a: "Er zit al kit of schuim op je dak van een eerdere reparatie", b: "Kit tussen de pannen houdt vocht vast, en dan worden de latten eronder sneller zacht", c: "Ik haal het weg waar het in de weg zit.", link: "dak lekt na een reparatie", href: "/kennisbank/dak-lekt-na-reparatie/" },
      { a: "Je oude model pan is niet meer te krijgen", b: "Lijmen maakt de oude pan niet sterker", c: "Ik zoek een oplossing, bijvoorbeeld een pan van een plek die je niet ziet.", link: "welke dakpan heb ik", href: "/kennisbank/welke-dakpan-heb-ik/" },
    ],
    onder: "Ga niet zelf het dak op om een pan te lijmen, zeker niet als het nat is of waait. Stuur een foto van je dak vanaf de straat via WhatsApp, dan zeg ik eerlijk hoe snel het moet. Je hoort vooraf wat het kost.",
    bijgewerkt: "2026-12-19",
  },
  // 19-12-2026: lekkage bij zonnepanelen (439 vertoningen op plek 18,1, 3 kliks; AI-overzichten 77 vertoningen, 3 kliks). Feiten uit het artikel; aan de panelen zelf werkt Rens niet (llms.txt). Geen bedragen.
  "lekkage-bij-zonnepanelen": {
    kop: "Lekt het sinds de zonnepanelen? Zo zie je waar het meestal zit",
    kolommen: ["Wat zie je?", "Wat is het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Een natte plek op zolder onder de panelen, of een stukje lager, sinds de panelen erop liggen", b: "Een pan bij een dakhaak ligt niet meer goed in de sluiting, of is bij het plaatsen gescheurd", c: "Zijn de panelen pas gelegd, meld het dan eerst bij je installateur. Anders leg ik de pan goed of vervang ik hem.", link: "dakpannen repareren of vervangen", href: "/diensten/dakpannen-vervangen/" },
      { a: "Het lekt vooral bij harde regen of regen met wind", b: "Het water loopt onder een pan bij een haak door", c: "Stuur een foto van je dak vanaf de straat en van de natte plek.", link: "dak lekt bij harde wind", href: "/kennisbank/dak-lekt-bij-harde-wind/" },
      { a: "Nat op de plek waar de kabel van de panelen het huis in gaat", b: "De kabeldoorvoer door het dak is niet goed afgewerkt", c: "Daar kan een doorvoerpan komen die bij je pannen past.", link: "dakdoorvoer plaatsen of herstellen", href: "/diensten/dakdoorvoer/" },
      { a: "Een gebroken pan tussen de panelen, nadat er iemand op het dak is geweest", b: "Er is op de pannen gelopen", c: "Die vervang ik. Moet er een paneel even los, dan bespreken we eerst samen hoe dat het beste kan.", link: "dakpannen repareren of vervangen", href: "/diensten/dakpannen-vervangen/" },
      { a: "Panelen op een plat dak, en het lekt", b: "Het frame of het gewicht heeft de dakbedekking beschadigd, de kabeldoorvoer lekt of er ligt blad bij de afvoer", c: "Stuur een foto vanuit een raam boven.", link: "platte daken repareren", href: "/diensten/platte-daken/" },
      { a: "Een paneel zelf zit los of is kapot", b: "Dat hoort bij de installatie", c: "Bel daarvoor je installateur. Aan de panelen zelf werk ik niet." },
    ],
    onder: "Ga niet zelf het dak op: tussen de panelen is het glad en je stapt zo een pan kapot. Vang het water op, maak een foto van de natte plek en stuur die via WhatsApp. Je hoort vooraf wat het kost.",
    bijgewerkt: "2026-12-19",
  },
  // 19-12-2026: dak lekt nog na de reparatie (12 bezoeken in 28 dagen; AI-overzichten 60 vertoningen, 4 kliks). Feiten uit het artikel. Geen bedragen.
  "dak-lekt-na-reparatie": {
    kop: "Lekt het nog na de reparatie? Zo zie je wat het is",
    kolommen: ["Wat zie je?", "Wat is het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "De vlek blijft donker, maar wordt na een droge week kleiner of lichter", b: "Restvocht dat nog opdroogt, geen nieuw water", c: "Teken de rand af met potlood en kijk na de volgende bui.", link: "plafond laten drogen na een lekkage", href: "/kennisbank/plafond-drogen-na-lekkage/" },
      { a: "De vlek wordt na een bui groter of natter", b: "Er komt nog water bij: een tweede lek, of het echte lek zit hoger of opzij", c: "Dan moet er opnieuw gezocht worden waar het water binnenkomt.", link: "daklekkage opsporen en repareren", href: "/diensten/daklekkage/" },
      { a: "Het lekt nog bij de schoorsteen, terwijl daar al gewerkt is", b: "Het lood kan aan meer dan één kant lekken", c: "Laat alle kanten van het lood nakijken.", link: "lood bij schoorsteen, muur of dakraam", href: "/diensten/lood-vervangen/" },
      { a: "Het lekt alleen bij harde wind uit één richting, of alleen bij een stortbui", b: "Een plek die bij gewone regen droog blijft", c: "Schrijf op bij wat voor weer het lekt.", link: "dak lekt bij harde wind", href: "/kennisbank/dak-lekt-bij-harde-wind/" },
      { a: "Druppels op koude ochtenden, ook na dagen droog weer, verspreid over de folie of het hout", b: "Vaak condens, geen lek", c: "Dan helpt een reparatie op het dak niet.", link: "condens of lekkage op zolder", href: "/kennisbank/condens-of-lekkage-op-zolder/" },
      { a: "De reparatie is pas gedaan", b: "Wie hem deed, weet wat hij heeft gedaan en waar hij heeft gezocht", c: "Bel of app eerst die dakdekker, met foto's en de datum. Komen jullie er niet uit, dan kan ik als tweede kijken." },
    ],
    onder: "Bewaar de foto's, de offerte en de rekening van de eerste reparatie. Heb ik bij jou een lek gerepareerd en is het weer nat, bel of app me dan direct met een foto van de plek, dan kijk ik waar het water nu vandaan komt.",
    bijgewerkt: "2026-12-19",
  },
  // 19-12-2026: marter onder je dakpannen (tik op Bellen of WhatsApp; 308 vertoningen op plek 21,1, 6 kliks; AI-overzichten 55 vertoningen, 6 kliks). Feiten uit het artikel. Vogelwering is standaard kunststof. Geen bedragen.
  "marter-onder-dakpannen": {
    kop: "Marter, muis of vogel onder je pannen? Zo zie je het",
    kolommen: ["Wat merk je?", "Wat is het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "'s Nachts zwaar gestommel of geren boven je slaapkamer", b: "Vaak een steenmarter", c: "Bel eerst een bedrijf in plaagdierbeheersing of je gemeente. De steenmarter is beschermd, dus geen klem of gif." },
      { a: "Fijn geknaag en geritsel", b: "Eerder muizen of ratten", c: "Ook dat is werk voor plaagdierbeheersing." },
      { a: "Gekwetter vooral 's ochtends vroeg, vlak boven de goot", b: "Vaak vogels onder de onderste rij pannen", c: "Daar is kunststof vogelwering voor, buiten het broedseizoen.", link: "vogelwering onder de pannen", href: "/diensten/vogelwering/" },
      { a: "Isolatie uit elkaar getrokken, of folie onder de pannen kapot", b: "Een marter maakt er een nest in", c: "Liggen de pannen goed, dan is kapotte folie meestal geen spoed. Isoleren doe ik niet.", link: "dakfolie kapot of vergaan", href: "/kennisbank/dakfolie-kapot/" },
      { a: "Een pan of nokvorst ligt een stukje omhoog of scheef", b: "Opgeduwd toen de marter eronderdoor kroop", c: "Is de marter weg, dan leg ik de pan goed of vervang ik hem.", link: "dakpannen repareren of vervangen", href: "/diensten/dakpannen-vervangen/" },
      { a: "Bij harde wind komt er regen binnen op zolder", b: "Door de kier bij een opgeduwde pan of nokvorst", c: "Ik zet de nokvorst weer vast en leg de pannen goed.", link: "nokvorsten repareren of vervangen", href: "/diensten/nokvorsten-vervangen/" },
    ],
    onder: "Maak de opening niet dicht terwijl de marter nog binnen zit, zeker niet in het voorjaar als er jongen kunnen zijn. Is hij weg, stuur dan een foto van je dak vanaf de straat en van de plek op zolder via WhatsApp. Je hoort vooraf wat het kost.",
    bijgewerkt: "2026-12-19",
  },
  // 19-12-2026: daklekkage en je verzekering (1478 vertoningen op plek 31,4, 0 kliks; AI-overzichten 151 vertoningen, 0 kliks). Feiten uit het artikel. Eerst de dienst (les 223). Geen bedragen, geen beloftes.
  "daklekkage-verzekering": {
    kop: "Betaalt je verzekering het lek? Zo zit het meestal",
    kolommen: ["Wat is er gebeurd?", "Hoe zit het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Bij een storm zijn pannen van je dak gewaaid, en daardoor regent het binnen", b: "Plotselinge schade: die valt bij de meeste opstalverzekeringen onder de dekking", c: "Maak foto's, schrijf de datum op en laat de open plek afdekken.", link: "stormschade aan je dak", href: "/diensten/stormschade/" },
      { a: "Het lekt door een goot die al jaren vol zit, pannen die al lang poreus zijn of lood dat langzaam loskwam", b: "Slijtage of onderhoud: de reparatie van het dak valt dan meestal buiten de dekking. De schade binnen wordt soms nog wel vergoed", c: "Kijk in je polis, en laat het lek toch snel dichtmaken.", link: "daklekkage repareren", href: "/diensten/daklekkage/" },
      { a: "Je tapijt, een kast of je bed is nat geworden", b: "Schade aan je spullen hoort bij je inboedelverzekering", c: "Gooi niets weg voordat je er foto's van hebt gemaakt." },
      { a: "Je weet nog niet waar het water vandaan komt", b: "In veel opstalpolissen staan opsporingskosten, als de schade zelf onder de dekking valt", c: "Bewaar de rekening en de foto's.", link: "lek laten opsporen en dichtmaken", href: "/diensten/daklekkage/" },
      { a: "Je huurt je huis", b: "Het dak is de zaak van je verhuurder", c: "Meld het lek eerst bij je verhuurder." },
      { a: "Het lek zit bij de buren, maar de schade is bij jou", b: "De reparatie is voor wie dat stuk dak bezit. De schade binnen meld je bij je eigen verzekeraar", c: "Maak foto's en praat met je buren, zodat het lek snel gemaakt wordt." },
    ],
    onder: "Of en hoeveel je verzekeraar vergoedt, beslist die zelf. Wacht met dichtmaken niet op de verzekeraar: ik maak foto's van wat ik aantref en van de reparatie, met een korte omschrijving die je kunt meesturen. Je hoort vooraf wat het kost.",
    bijgewerkt: "2026-12-19",
  },
  // 20-12-2026: stormschade eerste hulp (557 vertoningen op plek 65,4, 0 kliks), voor het stormseizoen. Feiten uit het artikel en de vragen eronder. Eerst de dienst (les 223). Geen bedragen, geen beloftes.
  "stormschade-eerste-hulp": {
    kop: "Wat zie je na de storm? Zo zie je wat er nodig is",
    kolommen: ["Wat zie je?", "Wat is het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Een open plek in je dak, of het regent nu binnen", b: "Spoed", c: "Bel of app me met een foto. Eerst dek ik het af of maak ik het tijdelijk dicht, de nette reparatie volgt als het droog is.", link: "stormschade aan je dak", href: "/diensten/stormschade/" },
      { a: "Een pan ligt scheef of mist", b: "Daar komt bij de volgende bui water onder", c: "Maak vanaf de straat een foto en stuur die via WhatsApp.", link: "stormschade aan je dak", href: "/diensten/stormschade/" },
      { a: "Specie of een stuk pan in de goot of op de grond, of een nok die niet meer recht loopt", b: "Er zit iets los, vaak op de nok", c: "Ga niet zelf het dak op.", link: "nokvorsten repareren of vervangen", href: "/diensten/nokvorsten-vervangen/" },
      { a: "Lood bij de schoorsteen of het dakraam staat omhoog", b: "Het water kan daar achter het lood lopen", c: "Stuur een foto met de zoom van je telefoon.", link: "lood bij schoorsteen, muur of dakraam", href: "/diensten/lood-vervangen/" },
      { a: "Een goot hangt los", b: "Bij de volgende windstoot kan hij verder loskomen", c: "Blijf eronder weg en zorg dat niemand eronder loopt.", link: "dakgoot repareren of vervangen", href: "/diensten/dakgoot-vervangen/" },
      { a: "Op zolder zie je daglicht, of een natte plek op het hout of de folie", b: "Daar komt water binnen", c: "Maak er met een zaklamp een foto van en stuur die via WhatsApp.", link: "wat je nu zelf doet bij een lek", href: "/spoed/" },
      { a: "Een pan van je dak viel op de auto of op het dak van de buren", b: "Bij een echte storm geldt dat vaak als overmacht", c: "Maak foto's van je dak en van de schade, en meld het bij je eigen verzekeraar." },
      { a: "Bij de buren zijn pannen weggewaaid, bij jou niet", b: "De wind pakt dezelfde plekken: de zijkant, de onderste rij en vlak onder de nok", c: "Kijk daar vanaf de straat. Pannen op die plekken kunnen met stormhaken worden vastgezet.", link: "dakpannen vastzetten tegen storm", href: "/kennisbank/dakpannen-vastzetten-tegen-storm/" },
    ],
    onder: "Ga niet zelf het dak op, tijdens en vlak na een storm al helemaal niet. Maak foto's voor je verzekering, binnen en vanaf de straat. Ik lever foto's en een korte omschrijving van wat ik aantref en herstel. Je hoort vooraf wat het kost.",
    bijgewerkt: "2026-12-20",
  },
  // 20-12-2026: dakgoot los of losgewaaid (328 vertoningen op plek 39,7, 3 kliks), voor het stormseizoen. Feiten uit het artikel. Eerst de dienst (les 223). Geen bedragen.
  "dakgoot-losgeraakt": {
    kop: "Hangt je goot los? Zo zie je wat er nodig is",
    kolommen: ["Wat zie je?", "Wat is het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Na een storm hangt een stuk goot half los boven de stoep, de oprit of je terras", b: "Spoed: bij harde wind kan een los stuk verder losscheuren", c: "Blijf eronder weg, trek er niet aan en bel of app me met een foto. Eerst maak ik het veilig.", link: "wat je nu zelf doet", href: "/spoed/" },
      { a: "De goot staat schuin van de muur af, of er steekt een beugel omhoog", b: "Een beugel is verbogen of afgebroken", c: "Is het hout nog stevig, dan zet ik nieuwe beugels en hang ik de goot weer op afschot naar de regenpijp.", link: "dakgoot repareren of vervangen", href: "/diensten/dakgoot-vervangen/" },
      { a: "Een stuk goot is gescheurd of geknikt, door een tak of een ladder", b: "Dat stuk is kapot", c: "Ik vervang dat stuk.", link: "dakgoot repareren of vervangen", href: "/diensten/dakgoot-vervangen/" },
      { a: "De goot zakte eerst een stukje en liet bij de storm los", b: "Het hout waar de beugels in zitten, kan zacht zijn geworden", c: "Dan hoor je dat eerst, want dan moet dat hout gemaakt worden." },
      { a: "De goot zat vol nat blad, zand of ijs", b: "Het gewicht trok de beugels langzaam scheef", c: "Lees wat een volle goot nog meer doet.", link: "dakgoot loopt over", href: "/kennisbank/dakgoot-loopt-over/" },
      { a: "De goot hangt over een groot stuk in het midden lager, en daar blijft na een bui water staan", b: "Vaak in de loop van de jaren doorgezakt, niet ineens losgeraakt", c: "Lees hoe dat zit.", link: "dakgoot hangt door", href: "/kennisbank/dakgoot-hangt-door/" },
      { a: "De uitloop is uit de regenpijp geschoten", b: "Dat gebeurt vaak als de goot losraakt", c: "Bij de volgende bui loopt het water langs je muur. Stuur een foto.", link: "dakgoot repareren of vervangen", href: "/diensten/dakgoot-vervangen/" },
    ],
    onder: "Ga niet op een ladder staan om de goot terug te duwen of vast te binden, en zet hem niet zelf vast met een paar extra schroeven. Maak vanaf een veilige plek een foto en stuur die via WhatsApp. Je hoort vooraf wat het kost.",
    bijgewerkt: "2026-12-20",
  },
  // 20-12-2026: lekkage bij de schoorsteen (1165 vertoningen op plek 54,4, 2 kliks). Feiten uit het artikel en de vragen in FAQ_ERBIJ_2. Zonder kap (niet bevestigd), aan de stenen werkt Rens niet. Eerst de dienst (les 223). Geen bedragen.
  "lekkage-bij-schoorsteen": {
    kop: "Aan welke kant lekt je schoorsteen? Zo zie je wat het is",
    kolommen: ["Wat zie je?", "Wat is het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Nat aan de onderkant van de schoorsteen, aan de kant van de goot", b: "De brede strook lood over de pannen krult omhoog, of er zit een scheur in een hoek", c: "Ik zet het lood weer goed vast of vervang het.", link: "lood bij schoorsteen, muur of dakraam", href: "/diensten/lood-vervangen/" },
      { a: "Nat langs een zijkant, vooral bij regen met wind uit die richting", b: "Een stuk lood langs de zijkant zit los, of de bovenrand is uit de schoorsteen gekomen", c: "Ik zet het lood weer goed vast of vervang het.", link: "lood bij schoorsteen, muur of dakraam", href: "/diensten/lood-vervangen/" },
      { a: "Nat aan de bovenkant, aan de kant van de nok, na een flinke bui of bij dooi", b: "Achter de schoorsteen komt al het water samen. Daar ligt geen goed stuk lood, of het ligt vol blad en mos", c: "Op een droge dag kijk ik naar het lood en maak ik het daar weer dicht.", link: "lood bij schoorsteen, muur of dakraam", href: "/diensten/lood-vervangen/" },
      { a: "Een pan naast de schoorsteen ligt scheef", b: "Het water loopt onder de verschoven pan door", c: "Ik leg de pannen recht.", link: "dakreparatie", href: "/diensten/dakreparatie/" },
      { a: "Het water komt in de haard of de kachel zelf naar beneden", b: "Dan komt het meestal van boven, door het kanaal of de kop van de schoorsteen", c: "Lees verder over water in je open haard.", link: "water in je open haard of kachel", href: "/kennisbank/schoorsteen-lekt-open-haard/" },
      { a: "Scheuren in de stenen of de voegen", b: "Het metselwerk zelf", c: "Daarvoor heb je een metselaar nodig. Aan de stenen werk ik niet." },
      { a: "Bruine vlekken die plakken en naar roet ruiken, vooral als je stookt, en die na regen niet groter worden", b: "Vaak condens in het kanaal, geen lek", c: "Laat de aansluiting van je kachel nakijken door de vakman die hem heeft geplaatst." },
    ],
    onder: "Kijk na een bui op zolder aan welke kant van de schoorsteen het nat is, en maak een foto van de schoorsteen vanaf de straat. Stuur ze via WhatsApp, dan zeg ik wat ik zie. Je hoort vooraf wat het kost.",
    bijgewerkt: "2026-12-20",
  },
  // 20-12-2026: losse nokvorsten (226 vertoningen op plek 21,5). De dienstpagina nokvorsten staat niet in de paginalijst van Search Console; de nokvragen gaan naar de uitleg. Per rij eerst de nokdienst (les 223). Feiten uit het artikel. Geen bedragen.
  "nokvorsten-los": {
    kop: "Wat zie je aan je nok? Zo zie je wat er nodig is",
    kolommen: ["Wat zie je?", "Wat is het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Brokjes specie in de goot of op de stoep onder je dak", b: "De specie onder de vorsten brokkelt af, en de vorsten liggen er bijna los op", c: "Ik zet de vorsten opnieuw vast met dakmortel.", link: "nokvorsten repareren of vervangen", href: "/diensten/nokvorsten-vervangen/" },
      { a: "Een vorst ligt scheef, of er zit een kier tussen twee vorsten", b: "Een losse vorst, die bij een storm kan wegwaaien", c: "Laat hem vastzetten voordat de volgende storm komt.", link: "nokvorsten repareren of vervangen", href: "/diensten/nokvorsten-vervangen/" },
      { a: "Er ligt een vorst op straat of in de tuin", b: "Spoed: het hoogste punt van je dak ligt open", c: "Bel of app me meteen met een foto. Ga niet zelf het dak op.", link: "wat je nu zelf doet", href: "/spoed/" },
      { a: "Je nok ligt droog, zonder specie, en één vorst ligt scheef", b: "Een klem is gebroken of losgeschoten", c: "Vaak is die ene vorst terugleggen en vastzetten genoeg.", link: "nokvorsten repareren of vervangen", href: "/diensten/nokvorsten-vervangen/" },
      { a: "Over de hele nok is de specie op", b: "Elk jaar een paar vorsten vastzetten houdt het niet lang", c: "Dan is de hele nok in één keer opnieuw slimmer.", link: "nokvorsten repareren of vervangen", href: "/diensten/nokvorsten-vervangen/" },
      { a: "Een vorst is gebroken", b: "Een kapotte vorst", c: "Ik vervang hem door een passende.", link: "nokvorsten repareren of vervangen", href: "/diensten/nokvorsten-vervangen/" },
      { a: "Er is bij een storm een vorst van je dak gewaaid", b: "Stormschade valt vaak onder je opstalverzekering, een vorst die al lang los lag soms niet", c: "Maak foto's en kijk in de voorwaarden van je verzekeraar.", link: "stormschade aan je dak", href: "/diensten/stormschade/" },
    ],
    onder: "Ga niet zelf de nok op: het is het hoogste en steilste stuk van je dak. Kijk vanaf de straat, maak een foto met de zoom van je telefoon en stuur die via WhatsApp. Je hoort vooraf wat het kost.",
    bijgewerkt: "2026-12-20",
  },
  // 20-12-2026: wat kost dakgoot schoonmaken (3695 vertoningen op plek 72, 1 klik; prijsvragen over goten op plek 67 tot 81). Geen bedragen: het bedrag staat al in de tekst via prijzen.ts. Feiten uit het artikel en de vragen. Eerst de dienst (les 223).
  "wat-kost-dakgoot-schoonmaken": {
    kop: "Wat bepaalt wat je goot schoonmaken kost? Zo zie je het",
    kolommen: ["Jouw situatie", "Wat telt mee?", "Wat doe je nu?"],
    rijen: [
      { a: "Alleen de voorgoot van een rijtjeshuis, goed bereikbaar", b: "Eén goot: daarvoor geldt de prijs die hierboven staat", c: "Stuur een foto, dan plannen we het in.", link: "dakgoot schoonmaken", href: "/diensten/goten-reinigen/" },
      { a: "Beide goten, een hoekhuis, een twee-onder-een-kap of een vrijstaand huis", b: "Meer meters goot", c: "Stuur een foto, dan hoor je vooraf de vaste prijs.", link: "dakgoot schoonmaken", href: "/diensten/goten-reinigen/" },
      { a: "Je goten zitten hoog of lastig", b: "De hoogte en hoe goed ik erbij kan", c: "Een foto vanaf de straat is vaak genoeg om de prijs te noemen." },
      { a: "Jaren niet schoongemaakt, met modder, mos of plantjes erin", b: "Hoe vol de goot zit", c: "Stuur een foto, dan zie ik hoe vol hij zit." },
      { a: "Veel bomen bij je huis", b: "De goot zit sneller vol, en twee keer per jaar is dan soms slimmer", c: "Lees hoe vaak je je goot laat leegmaken.", link: "hoe vaak je je dakgoot reinigt", href: "/kennisbank/hoe-vaak-dakgoot-reinigen/" },
      { a: "De goot lekt, of het water komt niet door de regenpijp", b: "De verstopping zit dieper in de regenpijp, of de goot zelf lekt", c: "Dat is een andere klus dan schoonmaken.", link: "dakgoot repareren of vervangen", href: "/diensten/dakgoot-vervangen/" },
      { a: "Je goot loopt door naar die van de buren", b: "Het water van een paar huizen gaat vaak naar dezelfde uitloop", c: "Doe het samen: dan maak ik het hele stuk in één keer leeg, en ieder hoort vooraf wat het kost." },
      { a: "Een lage goot van een schuur of garage", b: "Die kun je vaak prima zelf leeghalen", c: "Bij een goot op hoogte laat je het liever doen.", link: "dakgoot zelf schoonmaken", href: "/kennisbank/dakgoot-zelf-schoonmaken/" },
    ],
    onder: "Een prijs per meter noem ik niet: je hoort vooraf één vaste prijs voor de hele klus, en de troep gaat mee. Stuur een foto van je goot vanaf de straat via WhatsApp.",
    bijgewerkt: "2026-12-20",
  },
  // 20-12-2026: gedeelde schoorsteen (848 vertoningen op plek 39, 5 kliks; AI-overzichten 91 vertoningen). Feiten uit het artikel. Zonder kap of afdekplaat als klus (niet bevestigd), aan de stenen werkt Rens niet. Eerst de dienst (les 223). Geen bedragen.
  "lekkage-gedeelde-schoorsteen": {
    kop: "Lekt de schoorsteen die je deelt? Zo zie je aan welke kant het zit",
    kolommen: ["Wat zie je?", "Wat is het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Bij jou nat, bij de buren op zolder droog", b: "Vaak het lood of de pannen aan jouw kant", c: "Ik zet het lood weer vast of vervang het, en leg de pannen goed.", link: "lood bij schoorsteen, muur of dakraam", href: "/diensten/lood-vervangen/" },
      { a: "Bij jullie allebei nat rond de schoorsteen", b: "Vaak bovenin, bij de kop van de schoorsteen, die van jullie samen is", c: "Laat de hele schoorsteen in één keer bekijken en spreek vooraf af hoe jullie de kosten verdelen." },
      { a: "Het lekt vooral bij wind uit één richting", b: "Vaak aan de kant waar die wind op staat, ook als dat de kant van de buren is", c: "Vraag je buren of ik ook hun kant mag bekijken." },
      { a: "Een van de twee daken is ooit vernieuwd", b: "Het nieuwe lood sluit midden op de schoorsteen niet altijd goed aan op het oude", c: "Ik zet het lood op de grens weer vast of vervang het.", link: "lood bij schoorsteen, muur of dakraam", href: "/diensten/lood-vervangen/" },
      { a: "Een van jullie stookt niet meer, en dat kanaal staat bovenin open", b: "De regen valt in het kanaal en trekt in de stenen, ook naar het huis ernaast", c: "Stuur een foto van de bovenkant van de schoorsteen vanaf de straat." },
      { a: "Een pan naast de schoorsteen ligt scheef", b: "Het water loopt onder die pan door", c: "Ik leg hem recht.", link: "dakreparatie", href: "/diensten/dakreparatie/" },
      { a: "Scheuren in het metselwerk", b: "De stenen zelf", c: "Daarvoor heb je een metselaar nodig." },
      { a: "Je huurt je huis", b: "Het dak is de zaak van je verhuurder", c: "Meld het lek bij je verhuurder." },
    ],
    onder: "Spreek vooraf met de buren af hoe jullie het verdelen. Ik maak foto's van wat ik zie, zodat jullie allebei weten waar het om gaat. Je hoort vooraf wat het kost.",
    bijgewerkt: "2026-12-20",
  },
  // 20-12-2026: hoe vaak dakgoot reinigen (2287 vertoningen op plek 64,5, 1 klik). Feiten uit het artikel en de vragen. Eerst de dienst (les 223). Geen bedragen.
  "hoe-vaak-dakgoot-reinigen": {
    kop: "Hoe vaak moet jouw goot leeg? Zo zie je het",
    kolommen: ["Jouw huis", "Hoe vaak meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Geen bomen vlak bij je huis", b: "Eén keer per jaar is meestal genoeg, het liefst in het najaar als het blad gevallen is", c: "Laat hem leegmaken als het meeste blad eraf is.", link: "dakgoot schoonmaken", href: "/diensten/goten-reinigen/" },
      { a: "Loofbomen vlak bij je huis", b: "Twee keer per jaar is slimmer", c: "Verliezen ze hun blad laat, dan is december soms een beter moment dan oktober.", link: "dakgoot schoonmaken", href: "/diensten/goten-reinigen/" },
      { a: "Dennen of sparren bij je huis", b: "Er valt het hele jaar iets in de goot, en naalden zakken door de meeste bladvangers heen", c: "Laat de goot in het voorjaar nog een keer leegmaken." },
      { a: "Je huis heeft een kilgoot of een bakgoot", b: "Daar komt meer water samen, en een volle goot loopt dan naar binnen in plaats van langs de gevel", c: "Zorg dat hij voor de winter leeg is.", link: "bakgoot lekt", href: "/kennisbank/bakgoot-lekt/" },
      { a: "Veel mos op je pannen", b: "Het mos spoelt bij elke bui in brokjes de goot in", c: "Dan zit de goot sneller vol, ook zonder bomen in de buurt." },
      { a: "Bij een flinke bui hoor je weinig water in de regenpijp, of er steken plantjes boven de rand uit", b: "Het water komt er niet in, of er ligt al een laag aarde", c: "Tijd om hem te laten leegmaken.", link: "dakgoot schoonmaken", href: "/diensten/goten-reinigen/" },
      { a: "De goot loopt over terwijl er weinig blad in ligt", b: "Vaak zit de uitloop dicht, of loopt de goot niet meer goed af naar de regenpijp", c: "Stuur een foto, dan kijk ik mee.", link: "dakgoot loopt over", href: "/kennisbank/dakgoot-loopt-over/" },
    ],
    onder: "Ga voor een kijkje niet zelf op een ladder tegen de goot staan. Een foto met de zoom van je telefoon is vaak al genoeg: stuur hem via WhatsApp, dan hoor je vooraf wat het kost.",
    bijgewerkt: "2026-12-20",
  },
  // 20-12-2026: lekkage bij een schotel of antenne, voor de winterstormen. Antenne weghalen en het dak dichtmaken bevestigd door Rens (03-11). Feiten uit het artikel. Eerst de dienst (les 223). Geen bedragen.
  "lekkage-bij-schotel-of-antenne": {
    kop: "Lekt het bij je schotel of antenne? Zo zie je waar het zit",
    kolommen: ["Wat zie je?", "Wat is het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Op zolder een natte streep langs de kabel, of een druppel aan de kabel zelf", b: "Het water loopt langs de kabel mee naar binnen, vaak onder een pan die op de kabel ligt", c: "Ik leg de pan goed, en waar nodig komt er een pan met een opening voor de kabel.", link: "dakreparatie", href: "/diensten/dakreparatie/" },
      { a: "De pan naast de mast ligt hoger dan de rest", b: "Die pan ligt over de beugel, en bij harde wind waait de regen eronder", c: "Ik leg de pan weer goed.", link: "dakreparatie", href: "/diensten/dakreparatie/" },
      { a: "Het lekt sinds de schotel is opgehangen, soms pas bij de eerste flinke bui", b: "Vaak een pan die bij het ophangen is gebroken", c: "Is hij pas geplaatst, vraag het dan eerst aan wie hem ophing. Anders vervang ik de pan.", link: "dakpannen repareren of vervangen", href: "/diensten/dakpannen-vervangen/" },
      { a: "Nat bij de schoorsteen, waar de mast met een band tegenaan staat", b: "De band heeft het lood ingedrukt of opengetrokken", c: "Ik herstel het lood.", link: "lood bij schoorsteen, muur of dakraam", href: "/diensten/lood-vervangen/" },
      { a: "Een oude antenne die je niet meer gebruikt", b: "Bij elke storm gaat hij heen en weer en schuurt hij aan de pannen en het lood", c: "Laat hem het liefst voor de winterstormen weghalen. Daarna maak ik het dak op die plek weer dicht.", link: "antenne of schotel weghalen", href: "/diensten/antenne-verwijderen/" },
      { a: "De mast staat na een storm scheef", b: "Spoed", c: "Blijf uit de buurt van de kant waar hij naartoe hangt, en bel of app me met een foto.", link: "antenne of schotel weghalen", href: "/diensten/antenne-verwijderen/" },
      { a: "De schotel moet opnieuw gericht of verplaatst worden", b: "Dat is werk voor een installateur", c: "Dat laat je door de installateur doen." },
    ],
    onder: "Smeer geen kit rond de kabel of de beugel, en trek niet van binnenuit aan de kabel. Stuur een foto van de natte plek op zolder en van de schotel of antenne vanaf de straat via WhatsApp. Je hoort vooraf wat het kost.",
    bijgewerkt: "2026-12-20",
  },
  // 20-12-2026: vorstschade aan dakpannen (212 vertoningen op plek 16, 4 kliks), voor de winter. Feiten uit het artikel. Alleen klussen die Rens doet: pannen vervangen en dakrenovatie, geen behandeling van pannen. Eerst de dienst (les 223). Geen bedragen.
  "vorstschade-dakpannen": {
    kop: "Schilfers of scheuren in je pannen? Zo zie je wat het is",
    kolommen: ["Wat zie je?", "Wat is het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Dunne schilfers of stukjes pan in de goot of rond je huis, na een periode met vorst", b: "Vorstschade: de pan neemt water op, en dat water bevriest in de pan", c: "Stuur een paar foto's vanaf de straat, met de zoom van je telefoon.", link: "dakpannen repareren of vervangen", href: "/diensten/dakpannen-vervangen/" },
      { a: "Een paar pannen met schilfers, een haarscheur of een hoek die eraf is", b: "Die lekken niet meteen, maar elke vorstperiode maakt het erger", c: "Ik vervang ze los, met een pan die in vorm en maat past.", link: "dakpannen repareren of vervangen", href: "/diensten/dakpannen-vervangen/" },
      { a: "Op veel plekken op hetzelfde dakvlak schilferen of scheuren pannen", b: "Dan zegt het iets over je hele dak", c: "Dan is een groter stuk vervangen slimmer dan elk jaar een paar pannen.", link: "dakrenovatie", href: "/diensten/dakrenovatie/" },
      { a: "Pannen blijven na een bui lang donker en nat, terwijl de rest al droog is", b: "Die pannen nemen meer water op dan de andere", c: "Kijk daar na een vorstperiode extra goed." },
      { a: "Betonpannen worden ruw en korrelig", b: "De bovenlaag slijt weg, en de pan houdt meer water en mos vast", c: "Op den duur kunnen ook die pannen scheuren." },
      { a: "Schilfers in de uitloop van je goot", b: "Samen met het blad kunnen ze de uitloop dichtzetten", c: "Laat je goot leegmaken.", link: "dakgoot schoonmaken", href: "/diensten/goten-reinigen/" },
      { a: "Het lekt al binnen", b: "Er komt water door een pan", c: "Kijk wat je meteen zelf doet.", link: "spoed bij een lek", href: "/spoed/" },
    ],
    onder: "Ga niet zelf het dak op: een verweerde pan breekt makkelijk onder je voet, en bij vorst is het dak glad. Spuit oude pannen niet schoon met een hogedrukreiniger en kit geen gescheurde pan. Je hoort vooraf wat het kost.",
    bijgewerkt: "2026-12-20",
  },
  // 20-12-2026: dakgoot schoonmaken, huurder of verhuurder (411 vertoningen op plek 29, 3 kliks; AI-overzichten 91 vertoningen, 1 klik). Feiten uit het artikel. Eerst de dienst (les 223). Geen bedragen.
  "dakgoot-schoonmaken-huurder-of-verhuurder": {
    kop: "Huurder of verhuurder? Zo zit het met je goot meestal",
    kolommen: ["Wat is er?", "Hoe zit het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Een lage goot aan een berging of overkapping, waar je vanaf de grond of een trapje bij kunt", b: "Vaak een klus voor de huurder", c: "Maak hem zelf leeg, als dat veilig kan.", link: "dakgoot zelf schoonmaken", href: "/kennisbank/dakgoot-zelf-schoonmaken/" },
      { a: "Een dakgoot op hoogte, waar een lange ladder of een steiger voor nodig is", b: "Meestal de zaak van de verhuurder", c: "Meld het met een foto en de datum, en bewaar dat bericht.", link: "dakgoot schoonmaken", href: "/diensten/goten-reinigen/" },
      { a: "De goot lekt, hangt door of zit los", b: "Repareren is in de regel de zaak van de eigenaar", c: "Meld het bij je verhuurder, met een foto.", link: "dakgoot repareren of vervangen", href: "/diensten/dakgoot-vervangen/" },
      { a: "Je huurt van een woningcorporatie", b: "Op hun website staat vaak precies wie wat doet", c: "Kijk daar bij onderhoud of reparaties." },
      { a: "De goot loopt over en het wordt binnen of tegen de muur nat", b: "Dan is het geen klein klusje meer", c: "Zeg dat er duidelijk bij als je het meldt.", link: "lekkage in een huurhuis", href: "/kennisbank/lekkage-huurhuis/" },
      { a: "Je verhuurder reageert niet", b: "Stuur nog een bericht met foto's en de datum", c: "Kijk bij het Juridisch Loket of de Huurcommissie. Laat je het zelf doen, spreek dan eerst af wie betaalt." },
      { a: "Je bent zelf de verhuurder", b: "Je hoeft er niet bij te zijn", c: "Ik spreek een moment af met je huurder." },
    ],
    onder: "Wat er bij jou precies geldt, staat in je huurcontract. Zie ik bij het schoonmaken dat de goot lekt of los hangt, dan maak ik er een foto van, zodat je het aan je verhuurder kunt laten zien. Je hoort vooraf wat het kost.",
    bijgewerkt: "2026-12-20",
  },
  // 20-12-2026: daklekkage bij een VvE (601 vertoningen op plek 58,8, 3 kliks, 10 bezoeken zonder tik). Feiten uit het artikel en de vragen. Eerst spoed en de dienst (les 223). Geen bedragen.
  "daklekkage-vve": {
    kop: "Lekt het in je appartement? Zo zie je wie wat regelt",
    kolommen: ["Wat is er?", "Hoe zit het meestal?", "Wat doe je nu?"],
    rijen: [
      { a: "Het druppelt nu binnen", b: "Eerst de schade binnen beperken", c: "Zet een emmer onder de druppel. Druppelt het bij een lamp of stopcontact, zet dan de groep van die kamer uit.", link: "wat je nu zelf doet bij een lek", href: "/spoed/" },
      { a: "Je woont bovenin en het lekt na regen", b: "Vaak het platte dak, de dakrand of een afvoer boven je", c: "Meld het bij het bestuur of de beheerder van de VvE, met foto's en de datum.", link: "daklekkage opsporen en repareren", href: "/diensten/daklekkage/" },
      { a: "Je woont lager, of het druppelt ook na een paar droge dagen", b: "Eerder een balkon, een leiding of de woning boven je", c: "Vraag de bewoners boven je of het bij hen ook nat is.", link: "dakdekker of loodgieter bij lekkage", href: "/kennisbank/lekkage-dakdekker-of-loodgieter/" },
      { a: "Het is avond of weekend, niemand van de VvE is te bereiken en het blijft druppelen", b: "Je mag de schade in de regel eerst laten beperken", c: "Laat het lek tijdelijk dichtmaken, bewaar de rekening en meld het daarna bij de VvE.", link: "noodreparatie aan je dak", href: "/kennisbank/noodreparatie-dak/" },
      { a: "Wie betaalt de reparatie van het dak?", b: "Is het dak van alle eigenaren samen, dan de VvE, meestal uit het reservefonds", c: "In de splitsingsakte staat wat van wie is." },
      { a: "Je plafond of vloer is beschadigd", b: "Vaak via je eigen verzekering of de opstalverzekering van de VvE", c: "Maak foto's voordat er iets wordt gemaakt.", link: "daklekkage en je verzekering", href: "/kennisbank/daklekkage-verzekering/" },
      { a: "Een klein gebouw zonder actief bestuur", b: "De eigenaren regelen het samen", c: "Spreek vooraf af wie de opdracht geeft en hoe jullie de rekening verdelen, het liefst in een appje of mail." },
      { a: "Het dakterras of balkon boven je lekt naar je woning", b: "Vaak is de dakbedekking eronder van alle eigenaren samen. Dat staat in de splitsingsakte", c: "Meld het bij de VvE en bij je bovenburen.", link: "balkon of dakterras lekt naar beneden", href: "/kennisbank/dakterras-lekt/" },
    ],
    onder: "Wie de opdracht geeft, hoort de prijs voordat ik begin. Je krijgt foto's van wat ik aantref en van wat ik doe, met een korte omschrijving die je aan de VvE en de verzekeraar kunt laten zien.",
    bijgewerkt: "2026-12-20",
  },
};
