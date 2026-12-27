// 27-12-2026: per plaats waar de storm het dak het eerst pakt en wat je dan doet, voor de pagina's stormschade per plaats. Alleen feiten die al op die pagina's (hook en vragen in matrix.ts) staan, in eigen korte woorden. Geen ervaring per wijk, geen prijzen, geen beloftes.
export type StormRij = { waar: string; dak: string; wat: string; href?: string; label?: string };
export type StormTabel = { kop: string; rijen: StormRij[]; onder: string };

const ONDER = "Ligt er iets op straat of zit er een gat in je dak? Blijf beneden, ga niet zelf het dak op en maak vanaf de overkant van de straat een foto. Stuur die via WhatsApp of bel, dag en nacht. Een open plek dek ik eerst af, en je hoort vooraf wat het kost.";

export const STORM_WIJK_TABEL: Record<string, StormTabel> = {
  // 28-12-2026: Rosmalen (thuisbasis; stormschade Rosmalen staat niet in de paginalijst van Search Console). Alleen feiten uit de hook en de vragen van die pagina in matrix.ts, in eigen korte woorden. Oss, Berlicum, Drunen, Boxtel, Schijndel, Heusden, Sint-Michielsgestel, Oisterwijk en Waalwijk blijven zonder tabel als vergelijking.
  rosmalen: {
    kop: "Waar pakt de storm je dak in Rosmalen het eerst? Zo zie je waar je na een storm kijkt",
    rijen: [
      { waar: "Vrijstaande huizen en boerderijen bij de Maliskamp en Kruisstraat", dak: "Een pannendak tussen de weilanden, zonder iets eromheen dat de wind breekt.", wat: "Kijk eerst langs de zijkant van het dak, vanaf de grond en met de zoom van je telefoon, want daar komt de wind het eerst onder de pannen. Een open plek dek ik eerst af, daarna leg ik de pannen terug of vervang ik wat kapot is.", href: "/diensten/stormschade/", label: "Stormschade aan je dak" },
      { waar: "De Groote Wielen, een pannendak met zonnepanelen", dak: "Pannen die deels onder de panelen liggen, met de dakhaken van de panelen ertussen.", wat: "Een pan bij een dakhaak kan breken zonder dat je het vanaf de straat ziet. Kijk bij de eerste flinke bui op zolder onder dat deel van het dak. Een los paneel is werk voor je installateur, de pannen eronder en eromheen maak ik.", href: "/kennisbank/lekkage-bij-zonnepanelen/", label: "Lekkage bij zonnepanelen" },
      { waar: "De Groote Wielen, een plat dak met zonnepanelen", dak: "Een plat dak met een rand of daktrim, soms met grind of ballast.", wat: "Kijk vanuit een raam boven of de panelen nog recht liggen, of de rand nergens omhoog staat en of er geen grind naast het dak ligt. Staat de rand omhoog of is het binnen nat, dan kijk ik naar de dakbedekking en de rand.", href: "/kennisbank/plat-dak-losgewaaid-na-storm/", label: "Plat dak losgewaaid na storm" },
      { waar: "Hoekhuizen in Molenhoek en Sparrenburg", dak: "Gevelpannen boven de kopgevel die over een houten windveer vallen, en vaak nog een nok in specie.", wat: "Ligt er een gevelpan hoger of scheef, mist er een, zit de windveer niet meer strak of ligt er een nokvorst scheef? Blijf dan weg onder die kant. Ik zet de pannen weer vast en vervang wat kapot is.", href: "/kennisbank/gevelpannen-los/", label: "Gevelpannen los na storm" },
      { waar: "Rijtjes in Sparrenburg en Hondsberg", dak: "Een zinken goot op houten gootklossen.", wat: "Hangt de goot na de storm scheef, blijf er dan onder weg en trek er niet aan. Ik hang hem weer op afschot naar de regenpijp. Is een klos rot, dan hoor je eerst wat dat herstel kost.", href: "/diensten/dakgoot-vervangen/", label: "Dakgoot repareren of vervangen" },
    ],
    onder: ONDER,
  },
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
    onder: ONDER,
  },
  // 28-12-2026: Vught (thuisbasis; stormschade Vught staat niet in de paginalijst van Search Console, 'dakdekker vught' plek 37,6). Alleen feiten uit de hook en de vragen van die pagina in matrix.ts, in eigen korte woorden.
  vught: {
    kop: "Waar pakt de storm je dak in Vught het eerst? Zo zie je waar je na een storm kijkt",
    rijen: [
      { waar: "De villawijken en de bosrand bij de IJzeren Man en de Vughtse Heide", dak: "Daken onder hoge eiken en dennen.", wat: "Kijk rustig rond of er een pan scheef ligt, de goot schuin hangt of er hout in de goot ligt. Zit een tak nog aan de boom of hangt er een boven je dak, laat die dan eerst weghalen door een boomverzorger.", href: "/kennisbank/tak-of-boom-op-dak/", label: "Tak of boom op je dak" },
      { waar: "Villa's met een zinken bakgoot", dak: "Een bakgoot achter een houten lijst.", wat: "Ligt er een dikke tak op, trek hem er dan niet zelf vanaf een ladder af, want dan knik je het zink of trek je de lijst los. Ik haal hem eraf en kijk of het zink en de pannen erboven nog heel zijn.", href: "/diensten/bakgoot-repareren/", label: "Bakgoot repareren" },
      { waar: "Villa's met een schilddak", dak: "Hoekvorsten op de schuine hoeken, op oudere daken nog in specie.", wat: "Kijk vanaf de overkant van de straat naar de hoeken, en op zolder of het hout daar droog is. Een open plek bij een hoek dek ik eerst af, daarna zet ik de vorsten vast of leg ik ze opnieuw.", href: "/diensten/nokvorsten-vervangen/", label: "Nokvorsten repareren of vervangen" },
      { waar: "Rijtjes in Vught-Noord en de andere wijken van na de oorlog", dak: "Een pannendak waar de wind het eerst aan de onderste rij en de pannen langs de zijkant trekt.", wat: "Hoor je getik vlak boven de goot, dan is vaak een pan uit de onderste rij opgetild of zit een gootbeugel los. Kijk achter het knieschot of het droog is. Ik leg de pan terug en zet de beugel goed.", href: "/kennisbank/dakpannen-klapperen-bij-wind/", label: "Getik of geklapper op je dak" },
      { waar: "Boerderijen en vrijstaande huizen in Cromvoirt", dak: "Een breed pannendak in het open veld, vaak met een schuur ernaast.", wat: "Kijk eerst aan de kant waar de wind vandaan kwam: de nok, de buitenste rij pannen en ook het dak van de schuur. Een gat maak ik eerst dicht, daarna herstel ik het netjes.", href: "/diensten/stormschade/", label: "Stormschade aan je dak" },
    ],
    onder: ONDER,
  },
  // 27-12-2026: Veghel (stormpagina 256 vertoningen op plek 26, 0 kliks). Alleen feiten uit de hook en de vragen van die pagina in matrix.ts.
  veghel: {
    kop: "Waar pakt de storm je dak in Veghel het eerst? Zo zie je waar je na een storm kijkt",
    rijen: [
      { waar: "Boerderijen en vrijstaande huizen in Eerde, Zijtaart en Keldonk", dak: "Een breed pannendak in het open land, zonder huizen eromheen die de wind breken.", wat: "Aan de gevelkant: de gevelpannen met hun omgezette rand en de windveer eronder, en bovenop de nokvorsten. Ik zet ze weer vast, vervang wat gebroken is en kijk of de windveer nog stevig is.", href: "/kennisbank/gevelpannen-los/", label: "Gevelpannen los na storm" },
      { waar: "De woonwijken uit de jaren 70 en 80", dak: "Een ventilatiepijp die boven het dak uitsteekt.", wat: "Is de bovenkant van de pijp scheef gewaaid, dan kan de kraag rond de pijp zijn gescheurd, en dan loopt de regen langs de pijp naar binnen. Kijk op zolder bij de pijp of het hout of de folie nat is. De pijp en de kraag op het dak maak ik weer dicht.", href: "/diensten/dakdoorvoer/", label: "Dakdoorvoer plaatsen of herstellen" },
      { waar: "Schuren en stallen op het erf", dak: "Golfplaten.", wat: "Trek niet aan een plaat die half los hangt en ga er niet op staan. Zijn de platen grijs en van voor 1994, raak de stukken dan niet aan, want daar kan asbest in zitten, en daar werk ik niet aan. Nieuwere platen dek ik eerst af en vervang ik daarna.", href: "/diensten/golfplaten-vervangen/", label: "Golfplaten vervangen" },
      { waar: "Binnen droog, maar iets scheef op het dak", dak: "Elk soort huis.", wat: "Het hoeft vaak niet op de dag zelf. Zie je op zolder onder die plek daglicht, nat hout of natte folie, bel of app dan meteen. Is het daar droog, stuur dan een foto, en dan spreken we samen een dag af.", href: "/kennisbank/wachten-op-dakdekker-na-storm/", label: "Wachten op de dakdekker na een storm" },
    ],
    onder: ONDER,
  },
  // 28-12-2026: Vlijmen (plaats naast de thuisbasis; stormschade Vlijmen staat niet in de paginalijst van Search Console). Alleen feiten uit de hook en de vragen van die pagina in matrix.ts, in eigen korte woorden.
  vlijmen: {
    kop: "Waar pakt de storm je dak in Vlijmen het eerst? Zo zie je waar je na een storm kijkt",
    rijen: [
      { waar: "Huizen met een berging of aanbouw met een plat dak erachter", dak: "Een plat dak dat je vanaf de straat niet ziet, vaak met een lichtkoepel.", wat: "Kijk na de storm vanuit een raam boven of de koepel nog recht en heel op zijn rand staat. Zie je een barst, zet dan binnen een emmer onder de koepel. Een kapotte koepel dek ik eerst af.", href: "/kennisbank/lichtkoepel-lekt/", label: "Lichtkoepel lekt" },
      { waar: "De rand van datzelfde platte dak", dak: "Een aluminium strip, de daktrim, die de dakbedekking op zijn plek houdt.", wat: "Staat de strip omhoog, ga dan niet op het dakje staan en zet spullen bij die muur droog. Een losgewaaide trim zet ik weer vast. Is de bedekking eronder gescheurd, dan dek ik die plek eerst af.", href: "/kennisbank/daktrim-lekt/", label: "Plat dak lekt langs de rand" },
      { waar: "Geerpark", dak: "Jonge daken met nokvorsten die met een klem vastzitten.", wat: "Een klem kan bij een harde windstoot verbuigen, of de strook onder de nok scheurt, en dan schuift een vorst. Kijk op zolder bovenin of het hout droog is. Ik zet de vorst vast met een nieuwe klem.", href: "/diensten/nokvorsten-vervangen/", label: "Nokvorsten repareren of vervangen" },
      { waar: "Het pannendak van het huis zelf", dak: "Pannen en een nok die bij harde wind kunnen schuiven.", wat: "Kijk vanaf de overkant van de straat, met de zoom van je telefoon, of er een pan scheef ligt of mist. Een open plek maak ik eerst dicht, daarna volgt de nette reparatie.", href: "/diensten/stormschade/", label: "Stormschade aan je dak" },
    ],
    onder: ONDER,
  },
};
