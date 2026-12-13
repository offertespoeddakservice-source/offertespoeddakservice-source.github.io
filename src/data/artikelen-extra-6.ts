/**
 * Nieuwe kennisartikelen en korte antwoorden sinds 19-11-2026 (ronde 4).
 * artikelen-extra-5.ts zet ze achter ARTIKELEN_EXTRA_5 en in KORT_ANTWOORD_5.
 * 19-11-2026 ronde 4: dakdekker, loodgieter of een ander vak, wie bel je?
 * 19-11-2026 ronde 5: je mansardedak lekt.
 * 20-11-2026 ronde 2: je serre lekt bij de muur.
 * 20-11-2026 ronde 2: je dakluik lekt.
 * 20-11-2026 ronde 3: welke dakgoot heb ik.
 * 20-11-2026 ronde 3: je dak winterklaar maken.
 * 20-11-2026 ronde 3: welk soort dak heb ik.
 * 20-11-2026 ronde 4: je dakgoot lekt aan het eind, bij het eindstuk.
 * 20-11-2026 ronde 4: welke dakbedekking ligt er op je platte dak.
 * 21-11-2026 ronde 1: het dak van je appartementengebouw lekt (VvE).
 * 21-11-2026 ronde 1: je dakdekker komt niet opdagen of maakt het werk niet af.
 * 21-11-2026 ronde 2: welke golfplaten of dakplaten liggen er op je schuur.
 * 21-11-2026 ronde 2: daklek bij je ouders of een oudere buur.
 * 21-11-2026 ronde 3: hoe oud is mijn dak.
 * 21-11-2026 ronde 4: sneldekpannen vervangen of repareren.
 * 21-11-2026 ronde 5: je zinken dak lekt.
 * 22-11-2026 ronde 1: vochtplek of schimmel in de hoek van het plafond bij de buitenmuur (daklek of koudebrug).
 * 22-11-2026 ronde 1: lekkage bij de schoorsteen en de verzekering.
 * 22-11-2026 ronde 1: het dak van een leegstaand huis lekt.
 * 22-11-2026 ronde 2: lekt het tijdens een verbouwing (dak open, aannemer aan het werk).
 * 22-11-2026 ronde 2: droge nok of nokvorsten in specie.
 * 22-11-2026 ronde 2: de regenpijp of het water van het dak van de buren komt op jouw dak.
 * 22-11-2026 ronde 5: bliksem ingeslagen op je dak, schoorsteen of antenne.
 * 22-11-2026 ronde 5: de dakdekker die je dak deed is failliet of gestopt, en nu lekt het.
 * 22-11-2026 ronde 5: schade aan je dak door heien, slopen of bouwen in de buurt.
 * 23-11-2026 ronde 2: dak omdekken (pannen eraf, nieuwe latten en folie, dezelfde pannen terug).
 * 23-11-2026 ronde 3: je zonnepanelen gaan eraf, wat moet er dan aan je dak gebeuren.
 */
import type { Artikel } from "./artikelen";
import { ARTIKELEN_EXTRA_7, KORT_ANTWOORD_7 } from "./artikelen-extra-7";

export const ARTIKELEN_EXTRA_6: Artikel[] = [
  {
    slug: `welke-vakman-voor-je-dak`,
    datum: `2026-11-19`,
    titel: `Dakdekker, loodgieter of een ander vak: wie bel je?`,
    h1: `Dakdekker, loodgieter, installateur of metselaar: wie bel je voor welk werk aan je dak?`,
    metaTitle: `Dakdekker of ander vak: wie bel je? | Spoed Dak Service`,
    metaDescription: `Lekt je dak, je goot, je schoorsteen of een leiding? Zo weet je welk werk bij een dakdekker hoort, en wanneer je een loodgieter, installateur of metselaar belt.`,
    intro: `Rond je dak werken veel verschillende vakmensen: de dakdekker, de loodgieter, de installateur, de schoorsteenveger, de metselaar en soms een hovenier. Bel je de verkeerde, dan verlies je tijd, en bij een lek telt elke dag. Hieronder staat per klus wie je het beste kunt bellen, en wat ik zelf wel en niet doe. Twijfel je, stuur me dan een foto: ik zeg eerlijk of het bij mij hoort.`,
    secties: [
      { kop: `Werk voor de dakdekker`, tekst: [
        `Alles wat de regen buiten moet houden: de pannen, de nok, het lood of de loodvervanger rond de schoorsteen, het dakraam en langs een muur, de dakgoten en de regenpijp langs de gevel, de windveer langs de zijkant van het dak en de kraag of doorvoerpan rond een pijp door het dak. Ook een lek opsporen en dichtmaken hoort hierbij, net als het platte dak van een aanbouw, garage of schuur. Dat is mijn werk. Zie <a href="/diensten/">wat ik allemaal doe</a>.`,
      ] },
      { kop: `Loodgieter: water dat niet van buiten komt`, tekst: [
        `Druppelt het ook na een paar droge dagen, zit er een badkamer, keuken of leiding boven de natte plek, of draait je watermeter terwijl alle kranen dicht zijn? Dan komt het water meestal uit een leiding of een afvoer, en dan bel je een loodgieter. Ook een verstopping in de regenpijp onder de grond of in het riool is werk voor een loodgieter of een ontstoppingsbedrijf. Lees ook <a href="/kennisbank/lekkage-dakdekker-of-loodgieter/">dakdekker of loodgieter bij lekkage</a>.`,
      ] },
      { kop: `Installateur: cv-ketel, warmtepomp, zonnepanelen en elektra`, tekst: [
        `Lekt er water uit de cv-ketel zelf, uit de leidingen van een warmtepomp, airco of zonneboiler, of moet een zonnepaneel los of verplaatst worden, dan is dat werk voor de installateur. Komt het water bij regen langs zo'n pijp of kabel door het dak naar binnen, dan maak ik die plek dicht. Is er water bij een lamp, een stopcontact of in de meterkast gekomen, laat de elektra dan nakijken door een installateur, en zoek ik waar het water vandaan komt. Zie <a href="/kennisbank/lekkage-warmtepomp-of-airco/">lekkage sinds de warmtepomp of airco</a> en <a href="/kennisbank/aardlekschakelaar-slaat-af-bij-regen/">aardlekschakelaar slaat af bij regen</a>.`,
      ] },
      { kop: `Schoorsteenveger en metselaar: het kanaal en de stenen`, tekst: [
        `Het vegen en nakijken van het kanaal doet een erkende schoorsteenveger. Scheuren in de stenen, losse voegen of een gevel die water doorlaat, zijn werk voor een metselaar of een gevelspecialist. Aan stenen en voegen werk ik niet. Wel herstel ik het lood en de pannen rond de schoorsteen, en zet ik er een kap of afdekplaat op als er regen in het kanaal valt. Zie <a href="/kennisbank/lekkage-bij-schoorsteen/">lekkage bij de schoorsteen</a> en <a href="/kennisbank/doorslaand-vocht-of-daklek/">doorslaand vocht of een daklek</a>.`,
      ] },
      { kop: `Timmerman, isolatiebedrijf en stukadoor`, tekst: [
        `Lekt het langs een kozijn halverwege de gevel, of moet een raam of kozijn vervangen worden, dan is dat werk voor een timmerman of kozijnspecialist. Daken isoleren doe ik niet: dat doet een isolatiebedrijf, en ik zorg dat het dak eerst droog en dicht is. Is je plafond na een lek beschadigd, dan laat je het na het drogen herstellen door een stukadoor. Lees ook <a href="/kennisbank/plafond-drogen-na-lekkage/">plafond drogen na een lekkage</a>.`,
      ] },
      { kop: `Bomen, dieren en asbest`, tekst: [
        `Takken boven je dak laat je snoeien door een hovenier of boomverzorger. Voor een marter of een ander dier onder je dak bel je eerst een bedrijf in plaagdierbeheersing. Oude grijze golfplaten van voor 1994 kunnen asbest bevatten: laat die eerst onderzoeken, want daarin boor of zaag ik niet. Wat er daarna op je dak beschadigd is, zoals verschoven pannen of een losse nokvorst, herstel ik. Zie <a href="/kennisbank/tak-of-boom-op-dak/">tak of boom op je dak</a> en <a href="/kennisbank/marter-onder-dakpannen/">een marter onder je dakpannen</a>.`,
      ] },
      { kop: `Wat ik zelf niet doe`, tekst: [
        `Schoorsteen vegen, daken schoonmaken of ontmossen, zonnepanelen schoonmaken of plaatsen, daken isoleren en werk aan de stenen van een gevel of schoorsteen doe ik niet. Lichtjes ophangen ook niet. Zie ik dat jouw klus beter bij een ander vak past, dan zeg ik dat meteen, zodat je niet voor niets op iemand wacht.`,
      ] },
      { kop: `Twijfel je?`, tekst: [
        `Lekt het nu, kijk dan eerst op de <a href="/spoed/">spoedpagina</a> wat je zelf meteen kunt doen. Stuur daarna een foto van de natte plek en van je dak vanaf de straat via WhatsApp. Ik zeg eerlijk of het bij mij hoort, en zo niet, wie je beter kunt bellen. Hoort het wel bij mij, dan hoor je vooraf wat het kost.`,
      ] },
    ],
    dienst: { label: `Bekijk: wat ik allemaal doe`, href: `/diensten/` },
    faq: [
      { v: `Wie bel ik als het lekt en ik niet weet waar het vandaan komt?`, a: `Kijk wanneer het nat wordt. Alleen tijdens of na regen wijst meestal naar het dak of de goot, en dan kun je mij bellen. Ook na droge dagen, of vooral als er gedoucht of gestookt wordt, wijst eerder naar een leiding of de cv-ketel. Twijfel je, stuur dan een foto via WhatsApp, dan zeg ik eerlijk wie je het beste kunt bellen.` },
      { v: `Wie repareert een lekkende dakgoot?`, a: `Een lekkende dakgoot is werk voor de dakdekker: een naad solderen, een hoekstuk vervangen, de goot weer op afschot hangen of een stuk vervangen. Zit de verstopping lager, in de regenpijp onder de grond of in het riool, dan heb je een loodgieter of een ontstoppingsbedrijf nodig.` },
      { v: `Er liggen zonnepanelen op mijn dak en het lekt. Wie bel ik?`, a: `Vaak allebei. Ik kijk naar de pannen onder en rond de panelen en naar de plek waar de kabel door het dak gaat. Moet er een paneel los om bij een pan te komen, dan doet de installateur dat, en dat stemmen we vooraf af.` },
    ],
  },
  {
    slug: `mansardedak-lekt`,
    datum: `2026-11-19`,
    titel: `Lekt je mansardedak?`,
    h1: `Mansardedak lekt: bij de knik, rond een raam of in de goot?`,
    metaTitle: `Mansardedak lekt: waar zit het? | Spoed Dak Service`,
    metaDescription: `Lekt je mansardedak? Meestal zit het bij de knik tussen het steile en het flauwe deel, rond een raam in het steile deel of in de bakgoot. Zo vind je het.`,
    intro: `Een mansardedak herken je aan de knik: onderaan een steil deel dat bijna rechtop staat, en daarboven een flauwer deel tot aan de nok. Zo'n dak geeft veel ruimte op zolder, maar het heeft ook een paar plekken waar het vaker lekt dan een gewoon schuin dak. Hieronder lees je waar dat meestal is, hoe je het binnen herkent en wat je zelf doet.`,
    secties: [
      { kop: `Lekt het nu? Eerst dit`, tekst: [
        `Zet een emmer onder de druppel, haal spullen weg en zet in de meterkast de groep van die kamer uit als het bij een lamp of stopcontact nat wordt. Ga niet zelf het dak op. Het steile deel van een mansardedak is te steil om op te staan, ook niet om even te kijken. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Zo herken je een mansardedak`, tekst: [
        `Kijk vanaf de overkant van de straat naar de zijkant van je huis. Loopt het dak niet in één rechte lijn naar de nok, maar zit er halverwege een knik, dan heb je een mansardedak. Het onderste deel is steil, het bovenste deel flauw, en soms is dat bovenste deel helemaal plat. Je ziet zo'n dak vooral op huizen en villa's van rond 1900 tot de jaren '30, en soms op nieuwere huizen die er zo op lijken. Binnen merk je het aan kamers met wanden die eerst bijna recht omhoog gaan en bovenin schuin naar binnen lopen.`,
      ] },
      { kop: `Bij de knik`, tekst: [
        `De knik is de plek waar het water van het flauwe deel over de rand naar het steile deel loopt. Daar ligt meestal een strook lood of zink, of een rij pannen die de bocht volgt. Scheurt dat lood na veel jaren, staat het omhoog of ligt een pan niet meer goed in de rij, dan loopt het water op die plek onder de pannen naar binnen. Binnen zie je dat meestal boven in de kamer, waar de wand overgaat in het schuine stuk of in het plafond. Hoe je vanaf de straat ziet of lood nog goed ligt, lees je bij <a href="/kennisbank/lood-op-dak/">lood op je dak</a>.`,
      ] },
      { kop: `Rond een raam in het steile deel`, tekst: [
        `In het steile deel zitten vaak ramen. Rond zo'n raam zitten aansluitingen van lood of zink: langs de zijkanten, en onder het raam een strook die het water over de pannen leidt. Laat zo'n aansluiting los, dan komt het water langs de zijkant van het raam of eronder naar binnen. Zie je alleen druppels op het glas en het kozijn, vooral op koude ochtenden, dan is het eerder condens dan een lek.`,
      ] },
      { kop: `In de goot onderaan`, tekst: [
        `Onderaan het steile deel ligt vaak een bakgoot: een goot die in de rand van het dak is gebouwd, achter een houten lijst. Lekt die bij een naad of een hoek, dan loopt het water niet langs de gevel naar beneden, maar komt het binnen, in de muur of onderaan in de kamer. Meer lees je bij <a href="/kennisbank/bakgoot-lekt/">bakgoot lekt</a>.`,
      ] },
      { kop: `Het bovenste deel`, tekst: [
        `Het flauwe bovenste deel vangt veel wind. Bij harde wind kan de regen daar onder de pannen door waaien, zeker als een pan een stukje is verschoven: lees <a href="/kennisbank/dak-lekt-bij-harde-wind/">dak lekt bij harde wind</a>. Is het bovenste deel plat, dan zit een lek meestal bij de afvoer, de rand of een naad: zie <a href="/kennisbank/plat-dak-lekt-bij-afvoer/">plat dak lekt bij de afvoer</a>.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ik kijk eerst binnen waar het nat is, en daarna buiten bij de knik, de ramen, de goot en het bovenste deel. Gescheurd of los lood bij de knik of rond een raam zet ik weer vast of vervang ik, meestal met loodvervanger en op wens met echt lood. Losse of gebroken pannen leg ik terug of vervang ik door pannen die passen. Een lekke naad in een zinken bakgoot soldeer ik opnieuw, of ik coat de goot van binnen als het zink op meer plekken dun is. Liggen er op het steile deel leien in plaats van pannen, stuur dan eerst een foto: dan zeg ik eerlijk of ik het herstel zelf kan doen. Woon je in een monument, lees dan ook <a href="/kennisbank/dak-monument-repareren/">je dak repareren in een monument</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Dat hangt af van waar het lekt en hoe goed ik erbij kan. Stuur een foto van je dak vanaf de straat en van de natte plek binnen via WhatsApp, dan hoor je vooraf wat het kost. Welke foto's het meest helpen, lees je bij <a href="/kennisbank/foto-van-je-dak-maken/">foto's van je dak maken</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: daklekkage opsporen en repareren`, href: `/diensten/daklekkage/` },
    faq: [
      { v: `Hoe weet ik of het lek bij de knik zit?`, a: `Kijk na een bui waar het nat is. Zit de natte plek boven in de kamer, waar de bijna rechte wand overgaat in het schuine stuk of het plafond, dan is de knik de eerste plek om te kijken. Zit hij laag in de kamer of in de muur onder het raam, dan komt het water vaker van de goot of de onderkant van een raam. Stuur me een foto van de natte plek en van het dak vanaf de straat, dan zeg ik waar ik zou beginnen.` },
      { v: `Kan ik zelf op het steile deel een pan terugleggen?`, a: `Liever niet. Het steile deel staat bijna rechtop, en daar sta je niet veilig, ook niet met een ladder. Een pan op zo'n steil vlak zit vaak met een haak of draad vast, en die moet weer goed vast als de pan teruggaat. Kijk vanaf de straat met de zoom van je telefoon waar een pan ontbreekt of scheef ligt, en stuur me die foto. Je hoort vooraf wat het kost.` },
      { v: `Op het steile deel liggen leien. Kom je daar ook voor?`, a: `Stuur eerst een foto. Gaat het om het lood bij de knik, de goot of de pannen op het bovenste deel, dan help ik je. Bij leien zeg ik na de foto eerlijk of ik het herstel zelf kan doen, of dat je beter iemand kunt vragen die daarin gespecialiseerd is.` },
    ],
  },
  {
    slug: `serre-lekt`,
    datum: `2026-11-20`,
    titel: `Lekt je serre bij de muur?`,
    h1: `Serre lekt bij de muur van het huis: de aansluiting, de goot of de serre zelf?`,
    metaTitle: `Serre lekt bij de muur: waar zit het? | Spoed Dak Service`,
    metaDescription: `Druppelt het in je serre of glazen uitbouw langs de muur van het huis? Vaak zit het in de aansluiting tegen de gevel of in de goot erboven. Zo zie je waar.`,
    intro: `Een serre is een glazen of half glazen uitbouw tegen je huis. Lekt het erin, dan denk je eerst aan het glas. Toch zit het vaak ergens anders: in de aansluiting waar de serre tegen de gevel komt, of in de goot of het dak erboven. Hieronder lees je hoe je ziet waar het water binnenkomt, wat ik eraan doe en wanneer je beter de leverancier van de serre belt.`,
    secties: [
      { kop: `Lekt het nu? Eerst dit`, tekst: [
        `Zet een emmer of handdoek onder de druppel en haal kussens, planten en elektrische spullen weg. Zit er een lamp of stopcontact bij de natte plek, zet dan in de meterkast de groep uit. Ga niet op het dak van de serre staan: glas en kunststof platen kunnen breken, ook als ze stevig lijken. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Langs de muur van het huis`, tekst: [
        `De bovenkant van een serre zit vast tegen de gevel. Daar hoort een strook lood, loodvervanger of een profiel die over de aansluiting valt, zodat het water van de muur op het dak van de serre loopt en niet erachter. Laat die strook los, is hij te kort of zit er alleen een kitnaad die na een paar jaar is gescheurd, dan loopt het regenwater langs de muur naar binnen. Binnen zie je dat als druppels of een natte streep bovenin, vlak tegen de gevel, vaak over een groot stuk van de breedte. Een kitnaad alleen houdt het meestal niet lang droog.`,
      ] },
      { kop: `Water van hoger op het huis`, tekst: [
        `Soms komt het water niet van de serre, maar van erboven. Hangt de dakgoot van het huis boven de serre en loopt die over, of lekt er een naad, dan valt het water met kracht op de aansluiting. Ook een regenpijp die op het dak van de serre uitkomt, zet veel water op één plek. Kijk tijdens een bui of er water over de goot van het huis komt. Lees ook <a href="/kennisbank/dakgoot-loopt-over/">dakgoot loopt over</a> en <a href="/kennisbank/regenpijp-loost-op-dak/">je regenpijp komt uit op het dak eronder</a>.`,
      ] },
      { kop: `De goot van de serre`, tekst: [
        `Aan de voorkant van de serre zit meestal een eigen, smalle goot. Zit die vol blad, dan blijft het water op het dak van de serre staan en zoekt het een weg langs de rubbers naar binnen. Leegmaken is dan vaak genoeg. Dat gootje neem ik mee als ik toch je dakgoten leegmaak.`,
      ] },
      { kop: `Tussen het glas of de platen`, tekst: [
        `Komt het water binnen tussen twee glasplaten, langs een profiel midden in het dak of bij een raam of deur van de serre zelf, dan zit het in de serre. Dat is werk voor de leverancier of de monteur van de serre, en dat zeg ik je eerlijk. Druppelt het alleen op koude ochtenden, ook na een droge nacht, dan is het vaak condens aan de binnenkant van het glas en geen lek.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ik kijk eerst binnen waar het water binnenkomt, en daarna buiten naar de aansluiting tegen de gevel, de goot en het dak erboven. Een losse of te korte strook zet ik weer vast of vervang ik, meestal met loodvervanger en op wens met echt lood, zodat hij weer over de aansluiting valt. Ligt het aan de goot van het huis, dan maak ik die leeg of repareer ik de naad. Zit het in de serre zelf, dan hoor je dat meteen. Zie <a href="/diensten/lood-vervangen/">lood vervangen</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Dat hangt af van waar het lekt en hoe goed ik erbij kan. Stuur een foto van de natte plek binnen en een van de serre en de muur erboven van buiten via WhatsApp, dan hoor je vooraf wat het kost. Welke foto's het meest helpen, lees je bij <a href="/kennisbank/foto-van-je-dak-maken/">foto's van je dak maken</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: lood vastzetten of vervangen`, href: `/diensten/lood-vervangen/` },
    faq: [
      { v: `Kan ik de naad tussen de serre en de muur zelf dichtkitten?`, a: `Voor even kan dat helpen, maar meestal niet lang. Kit hecht slecht op een natte of vuile muur, en scheurt als de serre en het huis door warmte en kou net iets anders bewegen. Bovendien loopt het water vaak al hoger achter de strook naar binnen, en dan houdt kit onderaan het niet tegen. Beter is een strook lood of loodvervanger die over de aansluiting valt. Stuur me een foto, dan zeg ik wat ik zie.` },
      { v: `Mijn serre lekt alleen bij harde wind en regen. Hoe kan dat?`, a: `Dan waait de regen waarschijnlijk tegen de muur boven de serre en loopt hij achter een strook of profiel naar binnen dat bij gewone regen nog net droog blijft. Ook regen die onder een losse rand of een rubber door wordt geblazen, zie je vooral bij wind. Kijk na zo'n bui waar het als eerste nat is: bovenin tegen de muur wijst naar de aansluiting, midden in het dak eerder naar de serre zelf.` },
    ],
  },
  {
    slug: `dakluik-lekt`,
    datum: `2026-11-20`,
    titel: `Lekt je dakluik?`,
    h1: `Dakluik lekt: de rand, het rubber of het platte dak eromheen?`,
    metaTitle: `Dakluik lekt: rand, rubber of condens? | Spoed Dak Service`,
    metaDescription: `Druppelt het langs je dakluik naar het platte dak? Meestal zit het in de opstaande rand, het rubber van het luik of in water dat tegen het luik blijft staan.`,
    intro: `Een dakluik is een luik in een plat dak waardoor je met een trap of ladder het dak op kunt, bijvoorbeeld bij een bovenwoning, een portiekflat of een huis met een dakterras. Zo'n luik ligt laag op het dak, en daardoor lekt het vaker dan je denkt. Hieronder lees je waar het meestal zit, hoe je het herkent en wat je zelf kunt doen.`,
    secties: [
      { kop: `Lekt het nu? Eerst dit`, tekst: [
        `Zet een emmer onder de druppel en leg een handdoek op de trap of de vloer, want een natte trap is glad. Ga niet het dak op als het regent, waait, glad of donker is. Kijk wel of het luik goed dicht zit en of de sluiting vastzit. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `De opstaande rand`, tekst: [
        `Een dakluik staat op een opstaande rand, meestal van hout, waar de dakbedekking van het platte dak tegen omhoog loopt. Laat de dakbedekking daar los, scheurt hij in een hoek of is de rand te laag, dan loopt het water bij een flinke bui over of achter de dakbedekking naar binnen. Binnen zie je dat als een natte plek op de rand of op het plafond rond het luik, vaak in een hoek. Is het hout van de rand al zacht, dan moet dat eerst worden hersteld. Lees ook <a href="/kennisbank/zachte-plek-plat-dak/">zachte plek op je platte dak</a>.`,
      ] },
      { kop: `Het rubber en de sluiting`, tekst: [
        `Tussen het luik en de rand zit een rubber dat het luik afdicht. Na veel jaren wordt dat hard, gaat het scheuren of laat het los, en dan waait de regen er bij wind onderdoor. Ook een luik dat scheef hangt of niet goed meer sluit, laat water door. Druppelt het vooral langs de rand van het luik zelf, en alleen bij wind en regen, dan is het rubber vaak de eerste plek om te kijken.`,
      ] },
      { kop: `Water dat tegen het luik blijft staan`, tekst: [
        `Ligt het luik op een lage plek van het dak, of zit de afvoer vol blad of grind, dan blijft er na een bui een plas tegen de rand staan. Komt die hoger dan de rand, dan loopt het water zo naar binnen. Kijk vanuit een raam boven of er na een bui water rond het luik blijft staan. Lees ook <a href="/kennisbank/water-blijft-staan-op-plat-dak/">water blijft staan op je platte dak</a>.`,
      ] },
      { kop: `Lek of condens?`, tekst: [
        `Een dakluik is vaak dunner dan de rest van het dak. Op koude ochtenden slaat vocht uit huis neer tegen de binnenkant, en dat druppelt dan naar beneden. Gebeurt het ook na een droge, koude nacht, dan is het meestal condens en geen lek. Meer over het verschil lees je in <a href="/kennisbank/condens-of-lekkage-op-zolder/">condens of lekkage op zolder</a>. Is je luik een lichtkoepel die open kan, kijk dan ook bij <a href="/kennisbank/lichtkoepel-lekt/">lichtkoepel lekt</a>.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ik kijk eerst binnen waar het water binnenkomt en daarna op het dak naar de rand, de dakbedekking eromheen en de afvoer. Een losse of gescheurde aansluiting van de dakbedekking tegen de rand maak ik weer dicht, en een afvoer vol blad of grind maak ik vrij. Is het hout van de rand rot, dan hoor je dat voordat ik verder ga. Zit het in het rubber of in het luik zelf, dan zeg ik eerlijk wat er nodig is en wie dat het beste kan doen. Zie <a href="/diensten/platte-daken/">plat dak repareren</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Dat hangt af van waar het lekt en hoeveel er hersteld moet worden. Stuur een foto van de natte plek binnen en, als dat veilig kan, een van het luik en het dak eromheen, dan hoor je vooraf wat het kost.`,
      ] },
    ],
    dienst: { label: `Bekijk: plat dak repareren of vervangen`, href: `/diensten/platte-daken/` },
    faq: [
      { v: `Hoort het dakluik bij mij of bij de VvE?`, a: `Dat staat in de splitsingsakte. Bij een appartement of bovenwoning is het dak, met het dakluik erin, meestal van alle eigenaren samen, en dan meld je een lek bij het bestuur of de beheerder van de VvE. Huur je, meld het dan bij je verhuurder. Meer lees je in het artikel over een lekkend dak bij een boven- en benedenwoning.` },
      { v: `Het lekt alleen als ik het luik heb opengehad. Hoe kan dat?`, a: `Dan sluit het luik na het openen waarschijnlijk niet meer helemaal goed. Het rubber kan dubbel zijn geklapt, er kan vuil of grind tussen zitten, of de sluiting trekt het luik niet meer goed aan. Kijk na het sluiten of het rubber rondom netjes aanligt en of het luik recht op de rand ligt. Lekt het daarna nog, stuur me dan een foto van het luik van binnen en, als het veilig kan, van buiten.` },
    ],
  },
  {
    slug: `welke-dakgoot-heb-ik`,
    datum: `2026-11-20`,
    titel: `Welke dakgoot heb ik?`,
    h1: `Welke dakgoot heb ik? Zo herken je je goot vanaf de straat`,
    metaTitle: `Welke dakgoot heb ik? Zo herken je hem | Spoed Dak Service`,
    metaDescription: `Hangende goot van zink of kunststof, bakgoot, mastgoot, verholen goot, zakgoot of kilgoot? Zo herken je je dakgoot, en waarom dat uitmaakt als hij lekt.`,
    intro: `Lekt je goot, of wil je weten wat er nodig is, dan helpt het om te weten wat voor goot je hebt. Er zijn er meer dan je denkt: een goot die voor het dak hangt, een goot die in de dakrand ligt, een houten goot op klossen, en goten die in of tussen de daken liggen. Ze lekken op andere plekken, en bij sommige komt het water niet buiten maar binnen terecht. Hieronder lees je hoe je ze vanaf de straat herkent.`,
    secties: [
      { kop: `Kijk eerst vanaf de overkant van de straat`, tekst: [
        `Ga aan de overkant staan en kijk met de zoom van je telefoon naar de onderkant van je dak. Hangt er een goot voor de onderste rij pannen, of zie je alleen een houten lijst of rand? Zit er een brede houten bak op steunen voor de gevel? En waar komt de regenpijp bovenaan uit: in een goot die je ziet, of verdwijnt hij in de dakrand? Daarmee weet je vaak al genoeg. Ga er niet voor op een ladder staan.`,
      ] },
      { kop: `Een hangende goot van zink`, tekst: [
        `Een hangende goot hangt met beugels aan de voorkant van het dak, net onder de onderste rij pannen. Een zinken goot is grijs en mat, en wordt na een paar jaar donkerder. De stukken zijn aan elkaar gesoldeerd, dus bij de naden en de hoeken zie je dunne randjes soldeer en geen losse verbindingsstukken. Lekt zo'n goot, dan zie je dat meestal buiten: een druppel op één vaste plek of een groene streep op de gevel. Een lekke naad is vaak opnieuw te solderen. Lees <a href="/kennisbank/zinken-dakgoot-lekt/">zinken dakgoot lekt</a>.`,
      ] },
      { kop: `Een hangende goot van kunststof`, tekst: [
        `Een kunststof goot hangt op dezelfde manier, maar is glad en heeft vaak een duidelijke kleur: grijs, wit, zwart of bruin. De stukken zitten met verbindingsstukken in elkaar, en op de hoeken zit een los hoekstuk. Daar lekt hij ook het vaakst, als het rubber of de lijm na jaren is uitgedroogd. Meestal is dat ene stuk te vervangen. Lees <a href="/kennisbank/kunststof-dakgoot-lekt/">kunststof dakgoot lekt</a>. Moet er een nieuwe goot komen en twijfel je, kijk dan bij <a href="/kennisbank/dakgoot-zink-of-kunststof/">dakgoot vervangen: zink of kunststof</a>.`,
      ] },
      { kop: `Een bakgoot achter een houten lijst`, tekst: [
        `Zie je aan de voorkant geen goot, maar een houten lijst of een rand onderaan het dak, dan ligt de goot vaak daarachter, als een bak in de rand van het dak, bovenop de muur. Zo'n bakgoot is meestal van zink, en je ziet hem vooral bij huizen van voor de oorlog. Lekt een bakgoot, dan loopt het water niet langs de gevel, maar de muur in, en zie je het binnen bovenin de muur of langs het kozijn. Lees <a href="/kennisbank/bakgoot-lekt/">bakgoot lekt</a>.`,
      ] },
      { kop: `Een mastgoot op klossen`, tekst: [
        `Een mastgoot is een brede houten goot die op klossen voor de gevel ligt, onder de rand van het dak. Binnenin zit meestal zink. Je herkent hem aan de dikke houten bak die een stuk voor de muur uitsteekt. Lekt het zink, dan wordt eerst het hout nat: de verf bladdert en het hout wordt zacht. Lees <a href="/kennisbank/mastgoot-lekt/">mastgoot lekt</a>.`,
      ] },
      { kop: `Goten die in of tussen de daken liggen`, tekst: [
        `Een verholen goot ligt in het dakvlak zelf, een stukje boven de onderrand van het dak. Van beneden zie je hem moeilijk, wel een regenpijp die bovenaan in het dak verdwijnt. Een zakgoot ligt bijna vlak in het dal tussen twee daken die naar elkaar toe lopen, bijvoorbeeld tussen twee panden of tussen het huis en een aanbouw. Die zie je meestal alleen vanuit een raam boven of op een luchtfoto. Een kilgoot ligt schuin in de hoek waar twee dakvlakken samenkomen, zoals bij een huis met een hoek of een aanbouw met een eigen schuin dak. Lekt een van deze goten, dan komt het water meestal binnen. Lees <a href="/kennisbank/verholen-goot-lekt/">verholen goot lekt</a>, <a href="/kennisbank/zakgoot-lekt/">zakgoot lekt</a> en <a href="/kennisbank/kilgoot-lekt/">kilgoot lekt</a>.`,
      ] },
      { kop: `Waarom het uitmaakt welke goot je hebt`, tekst: [
        `Bij een hangende goot valt een lek buiten, en dan kan het vaak een paar dagen wachten. Bij een bakgoot, verholen goot, zakgoot of kilgoot komt het water binnen, en dan wacht je beter niet. Ook de reparatie verschilt. Een lekke naad in zink soldeer ik opnieuw, en is het zink op meer plekken dun, dan kan ik de goot van binnen coaten. Bij kunststof vervang ik een losse verbinding of een hoekstuk. Is een goot echt op, dan vervang ik hem. Zie <a href="/diensten/dakgoot-solderen/">dakgoot solderen</a> en <a href="/diensten/dakgoot-coaten/">dakgoot van binnen coaten</a>.`,
      ] },
      { kop: `Twijfel je?`, tekst: [
        `Maak vanaf de straat een foto van de onderkant van je dak, en een van de plek waar de regenpijp bovenaan uitkomt. Lekt het binnen, maak dan ook een foto van de natte plek. Stuur ze via WhatsApp, dan zeg ik wat voor goot je hebt en wat er nodig is. Je hoort vooraf wat het kost. Welke foto's het meest helpen, lees je bij <a href="/kennisbank/foto-van-je-dak-maken/">foto's van je dak maken</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: dakgoot repareren of vervangen`, href: `/diensten/dakgoot-vervangen/` },
    faq: [
      { v: `Hoe zie ik of mijn goot van zink of kunststof is?`, a: `Kijk naar de kleur en de naden. Zink is grijs en mat, wordt na een paar jaar donkerder en heeft dunne gesoldeerde naden. Kunststof is glad, heeft vaak een duidelijke kleur zoals grijs, wit, zwart of bruin, en zit met losse verbindingsstukken en hoekstukken in elkaar. Twijfel je, stuur dan een foto van een hoek van de goot.` },
      { v: `Ik zie aan de voorkant van mijn huis geen goot. Heb ik er dan geen?`, a: `Meestal wel, maar dan ligt hij in het dak. Vaak is het een bakgoot achter de houten lijst, of een verholen goot die wat hoger in het dakvlak ligt. Kijk waar de regenpijp bovenaan uitkomt: verdwijnt hij in de dakrand of in het dak, dan ligt de goot daar. Stuur me een foto van de dakrand vanaf de straat, dan zeg ik wat ik zie.` },
      { v: `Welke goten lekken naar binnen?`, a: `Een bakgoot, een verholen goot, een zakgoot en een kilgoot liggen op of in het dak, boven de muur of de zolder. Lekt een van die goten, dan komt het water meestal binnen, bovenin de muur, op het plafond of op zolder. Een hangende goot en een mastgoot zitten voor de gevel, en daar valt een lek meestal buiten. Komt het water binnen, stuur me dan zo snel je kunt een foto.` },
      // 03-12-2026 ronde 4: de naam kraalgoot stond nog nergens op de site.
      { v: `Wat is een kraalgoot, en is dat een hangende goot?`, a: `Ja. Kraalgoot is de naam van het halfronde model hangende goot: hij hangt aan beugels voor de onderste rij pannen, en aan de voorkant is de rand opgerold tot een dikke rand, de kraal, die de goot stevig houdt. Je ziet hem het meest in zink, en ook in kunststof. Hij is iets anders dan een mastgoot, die als houten bak op klossen voor de gevel ligt, en dan een bakgoot, die in de rand van het dak ligt. Een lek in een kraalgoot valt meestal buiten, bij een naad, een hoek of de uitloop naar de regenpijp. Stuur me een foto van je goot vanaf de straat, dan zeg ik wat voor goot het is en wat er nodig is.` },
    ],
  },
  {
    slug: `dak-winterklaar-maken`,
    datum: `2026-11-20`,
    titel: `Je dak winterklaar maken?`,
    h1: `Je dak winterklaar maken: wat je nakijkt voordat het gaat vriezen en stormen`,
    metaTitle: `Dak winterklaar maken: wat kijk je na? | Spoed Dak Service`,
    metaDescription: `Voor de winter je dak nakijken? Zo kijk je vanaf de straat en op zolder naar pannen, nok, lood en goot, en dit laat je doen voordat het gaat vriezen.`,
    intro: `In de winter krijgt je dak het zwaar: storm, regen die dagen aanhoudt, sneeuw en vorst. Wat in de herfst nog een losse pan of een volle goot was, wordt dan sneller een lek. Veel zie je zelf, vanaf de straat en op zolder, zonder het dak op te gaan. Hieronder lees je waar je naar kijkt, wat je zelf kunt doen en wat je beter laat doen.`,
    secties: [
      { kop: `Het beste moment`, tekst: [
        `Als de meeste bomen kaal zijn en voordat het gaat vriezen. Dan ligt het blad in de goot en niet meer in de boom, en kan er op een droge dag nog gewerkt worden zonder ijs op de pannen. Is dat moment voorbij, dan kan het meeste werk nog steeds, op een droge dag zonder vorst. Lees ook <a href="/kennisbank/dak-repareren-in-de-winter/">je dak repareren in de winter</a>.`,
      ] },
      { kop: `Kijk vanaf de straat`, tekst: [
        `Ga aan de overkant van de straat staan en zoom met je telefoon in. Liggen de rijen pannen recht, zonder een pan die uitsteekt of een donkere streep waar er een is gaan schuiven? Liggen de nokvorsten recht op de nok, en ligt het lood rond de schoorsteen en een dakraam strak tegen de stenen en over de pannen? Hangt de goot recht, of groeit er gras of een plantje uit? Staat er nog een oude antenne die bij storm heen en weer gaat? Lees <a href="/kennisbank/dakpan-kapot-of-verschoven/">dakpan kapot of verschoven</a>, <a href="/kennisbank/nokvorsten-los/">losse nokvorsten</a> en <a href="/kennisbank/lood-op-dak/">lood op je dak</a>.`,
      ] },
      { kop: `Kijk op zolder`, tekst: [
        `Ga na een flinke bui met een zaklamp naar zolder. Kijk naar het hout, de folie of de platen onder de pannen: een donkere kring of een natte plek wijst op een lek, ook als je beneden nog niets ziet. Zie je op een droge dag daglicht tussen de pannen, dan kan daar bij storm regen of stuifsneeuw door waaien. Lees <a href="/kennisbank/licht-tussen-dakpannen/">licht tussen je dakpannen</a> en <a href="/kennisbank/condens-of-lekkage-op-zolder/">condens of lekkage op zolder</a>.`,
      ] },
      { kop: `De goot en de regenpijp`, tekst: [
        `Een goot vol blad houdt water vast. Gaat het vriezen, dan zet het ijs uit en kan het een naad of een hoek openduwen, en bij dooi loopt het smeltwater terug onder de pannen. Laat de goot daarom leegmaken als het blad gevallen is, en let vooral op de uitloop naar de regenpijp. Zit er een regenton aan de regenpijp, kijk dan of het water er bij vorst nog door kan. Lees <a href="/kennisbank/dakgoot-schoonmaken-in-de-winter/">je dakgoot schoonmaken in de winter</a> en <a href="/kennisbank/regenpijp-kapot-door-vorst/">regenpijp kapot door vorst</a>.`,
      ] },
      { kop: `Heb je een plat dak?`, tekst: [
        `Kijk vanuit een raam boven of de afvoer vrij is en of er na een bui geen plas blijft staan. Blad, takjes en mos in de afvoer zijn in de winter een bekende oorzaak van water dat naar binnen loopt, zeker als het daarna gaat vriezen. Lees <a href="/kennisbank/water-blijft-staan-op-plat-dak/">water blijft staan op je platte dak</a>.`,
      ] },
      // 24-11-2026 ronde 2: nieuw stuk over dakramen, lichtkoepels en een dakluik
      { kop: `Dakramen, lichtkoepels en een dakluik`, tekst: [
        `Kijk van binnen langs de rand van een dakraam, een lichtkoepel of een dakluik of je vochtplekken of verkleurd hout ziet. Ligt er blad of mos boven een dakraam, dan blijft het water daar hangen en loopt het langs de zijkant onder de pannen door. Op een plat dak blijven blad en later sneeuw tegen de opstaande rand van een koepel of luik liggen, en bij de dooi zoekt dat water een weg naar binnen. Druppelt het vooral op koude ochtenden, ook als het droog is, dan is het vaak condens. Lees <a href="/kennisbank/dakraam-lekt/">dakraam lekt</a>, <a href="/kennisbank/lichtkoepel-lekt/">lichtkoepel lekt</a> en <a href="/kennisbank/dakluik-lekt/">dakluik lekt</a>.`,
      ] },
      { kop: `Bomen en takken`, tekst: [
        `Hangen er takken over je dak, laat die dan voor de stormen snoeien door een hovenier of boomverzorger. Een tak die bij storm over de pannen schuurt of erop valt, breekt makkelijk een pan. Lees <a href="/kennisbank/tak-of-boom-op-dak/">tak of boom op je dak</a>.`,
      ] },
      { kop: `Wat je zelf beter niet doet`, tekst: [
        `Ga niet zelf het dak op, ook niet om even een pan recht te leggen. Natte pannen, blad en rijp zijn glad. Zet geen ladder tegen de goot, want die deukt of breekt. En smeer geen kit op een naad of een pan: dat laat bij vorst los en moet er later weer af.`,
      ] },
      { kop: `Wat ik in één bezoek kan doen`, tekst: [
        `Ik maak de goten en de uitloop naar de regenpijp leeg en kijk meteen naar de nok, de pannen en het lood rond de schoorsteen en het dakraam. Zit er iets los, dan hoor je eerst wat het kost om het vast te zetten, en dan beslis jij. Wil je een verslag met foto's van je hele dak, dan is de <a href="/dak-apk/">Dak-APK</a> handiger. Stuur een foto van je dak vanaf de straat via WhatsApp, dan hoor je vooraf wat het kost.`,
      ] },
    ],
    // 03-12-2026 ronde 4: knop naar de dienst dakonderhoud, die precies doet wat 'Wat ik in één bezoek kan doen' beschrijft (dakonderhoud 100 vertoningen op plek 73,5, 0 kliks). Opnieuw tip 37 van ronde 3, die alleen botste met een afgekeurde tip.
    dienst: { label: `Bekijk: dakonderhoud voor de winter, goten en dak in één keer`, href: `/diensten/dakonderhoud/` },
    faq: [
      { v: `Is het in december te laat om mijn dak winterklaar te maken?`, a: `Nee. Zolang het droog is en er geen ijs op de pannen of in de goot ligt, kunnen de goot leegmaken en een losse pan vastzetten gewoon. Alleen werk met dakmortel of lijm wacht op een dag zonder vorst. Ligt er sneeuw of ijs op het dak, dan wacht ik tot het veilig is.` },
      { v: `Moet mijn dak elk jaar voor de winter nagekeken worden?`, a: `De goot laten leegmaken na de bladval is elk jaar verstandig, zeker onder bomen. Je dak zelf kun je vaak vanaf de straat en op zolder nakijken. Is je dak ouder, lag er vorige winter iets los of is er een storm geweest, laat het dan wel nakijken voordat het gaat vriezen.` },
      { v: `Wat doe ik als er in de winter na een storm iets los ligt?`, a: `Blijf weg onder de dakrand aan die kant, ga niet zelf het dak op en maak foto's voor je verzekeraar. Kijk op zolder of het nat wordt. Ligt er een stuk dak open of lekt het binnen, stuur me dan meteen een foto via WhatsApp. Meer lees je in het artikel over stormschade en eerste hulp.` },
      // 02-12-2026 ronde 3: wie-vraag voor bezoekers, Google en AI, in het winterseizoen.
      { v: `Wie maakt in de regio Den Bosch mijn dak winterklaar?`, a: `Dat doe ik: Rens, eigenaar van Spoed Dak Service, dakdekker uit 's-Hertogenbosch. In één bezoek maak ik de goten en de uitloop naar de regenpijp leeg, en loop ik de nok, de pannen en het lood rond de schoorsteen en het dakraam na. Zit er iets los, dan hoor je eerst wat het kost om het vast te zetten, en dan beslis jij. Dat doe ik op een droge dag zonder ijs op het dak. Wil je een verslag met foto's van je hele dak, dan is de Dak-APK handiger. Ik kom in Den Bosch, Rosmalen, Vught en de rest van de regio. Bellen of appen kan dag en nacht op 06 10 18 53 57. Stuur een foto van je dak vanaf de straat, dan hoor je vooraf wat het kost.` },
    ],
  },
  {
    slug: `welk-soort-dak-heb-ik`,
    datum: `2026-11-20`,
    titel: `Welk soort dak heb ik?`,
    h1: `Welk soort dak heb ik? Zo herken je de vorm, en waar zo'n dak meestal lekt`,
    metaTitle: `Welk soort dak heb ik? Zo herken je het | Spoed Dak Service`,
    metaDescription: `Zadeldak, schilddak, lessenaarsdak, mansardedak of plat dak? Zo herken je je dakvorm vanaf de straat, en waar zo'n dak het eerst gaat lekken.`,
    intro: `Als je een dakdekker belt, helpt het als je kunt zeggen wat voor dak je hebt. En de vorm van je dak zegt ook iets over waar het het eerst gaat lekken. Hieronder lees je hoe je de bekendste dakvormen vanaf de straat herkent, en waar je bij elke vorm op let.`,
    secties: [
      { kop: `Zadeldak`, tekst: [
        `Twee schuine dakvlakken die bovenin tegen elkaar komen in de nok, met aan de zijkanten een rechte, driehoekige muur. Dat is de vorm van de meeste rijtjeshuizen en van veel vrijstaande huizen. Een zadeldak lekt vaak bij de nok, bij de pannen langs de schuine zijkanten en bij de schoorsteen. Langs die zijkanten liggen gevelpannen en vaak een windveer, en die vangen veel wind. Lees <a href="/kennisbank/nokvorsten-los/">losse nokvorsten</a>, <a href="/kennisbank/gevelpannen-los/">losse gevelpannen</a> en <a href="/kennisbank/windveer-los-of-rot/">windveer los of rot</a>.`,
      ] },
      { kop: `Schilddak`, tekst: [
        `Vier schuine dakvlakken: ook aan de korte kanten loopt het dak schuin naar beneden, zodat er geen driehoekige muur is. Je ziet het vaak bij villa's en vrijstaande huizen. Waar twee vlakken naar buiten toe samenkomen, ligt een schuine rand met hoekvorsten, de hoekkeper. Daar en bij de nok lekt zo'n dak het vaakst. Lees <a href="/kennisbank/hoekkeper-lekt/">lekkage bij de hoekkeper</a>.`,
      ] },
      { kop: `Een dak met een hoek`, tekst: [
        `Heeft je huis een L-vorm, of staat er een aanbouw of schuur met een eigen schuin dak tegenaan, dan komen twee dakvlakken in een hoek naar binnen toe samen. Daar ligt een kilgoot, en in die kil blijft blad liggen. Een kil is een bekende plek voor een lek. Lees <a href="/kennisbank/kilgoot-lekt/">kilgoot lekt</a>.`,
      ] },
      { kop: `Lessenaarsdak`, tekst: [
        `Een dak met maar één schuin vlak, zonder nok in het midden. Je ziet het vaak op een aanbouw, een keuken of een schuur tegen het huis: de hoge kant ligt tegen de muur. Bovenaan, waar het dak tegen de muur komt, ligt een strook lood of loodvervanger, en daar zit een lek meestal. Lees <a href="/kennisbank/schuin-dak-aanbouw-lekt/">lekkend schuin dakje van je aanbouw</a>.`,
      ] },
      { kop: `Mansardedak`, tekst: [
        `Een dak met een knik: onderaan een steil deel dat bijna rechtop staat, daarboven een flauwer deel. Je ziet het vooral op huizen en villa's van rond 1900 tot de jaren '30. Zo'n dak lekt vaak bij de knik, rond een raam in het steile deel of in de goot onderaan. Lees <a href="/kennisbank/mansardedak-lekt/">mansardedak lekt</a>.`,
      ] },
      { kop: `Plat dak`, tekst: [
        `Een plat dak ligt bijna vlak, met een kleine helling naar de afvoer. Je vindt het op aanbouwen, garages, bergingen, bungalows en veel nieuwere huizen. Een plat dak lekt vaak bij de afvoer, bij de rand of waar het dak tegen een muur omhoog loopt. Lees <a href="/kennisbank/plat-dak-lekt-bij-afvoer/">plat dak lekt bij de afvoer</a> en <a href="/kennisbank/bungalow-dak-lekt/">het dak van je bungalow lekt</a>.`,
      ] },
      { kop: `Schuin en plat samen`, tekst: [
        `Veel huizen hebben aan de voorkant een schuin pannendak en aan de achterkant een platte aanbouw. Waar het schuine dak overgaat in het platte, of waar het platte dak tegen de achtergevel zit, komt bij een flinke bui veel water samen. Lees <a href="/kennisbank/lekkage-overgang-schuin-plat-dak/">lekkage waar je schuine dak overgaat in een plat dak</a>.`,
      ] },
      { kop: `Weet je het niet zeker?`, tekst: [
        `Maak vanaf de overkant van de straat een foto van je huis, en als het kan ook een van de zijkant of de achterkant. Stuur die via WhatsApp, dan zeg ik wat voor dak je hebt en waar ik bij een lek als eerste zou kijken. Wil je ook weten welke pannen er liggen, lees dan <a href="/kennisbank/welke-dakpan-heb-ik/">welke dakpan heb ik</a>. De namen van de onderdelen van je dak staan bij <a href="/kennisbank/daktermen-uitgelegd/">daktermen uitgelegd</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: daklekkage opsporen en repareren`, href: `/diensten/daklekkage/` },
    faq: [
      { v: `Wat is het verschil tussen een zadeldak en een schilddak?`, a: `Een zadeldak heeft twee schuine vlakken en aan de korte kanten een rechte, driehoekige muur. Een schilddak heeft vier schuine vlakken, dus ook aan de korte kanten loopt het dak naar beneden. Bij een schilddak liggen er daarom hoekvorsten op de schuine randen, en daar let ik bij een lek extra op.` },
      { v: `Lekt een plat dak sneller dan een schuin dak?`, a: `Niet vanzelf. Op een schuin dak loopt het water snel weg, op een plat dak blijft het langer liggen. Daarom telt bij een plat dak vooral of de afvoer vrij is en of de randen en naden dicht zijn. Een goed onderhouden plat dak blijft gewoon droog. Kijk na een bui vanuit een raam boven of er een plas blijft staan.` },
      { v: `Ik weet niet hoe mijn dak heet. Kun je het aan een foto zien?`, a: `Meestal wel. Met een foto van je huis vanaf de straat, en als het kan van de zijkant, zie ik welke vorm je dak heeft en waar ik bij een lek zou beginnen. Stuur hem via WhatsApp.` },
    ],
  },
  {
    slug: `dakgoot-lekt-aan-het-eind`,
    datum: `2026-11-20`,
    titel: `Lekt je dakgoot aan het eind?`,
    h1: `Dakgoot lekt aan het eind, bij het eindstuk: waarom juist daar, en wat eraan te doen is`,
    metaTitle: `Dakgoot lekt aan het eind (eindstuk) | Spoed Dak Service`,
    metaDescription: `Druppelt je dakgoot aan het uiteinde, op de hoek bij de zijgevel? Vaak laat het eindstuk los of blijft daar water staan. Zo zie je wat het is en wat helpt.`,
    intro: `Een hangende dakgoot houdt aan het eind op met een afsluitend stuk: het eindstuk, ook wel kopschot genoemd. Druppelt je goot precies daar, op de hoek van het huis bij de zijgevel, dan is dat een bekende plek. Hieronder lees je waarom een goot juist aan het eind gaat lekken, hoe je ziet wat het is en wat je zelf kunt doen.`,
    secties: [
      { kop: `Lekt het nu? Eerst dit`, tekst: [
        `Valt de druppel buiten, langs de gevel of op de stoep, dan is het meestal geen spoed. Zet er iets onder als het op een pad of terras valt, zodat het daar niet glad wordt. Ga niet met een ladder tegen de goot staan om het eindstuk vast te duwen, want daarmee breek je een kunststof goot of buig je een zinken goot. Komt het water binnen, bovenin de muur of in de hoek van een kamer, kijk dan op de <a href="/spoed/">spoedpagina</a> wat je meteen kunt doen.`,
      ] },
      { kop: `Wat is het eindstuk?`, tekst: [
        `Aan het uiteinde van de goot zit een dichte kop, zodat het water er niet uit loopt. Bij een kunststof goot is dat een los kapje dat met lijm of een rubber op de goot zit. Bij een zinken goot is het een stukje zink dat erin gesoldeerd is. Je ziet het eindstuk vanaf de straat op de hoek van het huis, aan de kant waar de goot ophoudt. Weet je niet wat voor goot je hebt, lees dan <a href="/kennisbank/welke-dakgoot-heb-ik/">welke dakgoot heb ik</a>.`,
      ] },
      { kop: `Waarom een goot juist aan het eind lekt`, tekst: [
        `De lijm of het rubber is op. Een kunststof goot zet in de zon uit en krimpt als het vriest. Na veel jaren laat de lijm van het eindstuk los of wordt het rubber hard, en dan druppelt het langs de rand van het kapje. Lees ook <a href="/kennisbank/kunststof-dakgoot-lekt/">kunststof dakgoot lekt</a>.`,
        `De soldeernaad is gescheurd. Bij een zinken goot zit het eindstuk vast met een soldeernaad. Door warmte en kou, en door ijs dat in de winter in de goot staat, kan die naad na jaren openscheuren. Zie <a href="/kennisbank/zinken-dakgoot-lekt/">zinken dakgoot lekt</a>.`,
        `Er blijft water staan bij het eind. Een goot hoort licht af te lopen naar de regenpijp. Hangt hij verkeerd om, of is er een beugel gezakt, dan loopt het water juist naar het eindstuk en blijft het daar staan. Het eindstuk staat dan steeds in het water, en zo'n naad houdt dat niet lang. Ook blad en mos spoelen naar dat eind en blijven daar liggen. Lees <a href="/kennisbank/dakgoot-hangt-door/">dakgoot hangt door</a>.`,
        `Het eindstuk is geraakt. Een ladder die tegen het uiteinde van de goot heeft gestaan, of een tak die er bij storm tegenaan sloeg, kan het kapje losduwen of de naad openbuigen.`,
      ] },
      { kop: `Zo zie je wat het is`, tekst: [
        `Kijk tijdens of vlak na een bui vanaf de straat naar het uiteinde van de goot. Druppelt het precies onder het kapje of de naad, dan zit het in het eindstuk zelf. Loopt het water over de rand, dan staat er te veel water bij het eind, en ligt het vaker aan het afschot of aan blad. Staat er na een droge dag nog water in de goot bij het eind, dan loopt hij verkeerd af. Zie je op de zijgevel onder het uiteinde een groene of donkere streep, dan lekt het daar al een tijd: lees <a href="/kennisbank/groene-strepen-gevel-onder-dakgoot/">groene strepen op de gevel onder de dakgoot</a>.`,
      ] },
      { kop: `Druppelt het ergens anders?`, tekst: [
        `Lekt de goot op de hoek waar twee stukken goot samenkomen, lees dan <a href="/kennisbank/dakgoot-lekt-in-de-hoek/">dakgoot lekt in de hoek</a>. Druppelt het waar de regenpijp begint, kijk dan bij <a href="/kennisbank/dakgoot-lekt-bij-regenpijp/">dakgoot lekt bij de regenpijp</a>. En loopt je goot door naar de buren, zodat er op de grens geen eindstuk maar een koppelstuk zit, lees dan <a href="/kennisbank/gedeelde-dakgoot-lekt/">gedeelde dakgoot lekt</a>.`,
      ] },
      { kop: `Ligt je goot in de dakrand?`, tekst: [
        `Bij een bakgoot, een goot die in de rand van het dak ligt, zit het eind ingebouwd in de hoek van het huis. Lekt die kop, dan zie je het niet buiten, maar binnen: een natte plek bovenin de hoek van de kamer bij de zijgevel. Wacht daar niet mee, want onder het zink zit hout. Lees <a href="/kennisbank/bakgoot-lekt/">bakgoot lekt</a>.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Eerst kijk ik of het aan het eindstuk zelf ligt of aan het water dat er blijft staan. Bij een kunststof goot zet ik een nieuw eindstuk op en maak ik het goed dicht. Bij een zinken goot soldeer ik de naad opnieuw. Loopt de goot verkeerd af, dan hang ik hem weer op afschot naar de regenpijp, anders gaat ook een nieuw eindstuk na een tijd weer lekken. Is de goot aan dat eind over een groter stuk dun of doorgeroest, dan vervang ik dat stuk. Zie <a href="/diensten/dakgoot-solderen/">dakgoot solderen</a> en <a href="/diensten/dakgoot-vervangen/">dakgoot repareren of vervangen</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Dat hangt af van wat er mis is en hoe goed ik bij het eind van de goot kan. Maak tijdens of vlak na een bui een foto van het uiteinde van de goot vanaf de straat, en stuur die via WhatsApp. Dan hoor je vooraf wat het kost. Welke foto's het meest helpen, lees je bij <a href="/kennisbank/foto-van-je-dak-maken/">foto's van je dak maken</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: dakgoot repareren of vervangen`, href: `/diensten/dakgoot-vervangen/` },
    faq: [
      { v: `Kan ik een los eindstuk zelf weer vastlijmen of kitten?`, a: `Bij een lage goot, zoals van een schuur of garage, waar je veilig met een trap bij kunt, kan een nieuw kapje met de juiste lijm soms even helpen. Doe het alleen als de goot leeg en droog is, want op een natte of vuile rand hecht het niet. Bij een goot op hoogte laat je het liever doen. En staat er water bij het eind omdat de goot verkeerd afloopt, dan lekt een nieuw kapje na een tijd ook weer. Lees ook het artikel over een lekkende dakgoot tijdelijk oplossen.` },
      { v: `Waarom staat er water in mijn goot bij het eindstuk?`, a: `Dan loopt de goot op die plek niet goed af naar de regenpijp. Vaak is er een beugel gezakt of verbogen, of is de goot ooit zo opgehangen dat het eind net iets lager hangt. Soms ligt er een laag blad en slib die het water tegenhoudt. Een beetje water vlak na een bui is niet erg, maar staat het er na een droge dag nog, dan hangt de goot niet goed. Stuur me een foto van de goot vanaf de straat, dan zeg ik wat ik zie.` },
      { v: `Lekt het eindstuk vooral in de winter?`, a: `Vaak merk je het dan eerder. Staat er water bij het eind en gaat het vriezen, dan zet het ijs uit en drukt het tegen het eindstuk en de naad. Bij dooi druppelt het dan op een plek die eerst droog bleef. Hangen er in de winter ijspegels aan het uiteinde van je goot, dan is dat vaak een teken dat daar water blijft staan.` },
    ],
  },
  {
    slug: `welke-dakbedekking-heb-ik`,
    datum: `2026-11-20`,
    titel: `Welke dakbedekking ligt er op je platte dak?`,
    h1: `Welke dakbedekking ligt er op je platte dak? Zo herken je bitumen, EPDM, grind en kunststof`,
    metaTitle: `Welke dakbedekking heeft je platte dak? | Spoed Dak Service`,
    metaDescription: `Bitumen, EPDM, grind of kunststof? Zo herken je de dakbedekking op je platte dak vanuit een raam, en waar zo'n dak meestal gaat lekken.`,
    intro: `Op het platte dak van een aanbouw, garage, berging of bungalow kan van alles liggen: bitumen, EPDM, grind, kunststof of een groen dak. Lekt het, of wil je weten wat er nodig is, dan helpt het om te weten wat er op je dak ligt. Vaak zie je dat al vanuit een raam boven, zonder het dak op te gaan. Hieronder lees je hoe je het herkent en waar zo'n dak meestal lekt.`,
    secties: [
      { kop: `Kijk eerst vanuit een raam`, tekst: [
        `Kijk vanuit een raam op de verdieping, of vanaf een plek waar je veilig staat, naar het dak. Let op de kleur, op de naden en op wat er bovenop ligt. Ga het dak niet op als het nat, glad of donker is, en ook niet als je niet weet of het je houdt. Een foto met de zoom van je telefoon is genoeg.`,
      ] },
      { kop: `Bitumen`, tekst: [
        `Bitumen ligt op veel oudere platte daken. Het ligt in banen die elkaar een stuk overlappen, zodat je om de zoveel tijd een naad ziet lopen. Vaak liggen er kleine steentjes of schilfers op, in grijs, zwart of groen, en het lijkt een beetje op asfalt. Op een schuur of tuinhuis ligt vaak een dunne versie, die mensen dakleer noemen. Bitumen lekt meestal bij een naad die loslaat, bij een scheur of blaas, langs de rand of rond de afvoer. Lees <a href="/kennisbank/dakleer-repareren/">dakleer repareren</a>.`,
      ] },
      { kop: `EPDM`, tekst: [
        `EPDM is zwart rubber dat in één groot vel over het dak ligt, zonder steentjes erop. Het is glad, een beetje rekbaar en heeft weinig of geen naden. Langs de rand zit het meestal tegen een aluminium daktrim. Een EPDM-dak lekt zelden midden in het vel, maar vaker langs de rand, in een hoek, tegen de muur of rond de afvoer. Lees <a href="/kennisbank/epdm-dak-lekt/">EPDM-dak lekt</a>.`,
      ] },
      { kop: `Grind`, tekst: [
        `Zie je alleen grind, dan ligt de echte dakbedekking eronder, meestal bitumen en soms EPDM. Het grind houdt die bedekking op zijn plek en beschermt hem tegen de zon. Bij een lek zie je dan niet waar het zit, en soms spoelt er grind in de afvoer. Lees <a href="/kennisbank/plat-dak-met-grind-lekt/">plat dak met grind lekt</a>.`,
      ] },
      { kop: `Kunststof banen`, tekst: [
        `Een lichtgrijze of witte, gladde bedekking met strakke naden is vaak een kunststof dakbaan. Die zie je vooral op nieuwere gebouwen. Ligt er zo'n bedekking op je dak, stuur dan eerst een foto. Dan zeg ik eerlijk of ik het herstel zelf kan doen, of dat je beter iemand belt die daarin gespecialiseerd is.`,
      ] },
      { kop: `Een groen dak`, tekst: [
        `Liggen er plantjes, zoals sedum, op je dak, dan zit de dakbedekking onder een laag aarde of matten. Lekt zo'n dak, dan moet eerst de plek onder het groen gevonden worden, en dat is lastiger dan bij een kaal dak. Stuur een foto, dan kijk ik wat er kan.`,
      ] },
      { kop: `Geen bedekking maar platen?`, tekst: [
        `Liggen er golfplaten of dakplaten op een schuur, carport of overkapping, dan is het geen dakbedekking in banen. Zo'n dak lekt vaker bij de schroeven en waar de platen over elkaar liggen. Lees <a href="/kennisbank/golfplaten-lekken/">golfplaten lekken</a>. Grijze golfplaten van voor 1994 kunnen asbest bevatten: laat die eerst onderzoeken, want daarin boor of zaag ik niet.`,
      ] },
      { kop: `Waar een plat dak meestal lekt`, tekst: [
        `Welke bedekking het ook is: een plat dak lekt het vaakst bij de afvoer, langs de rand, in de hoeken en waar het dak tegen een muur omhoog loopt. Blijft er na een bui water staan, dan zoekt dat water juist die plekken op. Lees <a href="/kennisbank/plat-dak-lekt-bij-afvoer/">plat dak lekt bij de afvoer</a> en <a href="/kennisbank/water-blijft-staan-op-plat-dak/">water blijft staan op je platte dak</a>.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ik kijk eerst binnen waar het water binnenkomt en daarna op het dak naar de bedekking, de naden, de rand en de afvoer. Zit het lek op één plek, dan is een gerichte reparatie vaak genoeg. Is de bedekking op veel plekken versleten, of is het hout eronder zacht, dan zeg ik eerlijk dat een nieuwe bedekking slimmer is. Zie <a href="/diensten/platte-daken/">plat dak repareren of vervangen</a>. Stuur een foto van het dak vanuit een raam en van de natte plek binnen via WhatsApp, dan hoor je vooraf wat het kost.`,
      ] },
    ],
    dienst: { label: `Bekijk: plat dak repareren of vervangen`, href: `/diensten/platte-daken/` },
    faq: [
      { v: `Hoe zie ik het verschil tussen bitumen en EPDM?`, a: `Kijk naar de naden en het oppervlak. Bitumen ligt in banen met om de zoveel tijd een overlap, en heeft vaak steentjes of schilfers bovenop. EPDM is glad zwart rubber, ligt meestal in één stuk en heeft bijna geen naden. Twijfel je, stuur dan een foto van een hoek of de rand van het dak.` },
      { v: `Er ligt grind op mijn dak. Moet dat eraf om de bedekking te zien?`, a: `Niet om te weten wat er ligt. Vaak zie je aan de rand of bij de afvoer een stukje van de bedekking onder het grind. Moet er een lek gezocht worden, dan schuif ik het grind op die plek opzij en leg ik het daarna terug. Haal het grind niet zelf weg, want het beschermt de bedekking tegen de zon.` },
      { v: `Ik weet niet wat er op mijn dak ligt. Kun je het aan een foto zien?`, a: `Meestal wel. Met een foto vanuit een raam boven, het liefst met de zoom van je telefoon, zie ik vaak al wat voor bedekking het is en waar ik bij een lek zou beginnen. Stuur hem via WhatsApp, samen met een foto van de natte plek binnen als het lekt.` },
    ],
  },
  {
    slug: `daklekkage-vve`,
    datum: `2026-11-21`,
    titel: `Lekt het dak van je appartementengebouw?`,
    h1: `Het dak van je appartementengebouw lekt: wat je zelf doet en hoe je het met de VvE regelt`,
    metaTitle: `Daklekkage bij een VvE: wie regelt het? | Spoed Dak Service`,
    metaDescription: `Lekt het in je appartement door het platte dak of de dakrand? Zo beperk je de schade, meld je het bij de VvE en wordt de reparatie geregeld, ook bij spoed.`,
    intro: `Woon je in een appartement en komt er water door het plafond, dan is het dak meestal niet alleen van jou. In een appartementengebouw is het dak in de regel van alle eigenaren samen, en regelt de Vereniging van Eigenaars (VvE) de reparatie. Dat maakt het soms lastig om snel iemand te laten komen. Hieronder lees je wat je meteen doet, hoe je het meldt en hoe het meestal verder gaat.`,
    secties: [
      { kop: `Lekt het nu? Eerst dit`, tekst: [
        `Zet een emmer onder de druppel, leg er een handdoek onder en haal spullen weg die nat kunnen worden. Druppelt het bij een lamp of stopcontact, zet dan in de meterkast de groep van die kamer uit. Bolt het plafond op, ga er dan niet onder staan. Ga niet zelf het dak op, ook niet als er in het trappenhuis een luik naar het dak zit. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Komt het wel van het dak?`, tekst: [
        `Woon je op de bovenste verdieping, dan komt het water vaak van het platte dak, de dakrand of een afvoer boven je. Woon je lager, dan kan het ook van een balkon, een leiding of de woning boven je komen. Druppelt het ook na een paar droge dagen, dan is een leiding waarschijnlijker dan het dak. Lees ook <a href="/kennisbank/lekkage-dakdekker-of-loodgieter/">dakdekker of loodgieter bij lekkage</a> en <a href="/kennisbank/dakterras-lekt/">balkon of dakterras lekt naar beneden</a>.`,
      ] },
      { kop: `Meld het meteen bij de VvE`, tekst: [
        `Meld het lek bij het bestuur of de beheerder van de VvE, en huur je, ook bij je verhuurder. Stuur foto's van de natte plek mee, met de datum, en zeg of het nog druppelt. Vraag de buren boven of naast je of het bij hen ook nat is, want dat helpt om de plek te vinden. Wat van iedereen samen is en wie over een reparatie beslist, staat in de splitsingsakte en het huishoudelijk reglement.`,
      ] },
      { kop: `Bij spoed niet wachten op de vergadering`, tekst: [
        `Een lek dat binnen schade geeft, kan niet wachten tot de volgende ledenvergadering. Vaak mag het bestuur of de beheerder een spoedreparatie meteen laten doen. Is er 's avonds of in het weekend niemand van de VvE te bereiken en blijft het binnen druppelen, dan mag je de schade in de regel eerst laten beperken, bijvoorbeeld door het lek tijdelijk te laten dichtmaken. Leg vast wat er is gedaan, bewaar de rekening en meld het daarna zo snel mogelijk bij de VvE. Wat een noodreparatie is, lees je in <a href="/kennisbank/noodreparatie-dak/">noodreparatie aan je dak</a>.`,
      ] },
      { kop: `Wie betaalt?`, tekst: [
        `Is het dak van alle eigenaren samen, dan betaalt de VvE de reparatie van het dak, meestal uit het reservefonds. De schade in je eigen woning, zoals aan een plafond of een vloer, loopt vaak via je eigen verzekering of via de opstalverzekering van de VvE. Hoe dat bij jullie zit, staat in de polis van de VvE en in de splitsingsakte. Lees ook <a href="/kennisbank/daklekkage-verzekering/">daklekkage en je verzekering</a>.`,
      ] },
      { kop: `Een klein gebouw zonder actief bestuur`, tekst: [
        `In een klein gebouw, bijvoorbeeld een pand met twee of drie woningen boven een winkel, is er vaak geen bestuur dat het regelt. Spreek dan met de andere eigenaren af wie de opdracht geeft en hoe jullie de rekening verdelen, voordat de reparatie begint, het liefst in een appje of mail. Gaat het om twee woningen boven elkaar, lees dan <a href="/kennisbank/dak-lekt-boven-en-benedenwoning/">een lekkend dak bij een boven- en benedenwoning</a>.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ik kom voor een lek in het dak van een klein appartementengebouw, in overleg met wie de opdracht geeft: het bestuur, de beheerder of de eigenaren samen. Eerst zorg ik dat het binnen droog blijft. Daarna zoek ik waar het water binnenkomt, bijvoorbeeld bij de afvoer, de dakrand, een naad in de dakbedekking of een pijp door het dak, en zeg ik eerlijk of een reparatie genoeg is. Je krijgt foto's van wat ik aantref en van wat ik doe, met een korte omschrijving die je aan de VvE en de verzekeraar kunt laten zien. Wie de opdracht geeft, hoort de prijs voordat ik begin. Zie <a href="/diensten/daklekkage/">daklekkage</a> en <a href="/diensten/platte-daken/">plat dak repareren</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: daklekkage & spoed`, href: `/diensten/daklekkage/` },
    faq: [
      { v: `Mag ik als bewoner zelf een dakdekker bellen?`, a: `Bij spoed wel, als het binnen druppelt en de VvE niet te bereiken is: dan mag je de schade in de regel eerst laten beperken. Voor de nette reparatie geeft meestal het bestuur of de beheerder de opdracht. Meld het daarom ook bij de VvE, en spreek af wie de rekening krijgt voordat er meer gebeurt dan het lek dichtmaken.` },
      { v: `Ik woon niet bovenin, maar het lekt toch bij regen. Kan het van het dak komen?`, a: `Soms wel. Water van een plat dak kan langs een leiding, een schacht of de binnenkant van de gevel naar beneden lopen en een verdieping lager binnenkomen. Vaker komt het dan van een balkon, een leiding of de woning boven je. Vraag de bewoners boven je of het bij hen ook nat is, en meld het bij de VvE.` },
      { v: `Kan de VvE het dak laten nakijken voordat het lekt?`, a: `Ja. Laat het platte dak, de afvoeren en de dakranden bijvoorbeeld nakijken als het blad gevallen is. Een afvoer die vol blad zit, is op een plat dak een van de bekendste oorzaken van een lek. Stuur gerust een foto van het dak die je maakt zonder het dak op te gaan, bijvoorbeeld vanuit een raam hoger in de buurt, dan zeg ik wat ik zie.` },
      // 07-12-2026 ronde 5: vraag over een lekkend dakterras of balkon in een appartementengebouw ('lekkage dakterras vve' 75 vertoningen op plek 72; artikel 247 vertoningen op plek 72, 1 klik). Geen bedrag.
      { v: `Het dakterras of balkon boven mij lekt naar mijn woning. Wie regelt dat in een VvE?`, a: `Dat hangt af van wat er in de splitsingsakte staat. Vaak gebruikt de bewoner boven het terras of balkon, maar is de dakbedekking eronder van alle eigenaren samen, en dan regelt de VvE de reparatie. Meld het daarom bij het bestuur of de beheerder en bij je bovenburen, met foto's van de natte plek en de datum. Vang het water intussen op, en zet bij een lamp of stopcontact de groep van die kamer uit. Ik kijk waar het water binnenkomt, bijvoorbeeld bij de afvoer, bij de deur naar het terras of langs de rand, en maak foto's die je aan de VvE kunt laten zien. Wie de opdracht geeft, hoort de prijs voordat ik begin. Meer lees je in de uitleg over een lekkend balkon of dakterras in de kennisbank.` },
    ],
  },
  {
    slug: `dakdekker-komt-niet-opdagen`,
    datum: `2026-11-21`,
    titel: `Je dakdekker komt niet of maakt het niet af?`,
    h1: `Je dakdekker komt niet opdagen of maakt het werk niet af: wat doe je nu?`,
    metaTitle: `Dakdekker komt niet opdagen: wat nu? | Spoed Dak Service`,
    metaDescription: `Komt je dakdekker niet, reageert hij niet meer of ligt je dak half open? Zo houd je het binnen droog, leg je het vast en laat je het werk zo nodig afmaken.`,
    intro: `Je had een afspraak, maar de dakdekker komt niet. Of hij is begonnen en daarna niet meer teruggekomen, en nu ligt er een stuk dak open. Dat is vervelend, zeker als het binnen nat wordt. Hieronder lees je wat je eerst doet, hoe je het netjes vastlegt en wanneer je iemand anders het werk kunt laten afmaken.`,
    secties: [
      { kop: `Lekt het nu, of ligt je dak open?`, tekst: [
        `Zet een emmer onder de druppel, haal spullen weg en zet in de meterkast de groep van die kamer uit als het bij een lamp of stopcontact nat wordt. Ga niet zelf het dak op en trek niet aan een zeil of folie dat er nog ligt. Maak foto's van hoe het dak er nu bij ligt, vanaf de straat, en van de natte plek binnen, met de datum erbij. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Stuur een bericht en leg het vast`, tekst: [
        `Bel of app de dakdekker nog een keer, en zet het daarna ook in een mail of brief: wat jullie hadden afgesproken, wat er al is gedaan, wat er nog moet en dat je wilt weten wanneer hij komt. Noem een datum waarop je antwoord wilt. Bewaar de offerte, de appjes, de foto's en de betaalbewijzen. Dan heb je later zwart op wit wat er is gebeurd.`,
      ] },
      { kop: `Heb je al iets betaald?`, tekst: [
        `Zet dat dan in hetzelfde bericht, met het bedrag en de datum, en vraag wanneer het werk wordt afgemaakt. Reageert hij helemaal niet meer, zoek het bedrijf dan op in het Handelsregister van de KvK om te zien of het nog bestaat. Weet je niet hoe je verder moet, dan kun je gratis advies vragen bij het Juridisch Loket. Betaal niet nog een keer vooruit aan iemand die al eens niet kwam.`,
      ] },
      { kop: `Mag een ander het afmaken?`, tekst: [
        `Meestal wel, maar spreek het eerst helder af. Schrijf je eerste dakdekker dat je het werk door iemand anders laat afmaken als hij niet vóór de datum in je bericht komt. Dan weet hij waar hij aan toe is, en voorkom je later gedoe over wie wat heeft gedaan. Lekt het in de tussentijd, dan hoef je daar niet op te wachten: een lek laten dichtmaken of een open stuk laten afdekken om erger te voorkomen, mag in de regel meteen. Bewaar daar de rekening van.`,
      ] },
      { kop: `Waar het bij half werk meestal misgaat`, tekst: [
        `Pannen die er los op liggen en niet goed in de rij haken. Een strook lood of loodvervanger die nog niet is vastgezet. Een nieuwe goot zonder eindstuk, of een goot die niet naar de regenpijp afloopt. Een plat dak waar de nieuwe bedekking nog niet tegen de rand of de muur is afgewerkt. Juist op zulke plekken komt het water bij de eerste flinke bui binnen. Kijk vanaf de straat of de tuin, niet vanaf een ladder.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Stuur me foto's van je dak vanaf de straat en van de natte plek, en zeg erbij wat er met je vorige dakdekker was afgesproken. Lekt het, dan zorg ik eerst dat het binnen droog blijft. Daarna kijk ik wat er ligt en zeg ik eerlijk wat er nog moet gebeuren om het af te maken, en wat dat kost, voordat ik begin. Ik maak foto's van wat ik aantref en van wat ik doe, zodat je die kunt bewaren. Wat er met de afspraak en de rekening van je vorige dakdekker gebeurt, regel je met hem zelf. Zie <a href="/diensten/dakreparatie/">dakreparatie</a> en <a href="/diensten/daklekkage/">daklekkage</a>.`,
      ] },
      { kop: `Zo voorkom je het de volgende keer`, tekst: [
        `Spreek vooraf af wanneer het werk begint en wanneer het klaar is, en zet dat in de offerte of een appje. Kijk of het bedrijf in het Handelsregister staat en vraag of het verzekerd is. Lees ook <a href="/kennisbank/hoe-herken-je-een-betrouwbare-dakdekker/">hoe herken je een betrouwbare dakdekker</a>, <a href="/kennisbank/keurmerk-dakdekker/">wat een keurmerk zegt</a> en <a href="/kennisbank/dakdekker-komt-wat-regel-je/">wat je regelt als de dakdekker komt</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: spoed dakreparatie (pannen, lood en nok)`, href: `/diensten/dakreparatie/` },
    faq: [
      { v: `Hoe lang wacht ik voordat ik een andere dakdekker bel?`, a: `Dat hangt af van je dak. Lekt het of ligt er een stuk open, dan wacht je niet: laat het eerst dichtmaken of afdekken. Is het binnen droog, geef de eerste dakdekker dan in je bericht een duidelijke datum, bijvoorbeeld over een week of twee. Komt hij dan nog niet, dan weet hij dat je het door een ander laat afmaken.` },
      { v: `Kun jij werk afmaken waar een ander aan begonnen is?`, a: `Vaak wel. Ik kijk eerst wat er ligt en wat er al gedaan is, en zeg eerlijk wat er nog moet. Soms moet een deel opnieuw, bijvoorbeeld als pannen niet goed in de rij liggen of de goot verkeerd afloopt. Je hoort vooraf wat het kost.` },
      { v: `Er ligt nog materiaal van de vorige dakdekker bij mijn huis. Mag dat gebruikt worden?`, a: `Vraag hem eerst of het materiaal van jou is of van hem, en zet zijn antwoord op papier of in een appje. Is het van jou en past het bij je dak, dan kan ik het vaak gewoon gebruiken. Zeg het erbij als je foto's stuurt.` },
    ],
  },
  {
    slug: `welke-golfplaten-heb-ik`,
    datum: `2026-11-21`,
    titel: `Welke golfplaten of dakplaten liggen er op je schuur?`,
    h1: `Welke golfplaten of dakplaten liggen er op je schuur, carport of aanbouw? Zo herken je ze`,
    metaTitle: `Welke golfplaten heb ik? Zo herken je ze | Spoed Dak Service`,
    metaDescription: `Grijze golfplaten, bitumen, lichtplaten of staal? Zo zie je wat er op je schuur, carport of aanbouw ligt, waar het meestal lekt en wanneer je eerst laat testen.`,
    intro: `Op schuren, carports, bergingen en aanbouwen liggen vaak geen pannen, maar platen. Van onderen lijken ze op elkaar, maar ze zijn van heel verschillend materiaal. Dat maakt uit als het lekt: elke soort lekt op zijn eigen plekken, en bij oude grijze platen moet je eerst weten of er asbest in zit voordat iemand eraan werkt. Hieronder lees je hoe je de soorten herkent, vanaf de grond of van binnen.`,
    secties: [
      { kop: `Ga niet op de platen staan`, tekst: [
        `Golfplaten, lichtplaten en de meeste dakplaten zijn niet gemaakt om op te lopen. Een oude plaat kan onder je voeten breken, en dan val je erdoorheen. Kijk dus van onderen, vanuit de schuur of carport, of vanaf de grond met de zoom van je telefoon. Lekt het nu, zet dan een bak onder de druppel en haal spullen weg die nat kunnen worden.`,
      ] },
      { kop: `Grijze golfplaten`, tekst: [
        `Grijs, stug en met een ruw oppervlak, vaak met mos of korstmos erop. Dat zijn golfplaten van vezelcement. Platen van voor 1994 kunnen asbest bevatten. Boor, zaag of schuur er dan niet in, spuit ze niet schoon met een hogedrukreiniger en breek ze niet. Laat eerst onderzoeken of er asbest in zit. Hoe dat in jouw plaats gaat, kun je navragen bij je gemeente. Lekken doen deze platen meestal bij een schroef, bij een scheur of bij de overlap met de plaat ernaast.`,
      ] },
      { kop: `Bitumen golfplaten`, tekst: [
        `Lichter en buigzamer dan vezelcement, vaak zwart, rood, groen of bruin. Je ziet ze veel op tuinhuisjes en bergingen. Ze zitten vast met spijkers of schroeven met een kapje. Na jaren in de zon worden ze bros en dof, en dan scheuren ze rond de spijkers of zakken ze door tussen de balken. Daar blijft water staan, en bij de overlap loopt het naar binnen.`,
      ] },
      { kop: `Doorzichtige lichtplaten`, tekst: [
        `Kunststof platen die licht doorlaten, los of tussen de andere platen in. Door de zon worden ze na veel jaren geel en bros. Dan scheuren ze rond de schroeven, of breken ze bij hagel of een tak. Ook de overlap met een plaat van een ander soort sluit niet altijd goed, omdat het profiel net iets anders is.`,
      ] },
      { kop: `Stalen dakplaten`, tekst: [
        `Dunne stalen platen met een gekleurde laklaag, vaak antraciet of grijs, met rechte ribbels of in de vorm van pannen. Ze zitten vast met schroeven met een rubber ring. Wordt die ring hard of zit een schroef los, dan loopt het water langs de schroef naar binnen. Waar de laklaag beschadigd is, kan de plaat gaan roesten. Druppelt het in een schuur zonder isolatie op koude ochtenden onder zo'n plaat, ook als het niet heeft geregend, dan is het vaak condens tegen de koude plaat en geen lek.`,
      ] },
      { kop: `Geïsoleerde dakpanelen`, tekst: [
        `Platen van een paar centimeter dik, met isolatie tussen twee stalen lagen. Je ziet ze op aanbouwen, garages en bedrijfshallen. Van binnen zie je dan een gladde, vaak witte onderkant. Lekken doen ze meestal bij de naden tussen twee panelen, bij de schroeven en waar het paneel tegen de muur of de goot aansluit.`,
      ] },
      { kop: `Waar het bij alle platen vaak lekt`, tekst: [
        `Bij de muur: waar het dak van de schuur of aanbouw tegen het huis komt, hoort een strook lood, loodvervanger of een profiel. Zit die los, dan loopt het water erachter. Bij de bovenkant en de randen: waar de platen ophouden, hoort een afdekking of nokstuk. En bij de goot: hangt die te laag of zit hij vol, dan loopt het water over de onderkant van de platen naar binnen. Meer over de plekken waar zo'n dak lekt, lees je in <a href="/kennisbank/golfplaten-lekken/">golfplaten lekken</a>.`,
      ] },
      { kop: `Wat ik doe`, tekst: [
        `Golfplaten, lichtplaten en dakplaten die bros, gescheurd of lek zijn, vervang ik door nieuwe platen die passen, met genoeg overlap en nieuwe schroeven met ringen, en ik kijk of de balken eronder nog stevig zijn. Zit het in de strook tegen de muur of in de goot, dan maak ik die. Aan platen met asbest werk ik niet: die moeten eerst volgens de regels worden weggehaald. Stuur een foto van buiten en van binnen via WhatsApp, dan hoor je vooraf wat het kost.`,
      ] },
    ],
    dienst: { label: `Bekijk: platte daken repareren`, href: `/diensten/platte-daken/` },
    faq: [
      { v: `Kan ik op golfplaten lopen om te kijken waar het lekt?`, a: `Nee, liever niet. Golfplaten en lichtplaten kunnen je gewicht niet dragen, zeker oude platen niet, en je zakt er zo doorheen. Kijk tijdens of na een bui van binnen waar het druppelt, en maak vanaf de grond een foto van het dak. Die foto's zijn voor mij genoeg om te zien waar ik moet beginnen.` },
      { v: `Hoe weet ik of er asbest in mijn golfplaten zit?`, a: `Aan de buitenkant zie je dat niet zeker. Grijze golfplaten van voor 1994 kunnen asbest bevatten, en dat laat je onderzoeken. Hoe dat in jouw plaats gaat, kun je navragen bij je gemeente. Tot je het weet: niet boren, zagen, breken of schoonspuiten. Zit er asbest in, dan moeten de platen volgens de regels worden weggehaald, en daar werk ik niet aan.` },
      { v: `Kan ik één kapotte plaat laten vervangen, of moet alles eraf?`, a: `Vaak kan één plaat apart, als er een nieuwe te krijgen is die in profiel en maat past op de platen ernaast. Zijn de andere platen ook bros, verkleurd of gescheurd, dan zeg ik eerlijk of het slimmer is om alles in één keer te doen. Stuur een foto van buiten en van binnen, dan hoor je vooraf wat het kost.` },
      { v: `Het druppelt in mijn schuur op koude ochtenden, terwijl het droog is. Lekt het dak?`, a: `Meestal niet. Onder een stalen plaat zonder isolatie slaat vocht uit de lucht neer tegen de koude plaat, en dat druppelt naar beneden. Je ziet dan druppels over een groot stuk van de plaat, niet op één plek. Wordt het alleen nat tijdens of na regen, en altijd op dezelfde plek, dan is het eerder een lek bij een schroef, een overlap of de muur.` },
    ],
  },
  {
    slug: `daklek-bij-je-ouders`,
    datum: `2026-11-21`,
    titel: `Daklek bij je ouders of een oudere buur?`,
    h1: `Lekt het dak bij je ouders of een oudere buur? Zo regel je het, ook als je verder weg woont`,
    metaTitle: `Daklek bij je ouders? Zo regel je het | Spoed Dak Service`,
    metaDescription: `Lekt het bij je vader, moeder of een oudere buur en woon je verder weg? Wat zij meteen veilig doen, hoe je het op afstand regelt en waar je op let.`,
    intro: `Vaak hoor je het via de telefoon: bij je vader of moeder druppelt het uit het plafond, of de buurvrouw ziet een pan op de stoep liggen. Woon je zelf niet om de hoek, dan wil je het toch goed regelen. Hieronder lees je wat je ouders meteen veilig kunnen doen, wat je zelf op afstand regelt en waar je op let als er iemand aanbelt die zegt dat het dak kapot is.`,
    secties: [
      { kop: `Eerst veilig, zonder trap of ladder`, tekst: [
        `Vraag of ze een emmer of bak onder de druppel zetten, met een handdoek erin zodat het niet spat, en spullen weghalen die nat kunnen worden. Druppelt het bij een lamp of stopcontact, laat dan in de meterkast de groep van die kamer uitzetten, of de hoofdschakelaar als niemand weet welke groep het is, zonder iets aan te raken wat nat is. Laat ze niet de ladder of het dak op gaan, en ook niet via een steile vlizotrap naar zolder als dat niet makkelijk gaat. Bolt het plafond op, dan niet eronder staan. Wat er verder meteen kan, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Laat foto's maken`, tekst: [
        `Een paar foto's zeggen meer dan een lang verhaal aan de telefoon. Vraag je vader of moeder om een foto van de natte plek en van het plafond eromheen. Lukt dat niet, vraag dan een buur om vanaf de straat een foto van het dak te maken, of kijk samen mee via een videogesprek. Welke foto's een dakdekker het meest helpen, lees je in <a href="/kennisbank/foto-van-je-dak-maken/">foto's van je dak maken</a>.`,
      ] },
      { kop: `Bel of app zelf de dakdekker`, tekst: [
        `Je kunt de dakdekker gewoon zelf bellen of appen, ook als je in een andere plaats woont. Geef het adres, de foto's, wie er thuis is en het telefoonnummer van je ouders, en zeg dat jij het aanspreekpunt bent. Spreek de prijs vooraf af, het liefst in een appje, zodat je hem zwart op wit hebt. Spreek ook af wie de rekening krijgt: jij of je ouders.`,
      ] },
      { kop: `Moet er iemand thuis zijn?`, tekst: [
        `Voor een losse pan of nokvorst niet altijd. Kan ik er van buiten bij, bijvoorbeeld vanaf de stoep of via een open tuinpad, en is de prijs vooraf afgesproken, dan kan ik die ook maken als er niemand thuis is. Moet ik op zolder kijken waar het water binnenkomt, dan is het fijn als er iemand is die de deur opendoet en het luik kan wijzen. Dat mag ook een buur of een familielid zijn. Je ouders hoeven niet mee naar zolder.`,
      ] },
      { kop: `Na afloop`, tekst: [
        `Vraag om foto's van wat er is gedaan, zodat jij ook ziet dat het in orde is. Als je wilt, stuur ik je na afloop een foto van wat ik heb gedaan. Laat je ouders bij de eerstvolgende flinke bui even kijken of het binnen droog blijft.`,
      ] },
      { kop: `Let op mensen die aanbellen`, tekst: [
        `Belt er iemand aan die zegt dat het dak kapot is en dat het vandaag nog moet, laat je ouders dan niets afspreken aan de deur en niets contant betalen. Laat ze zeggen dat jij het regelt, en vraag om een naam en een telefoonnummer. Een betrouwbare dakdekker vindt het geen probleem als je eerst zelf een foto bekijkt of iemand anders laat kijken. Lees ook <a href="/kennisbank/dakdekker-aan-de-deur/">dakdekker aan de deur</a>.`,
      ] },
      { kop: `Huur, een VvE of de verzekering`, tekst: [
        `Huren je ouders hun huis, meld het lek dan eerst bij de verhuurder of de woningcorporatie, want die regelt de reparatie meestal zelf. Wonen ze in een appartement, dan is het dak vaak van de VvE, zie <a href="/kennisbank/daklekkage-vve/">daklekkage bij een VvE</a>. Is het huis van hen, kijk dan samen in hun polis of de schade binnen onder de verzekering valt, en bewaar de foto's en de rekening. Zie <a href="/kennisbank/daklekkage-verzekering/">daklekkage en je verzekering</a>.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Bel of app me met het adres en de foto's, en zeg dat het om het huis van je ouders gaat. Lekt het, dan zorg ik eerst dat het binnen droog blijft, daarna volgt de nette reparatie. Je hoort vooraf wat het kost, en je krijgt mij zelf aan de lijn, ook als je ouders bellen. Zie <a href="/diensten/daklekkage/">daklekkage</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: daklekkage opsporen en repareren`, href: `/diensten/daklekkage/` },
    faq: [
      { v: `Mijn vader wil zelf even de ladder op om te kijken. Wat zeg ik?`, a: `Vraag hem het niet te doen. Een nat dak en een ladder tegen de goot zijn voor iedereen gevaarlijk, en van boven ziet hij vaak minder dan je denkt. Een foto vanaf de straat met de zoom van een telefoon is genoeg om te zien of er een pan scheef ligt. Die kan ook een buur maken.` },
      { v: `Kun je de prijs en de foto's naar mij sturen in plaats van naar mijn moeder?`, a: `Ja. Zeg dat als je belt of appt, en geef het adres en het nummer van je moeder erbij, zodat ik weet wie er thuis is. Dan spreek ik de prijs met jou af en stuur ik jou de foto's van wat ik aantref en wat ik heb gedaan.` },
      { v: `Er belde iemand bij mijn moeder aan die zegt dat haar dak met spoed moet worden gemaakt. Wat nu?`, a: `Laat haar niets afspreken en niets betalen aan de deur. Vraag om een naam en een telefoonnummer en zeg dat jij het regelt. Laat daarna iemand anders kijken, of stuur mij een foto van het dak vanaf de straat. Dan zeg ik eerlijk of er iets aan de hand is.` },
    ],
  },
  {
    slug: `hoe-oud-is-mijn-dak`,
    datum: `2026-11-21`,
    titel: `Hoe oud is mijn dak?`,
    h1: `Hoe oud is mijn dak? Zo kom je erachter, ook zonder papieren`,
    metaTitle: `Hoe oud is mijn dak? Zo zoek je het uit | Spoed Dak Service`,
    metaDescription: `Het bouwjaar van je huis zegt niet alles over je dak. Zo zoek je uit hoe oud het is, met de papieren, de buren, de folie op zolder en de nok, en wat dat zegt.`,
    intro: `Het bouwjaar van je huis is makkelijk te vinden, maar je dak kan jonger zijn. Misschien heeft een vorige eigenaar het vernieuwd, of zijn alleen de pannen aan één kant vervangen. Wil je weten hoe oud je dak echt is, bijvoorbeeld omdat je een huis koopt, zonnepanelen wilt of het dak vaker lekt, dan kom je een eind met wat papieren en een blik op zolder. Hieronder lees je hoe.`,
    secties: [
      { kop: `Begin bij het bouwjaar van je huis`, tekst: [
        `Het bouwjaar van je woning vind je in het WOZ-waardeloket en in de BAG Viewer van het Kadaster. Vul je adres in, en je ziet in welk jaar het huis is gebouwd. Ligt het eerste dak er nog op, dan is dat ook de leeftijd van je dak. Maar of dat zo is, zie je daar niet: een dak kan in de tussentijd vernieuwd zijn, helemaal of maar aan één kant.`,
      ] },
      { kop: `Vraag het na en zoek in de papieren`, tekst: [
        `Heb je het huis gekocht, kijk dan in de papieren van de aankoop, zoals een bouwkundig rapport, en vraag de vorige eigenaar of het dak ooit is vernieuwd. Een oude rekening van een dakdekker zegt meer dan het bouwjaar. Bij de gemeente kun je het bouwdossier van je huis inzien, maar voor pannen vervangen in dezelfde soort en kleur is meestal geen vergunning nodig, dus daar staat het vaak niet in. Woon je in een rij, vraag dan ook de buren: een rij huizen is vaak in één keer gebouwd, en soms ook samen vernieuwd.`,
      ] },
      { kop: `Kijk op zolder`, tekst: [
        `Zie je op zolder de onderkant van de pannen en de panlatten, dan ligt er niets onder de pannen. Dat zie je vooral bij oudere daken. Ligt er wel folie, of zie je dakplaten, dan zegt dat iets over hoe het dak is gemaakt: zulke daken zijn meestal jonger, of het dak is al eens vernieuwd. Op gebakken pannen staat aan de achterkant soms een stempel of de naam van de fabriek, en een enkele keer een jaartal. Kijk alleen als je veilig op zolder kunt komen, en ga niet op het plafond tussen de balken staan.`,
      ] },
      { kop: `Kijk naar de nok en de pannen`, tekst: [
        `Liggen de nokvorsten in specie, dan is het vaak een ouder dak. Op nieuwere daken ligt de nok meestal droog, met een strook eronder en een klem bij elke vorst. Kijk ook naar de pannen zelf. Betonpannen worden na veel jaren ruw en laten zand los, dat je terugvindt in de goot. Oude gebakken pannen nemen meer water op, en dan zie je mos en na een vorstnacht soms schilfers. Zijn de pannen aan de ene kant van het dak duidelijk anders dan aan de andere kant, dan is die kant waarschijnlijk al eens vernieuwd. Lees ook <a href="/kennisbank/welke-dakpan-heb-ik/">welke dakpan heb ik?</a> en <a href="/kennisbank/poreuze-dakpannen/">poreuze dakpannen</a>.`,
      ] },
      { kop: `Wat zegt de leeftijd?`, tekst: [
        `Minder dan je denkt. Een oud dak dat goed is onderhouden, kan nog jaren mee, en een jonger dak kan lekken bij de nok of het lood. Kijk daarom vooral welk deel aandacht nodig heeft, zie <a href="/kennisbank/hoe-lang-gaat-een-dak-mee/">hoe lang gaat een dak mee?</a> Weet je ongeveer uit welke tijd je dak komt, dan helpt de uitleg per bouwperiode: <a href="/kennisbank/jaren-30-huis-dak-lekt/">jaren 30</a>, <a href="/kennisbank/dak-jaren-50-huis-lekt/">jaren 50</a>, <a href="/kennisbank/dak-jaren-70-rijtjeshuis/">jaren 70</a> en <a href="/kennisbank/dak-jaren-90-huis-lekt/">jaren 90</a>.`,
      ] },
      { kop: `Wanneer het handig is om het te weten`, tekst: [
        `Koop je een huis, komen er zonnepanelen op je dak of ga je de zolder verbouwen, dan wil je weten of het dak nog jaren mee kan voordat er iets op of tegenaan komt. Lees <a href="/kennisbank/dak-keuren-bij-huis-kopen/">dak keuren bij een huis kopen</a>, <a href="/kennisbank/dak-nakijken-voor-zonnepanelen/">dak nakijken voor zonnepanelen</a> en <a href="/kennisbank/dak-nakijken-voor-zolder-verbouwen/">dak nakijken voor je de zolder verbouwt</a>. Ook bij schade kijkt je verzekeraar naar onderhoud, zie <a href="/kennisbank/daklekkage-verzekering/">daklekkage en je verzekering</a>.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Weet je het niet zeker, dan kijk ik het na met de <a href="/dak-apk/">Dak-APK</a>: ik loop je hele dak na en je krijgt een rapport met foto's. Dan zie je zelf hoe het ervoor staat en wat eerst moet. Stuur gerust eerst een foto van je dak vanaf de straat via WhatsApp, dan zeg ik eerlijk wat ik zie.`,
      ] },
    ],
    dienst: { label: `Bekijk: de Dak-APK, je hele dak nagekeken`, href: `/dak-apk/` },
    faq: [
      { v: `Staat het bouwjaar van mijn dak ergens geregistreerd?`, a: `Nee, alleen het bouwjaar van je huis. Dat vind je in het WOZ-waardeloket of de BAG Viewer. Of het dak daarna is vernieuwd, staat daar niet bij. Daarvoor vraag je de vorige eigenaar, kijk je in de papieren van de aankoop of laat je het dak nakijken.` },
      { v: `Mijn huis is oud, maar het dak ziet er nieuw uit. Hoe kan dat?`, a: `Dan is het dak waarschijnlijk al eens vernieuwd, of zijn er nieuwe pannen op gelegd. Kijk op zolder of er folie of dakplaten onder de pannen liggen en of de nok droog ligt met klemmen. Dat wijst op later werk. Vraag het ook na bij de vorige eigenaar of de buren.` },
      { v: `Moet een oud dak vervangen worden?`, a: `Niet alleen omdat het oud is. Een dak dat al lang ligt en goed is onderhouden, kan nog jaren mee. Moet er elk jaar op meer plekken iets gebeuren, of zijn veel pannen poreus of gescheurd, dan is vernieuwen vaak slimmer. Ik zeg eerlijk wat ik zie.` },
    ],
  },
  {
    slug: `sneldekpannen-vervangen`,
    datum: `2026-11-21`,
    titel: `Sneldekpannen vervangen of repareren?`,
    h1: `Sneldekpannen op je dak: een pan vervangen, repareren of het hele dakvlak?`,
    // 07-12-2026 ronde 3: titel in de woorden van wie de klus wil laten doen ('sneldekpannen laten vervangen' 108 vertoningen op plek 39,5, samen vijf varianten met 448 vertoningen en 0 kliks; titel sinds 21-11 niet aangepast). Kop, omschrijving en tekst blijven.
    metaTitle: `Sneldekpannen laten vervangen of repareren | Spoed Dak Service`,
    metaDescription: `Grote, vlakke pannen op een huis uit de jaren 60 of 70? Zo herken je sneldekpannen, waar ze lekken en wanneer één pan vervangen nog genoeg is.`,
    intro: `Op veel huizen die na de oorlog zijn gebouwd, liggen sneldekpannen: grote, vrij vlakke pannen, vaak van beton. Is er een kapot of lekt het, dan wil je weten of er nog een pan te krijgen is die past, en of het bij één pan blijft. Hieronder lees je hoe je sneldekpannen herkent, waar zo'n dak meestal lekt, en wanneer het slimmer is om een dakvlak in één keer te vernieuwen.`,
    secties: [
      { kop: `Zo herken je sneldekpannen`, tekst: [
        `Een sneldekpan is groter dan de meeste andere pannen en vrij vlak, met een golf aan de zijkant. Er gaan er minder van op een vierkante meter, en daarom ging het dekken van een dak er snel mee. Daar komt de naam vandaan.`,
        `Ze bestaan van beton en van gebakken klei. Een betonpan is dik en zwaar, en aan de achterkant grijs en ruw. Kun je op zolder bij de pannen, kijk dan naar de achterkant: daar staat soms een naam of nummer van de fabriek. Twijfel je wat er op je dak ligt, lees dan <a href="/kennisbank/welke-dakpan-heb-ik/">welke dakpan heb ik?</a>`,
      ] },
      { kop: `Waar een dak met sneldekpannen meestal lekt`, tekst: [
        `Bij een pan die is gaan schuiven. Een sneldekpan hangt met nokjes aan de achterkant over de panlat. Breekt zo'n nokje, of is de lat eronder zacht geworden, dan zakt de pan een stukje en waait de regen bij harde wind door de kier erboven. Zie <a href="/kennisbank/dakpannen-zakken-af/">dakpannen zakken af</a>.`,
        `Bij de randen van het dak. Een grote pan biedt de wind veel houvast. Op oudere daken liggen de pannen langs de zijkant, de onderste rij en de rij onder de nok lang niet altijd vast met een haak. Lees <a href="/kennisbank/dakpannen-vastzetten-tegen-storm/">dakpannen vastzetten tegen storm</a>.`,
        `Bij de nok. Op daken van die leeftijd liggen de nokvorsten vaak nog in specie, en die brokkelt na veel jaren af. Zie <a href="/kennisbank/nokvorsten-los/">losse nokvorsten</a>.`,
        `Bij een versleten toplaag. Bij betonnen sneldekpannen zit de kleur in een laagje aan de bovenkant. Na veel jaren slijt dat, de pan wordt ruw, er groeit sneller mos op en je vindt zand in je goot. Dat is op zich nog geen lek, maar zo'n pan neemt wel meer water op. Lees <a href="/kennisbank/zand-in-dakgoot/">zand in je dakgoot</a> en <a href="/kennisbank/poreuze-dakpannen/">poreuze dakpannen</a>.`,
      ] },
      { kop: `Is er nog een pan te krijgen die past?`, tekst: [
        `Een nieuwe pan moet in maat en profiel aansluiten op de pannen eromheen. Een pan die net iets anders is, ligt niet goed in de sluiting, en dan waait de regen eronder. Van oudere modellen wordt niet elke pan meer gemaakt. Dan zoek ik een pan van een andere fabriek met dezelfde maat en vorm, of een gebruikte pan van hetzelfde type. Lukt dat niet, dan kan ik een pan van een plek die je vanaf de straat niet ziet naar voren halen, en op die plek een pan leggen die er iets anders uitziet.`,
        `Liggen er op zolder of in de schuur nog losse pannen van de bouw? Gooi ze niet weg: zo'n pan past vaak beter dan een nieuwe.`,
      ] },
      { kop: `Eén pan, of het hele dakvlak?`, tekst: [
        `Is er één pan gebroken of verschoven, dan is vervangen of terugleggen vaak een kleine klus. Zijn er op één dakvlak veel pannen gebarsten of ruw, schuiven ze steeds opnieuw of zijn de latten eronder zacht, dan is blijven repareren op den duur duurder dan dat dakvlak in één keer vernieuwen. Dan gaan de pannen eraf, en als je dat wilt, komt er meteen nieuwe folie en nieuwe panlatten onder. Zie <a href="/diensten/dakrenovatie/">dakrenovatie</a>.`,
        `Woon je in een rij, dan kan jouw kant los van die van de buren worden vernieuwd. Hoe dat op de grens gaat, lees je in <a href="/kennisbank/dak-vernieuwen-rijtjeshuis/">je dak vernieuwen in een rijtjeshuis</a>. Wil je weten hoe oud je dak eigenlijk is, kijk dan bij <a href="/kennisbank/hoe-oud-is-mijn-dak/">hoe oud is mijn dak?</a>`,
      ] },
      { kop: `Wat je zelf beter niet doet`, tekst: [
        `Ga niet op de pannen lopen om te kijken. Een oude betonpan kan breken als je op de verkeerde plek staat, en op een nat dak glijd je zo weg. Smeer geen kit of lijm op een gebarsten pan, want dat laat na een tijd weer los. Lees <a href="/kennisbank/dakpan-lijmen-of-kitten/">dakpan lijmen of kitten</a>. Lekt het nu, kijk dan op de <a href="/spoed/">spoedpagina</a> wat je meteen kunt doen.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Stuur een foto van je dak vanaf de straat, het liefst met de zoom van je telefoon, en als het kan een foto van de achterkant van een pan op zolder. Dan zie ik meestal welk model het is en neem ik een passende pan mee. Ik vervang wat kapot is, leg verschoven pannen terug en kijk meteen naar de nok en het lood. Je hoort vooraf wat het kost. Richtprijzen staan op de <a href="/prijzen/">prijzenpagina</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: dakpannen vervangen`, href: `/diensten/dakpannen-vervangen/` },
    faq: [
      { v: `Zijn sneldekpannen slechter dan andere dakpannen?`, a: `Niet vanzelf. Veel daken met sneldekpannen liggen er al tientallen jaren. Wel slijt bij betonpannen na veel jaren de toplaag, en liggen ze op oudere daken vaak los op de latten. Zijn de pannen nog heel en liggen ze recht, dan is er meestal niets aan de hand.` },
      { v: `Kan er tussen mijn sneldekpannen een pan van een ander model?`, a: `Meestal niet zomaar. Een pan met een andere maat of golf sluit niet goed aan, en dan waait de regen eronder. Er moet een pan in die in maat en profiel past. Kan ik die niet vinden, dan zoek ik samen met je een andere oplossing.` },
      { v: `Mijn dak met sneldekpannen is oud. Moet het eraf als ik zonnepanelen wil?`, a: `Niet altijd. Laat eerst kapotte en verschoven pannen vervangen, want onder de panelen kom je er later lastig bij. Zijn veel pannen op, dan is het slimmer om eerst het dakvlak te vernieuwen. Lees ook het artikel over je dak nakijken voor zonnepanelen.` },
    ],
  },
  {
    slug: `zinken-dak-lekt`,
    datum: `2026-11-21`,
    titel: `Lekt je zinken dak?`,
    h1: `Zinken dak lekt: bij een naad, langs de muur of bij de rand?`,
    // 14-12-2026 ronde 1: titel in de woorden van de kop, zodat de nieuwe dienstpagina 'zinken dak repareren' dat zoekwoord voor zich heeft (les 207 en 223; 'zinken dak repareren' 312 vertoningen op plek 48,6, 0 kliks). Kop, omschrijving, tekst, knop en vragen blijven.
    metaTitle: `Zinken dak lekt: naad, muur of rand? | Spoed Dak Service`,
    metaDescription: `Lekt het zinken dak van je erker, uitbouw of bovenwoning? Meestal zit het in een open naad, langs de muur of bij de rand. Zo zie je waar en wat eraan te doen is.`,
    intro: `Zink ligt niet alleen in je dakgoot. Op een erker, een luifel, een uitbouw of het platte deel van een ouder huis ligt soms een heel dakje van zink. Zink gaat lang mee, maar na veel jaren gaat het op een paar vaste plekken lekken. Hieronder lees je hoe je een zinken dak herkent, waar het meestal lekt, wat je zelf beter niet doet en hoe ik het aanpak.`,
    secties: [
      { kop: `Zo herken je een zinken dak`, tekst: [
        `Een zinken dak is grijs en dof, soms met een witte waas. Het ligt in lange banen die met een opstaande naad aan elkaar vastzitten, of over houten latten heen, zodat je om de zoveel centimeter een ribbel ziet. Je vindt het vooral op kleine, bijna platte daken: boven een erker of de voordeur, op een uitbouw, of op het platte stuk van een oud herenhuis of een bovenwoning. Vanaf de straat of uit een raam boven zie je het meestal goed. Twijfel je wat er op je platte dak ligt, kijk dan bij <a href="/kennisbank/welke-dakbedekking-heb-ik/">welke dakbedekking heb ik?</a>`,
      ] },
      { kop: `Waar een zinken dak meestal lekt`, tekst: [
        `Bij een naad. Zink zet uit als het warm is en krimpt als het koud is. Na veel jaren gaat een soldeernaad of een gevouwen naad daardoor open, vaak op de plek waar het water het langst blijft staan.`,
        `Langs de muur. Waar het dak tegen de gevel loopt, zit een strook lood of zink die met de bovenrand in de muur vastzit. Laat die los, dan loopt het water achter de strook naar binnen. Zie <a href="/kennisbank/lood-op-dak/">lood op je dak</a>.`,
        `Bij de rand en het gootje. Ligt er blad in het gootje aan de voorkant of zit de uitloop dicht, dan komt het water hoger te staan dan de rand en loopt het onder het zink door.`,
        `Op een dunne plek. Waar jarenlang blad, mos of water op het zink heeft gelegen, wordt het dun en komen er op den duur kleine gaatjes. Bij een oude zinken goot zie je hetzelfde, lees <a href="/kennisbank/zinken-dakgoot-lekt/">zinken dakgoot lekt</a>.`,
        `Rond een pijp. Gaat er een pijp of afvoer door het zinken dak, dan zit het lek vaak in de aansluiting eromheen. Zie <a href="/kennisbank/lekkage-bij-dakdoorvoer/">lekkage bij een dakdoorvoer</a>.`,
      ] },
      { kop: `Of is het condens?`, tekst: [
        `Zink wordt 's nachts koud. Zit er onder het zink weinig lucht, dan kan vocht uit het huis tegen de koude onderkant neerslaan en op het hout eronder druppelen. Wordt het binnen vooral nat op koude ochtenden, ook als het niet heeft geregend, dan is dat vaak condens en geen lek. Lees ook <a href="/kennisbank/condens-of-lekkage-op-zolder/">condens of lekkage op zolder</a>.`,
      ] },
      { kop: `Wat je zelf beter niet doet`, tekst: [
        `Smeer geen kit of bitumen over een naad of een gaatje in zink. Het hecht slecht op nat of vuil zink, en als de plek later gesoldeerd moet worden, moet al dat spul er eerst weer af. Loop niet over het zinken dak: zink deukt, en op een nat of berijpt dak glijd je zo weg. Zet ook geen ladder tegen het gootje aan de voorkant. Lekt het nu, kijk dan op de <a href="/spoed/">spoedpagina</a> wat je meteen kunt doen.`,
      ] },
      { kop: `Solderen, een stuk vervangen of meer?`, tekst: [
        `Zit het lek in een naad of een klein gaatje en is het zink eromheen nog goed, dan is die plek vaak opnieuw te solderen, net als een naad in een zinken goot. Laat de strook langs de muur los, dan zet ik die weer vast of vervang ik hem, meestal met loodvervanger en op wens met echt lood. Is het zink over een groot stuk dun, of is het hout eronder zacht geworden, dan houdt een reparatie het niet lang. Dat zeg ik je eerlijk voordat er iets gebeurt.`,
        `Lekt het bij een erker of een luifel boven de voordeur, lees dan ook <a href="/kennisbank/erker-lekt/">erker of luifel lekt</a>. Twijfel je welk vak je voor je dak nodig hebt, kijk dan bij <a href="/kennisbank/welke-vakman-voor-je-dak/">wie bel je voor welk werk aan je dak</a>.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Stuur een foto van het zinken dak vanaf de straat of uit een raam boven, en een foto van de natte plek binnen. Zet erbij of het nat wordt bij elke bui, alleen bij harde wind of ook als het droog is. Dan zie ik vaak al waar ik moet zoeken. Ik kijk eerst waar het water echt binnenkomt, en je hoort vooraf wat het kost. Zie ook <a href="/diensten/dakgoot-solderen/">zink solderen</a> en <a href="/diensten/daklekkage/">daklekkage opsporen en repareren</a>.`,
      ] },
    ],
    // 02-12-2026 ronde 2: knop naar de klus die bij een lekke zinken naad hoort ('zinken dak repareren' 192 vertoningen op plek 47,3, 0 kliks). De dienstpagina heeft al een vraag over een zinken dakje op een erker of luifel.
    dienst: { label: `Bekijk: een lekke zinken naad laten solderen`, href: `/diensten/dakgoot-solderen/` },
    faq: [
      { v: `Kan een lek in een zinken dak gesoldeerd worden?`, a: `Vaak wel, als het om een open naad of een klein gaatje gaat en het zink eromheen nog stevig is. Solderen kan alleen op schoon en droog zink, dus bij regen of vorst wacht ik op een droge dag. Is het zink over een groot stuk dun, dan zeg ik eerlijk dat solderen het niet lang houdt.` },
      { v: `Hoe lang gaat een zinken dak mee?`, a: `Vaak tientallen jaren, als het water goed weg kan en er geen blad of mos op blijft liggen. Op plekken waar het lang nat blijft, wordt het zink het eerst dun. Een open naad of een losse strook langs de muur is meestal eerder aan de beurt dan het zink zelf.` },
      { v: `Is een lekkend zinken dak spoed?`, a: `Druppelt het binnen, zit de natte plek bij een lamp of stopcontact, of bolt het plafond op, dan wel: zet een emmer neer, zet bij een lamp de groep uit en bel of app me met een foto. Is het een oude, droge vlek die niet groter wordt, dan kan het meestal een paar dagen wachten.` },
    ],
  },
  {
    slug: `vochtplek-hoek-plafond-buitenmuur`,
    datum: `2026-11-22`,
    titel: `Vochtplek in de hoek van je plafond?`,
    h1: `Vochtplek of schimmel in de hoek van je plafond: daklek of koudebrug?`,
    metaTitle: `Vochtplek in de hoek: lek of koudebrug? | Spoed Dak Service`,
    // 09-12-2026 ronde 1: omschrijving korter dan 155 tekens, zodat Google hem niet afkapt (scan 09-12: 168 tot 170 tekens).
    metaDescription: `Grijze of zwarte plek in de hoek van je plafond bij de buitenmuur? In de winter vaak condens, soms een lek bij de goot. Zo zie je het verschil.`,
    intro: `In de winter krijg je hem soms ineens: een grijze waas, zwarte puntjes of een vochtige plek in de hoek van het plafond, precies waar het plafond de buitenmuur raakt. Vaak in een slaapkamer boven, of in een kamer waar de was droogt. Dan wil je weten: lekt mijn dak, of is het iets anders? Meestal is het een koude hoek waar vocht uit het huis neerslaat. Soms komt het echt van buiten, van de goot, de dakrand of de onderste rij pannen. Hieronder lees je hoe je het verschil ziet en wat je doet.`,
    secties: [
      { kop: `Twee oorzaken die op elkaar lijken`, tekst: [
        `Een koudebrug is een plek waar de muur, de vloer of het dak minder goed geïsoleerd is, zodat de binnenkant daar kouder blijft dan de rest van de kamer. Warme, vochtige lucht uit je huis, van douchen, koken, wasgoed of gewoon van ademen 's nachts, koelt daar af, en het vocht slaat neer op het plafond. Blijft dat lang nat, dan groeit er schimmel. Bij een lek komt het water juist van buiten: uit een goot die overloopt of lekt, langs de dakrand of onder de onderste rij pannen door.`,
      ] },
      { kop: `Zo herken je een koude hoek`, tekst: [
        `De plek komt vooral in de winter en op koude nachten, ook als het dagen droog is geweest. Het is meer een waas of een rand van kleine zwarte puntjes dan een kring met een bruine rand. Vaak zit hij in meer hoeken tegelijk, of langs de hele rand van het plafond bij de buitenmuur. De ramen in die kamer zijn 's ochtends beslagen, en bij de muur voelt het koud aan. Dan is het meestal condens en niet je dak. Op zolder lees je hetzelfde verschil in <a href="/kennisbank/schimmel-op-zolder/">schimmel op zolder</a>.`,
      ] },
      { kop: `Zo herken je een lek`, tekst: [
        `De plek wordt natter of groter na regen, vooral na een flinke bui of regen met wind, en droogt op als het een paar dagen droog is. Je ziet een kring met een bruine of gele rand, of de verf bladdert en het stucwerk wordt zacht. Hij zit op één plek, vaak recht onder de goot, onder een regenpijp of bij een hoek van het dak. Kijk buiten tijdens een bui of de goot daar overloopt, of er water langs de gevel loopt en of er in de onderste rij een pan scheef ligt. Lees ook <a href="/kennisbank/water-achter-dakgoot/">water achter de dakgoot</a> en <a href="/kennisbank/natte-plek-bovenin-muur/">natte plek bovenin de muur</a>.`,
      ] },
      { kop: `Een eenvoudige test`, tekst: [
        `Trek met potlood een dun lijntje om de plek en zet de datum erbij. Kijk na de volgende bui, en na een paar droge, koude dagen, of hij gegroeid is. Groeit hij vooral na regen, dan wijst het naar buiten. Groeit hij vooral op koude, droge dagen, of zitten er 's ochtends druppels op het raam, dan wijst het naar condens. Maak er elke keer een foto van.`,
      ] },
      { kop: `Wat je zelf doet bij condens`, tekst: [
        `Lucht elke dag een paar keer kort, zet de ventilatieroosters open, laat de afzuiging in de badkamer en de keuken goed werken en droog de was niet binnen in die kamer. Zet een kast of bed niet strak tegen de koude buitenmuur, zodat er lucht langs kan. Een beetje schimmel haal je weg met een doek en een schimmelreiniger, met een raam open. Isoleren doe ik niet. Blijft de hoek koud en nat, dan is een isolatiebedrijf of een bouwkundige de goede vakman. Lees ook <a href="/kennisbank/condens-of-lekkage-op-zolder/">condens of lekkage op zolder</a>.`,
      ] },
      { kop: `Wanneer je mij belt`, tekst: [
        `Wordt de plek na regen natter, zit hij recht onder de goot of druppelt het, dan is het werk voor mij. Ik kijk naar de goot, de uitloop naar de regenpijp, de dakrand en de onderste rij pannen, en op zolder naar de plek boven de natte hoek als ik daar kan komen. Loopt de goot bij een bui over, lees dan ook <a href="/kennisbank/dakgoot-loopt-over/">dakgoot loopt over</a>. Lekt het nu, kijk dan eerst op de <a href="/spoed/">spoedpagina</a> wat je meteen kunt doen. Stuur me een foto van de plek binnen en van die kant van je huis vanaf de straat via WhatsApp. Dan zeg ik eerlijk of ik denk dat het van het dak komt, en je hoort vooraf wat het kost.`,
      ] },
    ],
    dienst: { label: `Bekijk: daklekkage opsporen en repareren`, href: `/diensten/daklekkage/` },
    faq: [
      { v: `Is schimmel in de hoek van mijn slaapkamer een daklek?`, a: `Meestal niet. Een grijze waas of zwarte puntjes in de hoek bij de buitenmuur, vooral in de winter, is vaak condens in een koude hoek. Wordt de plek na regen natter of zit er een bruine kring, dan kan het wel van buiten komen, bijvoorbeeld van de goot. Twijfel je, stuur dan een foto.` },
      { v: `Kan een volle dakgoot een natte hoek in mijn plafond geven?`, a: `Ja. Loopt een volle goot bij een bui over, dan kan het water achter de goot langs de muur naar binnen trekken. Je ziet het dan vaak bovenin de muur of in de hoek van het plafond, recht onder de goot. Laat de goot leegmaken en kijk of de plek daarna opdroogt.` },
      { v: `Kan ik de plek gewoon overschilderen?`, a: `Pas als je weet waar het vocht vandaan komt en de plek helemaal droog is. Schilder je over condens of een lek heen, dan komt de plek terug.` },
    ],
  },
  {
    slug: `schoorsteen-lekt-verzekering`,
    datum: `2026-11-22`,
    titel: `Schoorsteen lekt: betaalt de verzekering?`,
    h1: `Lekkage bij de schoorsteen: betaalt de verzekering de schade en de reparatie?`,
    // 07-12-2026 ronde 3: titel met het zoekwoord vooraan ('lekkage schoorsteen verzekering' 122 vertoningen op plek 20, 0 kliks; titel sinds 22-11 niet aangepast). Kop, omschrijving en tekst blijven.
    metaTitle: `Lekkage schoorsteen: betaalt je verzekering? | Spoed Dak Service`,
    metaDescription: `Lekt het bij je schoorsteen? Bij stormschade betaalt de opstalverzekering vaak de schade binnen, bij oud lood of een open kanaal meestal niet. Zo zit het, en dit leg je vast.`,
    intro: `Lekt het bij de schoorsteen, dan komt al snel de vraag of de verzekering betaalt. Ik ben geen verzekeraar en elke polis is anders, maar bij een schoorsteen hangt het antwoord bijna altijd af van één ding: hoe het water binnenkomt. Hieronder lees je hoe het meestal zit, wat je vastlegt en wat je meteen doet.`,
    secties: [
      { kop: `Lekt het nu? Eerst dit`, tekst: [
        `Zet een bak onder de druppel, of in de haard als het daar binnenkomt, en haal spullen weg. Stook niet tot je weet waar het water vandaan komt. Ga niet zelf het dak op. Wat je verder meteen doet, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Plotseling of door slijtage?`, tekst: [
        `Verzekeraars kijken vooral of de schade plotseling is ontstaan. Waait er bij een storm een pan rond de voet van de schoorsteen los of raakt er iets van de schoorsteen beschadigd, en regent het daardoor binnen, dan valt de schade binnen vaak onder je opstalverzekering. Lekt het omdat het lood na veel jaren gescheurd of losgekomen is, of omdat de voegen open zijn, dan zien ze dat meestal als slijtage of onderhoud. Dan wordt vooral de reparatie aan de schoorsteen zelf vaak niet vergoed. Hoe dat bij lekkage in het algemeen zit, lees je in <a href="/kennisbank/daklekkage-verzekering/">daklekkage en je verzekering</a>.`,
      ] },
      { kop: `Regen in een open kanaal`, tekst: [
        `Valt de regen bovenin het kanaal naar beneden, omdat de schoorsteen niet meer gebruikt wordt en er niets op zit, dan zien veel verzekeraars dat als iets wat je had kunnen voorkomen. Druppelt het in je haard of zie je bruine plekken op de schoorsteen binnen, lees dan <a href="/kennisbank/schoorsteen-lekt-open-haard/">water in je open haard</a> en <a href="/kennisbank/schoorsteen-afdekken/">schoorsteen afdekken</a>.`,
      ] },
      { kop: `Na een schoorsteenbrand`, tekst: [
        `Is het dak rond de schoorsteen beschadigd door een schoorsteenbrand, bijvoorbeeld lood dat door de hitte is losgekomen of pannen die bij het blussen zijn gebroken, vraag dan je verzekeraar of dat onder brandschade valt. Laat het kanaal eerst nakijken door een erkende schoorsteenveger. Lees ook <a href="/kennisbank/dak-nakijken-na-schoorsteenbrand/">je dak nakijken na een schoorsteenbrand</a>.`,
      ] },
      { kop: `Staat de schoorsteen op de muur met de buren?`, tekst: [
        `Dan is hij vaak van jullie samen, en is het slim om de reparatie samen te regelen. De schade bij jou binnen meld je bij je eigen verzekeraar. Lees <a href="/kennisbank/lekkage-gedeelde-schoorsteen/">lekkage bij een gedeelde schoorsteen</a>.`,
      ] },
      { kop: `Dit leg je vast`, tekst: [
        `Maak foto's van de natte plek binnen, van de haard of de muur bij de schoorsteen en, vanaf de straat, van de schoorsteen zelf. Schrijf de datum op, wat voor weer het was en sinds wanneer het lekt. Gooi beschadigde spullen niet weg voordat je verzekeraar heeft gereageerd. Wacht niet met dichtmaken: schade die erger wordt omdat je lang wacht, wordt niet altijd vergoed.`,
      ] },
      { kop: `Wat ik doe`, tekst: [
        `Ik kijk waar het water echt binnenkomt: het lood rond de voet, de pannen eromheen, de kop of het kanaal. Ik maak foto's van wat ik aantref en van de reparatie, met een korte omschrijving, en die kun je meesturen naar je verzekeraar. Of en hoeveel die vergoedt, beslist je verzekeraar zelf. Het lood en de pannen herstel ik, aan de stenen en de voegen werk ik niet. Zie <a href="/kennisbank/lekkage-bij-schoorsteen/">lekkage bij de schoorsteen</a> en <a href="/diensten/lood-vervangen/">lood vervangen bij de schoorsteen</a>. Je hoort vooraf wat het kost.`,
      ] },
    ],
    dienst: { label: `Bekijk: lood vervangen bij de schoorsteen`, href: `/diensten/lood-vervangen/` },
    faq: [
      { v: `Vergoedt de opstalverzekering lekkage bij de schoorsteen?`, a: `Vaak wel als het plotseling ontstond, bijvoorbeeld door storm. Komt het door oud lood, open voegen of regen in een open kanaal, dan meestal niet, of alleen de schade binnen. Kijk altijd in je eigen polisvoorwaarden.` },
      { v: `Moet ik met repareren wachten tot de verzekeraar is geweest?`, a: `Een noodreparatie om erger te voorkomen mag meestal gewoon. Maak eerst goede foto's en bewaar de rekening. Over de nette reparatie kun je het beste even met je verzekeraar overleggen.` },
      { v: `Krijg ik iets op papier voor mijn verzekeraar?`, a: `Ja. Je krijgt foto's van wat ik aantrof en van de reparatie, met een korte omschrijving van de oorzaak en van wat ik heb gedaan.` },
    ],
  },
  {
    slug: `dak-lekt-leegstaand-huis`,
    datum: `2026-11-22`,
    titel: `Lekt het dak van een leegstaand huis?`,
    h1: `Het dak van een leegstaand huis lekt: wat regel je, ook als je er niet woont?`,
    metaTitle: `Dak lekt in een leegstaand huis: wat nu? | Spoed Dak Service`,
    metaDescription: `Lekt het dak van een huis dat leeg staat, na een verhuizing, bij verkoop of na een erfenis? Zo houd je het droog, regel je het op afstand en kijk je naar je verzekering.`,
    intro: `Staat een huis een tijd leeg, bijvoorbeeld omdat je al verhuisd bent, omdat het te koop staat of omdat het van een overleden ouder is, dan merkt niemand een lek op tijd. Het water kan dan weken naar binnen lopen voordat iemand het ziet. Hieronder lees je hoe je een leeg huis droog houdt, hoe je een lek regelt als je er niet bent en waar je op let bij de verzekering.`,
    secties: [
      { kop: `Laat iemand regelmatig binnen kijken`, tekst: [
        `Spreek met een buur, familie of de makelaar af dat iemand na een flinke bui of storm even binnen kijkt, ook op zolder en bij de schoorsteen. Een natte plek op het plafond of water op de vloer zie je dan op tijd. Vraag of ze meteen een foto sturen.`,
      ] },
      { kop: `Kijk vanaf de straat`, tekst: [
        `Kom je langs, kijk dan vanaf de overkant van de straat naar het dak. Ligt er een pan scheef, staat een nokvorst schuin of hangt de goot door? Liggen er stukken pan in de tuin, of zit de goot vol blad? Na de herfst loopt een volle goot bij een leeg huis vaak wekenlang over langs de muur, zonder dat iemand het ziet. Lees ook <a href="/kennisbank/dak-winterklaar-maken/">je dak winterklaar maken</a>.`,
      ] },
      { kop: `Lekt het? Zo regel je het op afstand`, tekst: [
        `Zorg dat iemand met een sleutel een bak onder de druppel zet en spullen weghaalt. Zit de natte plek bij een lamp of stopcontact, laat dan de groep in de meterkast uitzetten. Stuur me de foto's, het adres en wie de sleutel heeft. Kan ik van buiten bij de plek en spreken we de prijs vooraf af, dan kan ik een losse pan of nokvorst ook repareren als er niemand is. Moet ik op zolder kijken, dan spreken we af wie er opendoet. Na afloop krijg je foto's van wat ik heb gedaan. Lees ook <a href="/kennisbank/lekkage-tijdens-vakantie/">lekkage terwijl je niet thuis bent</a> en <a href="/kennisbank/daklek-bij-je-ouders/">lekt het dak bij je ouders?</a>`,
      ] },
      { kop: `De verzekering bij een leeg huis`, tekst: [
        `Veel opstalpolissen hebben aparte regels voor een huis dat langer leeg staat. Soms moet je het melden, of gelden er andere voorwaarden. Kijk het na in je polis of bel je verzekeraar, het liefst voordat er iets gebeurt. Is het huis van een overleden ouder, laat de verzekeraar dan ook weten wie nu het aanspreekpunt is. Bij schade maak je foto's, schrijf je de datum op en laat je het lek snel dichtmaken. Hoe het met lekkage en je verzekering zit, lees je in <a href="/kennisbank/daklekkage-verzekering/">daklekkage en je verzekering</a>.`,
      ] },
      { kop: `Staat het huis te koop?`, tekst: [
        `Weet je van een lek of een ander gebrek aan het dak, vertel dat dan aan je makelaar, want een verkoper moet bekende gebreken in de regel melden. Laat een lek liever maken voordat er kopers komen kijken. Lees <a href="/kennisbank/dak-lekt-huis-verkopen/">het dak lekt en je verkoopt je huis</a>.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Stuur een foto van het dak vanaf de straat en, als iemand binnen kan kijken, van de natte plek. Zet erbij dat het huis leeg staat en wie de sleutel heeft. Ik zeg eerlijk wat ik zie, wat er meteen moet en wat kan wachten, en je hoort vooraf wat het kost. Lekt het nu, kijk dan op de <a href="/spoed/">spoedpagina</a> wat er meteen moet gebeuren.`,
      ] },
    ],
    dienst: { label: `Bekijk: daklekkage opsporen en repareren`, href: `/diensten/daklekkage/` },
    faq: [
      { v: `Kun je een lek repareren als er niemand in het huis is?`, a: `Vaak wel, als ik van buiten bij de plek kan en we de prijs vooraf afspreken. Moet ik op zolder kijken waar het water binnenkomt, dan moet er iemand opendoen. Na afloop krijg je foto's.` },
      { v: `Hoe vaak moet iemand in een leeg huis kijken?`, a: `Na elke flinke bui of storm is een goed moment, en verder af en toe, zeker in de herfst en de winter. Kijk ook op zolder en bij de schoorsteen.` },
      { v: `Moet de goot van een leeg huis ook schoon?`, a: `Ja. Na de bladval zit een goot snel vol, en bij een leeg huis ziet niemand dat hij overloopt. Laat hem leegmaken als het meeste blad eraf is.` },
    ],
  },
  {
    slug: `lekt-tijdens-verbouwing`,
    datum: `2026-11-22`,
    titel: `Lekt het tijdens een verbouwing?`,
    h1: `Het regent binnen terwijl je dak openligt voor een verbouwing: wat doe je nu?`,
    metaTitle: `Lekt het tijdens de verbouwing? Doe dit | Spoed Dak Service`,
    metaDescription: `Ligt je dak open voor een aanbouw, een dakraam of nieuwe pannen, en regent het binnen? Zo vang je het op, wie het moet dichtmaken en hoe het zit met de schade.`,
    intro: `Er wordt aan je huis gewerkt: er komt een aanbouw, er gaat een dakraam in, er komt nieuwe folie onder de pannen of de installateur legt zonnepanelen. Dan ligt een stuk van je dak een tijdje open of half dicht. Gaat het juist dan hard regenen, dan staat er ineens water op je zolder of komt het door het plafond. Hieronder lees je wat je meteen doet, wie het moet dichtmaken en hoe je het vastlegt voor de schade.`,
    secties: [
      { kop: `Lekt het nu? Eerst dit`, tekst: [
        `Zet emmers en bakken onder de druppels en haal spullen, meubels en elektrische apparaten weg. Druppelt het bij een lamp, spotje of stopcontact, zet dan in de meterkast de groep van die kamer uit. Bolt het plafond op, ga er dan niet onder staan. Ga niet zelf het dak of de steiger op, zeker niet bij regen of wind. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Bel eerst wie er aan het werk is`, tekst: [
        `Ligt het dak open voor de verbouwing, dan is het in de regel aan de aannemer, de dakdekker of de installateur die daar werkt om het dicht te houden, ook 's avonds en in het weekend. Bel of app de uitvoerder meteen en zeg waar het water binnenkomt. Vraag wanneer er iemand komt om de open plek af te dekken. Zet het ook in een appje of mail, met de tijd erbij, zodat je later kunt laten zien wanneer je het hebt gemeld.`,
      ] },
      { kop: `Leg het vast`, tekst: [
        `Maak foto's en een kort filmpje van het water binnen, van de natte plek en, als het veilig kan, van het dak of de steiger vanaf de straat. Schrijf op wanneer het begon en wat voor weer het was. Gooi natte spullen niet meteen weg, maar maak er eerst een foto van. Dat heb je nodig als je de schade later wilt laten vergoeden.`,
      ] },
      { kop: `Wie betaalt de schade?`, tekst: [
        `Komt het water binnen doordat het dak tijdens het werk niet goed was afgedekt, dan ligt de schade in de regel bij wie het werk deed. Veel aannemers hebben daar zelf een verzekering voor, voor schade tijdens de bouw. Meld het ook bij je eigen verzekeraar en kijk in je polis, want wat er tijdens een verbouwing wordt vergoed, verschilt per verzekeraar. Hoe het verder met lekkage en je verzekering zit, lees je in <a href="/kennisbank/daklekkage-verzekering/">daklekkage en je verzekering</a>.`,
      ] },
      { kop: `Komt er niemand?`, tekst: [
        `Is de aannemer niet te bereiken en blijft het binnenkomen, dan kun je een andere dakdekker vragen om de open plek tijdelijk af te dekken. Laat de aannemer weten dat je dat doet, en bewaar de rekening en de foto's. Bel je mij, dan dek ik de open plek af zodat het binnen droog blijft, en maak ik foto's van wat ik aantref. Aan het werk van de aannemer zelf ga ik niet verder, tenzij jullie dat samen met mij afspreken. Je hoort vooraf wat het kost. Lees ook <a href="/kennisbank/dakdekker-komt-niet-opdagen/">je dakdekker komt niet opdagen</a>.`,
      ] },
      { kop: `Klus je zelf?`, tekst: [
        `Heb je zelf pannen weggehaald, bijvoorbeeld voor een dakraam of om bij de folie te komen, en lukt het niet om het voor de bui weer dicht te krijgen? Ga dan niet bij regen, wind of in het donker het dak op. Een los zeil vangt bij wind zoveel kracht dat het je van de ladder trekt. Vang het water binnen op en bel of app me met een foto van het dak en van de plek binnen.`,
      ] },
      { kop: `Als het weer droog is`, tekst: [
        `Is het dak weer dicht, kijk dan of er water in de isolatie of achter een betimmering is gelopen. Natte isolatie droogt niet altijd vanzelf. Lees <a href="/kennisbank/isolatie-nat-na-lekkage/">isolatie nat na een lek</a> en <a href="/kennisbank/plafond-drogen-na-lekkage/">plafond drogen na een lekkage</a>. Lekt het nog nadat het werk af is, meld dat dan bij wie het dak heeft gemaakt: zie <a href="/kennisbank/nieuw-dak-lekt/">nieuw dak lekt al</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: daklekkage & spoed`, href: `/diensten/daklekkage/` },
    faq: [
      { v: `Mag ik een andere dakdekker bellen als de aannemer niet komt?`, a: `Om erger te voorkomen mag je de open plek in de regel laten afdekken. Meld het wel aan de aannemer, het liefst schriftelijk, en bewaar de rekening en de foto's. De nette afwerking hoort daarna meestal weer bij wie het werk deed.` },
      { v: `Moet de aannemer het dak ook 's nachts en in het weekend dicht houden?`, a: `In de regel wel. Wie een dak openmaakt, hoort het zo af te dekken dat het droog blijft, ook als er niet gewerkt wordt. Spreek vooraf af wie je kunt bellen als het toch misgaat.` },
      { v: `Wat spreek ik vooraf af met de aannemer?`, a: `Vraag hoe het dak wordt afgedekt als het openligt, wie je 's avonds of in het weekend kunt bellen en of hij verzekerd is voor schade tijdens het werk. Maak voor het werk een paar foto's van je zolder en je plafonds, dan heb je later iets om mee te vergelijken.` },
      { v: `Is een lek tijdens een verbouwing spoed?`, a: `Stroomt het binnen, komt het water bij een lamp of stopcontact of bolt het plafond op, dan wel: bel eerst de aannemer, en als die niet komt mij. Gaat het om een paar druppels op de zoldervloer, vang ze dan op en vraag de aannemer om het zo snel mogelijk af te dekken.` },
    ],
  },
  {
    slug: `droge-nok-of-specie`,
    datum: `2026-11-22`,
    titel: `Droge nok of nok in specie?`,
    h1: `Droge nok of nokvorsten in specie: wat is het verschil, en wat past bij jouw dak?`,
    metaTitle: `Droge nok of nok in specie: verschil? | Spoed Dak Service`,
    metaDescription: `Liggen je nokvorsten in specie of droog op een ondervorst met klemmen? Zo zie je wat je hebt, wat er bij elk mis kan gaan en wat je doet als de nok los zit.`,
    intro: `Bovenop je dak, op de nok, liggen de nokvorsten: de halfronde of hoekige pannen die de bovenkant van het dak dichtmaken. Die kunnen op twee manieren vastliggen: in specie, zoals op veel oudere daken, of droog, met een strook eronder en een klem per vorst. Hieronder lees je hoe je ziet welke je hebt, wat er bij elk mis kan gaan en wat er dan moet gebeuren.`,
    secties: [
      { kop: `Een nok in specie`, tekst: [
        `Bij een nok in specie liggen de vorsten in een bed van dakmortel. Vanaf de straat zie je dat aan grijze randen tussen de vorsten en de pannen eronder. Zo zijn veel oudere daken gemaakt. Na veel jaren wordt die specie bros. Er komen scheurtjes in, er vallen brokjes in de goot en op een gegeven moment ligt er een vorst los. Dan kan regen met wind onder de nok door naar binnen komen.`,
      ] },
      { kop: `Een droge nok`, tekst: [
        `Bij een droge nok ligt er een strook over de nok, de ondervorst, en zit elke vorst vast met een klem of schroef. Daar komt geen specie aan te pas. Je herkent het aan de strook die onder de vorsten uitsteekt, vaak in een donkere kleur, en aan de klemmen. Veel nieuwere daken hebben een droge nok, en de strook laat wat lucht door, zodat vocht onder de pannen weg kan.`,
      ] },
      { kop: `Wat er bij elk mis kan gaan`, tekst: [
        `Bij specie is het vooral de leeftijd: brokkelige specie, een kier tussen twee vorsten of een vorst die scheef ligt. Bij een droge nok gaat het meestal om een klem die is losgeschoten, zodat één vorst gaat schuiven terwijl de rest blijft liggen, of om een strook die is gescheurd of losgekomen, vaak bij een schoorsteen of aan het eind van de nok. Dan waait de regen of fijne sneeuw onder de vorsten door. Op zolder zie je dat als een natte plek helemaal bovenin: lees <a href="/kennisbank/lekkage-bij-de-nok/">dak lekt bij de nok</a>.`,
      ] },
      { kop: `Zo kijk je zelf`, tekst: [
        `Ga aan de overkant van de straat staan en zoom met je telefoon in op de nok. Liggen alle vorsten op één lijn, of steekt er een uit? Zie je grijze specie, of een strook met klemmen? Liggen er brokjes specie in de goot of op de stoep? Ga niet zelf het dak op. Lees ook <a href="/kennisbank/nokvorsten-los/">losse nokvorsten</a>.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Liggen er maar een paar vorsten los, dan herstel ik ze op de manier waarop je nok nu ligt: in specie opnieuw aansmeren met dakmortel, of bij een droge nok een nieuwe klem en waar nodig een nieuw stuk strook. Moet de hele nok opnieuw, omdat de specie overal bros is of veel vorsten kapot zijn, dan bespreek ik met je of dat weer met dakmortel gebeurt of droog, met een ondervorst eronder, en zeg ik eerlijk wat bij jouw dak en je vorsten past. Dakmortel moet uitharden zonder vorst, dus dat werk plan ik op een dag zonder vorst. Een losse vorst op een droge nok kan ook bij koud weer vast, als het dak droog is. Zie <a href="/diensten/nokvorsten-vervangen/">nokvorsten repareren of vervangen</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Dat hangt af van hoeveel vorsten er los zitten, hoe lang je nok is en of de hele nok opnieuw moet. Wat het opnieuw aansmeren van een nok ongeveer kost, lees je in <a href="/kennisbank/wat-kost-nokvorsten-repareren/">wat kost nokvorsten repareren</a>. Stuur een foto van je nok vanaf de straat, dan hoor je vooraf de vaste prijs.`,
      ] },
    ],
    dienst: { label: `Bekijk: nokvorsten repareren of vervangen`, href: `/diensten/nokvorsten-vervangen/` },
    faq: [
      { v: `Is een droge nok beter dan een nok in specie?`, a: `Niet vanzelf. Allebei houden ze de nok dicht als ze goed liggen. Een droge nok heeft geen specie die bros wordt en laat wat lucht door. Een nok in specie kan, goed aangesmeerd, ook jaren mee. Wat bij jouw dak past, hangt af van je vorsten en hoe de rest van je dak ligt.` },
      { v: `Kan ik een paar losse vorsten zelf vastzetten met kit of schuim?`, a: `Liever niet. Kit of schuim houdt een vorst maar kort vast en sluit de nok vaak niet goed af. Bovendien is de nok het hoogste en gevaarlijkste stuk van je dak. Stuur liever een foto van de nok, dan zeg ik wat er nodig is.` },
      { v: `Er ligt specie in mijn goot. Moet de hele nok opnieuw?`, a: `Niet altijd. Komt het van een paar vorsten, dan is alleen die vorsten opnieuw aansmeren vaak genoeg. Brokkelt de specie over de hele nok af, dan is de nok in één keer opnieuw slimmer. Ik kijk eerst hoeveel er los zit.` },
      { v: `Kan een droge nok lekken?`, a: `Ja, als een klem losschiet of de strook onder de vorsten scheurt of loslaat, vooral bij een schoorsteen of aan het eind van de nok. Dan kan bij harde wind regen of stuifsneeuw onder de vorsten door. Een losse klem of een kapot stuk strook vervang ik.` },
    ],
  },
  {
    slug: `water-van-buren-op-je-dak`,
    datum: `2026-11-22`,
    titel: `Komt het water van de buren op jouw dak?`,
    h1: `De regenpijp of het dak van de buren loost op jouw dak: kan dat kwaad, en wat doe je?`,
    metaTitle: `Regenpijp van de buren op je dak? | Spoed Dak Service`,
    metaDescription: `Komt de regenpijp of het water van het dak van de buren op jouw dak of aanbouw uit? Waarom dat kan lekken en hoe je het samen oplost.`,
    intro: `In een rij huizen of bij twee-onder-een-kappers liggen de daken dicht op elkaar. Soms komt de regenpijp van de buren uit op het platte dak van jouw aanbouw, loopt hun goot over op jouw pannen of stroomt het water van hun hogere dak bij een bui op jouw lagere dak. Dat gaat vaak jaren goed, maar al dat water op één plek kan op den duur een lek geven. Hieronder lees je hoe je dat ziet en hoe je het samen met de buren oplost.`,
    secties: [
      { kop: `Lekt het nu? Eerst dit`, tekst: [
        `Zet een emmer onder de druppel en haal spullen weg die nat kunnen worden. Ga niet op het lage dak staan als het nat is of waait. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Waarom het water van de buren je dak kan raken`, tekst: [
        `Een regenpijp verzamelt het water van een heel dakvlak. Komt die uit op jouw dak, dan valt bij een stortbui al dat water op één plek, in plaats van verdeeld over het dak. Hetzelfde gebeurt als hun goot overloopt of lekt boven jouw dak, of als hun hogere dak aan jouw kant geen goot heeft. Hoe dat werkt bij je eigen regenpijp, lees je in <a href="/kennisbank/regenpijp-loost-op-dak/">regenpijp komt uit op het dak eronder</a>.`,
      ] },
      { kop: `Zo zie je het`, tekst: [
        `Kijk tijdens een flinke bui vanuit een raam boven naar de plek waar het water van de buren op je dak komt. Spat het alle kanten op, blijft het staan of loopt het over de rand van je goot? Kijk na de bui of er grind is weggespoeld, of er een groene of donkere plek op de dakbedekking zit en of er een pan scheef ligt. Binnen zie je het aan een natte plek vlak onder of naast die plek, vooral na een stortbui.`,
      ] },
      { kop: `Op een plat dak of op pannen`, tekst: [
        `Op een plat dak slijt de dakbedekking sneller waar de straal neerkomt, en kan de afvoer van jouw dak al dat extra water niet aan, dan blijft er na een bui een plas staan. Lees ook <a href="/kennisbank/water-blijft-staan-op-plat-dak/">water blijft staan op je platte dak</a>. Op pannen kan het water onder de rand van een pan spatten of een pan laten schuiven, en dan loopt het eronder door naar binnen. Zie <a href="/kennisbank/dakpan-kapot-of-verschoven/">dakpan kapot of verschoven</a>.`,
      ] },
      { kop: `Praat eerst met de buren`, tekst: [
        `De pijp of de goot is van de buren, dus begin met een gesprek. Laat ze de foto's zien en vertel wat je ziet. Vaak weten ze niet eens dat hun water op jouw dak komt. In het burenrecht geldt in de regel dat je het regenwater van je eigen dak niet zomaar op het dak of erf van een ander laat lopen, maar soms is daar vroeger iets over afgesproken, bijvoorbeeld in de koopakte. Twijfel je wat bij jullie geldt, vraag het dan na bij het Juridisch Loket. Wie de rekening betaalt, spreken jullie samen af.`,
      ] },
      { kop: `Wat eraan te doen is`, tekst: [
        `Meestal is de oplossing eenvoudig: de regenpijp van de buren doortrekken tot in hun eigen goot of afvoer, of er een bocht onder zetten zodat het water netjes wegloopt. Aan de pijp of de goot van de buren werk ik alleen als zij akkoord zijn. Is jouw dakbedekking of een pan op die plek al beschadigd, dan maak ik dat eerst dicht. Zie <a href="/diensten/regenpijp-vervangen/">regenpijp vervangen of repareren</a> en <a href="/diensten/platte-daken/">platte daken</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Dat hangt af van hoe lang de pijp moet worden, waar hij op aansluit en of er al schade is aan jouw dak. Stuur een foto van de plek waar het water van de buren op je dak komt en, als het lekt, van de natte plek binnen. Dan hoor je vooraf wat het kost, zodat je met je buren kunt afspreken wie wat betaalt.`,
      ] },
    ],
    dienst: { label: `Bekijk: regenpijp vervangen of repareren`, href: `/diensten/regenpijp-vervangen/` },
    faq: [
      { v: `Mag de regenpijp van de buren op mijn dak uitkomen?`, a: `In de regel laat je het water van je eigen dak niet zomaar op het dak of erf van een ander lopen. Soms is daar wel iets over afgesproken, bijvoorbeeld bij de bouw of in de koopakte. Praat eerst met je buren, en twijfel je, vraag het dan na bij het Juridisch Loket.` },
      { v: `De buren willen er niets aan doen. Wat nu?`, a: `Leg vast wat er gebeurt, met foto's en filmpjes tijdens een bui en van eventuele schade. Probeer het daarna nog eens samen, of vraag hulp bij buurtbemiddeling. Kom je er niet uit, dan kan je rechtsbijstandsverzekering je verder helpen, als je die hebt. Lekt het intussen binnen, laat dan in elk geval jouw kant dichtmaken.` },
      { v: `Hun goot loopt bij elke bui over op mijn pannen. Ligt dat aan hun goot?`, a: `Vaak wel. Zit hun goot vol blad, hangt hij door of is de uitloop dicht, dan loopt het water over de rand op jouw dak. Leegmaken of de goot weer op afschot hangen is dan meestal genoeg. Laat de buren een foto zien die je tijdens een bui maakt.` },
      { v: `Is het spoed?`, a: `Meestal niet, maar laat het niet de hele winter zo. Druppelt het binnen, zet dan een emmer neer en stuur me een foto. Blijft het binnen droog en zie je alleen dat het water op je dak spat, dan heb je tijd om het met de buren te regelen.` },
    ],
  },
  {
    slug: `blikseminslag-dak`,
    datum: `2026-11-22`,
    titel: `Bliksem ingeslagen op je dak?`,
    h1: `Bliksem ingeslagen op je dak of schoorsteen: wat doe je nu?`,
    metaTitle: `Blikseminslag op je dak: wat nu? | Spoed Dak Service`,
    metaDescription: `Is de bliksem ingeslagen op je dak, schoorsteen of antenne? Eerst je veiligheid, dan de schade: gebarsten pannen, los lood en wie je voor welk deel belt.`,
    intro: `Een blikseminslag op een huis gebeurt niet vaak, maar als het gebeurt, schrik je flink. De bliksem slaat meestal in op een hoog punt, zoals de schoorsteen, een antenne of de nok. Daar kan hij pannen laten barsten, lood losslaan of stenen uit de schoorsteen laten springen, en via de kabels kan er ook binnen iets kapotgaan. Hieronder lees je wat je meteen doet, waar je daarna naar kijkt en wie je voor welk deel belt.`,
    secties: [
      { kop: `Eerst je veiligheid`, tekst: [
        `Ruik je brand, zie je rook of hoor je iets knetteren, ga dan naar buiten en bel 112. Een brand kan ook op zolder of onder de pannen beginnen, waar je hem niet meteen ziet. Ga niet zelf het dak of een ladder op zolang het onweert, en blijf uit de buurt van de kant van het huis waar stukken pan of steen naar beneden kunnen komen.`,
      ] },
      { kop: `De elektra`, tekst: [
        `Valt de stroom uit, slaat een groep in de meterkast af of doen apparaten het niet meer, laat dan een installateur kijken voordat je alles weer aanzet. Ook als het dak er goed uitziet, kan er via de kabels van een antenne, een schotel of zonnepanelen binnen iets kapot zijn. Aan de elektra en aan zonnepanelen werk ik niet.`,
      ] },
      { kop: `Waar je op het dak naar kijkt`, tekst: [
        `Kijk als het droog en veilig is vanaf de straat en vanuit de tuin, met de zoom van je telefoon. Let op gebarsten of weggeslagen pannen, een nokvorst die scheef ligt, lood rond de schoorsteen dat los staat, een antenne die scheef hangt of zwart is, en stukken pan of steen in de goot, de tuin of op de stoep. Kijk op zolder met een zaklamp naar donkere plekken of schroeiplekken op het hout of de folie, en kijk bij de eerste bui of het droog blijft. Hoe je goede foto's maakt, lees je in <a href="/kennisbank/foto-van-je-dak-maken/">foto's van je dak maken</a>.`,
      ] },
      { kop: `De schoorsteen`, tekst: [
        `Slaat de bliksem in de schoorsteen, dan kunnen er stenen uit de kop springen of scheuren in komen. Aan de stenen en voegen werk ik niet, dat is werk voor een metselaar. Het lood rond de voet van de schoorsteen en de pannen eromheen herstel ik wel. Stook niet in een open haard of kachel voordat een schoorsteenveger het kanaal heeft nagekeken. Lees ook <a href="/kennisbank/lekkage-bij-schoorsteen/">lekkage bij de schoorsteen</a>.`,
      ] },
      { kop: `Een antenne of schotel`, tekst: [
        `Staat er een oude antenne op je dak die de klap heeft gekregen, dan is dit een goed moment om hem weg te laten halen. Ik haal de mast, de beugel en de kabel weg en maak het dak op die plek weer dicht. Zie <a href="/diensten/antenne-verwijderen/">antenne of schotel weghalen</a>.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ligt er een open plek in je dak, dan dek ik die eerst af, zodat het binnen droog blijft. Daarna vervang ik gebarsten pannen door pannen die passen, zet ik een losse nokvorst weer vast en herstel ik het lood, meestal met loodvervanger en op wens met echt lood. Ik maak foto's van wat ik aantref en van de reparatie, met een korte omschrijving die je naar je verzekeraar kunt sturen. Zie <a href="/diensten/stormschade/">stormschade aan je dak</a>.`,
      ] },
      { kop: `Je verzekering`, tekst: [
        `Schade door blikseminslag valt bij veel opstalverzekeringen onder de dekking, en schade aan apparaten door overspanning vaak onder je inboedelverzekering. Wat jij vergoed krijgt, staat in je eigen polis. Maak foto's voordat er iets wordt opgeruimd of gerepareerd, schrijf de datum en het tijdstip van het onweer op en bewaar de rekeningen. Lees ook <a href="/kennisbank/daklekkage-verzekering/">daklekkage en je verzekering</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Dat hangt af van de schade: een paar gebarsten pannen vervangen is iets anders dan een open stuk dak afdekken en het lood rond de schoorsteen vernieuwen. Stuur een foto van je dak vanaf de straat en van wat er naar beneden is gekomen via WhatsApp, dan hoor je vooraf wat het kost.`,
      ] },
    ],
    dienst: { label: `Bekijk: stormschade aan je dak`, href: `/diensten/stormschade/` },
    faq: [
      { v: `Moet ik mijn dak laten nakijken als de bliksem vlakbij is ingeslagen?`, a: `Niet altijd. Is de bliksem in een boom of in het huis naast je ingeslagen, kijk dan vanaf de straat of er bij jou pannen, lood of de antenne beschadigd zijn, en kijk bij de volgende bui op zolder. Zie je niets en blijft het droog, dan is er meestal niets aan de hand. Twijfel je, stuur me dan een foto.` },
      { v: `Kan een blikseminslag een daklek geven?`, a: `Ja. Een pan die barst of wegslaat, of lood dat losschiet, laat bij de volgende bui water door. Soms zie je dat pas dagen later als een natte plek op zolder of op het plafond. Zet dan een emmer neer en stuur me een foto van de natte plek en van het dak.` },
      { v: `Is schade na een blikseminslag spoed?`, a: `Bij brand of rook bel je 112. Ligt er een open plek in je dak of komt er water binnen, dan is het spoed: bel of app me met een foto, dan hoor je wanneer ik kan komen en dek ik het eerst af. Zijn er alleen een paar gebarsten pannen en blijft het binnen droog, dan kan het meestal een paar dagen wachten tot een droge dag.` },
    ],
  },
  {
    slug: `dakdekker-failliet-dak-lekt`,
    datum: `2026-11-22`,
    titel: `Dakdekker failliet of gestopt?`,
    h1: `De dakdekker die je dak deed is failliet of gestopt, en nu lekt het: wat nu?`,
    metaTitle: `Dakdekker failliet en je dak lekt? | Spoed Dak Service`,
    metaDescription: `Lekt je dak en bestaat de dakdekker die het werk deed niet meer? Zo zoek je na wat er met het bedrijf is gebeurd en wie het lek nu oplost.`,
    intro: `Je dak is een tijd geleden gerepareerd of vernieuwd, en nu lekt het. Je belt de dakdekker, maar het nummer werkt niet meer, de website is weg of je hoort dat het bedrijf failliet is. Hieronder lees je hoe je nagaat wat er met het bedrijf is gebeurd, wat dat betekent voor de afspraken van toen en hoe je het lek toch laat oplossen.`,
    secties: [
      { kop: `Lekt het nu? Eerst dit`, tekst: [
        `Zet een emmer onder de druppel, haal spullen weg en zet bij een lamp of stopcontact de groep in de meterkast uit. Ga niet zelf het dak op. Wacht niet op het oude bedrijf: het lek moet eerst dicht of afgedekt worden, anders wordt de schade binnen groter. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Zoek uit wat er met het bedrijf is`, tekst: [
        `Zoek de naam of het KvK-nummer van het bedrijf op in het Handelsregister van de KvK. Daar zie je of het nog bestaat of is uitgeschreven. Is het failliet verklaard, dan staat dat in het Centraal Insolventieregister, met de naam van de curator die het faillissement afhandelt. Het KvK-nummer staat vaak op je offerte of factuur.`,
      ] },
      { kop: `Failliet of gestopt: het verschil`, tekst: [
        `Is het bedrijf failliet, dan kun je het in de regel niet meer laten terugkomen om het werk te herstellen. Je kunt de curator wel laten weten dat je een klacht of vordering hebt. Vaak levert dat weinig op, maar het staat dan op papier. Is het bedrijf gewoon gestopt, of is het verder gegaan onder een andere naam, dan kun je de vroegere eigenaar soms nog aanspreken. Twijfel je over je rechten, vraag het dan na bij het Juridisch Loket.`,
      ] },
      { kop: `En de afspraken van toen?`, tekst: [
        `Bij een faillissement kun je in de regel niet meer bij dat bedrijf terecht om het werk van toen te laten herstellen. Soms was dat werk wel verzekerd, bijvoorbeeld via een regeling van een brancheorganisatie of een keurmerk waar het bedrijf bij was aangesloten. Kijk in je offerte, factuur of de andere papieren van toen of daar iets over staat, en meld je dan daar. Waar je op let bij een keurmerk, lees je in <a href="/kennisbank/keurmerk-dakdekker/">keurmerk voor dakdekkers</a>.`,
      ] },
      { kop: `Leg vast wat er nu ligt`, tekst: [
        `Maak foto's van de natte plek binnen, met de datum, en van het dak vanaf de straat. Zoek de offerte, de factuur en de appjes of mails van toen op. Dan kan een andere dakdekker zien wat er is afgesproken en wat er is gedaan, en heb je alles bij elkaar als je je verzekeraar, de curator of een regeling iets wilt vragen. Lees ook <a href="/kennisbank/foto-van-je-dak-maken/">foto's van je dak maken</a>.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ook als het eerdere werk door een ander is gedaan, kijk ik ernaar. Ik zoek waar het water binnenkomt en kijk wat er bij de vorige klus is gedaan. Dan zie ik vaak of het lek op die plek zit of ergens anders. Ik maak foto's van wat ik aantref, zodat je weet wat er mis was, en ik zeg eerlijk wat er nodig is: alleen die ene plek dichtmaken, of ook iets wat de vorige keer niet goed is gedaan. Je hoort vooraf wat het kost. Zie <a href="/diensten/daklekkage/">daklekkage opsporen en repareren</a>.`,
      ] },
      { kop: `Is het werk nooit afgemaakt?`, tekst: [
        `Ligt er nog een stuk dak open, of zijn er pannen, lood of een goot niet afgemaakt, lees dan ook <a href="/kennisbank/dakdekker-komt-niet-opdagen/">je dakdekker komt niet opdagen of maakt het werk niet af</a>. Lekt het kort na een reparatie en bestaat het bedrijf nog wel, kijk dan bij <a href="/kennisbank/dak-lekt-na-reparatie/">dak lekt na een reparatie</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Dat hangt af van wat er mis is en hoeveel er nog moet gebeuren. Stuur een foto van de natte plek, van je dak vanaf de straat en, als je die hebt, van de offerte of factuur van toen. Dan hoor je vooraf wat het kost.`,
      ] },
    ],
    dienst: { label: `Bekijk: daklekkage & spoed`, href: `/diensten/daklekkage/` },
    faq: [
      { v: `Waar zie ik of een dakdekker failliet is?`, a: `In het Centraal Insolventieregister. Zoek op de naam van het bedrijf of het KvK-nummer. Daar zie je ook wie de curator is. In het Handelsregister van de KvK zie je of het bedrijf nog bestaat of is uitgeschreven.` },
      { v: `Moet ik de curator laten weten dat mijn dak lekt?`, a: `Dat kan, zeker als je al hebt betaald voor werk dat niet af is of niet goed is gedaan. Vaak levert het weinig op, maar je vordering staat dan op papier. Wacht er niet mee om het lek te laten maken, want de schade binnen beperken gaat voor.` },
      { v: `Wil een andere dakdekker werk van een ander herstellen?`, a: `Meestal wel. Ik kijk eerst wat er ligt en maak foto's, zodat je weet wat er mis is. Daarna hoor je wat het herstellen kost, voordat ik begin.` },
      // 03-12-2026 ronde 2: wie-vraag voor Google en AI (plek 5,15, 3 kliks uit 54 vertoningen).
      { v: `Mijn dakdekker is failliet en het lekt. Welke dakdekker in de regio Den Bosch kan het overnemen?`, a: `Dat kan ik doen: Rens, eigenaar van Spoed Dak Service, dakdekker uit 's-Hertogenbosch. Ik kijk eerst waar het water nu binnenkomt en wat er van het oude werk op je dak ligt, en daar maak ik foto's van. Die kun je ook aan de curator of je verzekeraar laten zien. Eerst maak ik het lek dicht, zodat het binnen droog blijft. Daarna hoor je wat het herstellen kost, voordat ik begin. Ik kom in Den Bosch, Rosmalen, Vught en de plaatsen eromheen, en verder in Brabant op afspraak. Bellen of appen kan dag en nacht op 06 10 18 53 57. Stuur een foto van de natte plek en, als je die nog hebt, de offerte of factuur van het oude werk.` },
    ],
  },
  {
    slug: `dak-schade-door-bouw-in-de-buurt`,
    datum: `2026-11-22`,
    titel: `Dakschade door bouw in de straat?`,
    h1: `Pannen verschoven of nok los door heien, slopen of bouwen in de buurt: wat doe je?`,
    metaTitle: `Dakschade door heien of bouw in de buurt? | Spoed Dak Service`,
    metaDescription: `Liggen er pannen scheef of brokjes specie in de goot sinds er in je straat wordt geheid of gebouwd? Zo leg je het vast en regel je het met de aannemer.`,
    intro: `Er wordt in je straat gebouwd, gesloopt of geheid, en ineens ligt er een brokje specie in je goot of zie je een pan die scheef ligt. Komt dat door het werk in de buurt? Soms wel. Hieronder lees je hoe trillingen en bouwwerk een dak kunnen raken, wat je vastlegt en hoe je het met de aannemer regelt.`,
    secties: [
      { kop: `Lekt het nu? Eerst dit`, tekst: [
        `Zet een emmer onder de druppel en haal spullen weg die nat kunnen worden. Ga niet zelf het dak op. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Hoe bouwwerk je dak kan raken`, tekst: [
        `Heien, damwanden de grond in trillen, slopen en zwaar bouwverkeer geven trillingen die je soms in het hele huis voelt. Op een ouder dak kan de specie onder de nokvorsten daardoor gaan brokkelen, en een pan die al net niet goed in de sluiting lag, kan een stukje schuiven. Ook direct contact komt voor: een kraan, hoogwerker of verhuislift die tegen je goot komt, of een ladder of steiger die tegen je goot is gezet. Lees ook <a href="/kennisbank/nokvorsten-los/">nokvorsten los</a> en <a href="/kennisbank/dakpan-kapot-of-verschoven/">dakpan kapot of verschoven</a>.`,
      ] },
      { kop: `Zo zie je het`, tekst: [
        `Kijk vanaf de straat met de zoom van je telefoon of de nokvorsten recht liggen en of er een pan scheef ligt of uitsteekt. Brokjes specie in de goot of op de stoep, en een goot die ineens lager hangt, zijn ook tekens. Op zolder zie je soms daglicht tussen de pannen waar dat eerst niet was. Kijk bij de eerste flinke bui of het droog blijft.`,
      ] },
      { kop: `Leg het meteen vast`, tekst: [
        `Maak foto's met de datum, van je dak vanaf de straat, van wat er in de goot of op de stoep ligt en van natte plekken binnen. Schrijf op wanneer er werd geheid of gesloopt en wanneer je het zag. Heeft de aannemer voor het werk een opname van je huis laten maken, een bouwkundige vooropname, vraag dan een kopie. Daarin staat hoe je huis er voor het werk bij lag.`,
      ] },
      { kop: `Meld het bij de aannemer`, tekst: [
        `Meld de schade schriftelijk bij de aannemer of bij de opdrachtgever van het werk, bijvoorbeeld de gemeente of de bouwer, met je foto's erbij. Een aannemer is in de regel verzekerd voor schade die hij bij anderen veroorzaakt. Wacht er niet te lang mee. Kom je er samen niet uit, kijk dan of je rechtsbijstandsverzekering je kan helpen, of vraag het Juridisch Loket om advies.`,
      ] },
      { kop: `Wat je zelf beter niet doet`, tekst: [
        `Ga niet zelf het dak op om een pan terug te duwen of specie bij te smeren. Dan maak je het makkelijk erger, en het is lastiger om later te laten zien wat er door het bouwwerk kwam. Laat het ook niet tot na de bouw liggen: een losse pan of nokvorst kan bij de volgende storm wegwaaien.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ik kijk wat er los of kapot is en maak foto's met een korte omschrijving van wat ik aantref, die je naar de aannemer of je verzekeraar kunt sturen. Of het door het bouwwerk komt, kan ik niet altijd met zekerheid zeggen. Wel zie ik vaak of een schade vers is of er al langer zit. Daarna leg ik verschoven pannen terug, vervang ik gebroken pannen door pannen die passen en zet ik losse nokvorsten weer vast. Zie <a href="/diensten/dakreparatie/">dakreparatie</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Dat hangt af van wat er los is: een paar pannen terugleggen is iets anders dan een hele nok opnieuw vastzetten. Stuur een foto van je dak vanaf de straat via WhatsApp, dan hoor je vooraf wat het kost. Die prijs en mijn foto's kun je meesturen als je de schade bij de aannemer meldt.`,
      ] },
    ],
    dienst: { label: `Bekijk: spoed dakreparatie (pannen, lood en nok)`, href: `/diensten/dakreparatie/` },
    faq: [
      { v: `Wie betaalt de schade aan mijn dak door heien in de straat?`, a: `Komt de schade door het bouwwerk, dan is vaak de partij die het werk uitvoert of laat uitvoeren ervoor aansprakelijk. Dat moet je wel aannemelijk maken, met foto's met de datum en het liefst een vooropname van voor het werk. Meld het schriftelijk bij de aannemer of de opdrachtgever.` },
      { v: `Er komt een bouwproject in mijn straat. Kan ik vooraf iets doen?`, a: `Ja. Maak foto's van je dak, je goot en je gevel van voor het werk, met de datum. Vraag of de aannemer een bouwkundige vooropname van je huis laat maken. Ligt er al een pan scheef of zit de nok los, laat dat dan liever voor het werk maken, dan is er later geen discussie over.` },
      { v: `De verhuislift van de buren heeft mijn goot geraakt. Wat nu?`, a: `Maak meteen foto's en vraag het verhuisbedrijf of de buren om hun gegevens. Een verhuisbedrijf is meestal verzekerd voor zulke schade. Hangt de goot scheef of lekt hij, stuur me dan een foto. Ik hang hem weer goed of vervang het stuk dat kapot is, en je hoort vooraf wat het kost.` },
    ],
  },
  {
    slug: `dak-omdekken`,
    datum: `2026-11-23`,
    titel: `Dak omdekken: wat is het?`,
    h1: `Dak omdekken: de pannen eraf, nieuwe latten en folie eronder, en je eigen pannen terug`,
    metaTitle: `Dak omdekken: wanneer is het slim? | Spoed Dak Service`,
    // 09-12-2026 ronde 4: omschrijving korter dan 155 tekens (scan 09-12: 163 tot 165 tekens).
    metaDescription: `Omdekken: de pannen eraf, nieuwe panlatten en op wens nieuwe folie, en dezelfde pannen terug. Wanneer dat zinvol is en wat je op zolder ziet.`,
    intro: `Zijn je dakpannen nog goed, maar is het hout of de folie eronder op, dan hoeft er niet meteen een heel nieuw dak op. Dan kun je je dak laten omdekken. Hieronder lees je wat dat is, wanneer het slim is, waaraan je het op zolder ziet en hoe ik het aanpak.`,
    secties: [
      { kop: `Wat is omdekken precies?`, tekst: [
        `Een pannendak bestaat uit lagen. Bij veel huizen ligt op het dakbeschot of de sporen een folie, daarop liggen tengels, de latjes die van de nok naar de goot lopen, en daaroverheen de panlatten waar de pannen aan hangen. Bij omdekken gaan de pannen er voorzichtig af, worden de oude panlatten vervangen en komt er als je dat wilt nieuwe folie met tengels onder. Daarna gaan je eigen pannen er weer op. Het verschil met een nieuw dak is dat je je pannen houdt, zodat je dak er vanaf de straat net zo uitziet als nu.`,
      ] },
      { kop: `Wanneer is het slim?`, tekst: [
        `Als de pannen zelf nog gaaf zijn, maar het eronder niet meer goed is. Bijvoorbeeld als er onder je pannen geen folie ligt, zoals bij veel oudere huizen, en het bij harde wind of stuifsneeuw op zolder nat wordt. Of als de folie die er ligt bros, gescheurd of verkleurd is. Ook als de panlatten zacht worden, doorbuigen of als de spijkers erin zijn doorgeroest, zodat pannen gaan schuiven of afzakken. Lees ook <a href="/kennisbank/dakpannen-zakken-af/">dakpannen zakken af</a> en <a href="/kennisbank/dakfolie-kapot/">dakfolie kapot of vergaan</a>.`,
      ] },
      { kop: `Wanneer het niet nodig is`, tekst: [
        `Gaat het om een paar losse of gebroken pannen, een nokvorst die los ligt of lood bij de schoorsteen, dan is een gewone reparatie genoeg, zie <a href="/diensten/dakreparatie/">dakreparatie</a>. Zijn de pannen zelf op, poreus, vol haarscheurtjes of schilferend na vorst, dan heeft terugleggen weinig zin, en zijn nieuwe pannen beter. Lees <a href="/kennisbank/poreuze-dakpannen/">poreuze dakpannen</a>. Ik zeg je eerlijk wat ik zie, ook als omdekken niet nodig is.`,
      ] },
      { kop: `Wat je zelf op zolder kunt zien`, tekst: [
        `Ga op een droge dag met een zaklamp naar zolder. Zie je de onderkant van de pannen, dan ligt er geen folie. Zie je wel folie, kijk dan of die heel is en of er licht doorheen komt. Kijk ook naar de latten: zijn ze donker, voelen ze zacht als je erop drukt, of hangen ze door? Liggen er brokjes, roest of zand op de zoldervloer onder de pannen? Maak er foto's van, daar heb ik meer aan dan aan een beschrijving. Lees ook <a href="/kennisbank/licht-tussen-dakpannen/">licht tussen de dakpannen</a> en <a href="/kennisbank/hoe-oud-is-mijn-dak/">hoe oud is mijn dak</a>.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ik werk dakvlak voor dakvlak. De pannen gaan er voorzichtig af en ik leg ze opzij. Daarna gaan de oude latten eraf, komen er als je dat wilt nieuwe folie en tengels op, en dan nieuwe panlatten op de afstand die bij jouw pannen past. Daarna gaan de pannen er weer op. Wat bij het afhalen breekt of al kapot was, vervang ik door een pan die in vorm en kleur past. Is een oude pan niet meer te krijgen, dan zeg ik eerlijk wat er kan. De nok, de randen en het lood rond de schoorsteen of een dakraam neem ik in dezelfde keer mee, want die moeten toch los. Ligt er aan het eind van een werkdag nog een stuk open, dan dek ik dat af, zodat het binnen droog blijft.`,
      ] },
      { kop: `Weer, zonnepanelen en isolatie`, tekst: [
        `Omdekken doe ik op droge dagen. Bij vorst, ijs of harde wind wacht ik even, want dan is het op het dak niet veilig. Liggen er zonnepanelen op dat dakvlak, dan moeten die er eerst af. Dat doet je installateur, en we stemmen vooraf af wanneer, zodat je dak niet langer open ligt dan nodig. Wil je het dak in dezelfde keer laten isoleren, dan doet een isolatiebedrijf dat. Daken isoleren doe ik zelf niet, maar we kunnen samen afspreken wie wanneer komt.`,
      ] },
      { kop: `Heb ik een vergunning nodig?`, tekst: [
        `Gaan je eigen pannen er weer op, dan verandert er van buiten niets, en dan is meestal geen vergunning nodig. Woon je in een monument of in een beschermd stadsgezicht, vraag het dan eerst na bij je gemeente. Meer lees je in <a href="/kennisbank/vergunning-dak-vernieuwen/">vergunning voor je dak</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Dat hangt af van hoe groot het dakvlak is, of er nieuwe folie bij komt, hoeveel pannen vervangen moeten worden en hoe goed ik erbij kan. Ik kom eerst kijken, en je hoort vooraf de vaste prijs. Stuur gerust eerst een paar foto's van je dak vanaf de straat en van de onderkant op zolder via WhatsApp.`,
      ] },
    ],
    dienst: { label: `Bekijk: dakrenovatie`, href: `/diensten/dakrenovatie/` },
    faq: [
      { v: `Wat is het verschil tussen omdekken en een nieuw dak?`, a: `Bij omdekken gaan je eigen pannen er weer op, en vernieuw ik wat eronder zit: de panlatten, en als je dat wilt de folie en de tengels. Bij een nieuw dak komen er ook nieuwe pannen. Omdekken kan als je pannen nog goed zijn. Zijn ze op, dan zeg ik dat eerlijk.` },
      { v: `Moet het hele dak in één keer?`, a: `Nee. Vaak is het ene dakvlak er slechter aan toe dan het andere, bijvoorbeeld de kant waar de meeste regen en wind op staat. Dan kan dat vlak eerst, en het andere later. Bij een rijtjeshuis kijk ik ook naar de aansluiting op het dak van de buren, zodat die dicht blijft.` },
      { v: `Wat als er pannen breken bij het afhalen?`, a: `Bij oude pannen breekt er bij het afhalen wel eens een. Die vervang ik door een pan die in vorm en kleur past. Liggen er pannen op die niet meer gemaakt worden, dan zoek ik eerst een pan die past. Lukt dat niet, dan kan ik een goede pan van een plek die je vanaf de straat niet ziet naar voren halen. Je hoort vooraf hoe ik het aanpak.` },
    ],
  },
  {
    slug: `zonnepanelen-eraf-dak-nakijken`,
    datum: `2026-11-23`,
    titel: `Gaan je zonnepanelen eraf?`,
    h1: `Je zonnepanelen gaan eraf: zo laat je je dak eronder nakijken en dichtmaken`,
    metaTitle: `Zonnepanelen eraf: wat moet er aan je dak? | Spoed Dak Service`,
    metaDescription: `Gaan je zonnepanelen eraf voor nieuwe panelen, een verhuizing of werk aan je dak? Dan zie je pas hoe de pannen eronder liggen. Waar je op let en wat ik herstel.`,
    intro: `Zonnepanelen liggen er vaak jaren, en al die tijd kijkt niemand naar de pannen eronder. Gaan ze eraf, omdat er nieuwe panelen komen, omdat je verhuist en ze meeneemt of omdat er aan je dak gewerkt moet worden, dan is dat het moment om te zien hoe je dak erbij ligt. Hieronder lees je wat je dan vaak tegenkomt, wie wat doet en hoe ik het dak weer dicht en netjes maak.`,
    secties: [
      { kop: `Wie haalt de panelen eraf?`, tekst: [
        `De panelen, de rails en de kabels haalt je installateur eraf, want aan de panelen zelf werk ik niet. Vraag hem ook of hij de dakhaken meeneemt als er geen panelen terugkomen: die haken zitten onder de pannen aan het dak vast en horen bij het montagesysteem. Spreek vooraf af wanneer hij komt, dan kunnen we de pannen kort daarna laten nakijken, zodat je dak niet langer dan nodig met open plekken ligt.`,
      ] },
      { kop: `Wat je onder de panelen vaak ziet`, tekst: [
        `Pannen bij de dakhaken. Een dakhaak gaat tussen twee pannen door naar buiten. Soms is er bij het leggen een stukje uit een pan geslepen om de haak erdoor te krijgen, of is een pan gebarsten toen er iemand op stond. Zolang de panelen erop lagen, viel dat niet op. Liggen ze er niet meer, dan kan het daar bij de eerste bui naar binnen lopen.`,
        `De plek waar de kabel het dak in ging. Liep de kabel onder een pan door naar zolder, dan ligt die pan vaak niet meer goed in de sluiting. Komen er geen panelen terug, dan moet die plek weer dicht.`,
        `Pannen die zijn gaan schuiven. Waar jarenlang een rail op de pannen drukte of waar iemand overheen liep, ligt een pan soms een stukje uit de sluiting.`,
        `Blad, nestmateriaal en vuil. Onder panelen blijft blad liggen, en soms hebben duiven er een nest gebouwd. Dat schuift bij een bui naar de goot. Zie <a href="/kennisbank/duiven-onder-zonnepanelen/">duiven onder je zonnepanelen</a>.`,
      ] },
      { kop: `Komen er nieuwe panelen op?`, tekst: [
        `Dan is dit het moment om kapotte, poreuze of verschoven pannen te laten vervangen, voordat de nieuwe panelen erop gaan. Daarna kom je er jaren niet meer goed bij. Lees ook <a href="/kennisbank/dak-nakijken-voor-zonnepanelen/">je dak laten nakijken voor zonnepanelen</a>. Stem met je installateur af wie wanneer komt.`,
      ] },
      { kop: `Komen er geen panelen terug?`, tekst: [
        `Dan moeten de open plekken dicht en moet het dakvlak er weer netjes bij liggen. Een pan waar een stuk uit is geslepen, vervang ik door een hele pan die in vorm en kleur past. Waar de kabel het dak in ging, leg ik de pan weer goed of vervang ik hem. Is een oude pan niet meer te krijgen, dan zoek ik een pan die past, of haal ik er een van een plek die je vanaf de straat niet ziet naar voren. Een nieuwe pan kan wel iets anders van kleur zijn dan de pannen die jaren onder de panelen lagen.`,
      ] },
      { kop: `En de goot?`, tekst: [
        `Lag het onderste paneel vlak boven de goot, dan zit daar vaak veel blad en vuil, en soms is de goot bij het leggen geraakt. Laat hem dan in dezelfde keer leegmaken en kijk of hij nog goed op afschot hangt. Zie <a href="/diensten/goten-reinigen/">dakgoot schoonmaken</a>.`,
      ] },
      { kop: `Lekte het al onder de panelen?`, tekst: [
        `Zag je de afgelopen tijd al een natte plek op zolder onder het deel met de panelen, zeg dat er dan bij. Dan kijk ik extra naar die plek als de panelen eraf zijn. Lees ook <a href="/kennisbank/lekkage-bij-zonnepanelen/">lekkage door of onder zonnepanelen</a>.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Stuur me een foto van je dak vanaf de straat, het liefst voordat de panelen eraf gaan, en zeg wanneer de installateur komt en of er nieuwe panelen terugkomen. Zijn ze eraf, dan kijk ik naar de pannen, de plek van de kabel, de nok en de goot, en vervang ik wat kapot of verschoven is. Je hoort vooraf wat het kost. Zie ook <a href="/diensten/dakpannen-vervangen/">dakpannen vervangen</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: dakpannen vervangen`, href: `/diensten/dakpannen-vervangen/` },
    faq: [
      { v: `Kan ik de panelen zelf van het dak halen?`, a: `Liever niet. Je staat dan op een schuin en vaak glad dak, met grote platen die bij wind gaan trekken, en de panelen zitten aan de stroom. Dat is werk voor je installateur. Daarna kijk ik naar de pannen.` },
      { v: `Hoe snel moet het dak dicht als de panelen eraf zijn?`, a: `Liefst voor de eerste flinke bui. Liggen er pannen met een uitgeslepen stuk of een open plek waar de kabel zat, dan kan het daar meteen binnenlopen. Spreek daarom vooraf af wanneer de installateur komt, dan plannen we de pannen kort daarna. Lekt het al, zet dan een bak op zolder onder die plek en stuur me een foto.` },
      { v: `De pannen onder mijn oude panelen zien er anders uit dan de rest. Is dat erg?`, a: `Meestal niet. Onder de panelen kwamen jarenlang minder zon en regen op de pannen, en daardoor kunnen ze er anders uitzien dan de rest van het dak. Dat zegt niets over of ze nog dicht zijn. Ik kijk of ze heel zijn en goed in de sluiting liggen. Daken schoonmaken doe ik zelf niet.` },
    ],
  },
  // 23-11-2026 ronde 4: wat kost een lekkende dakgoot repareren, zonder bedragen (Rens 03-11: geen gootprijzen).
  {
    slug: `wat-kost-dakgoot-repareren`,
    datum: `2026-11-23`,
    titel: `Wat kost een lekkende dakgoot repareren?`,
    h1: `Wat kost het om een lekkende dakgoot te laten repareren? Waar de prijs van afhangt`,
    metaTitle: `Dakgoot repareren: wat kost het? | Spoed Dak Service`,
    // 09-12-2026 ronde 4: omschrijving korter dan 155 tekens (scan 09-12: 163 tot 165 tekens).
    metaDescription: `Wat een lekkende dakgoot repareren kost, hangt af van waar hij lekt, zink of kunststof en de hoogte. Zo zie je wat er nodig is. De prijs hoor je vooraf.`,
    intro: `Lekt je dakgoot, dan wil je eerst weten wat het gaat kosten. Eén vast bedrag voor elke goot bestaat niet, want een losse verbinding in een lage kunststof goot is een heel andere klus dan een zinken bakgoot die op meer plekken lekt. Hieronder lees je wat de prijs bepaalt, welke reparaties er zijn en hoe je snel weet waar je aan toe bent.`,
    secties: [
      { kop: `Eerst: wat is er precies lek?`, tekst: [
        `De prijs hangt vooral af van wat er mis is. Druppelt het op één vaste plek, onder een naad, een hoek, het eindstuk of de uitloop naar de regenpijp, dan zit het lek meestal alleen daar. Loopt het water bij een bui over de voorkant, dan is de goot vaak niet lek maar vol, of hangt hij niet goed op afschot. En lekt hij op steeds meer plekken, dan is de goot zelf op. Hoe je dat herkent, lees je in <a href="/kennisbank/dakgoot-lekt/">dakgoot lekt</a>.`,
      ] },
      { kop: `De reparaties, van klein naar groot`, tekst: [
        `Een losse verbinding of een kapot hoekstuk in een kunststof goot vervangen is meestal de kleinste klus.`,
        `Een open naad of hoek in een zinken goot soldeer ik opnieuw dicht. Zie <a href="/diensten/dakgoot-solderen/">dakgoot solderen</a>.`,
        `Is een zinken dakgoot op meer plekken dun, maar hangt hij nog stevig, dan kan ik de dakgoot van binnen coaten, over het stuk dat lekt of over de hele lengte. Zie <a href="/diensten/dakgoot-coaten/">dakgoot van binnen coaten</a>.`,
        `Hangt de goot door of zit hij los van de beugels, dan hang ik hem weer op afschot naar de regenpijp, met nieuwe beugels waar dat nodig is.`,
        `Is de goot over een groot stuk doorgeroest, gescheurd of bros, dan is een nieuw stuk goot of een nieuwe goot de betere keus. Zie <a href="/diensten/dakgoot-vervangen/">dakgoot repareren of vervangen</a>.`,
      ] },
      { kop: `Wat de prijs verder bepaalt`, tekst: [
        `Hoe lang de goot is en hoeveel hoeken, eindstukken en regenpijpen erin zitten. Of hij van zink of kunststof is, of een bakgoot in de rand van het dak. Hoe hoog hij hangt en hoe goed ik erbij kan: een lage goot aan een aanbouw is sneller gedaan dan een goot hoog aan de voorgevel of boven een serre. En of het hout erachter nog gezond is. Is een gootlijst of klos zacht geworden, dan moet dat eerst hersteld worden voordat een goot weer goed hangt.`,
      ] },
      { kop: `Waarom ik hier geen bedrag noem`, tekst: [
        `Twee goten die er vanaf de straat hetzelfde uitzien, kunnen heel verschillend zijn. Daarom noem ik hier geen bedrag, maar kijk ik eerst naar jouw goot. Stuur me een foto van de goot vanaf de straat en, als het kan, van de plek waar het druppelt, het liefst tijdens of vlak na een bui. Vaak zie ik dan al wat het is. Je hoort de prijs voordat ik begin, en je beslist pas daarna.`,
      ] },
      { kop: `Wachten maakt het vaak duurder`, tekst: [
        `Een kleine lekkage in de goot lijkt onschuldig, maar het water loopt dan steeds op dezelfde plek langs de gevel of achter de goot de muur in. Op den duur wordt het hout van de gootlijst zacht, komen er groene strepen op de gevel en kan het binnen nat worden. Dan is er meer te herstellen dan alleen de goot. Lees ook <a href="/kennisbank/groene-strepen-gevel-onder-dakgoot/">groene strepen op de gevel</a> en <a href="/kennisbank/water-achter-dakgoot/">water achter de dakgoot</a>.`,
      ] },
      { kop: `Tot het gemaakt is`, tekst: [
        `Zet een bak onder de druppel als die op een terras of tegen de muur valt, en schuif binnen spullen weg als de muur nat wordt. Ga niet zelf met een ladder kitten of tapen, want op een natte goot houdt dat zelden. Meer lees je in <a href="/kennisbank/lekkende-dakgoot-tijdelijk-oplossen/">een lekkende dakgoot tijdelijk oplossen</a>. Of je verzekering meebetaalt, lees je bij <a href="/kennisbank/lekkende-dakgoot-verzekering/">een lekkende dakgoot en je verzekering</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: dakgoot repareren of vervangen`, href: `/diensten/dakgoot-vervangen/` },
    faq: [
      { v: `Is repareren goedkoper dan een nieuwe goot?`, a: `Meestal wel, als het lek op één of een paar plekken zit en de goot verder nog goed is. Lekt hij op steeds meer plekken of is hij doorgeroest, dan ben je met een nieuwe goot op termijn vaak beter uit. Dat zeg ik eerlijk als ik de goot heb gezien.` },
      { v: `Reken je per meter?`, a: `Nee. Je hoort één prijs voor de klus, nadat ik de goot op een foto of ter plekke heb gezien.` },
      { v: `Kan het repareren ook in de winter?`, a: `Op een droge dag zonder ijs in de goot meestal wel. Solderen en het van binnen coaten van een dakgoot kan alleen op een droge goot. Is het te nat of ligt er ijs, dan maak ik de goot vaak eerst leeg, zodat het water weer naar de regenpijp loopt, en kom ik op een droge dag terug.` },
    ],
  },
  // 23-11-2026 ronde 4: punten over het dak in een bouwkundig rapport (Rens 03-11: Dak-APK ook bij een huis dat iemand wil kopen).
  {
    slug: `dak-in-bouwkundig-rapport`,
    datum: `2026-11-23`,
    titel: `Dak in je bouwkundig rapport: wat nu?`,
    h1: `Je bouwkundig rapport noemt gebreken aan het dak: wat betekenen ze, en wat moet er echt gebeuren?`,
    metaTitle: `Dak in je bouwkundig rapport: wat nu? | Spoed Dak Service`,
    metaDescription: `Staan er in het bouwkundig rapport van je nieuwe huis punten over het dak, zoals losse nokvorsten of oud lood? Zo lees je ze en weet je wat er echt moet.`,
    intro: `Koop je een huis, dan laat je vaak een bouwkundige keuring doen. In het rapport staan dan ook punten over het dak, in korte zinnen en vaktermen. Wat betekent 'nokvorsten deels los' of 'geen onderdakfolie aanwezig', en hoe erg is dat? Hieronder lees je wat de punten die vaak in zo'n rapport staan meestal betekenen, wat snel moet en wat kan wachten, en hoe je er een prijs voor krijgt.`,
    secties: [
      { kop: `Eerst: hoe is het dak bekeken?`, tekst: [
        `Een bouwkundige keuring bekijkt het hele huis. Het dak wordt daarbij vaak vanaf de grond, vanuit een dakraam of met een camera aan een stok bekeken, en niet van dichtbij. Een punt in het rapport is dus vaak een aanwijzing om het beter te laten bekijken, en nog geen oordeel over wat er moet gebeuren. Staat er 'nader onderzoek aanbevolen' bij, laat het dak dan van dichtbij nakijken. Hoe dat gaat voordat de koop rond is, lees je in <a href="/kennisbank/dak-keuren-bij-huis-kopen/">dak keuren als je een huis koopt</a>.`,
      ] },
      { kop: `Punten over de pannen en de nok`, tekst: [
        `<strong>Pannen verschoven of gebroken.</strong> Een paar losse of kapotte pannen zijn meestal een kleine reparatie. Zie <a href="/kennisbank/dakpan-kapot-of-verschoven/">dakpan kapot of verschoven</a>.`,
        `<strong>Pannen poreus, verweerd of met mos.</strong> Dat zegt iets over de leeftijd van het dak, maar niet meteen dat het lekt. Lees <a href="/kennisbank/poreuze-dakpannen/">poreuze dakpannen</a>.`,
        `<strong>Nokvorsten los of specie gescheurd.</strong> Dit laat je meestal niet lang liggen, want bij een storm kan een losse vorst eraf waaien. Zie <a href="/kennisbank/nokvorsten-los/">losse nokvorsten</a>.`,
      ] },
      { kop: `Punten over lood, goten en het platte dak`, tekst: [
        `<strong>Lood verweerd, gescheurd of los.</strong> Rond de schoorsteen, een dakraam of langs een muur. Vaak hoeft alleen dat stuk vastgezet of vervangen te worden. Lees <a href="/kennisbank/lood-op-dak/">lood op je dak</a>.`,
        `<strong>Dakgoot lekt, hangt door of is vervuild.</strong> Een volle goot is een kwestie van leegmaken. Een lekke naad of een goot die doorhangt, is een reparatie. Zie <a href="/kennisbank/dakgoot-lekt/">dakgoot lekt</a>.`,
        `<strong>Dakbedekking van de aanbouw of garage aan het eind van de levensduur.</strong> Dat betekent dat de bedekking oud is. Lekt het nog niet, dan kan het vaak nog even, maar houd er rekening mee dat er de komende jaren iets moet gebeuren. Lees <a href="/kennisbank/plat-dak-vervangen-of-repareren/">plat dak repareren of vervangen</a>.`,
      ] },
      { kop: `Geen folie, of vochtplekken op zolder`, tekst: [
        `<strong>Geen onderdakfolie aanwezig.</strong> Bij veel oudere huizen ligt er onder de pannen geen folie. Dat is op zich geen gebrek, maar bij harde wind of stuifsneeuw kan er dan wat water of sneeuw op zolder komen. Wil je de zolder afwerken, dan is het slim om dat eerst te regelen. Lees <a href="/kennisbank/dak-omdekken/">dak omdekken</a> en <a href="/kennisbank/dak-nakijken-voor-zolder-verbouwen/">je dak nakijken voordat je de zolder verbouwt</a>.`,
        `<strong>Vochtplekken of sporen van lekkage op zolder.</strong> Vraag de verkoper of die plekken oud zijn en of het lek gemaakt is. Een oude, droge kring kan van een lek zijn dat al gerepareerd is. Lees ook <a href="/kennisbank/dak-lekt-huis-verkopen/">het dak lekt en je verkoopt je huis</a>.`,
      ] },
      { kop: `Wat moet snel, en wat kan wachten?`, tekst: [
        `Een lek, een losse nokvorst of een pan die kan vallen, laat je het liefst snel maken, zeker voor de winter. Verweerde pannen, oud lood dat nog dicht zit of een oude dakbedekking die nog niet lekt, kun je vaak plannen. Twijfel je, stuur dan het stuk uit het rapport en een paar foto's, dan zeg ik eerlijk wat ik ervan denk.`,
      ] },
      { kop: `Een prijs voor de punten uit het rapport`, tekst: [
        `Wil je weten wat de punten kosten voordat de koop rond is, bijvoorbeeld om met de verkoper te praten, stuur me dan via WhatsApp het stuk uit het rapport over het dak en de foto's die erin staan. Vaak kan ik dan al zeggen wat het ongeveer wordt. Wil je het precies weten, dan kijk ik met de <a href="/dak-apk/">Dak-APK</a> het hele dak na, met toestemming van de verkoper. Je hoort vooraf wat het kost. Heb je de sleutel al en lekt het, lees dan <a href="/kennisbank/huis-gekocht-dak-lekt/">huis gekocht en het dak lekt</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: de Dak-APK`, href: `/dak-apk/` },
    faq: [
      { v: `Moet ik alle punten uit het rapport laten maken?`, a: `Nee. Een rapport noemt alles wat de keurder opviel, ook kleine dingen en dingen die nog jaren mee kunnen. Laat eerst maken wat lekt of los zit, en plan de rest. Twijfel je, stuur dan het stuk over het dak, dan zeg ik eerlijk wat ik zou doen.` },
      { v: `Wat betekent 'nader onderzoek aanbevolen' bij het dak?`, a: `Dat de keurder iets zag wat hij van een afstand niet goed kon beoordelen, bijvoorbeeld bij de nok, het lood of de goot. Het betekent niet dat er iets kapot is, wel dat iemand het van dichtbij moet bekijken.` },
      { v: `Kan ik het dak nog laten nakijken als ik de sleutel al heb?`, a: `Ja. Stuur een paar foto's van je dak vanaf de straat en van de zolder, en het stuk uit het rapport. Dan zeg ik wat ik zie en wat er eerst moet.` },
    ],
  },
];

// Kort antwoord bovenaan een artikel. Geen bedragen.
export const KORT_ANTWOORD_6: Record<string, string> = {
  "welke-vakman-voor-je-dak": `Voor alles wat de regen buiten moet houden, zoals de pannen, de nok, het lood, de dakgoten, een plat dak en de kraag rond een pijp door het dak, bel je een dakdekker. Water dat ook na droge dagen druppelt, komt meestal uit een leiding: dan een loodgieter. De cv-ketel, een warmtepomp, zonnepanelen en de elektra zijn voor de installateur, het schoorsteenkanaal voor de schoorsteenveger en de stenen en voegen voor een metselaar.`,
  "mansardedak-lekt": `Bij een mansardedak, met onderaan een steil deel en daarboven een flauwer deel, zit een lek meestal bij de knik tussen die twee, waar lood of zink ligt, rond een raam in het steile deel of in de bakgoot onderaan. Binnen zie je het vaak boven in de kamer, waar de wand overgaat in het schuine stuk. Zet een emmer neer, ga niet zelf op het steile deel en stuur een foto van het dak en de natte plek.`,
  "serre-lekt": `Lekt je serre langs de muur van het huis, dan zit het meestal in de aansluiting tegen de gevel: een strook lood, loodvervanger of een profiel die los zit, of een kitnaad die is gescheurd. Ook een overlopende dakgoot of een regenpijp boven de serre kan het zijn. Komt het water tussen het glas of de platen binnen, dan is het werk voor de leverancier van de serre.`,
  "dakluik-lekt": `Lekt het bij je dakluik op een plat dak, dan zit het meestal in de opstaande rand waar de dakbedekking tegen omhoog loopt, in het rubber tussen het luik en de rand, of in water dat na een bui tegen het luik blijft staan. Druppelt het alleen op koude ochtenden, ook na een droge nacht, dan is het vaak condens.`,
  "welke-dakgoot-heb-ik": `Hangt er een goot met beugels voor de onderste rij pannen, dan heb je een hangende goot van zink of kunststof. Zie je alleen een houten lijst, dan ligt er vaak een bakgoot achter, en een brede houten bak op klossen is een mastgoot. Verholen goten, zakgoten en kilgoten liggen in of tussen de daken, en als die lekken, komt het water meestal binnen.`,
  "dak-winterklaar-maken": `Kijk vanaf de straat of de pannen en nokvorsten recht liggen, of het lood rond de schoorsteen strak zit en of de goot recht hangt. Kijk na een bui op zolder naar natte plekken. Laat de goot leegmaken als het blad gevallen is, en laat een losse pan of nokvorst vastzetten voordat het gaat vriezen en stormen. Ga niet zelf het dak op.`,
  "welk-soort-dak-heb-ik": `Twee schuine vlakken met een driehoekige muur aan de zijkant is een zadeldak, vier schuine vlakken een schilddak, één schuin vlak tegen de muur een lessenaarsdak en een dak met een knik een mansardedak. Een plat dak ligt bijna vlak. Een zadeldak lekt vaak bij de nok en de zijkanten, een schilddak bij de hoekvorsten, een lessenaarsdak bovenaan tegen de muur en een plat dak bij de afvoer en de randen.`,
  "dakgoot-lekt-aan-het-eind": `Lekt je dakgoot precies aan het uiteinde, op de hoek bij de zijgevel, dan zit het meestal in het eindstuk: de lijm of het rubber van een kunststof kapje is op, of de soldeernaad van een zinken goot is gescheurd. Vaak blijft er ook water bij het eind staan, omdat de goot niet goed naar de regenpijp afloopt. Dan is een nieuw eindstuk alleen niet genoeg, en moet de goot ook weer op afschot.`,
  "welke-dakbedekking-heb-ik": `Bitumen herken je aan banen met een overlap en vaak steentjes bovenop. EPDM is glad zwart rubber, meestal in één stuk met een aluminium rand. Zie je alleen grind, dan ligt de bedekking eronder, en een lichtgrijze, gladde bedekking is vaak een kunststof dakbaan. Welke het ook is: een plat dak lekt meestal bij de afvoer, de rand, de hoeken of waar het tegen een muur omhoog loopt.`,
  "daklekkage-vve": `Lekt het in je appartement door het dak, zet dan eerst een emmer neer en meld het meteen bij het bestuur of de beheerder van de VvE, met foto's en de datum. In een appartementengebouw is het dak in de regel van alle eigenaren samen, en de VvE geeft de opdracht voor de reparatie. Druppelt het binnen en is er niemand te bereiken, dan mag je de schade in de regel eerst laten beperken.`,
  "dakdekker-komt-niet-opdagen": `Komt je dakdekker niet, of heeft hij het werk niet afgemaakt, zorg dan eerst dat het binnen droog blijft: een lek of een open stuk dak laat je meteen dichtmaken of afdekken. Stuur de dakdekker daarna een bericht met wat er was afgesproken en een datum waarop je antwoord wilt, en bewaar de offerte, de appjes en de foto's. Komt hij dan nog niet, dan kun je het werk door een ander laten afmaken.`,
  "welke-golfplaten-heb-ik": `Grijze, stugge golfplaten zijn van vezelcement, en platen van voor 1994 kunnen asbest bevatten. Lichtere, buigzame platen in zwart, rood of groen zijn bitumen golfplaten, doorzichtige platen zijn lichtplaten van kunststof, en dunne gelakte platen zijn stalen dakplaten. Ga er niet op staan, kijk van binnen waar het druppelt en laat oude grijze platen eerst onderzoeken.`,
  "daklek-bij-je-ouders": `Lekt het bij je ouders, laat ze dan een emmer neerzetten, spullen weghalen en bij een lamp de groep uitzetten, maar niet de ladder of het dak op gaan. Vraag om een foto van de natte plek, en bel of app daarna zelf de dakdekker met het adres, wie er thuis is en wie het aanspreekpunt is. Spreek de prijs vooraf af, en laat je ouders niets afspreken met iemand die aanbelt.`,
  "hoe-oud-is-mijn-dak": `Het bouwjaar van je huis vind je in het WOZ-waardeloket of de BAG Viewer, maar je dak kan later vernieuwd zijn. Vraag het na bij de vorige eigenaar of de buren en kijk in de papieren van de aankoop. Op zolder zie je of er folie of dakplaten onder de pannen liggen, en buiten of de nok in specie ligt of droog met klemmen. Dat zegt veel over de leeftijd.`,
  "sneldekpannen-vervangen": `Sneldekpannen zijn grote, vrij vlakke pannen, vaak van beton, op veel huizen van na de oorlog. Zo'n dak lekt meestal bij een pan die is gaan schuiven of gebroken is, bij de randen waar de wind aan de pannen trekt, of bij een nok in oude specie. Eén kapotte pan is vaak te vervangen door een pan die in maat en profiel past. Zijn veel pannen op, dan is een dakvlak in één keer vernieuwen slimmer.`,
  "zinken-dak-lekt": `Een zinken dak, zoals op een erker, een luifel, een uitbouw of het platte deel van een ouder huis, lekt meestal bij een naad die open is gegaan, bij de strook langs de muur, bij een vol gootje aan de rand of op een plek waar het zink dun is geworden. Druppelt het alleen op koude ochtenden zonder regen, dan is het vaak condens. Smeer er geen kit op en loop er niet over, maar stuur een foto van het dak en de natte plek.`,
  "vochtplek-hoek-plafond-buitenmuur": `Een grijze waas of zwarte puntjes in de hoek van het plafond bij de buitenmuur, vooral in de winter en ook na droge dagen, is meestal condens in een koude hoek en geen daklek. Wordt de plek natter na regen, zit er een bruine kring of zit hij recht onder de goot, dan komt het water vaak van buiten: van een overlopende of lekkende goot, de dakrand of de onderste rij pannen.`,
  "schoorsteen-lekt-verzekering": `Lekt het bij de schoorsteen door een storm, dan valt de schade binnen vaak onder je opstalverzekering. Komt het door oud of gescheurd lood, open voegen of regen in een open kanaal, dan zien verzekeraars dat meestal als slijtage of onderhoud, en wordt vooral de reparatie zelf vaak niet vergoed. Maak foto's, schrijf de datum en het weer op en laat het lek snel dichtmaken.`,
  "dak-lekt-leegstaand-huis": `Staat een huis leeg, laat dan na elke flinke bui of storm iemand binnen kijken, ook op zolder. Lekt het, laat iemand met een sleutel een bak neerzetten en stuur de dakdekker foto's, het adres en wie de sleutel heeft. Een losse pan of nokvorst kan vaak gerepareerd worden zonder dat er iemand thuis is. Kijk in je polis of je moet melden dat het huis leeg staat.`,
  "lekt-tijdens-verbouwing": `Lekt het terwijl je dak openligt voor een verbouwing, vang het water dan op, zet bij een lamp of stopcontact de groep uit en bel meteen de aannemer of de uitvoerder: wie het dak openmaakt, hoort het in de regel ook dicht te houden. Maak foto's met de datum en meld het schriftelijk. Komt er niemand en blijft het binnenkomen, laat de open plek dan door een dakdekker afdekken.`,
  "droge-nok-of-specie": `Bij een nok in specie liggen de nokvorsten in dakmortel, die na veel jaren bros wordt, zodat er brokjes in de goot vallen en vorsten los gaan liggen. Bij een droge nok ligt er een strook over de nok en zit elke vorst met een klem vast. Daar gaat het mis als een klem losschiet of de strook scheurt. Allebei houden ze de nok dicht als ze goed liggen.`,
  "water-van-buren-op-je-dak": `Komt de regenpijp of het water van het dak van de buren uit op jouw dak, dan valt bij elke bui veel water op één plek. Op een plat dak slijt de dakbedekking daar sneller, op pannen kan een pan gaan schuiven. Praat eerst met de buren: meestal is hun pijp doortrekken tot in hun eigen goot of afvoer de oplossing. Lekt het al, laat dan eerst jouw kant dichtmaken.`,
  "blikseminslag-dak": `Is de bliksem op je dak ingeslagen, ga dan bij brand of rook naar buiten en bel 112, laat de elektra nakijken door een installateur en ga niet zelf het dak op. Kijk daarna vanaf de straat naar gebarsten pannen, een scheve nokvorst, los lood en de antenne. Een open plek wordt eerst afgedekt, daarna worden de kapotte pannen en het lood hersteld. Maak foto's voor je verzekeraar.`,
  "dakdekker-failliet-dak-lekt": `Bestaat de dakdekker die je dak deed niet meer, zoek dan in het Handelsregister van de KvK en in het Centraal Insolventieregister of het bedrijf failliet of gestopt is. Bij een faillissement kun je het werk in de regel niet meer door dat bedrijf laten herstellen. Zorg eerst dat het binnen droog blijft, maak foto's, zoek de offerte en factuur op en laat het lek door een andere dakdekker maken.`,
  "dak-schade-door-bouw-in-de-buurt": `Liggen er pannen scheef, brokjes specie in de goot of hangt de goot lager sinds er in je straat wordt geheid, gesloopt of gebouwd, maak dan foto's met de datum en meld het schriftelijk bij de aannemer of de opdrachtgever. Vraag of er een vooropname van je huis is gemaakt. Ga niet zelf het dak op, en laat losse pannen en nokvorsten op tijd vastzetten, voor de volgende storm.`,
  "dak-omdekken": `Omdekken betekent dat je eigen dakpannen eraf gaan en daarna terugkomen, terwijl ik eronder vernieuw wat op is: de panlatten, en als je dat wilt ook folie en tengels. Het is zinvol als de pannen nog gaaf zijn, maar er geen folie onder ligt of de latten zacht zijn. Zijn de pannen zelf op, dan zijn nieuwe pannen beter.`,
  "zonnepanelen-eraf-dak-nakijken": `Gaan je zonnepanelen eraf, dan haalt je installateur de panelen, de rails en de kabels weg. Daarna zie je pas hoe de pannen eronder liggen: vaak is er bij een dakhaak een pan uitgeslepen of gebarsten, ligt de pan waar de kabel naar binnen ging niet meer goed, of zit de goot eronder vol. Komen er nieuwe panelen, laat kapotte pannen dan eerst vervangen. Komen er geen terug, dan moeten de open plekken dicht.`,
  "wat-kost-dakgoot-repareren": `Wat een lekkende dakgoot repareren kost, hangt af van wat er lek is, of de goot van zink of kunststof is, hoe lang hij is en hoe goed ik erbij kan. Een losse naad of hoek is meestal een kleine klus, een goot die op veel plekken lekt meer werk. Stuur een foto van de goot, dan hoor je de prijs voordat ik begin.`,
  "dak-in-bouwkundig-rapport": `Een punt over het dak in een bouwkundig rapport is vaak een aanwijzing om het van dichtbij te laten bekijken, want bij een keuring wordt het dak meestal van een afstand bekeken. Losse nokvorsten, een lek of een pan die kan vallen, laat je snel maken. Verweerde pannen, oud lood dat nog dicht zit of een dak zonder folie kun je meestal plannen.`,
};

// Artikelen en korte antwoorden uit artikelen-extra-7.ts (sinds 24-11-2026) erachter, zodat ze via artikelen-extra-5.ts in ARTIKELEN en KORT_ANTWOORD komen.
ARTIKELEN_EXTRA_6.push(...ARTIKELEN_EXTRA_7.filter((x) => !ARTIKELEN_EXTRA_6.some((a) => a.slug === x.slug)));
Object.assign(KORT_ANTWOORD_6, KORT_ANTWOORD_7);
