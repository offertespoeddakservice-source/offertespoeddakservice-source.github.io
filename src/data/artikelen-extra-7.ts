/**
 * Nieuwe kennisartikelen en korte antwoorden sinds 24-11-2026.
 * artikelen-extra-6.ts zet ze achter ARTIKELEN_EXTRA_6 en in KORT_ANTWOORD_6.
 * 24-11-2026 ronde 1: de schade-expert van je verzekeraar komt naar je dak kijken.
 * 24-11-2026 ronde 2: je lichtbuis of daglichtbuis lekt.
 * 24-11-2026 ronde 5: het lekt bij de zonneboiler op je dak.
 * 30-11-2026 ronde 2: kan een dakdekker in de regen werken?
 * 01-12-2026 ronde 4: het lekt bij je gashaard of sfeerhaard als het regent.
 * 01-12-2026 ronde 4: je dakraam lekt sinds er een rolluik of screen op zit.
 * 02-12-2026 ronde 1: je zinken regenpijp of een stuk dakgoot is gestolen.
 * 08-12-2026 ronde 1: water uit een ventiel of bij de ventilatiebox als het regent.
 * 08-12-2026 ronde 2: een nieuwe dakgoot aan een rijtjeshuis, alleen jouw stuk of samen met de buren.
 * 11-12-2026 ronde 2: je dakgoot lekt na een vorstperiode.
 */
import type { Artikel } from "./artikelen";

export const ARTIKELEN_EXTRA_7: Artikel[] = [
  {
    slug: `schade-expert-dak`,
    datum: `2026-11-24`,
    titel: `De schade-expert komt naar je dak kijken`,
    h1: `De verzekeraar stuurt een schade-expert voor je dak: hoe gaat dat, en wat regel je vooraf?`,
    metaTitle: `Schade-expert voor je dak: hoe gaat dat? | Spoed Dak Service`,
    metaDescription: `Stuurt je verzekeraar een schade-expert na stormschade of een lek? Zo bereid je het bezoek voor, zie je of het lek al dicht mag en lees je zijn rapport.`,
    intro: `Na stormschade of een flinke lekkage stuurt je verzekeraar soms een schade-expert langs. Die bekijkt wat er kapot is, hoe het is gekomen en wat het herstel mag kosten. Voor de meeste mensen is dat de eerste keer, en dan wil je weten wat hij doet, wat je klaarlegt en of je het lek al mag laten maken. Hieronder lees je hoe het meestal gaat.`,
    secties: [
      { kop: `Wanneer stuurt de verzekeraar een expert?`, tekst: [
        `Bij een kleine schade vraagt je verzekeraar meestal alleen foto's en een rekening of offerte. Gaat het om een groter bedrag, is niet duidelijk hoe de schade is ontstaan, of twijfelt de verzekeraar of het storm was of slijtage, dan sturen ze vaak een schade-expert. Die werkt in opdracht van de verzekeraar, bekijkt de schade en schrijft er een rapport over. Hij beslist niet zelf over je uitkering, maar zijn rapport weegt wel zwaar.`,
      ] },
      { kop: `Mag het lek al dicht voordat de expert er is?`, tekst: [
        `In de regel wel, en vaak wordt dat zelfs van je verwacht. Ligt je dak open of komt er water binnen, laat dat dan eerst dichtmaken of afdekken, zodat er niet meer schade bijkomt. Maak vooraf foto's, binnen en vanaf de straat, en gooi kapotte pannen, stukken lood of nokvorsten niet weg. De nette reparatie, zoals een groter stuk dak vervangen, laat je liever wachten tot je verzekeraar akkoord heeft gegeven. Twijfel je, bel dan eerst je verzekeraar en vraag hoe zij het willen. Wat je meteen zelf kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Wat leg je klaar voor het bezoek?`, tekst: [
        `De datum en het tijdstip van de schade, en wat voor weer het was: storm, een hoosbui of hagel.`,
        `Foto's en filmpjes van vlak na de schade: de natte plek binnen, het plafond, de zolder en je dak vanaf de straat.`,
        `Wat er naar beneden kwam, zoals een kapotte pan, een nokvorst of een stuk lood.`,
        `De rekening van de noodreparatie en, als je die al hebt, de prijs voor de nette reparatie.`,
        `Een vrije doorgang naar de zolder en naar de plek binnen waar het nat werd.`,
      ] },
      { kop: `Waar kijkt de expert naar?`, tekst: [
        `Vooral naar de oorzaak. Bij storm kijkt hij of het die dag echt zo hard waaide als in je polis staat, en of de schade daarbij past. Bij een lek kijkt hij of het water plotseling binnenkwam of dat het er al langer zat: oude kringen op het plafond, zwart geworden hout of lood dat al jaren los zat, zien verzekeraars vaak als slijtage. Verder kijkt hij wat er binnen en aan het dak beschadigd is, en of de prijs voor het herstel redelijk is. Waarom een verzekeraar soms niet betaalt, lees je in <a href="/kennisbank/verzekering-betaalt-daklekkage-niet/">de verzekering betaalt het lek niet</a>.`,
      ] },
      { kop: `Wat ik voor je doe`, tekst: [
        `Als ik het lek dichtmaak of je dak herstel, maak ik foto's van wat ik aantref en van wat ik doe, met een korte omschrijving van de schade en van de oorzaak zoals ik die zie. Die kun je doorsturen naar je verzekeraar of de expert. Voor de nette reparatie hoor je vooraf wat het kost, zodat je die prijs kunt doorgeven voordat er iets gebeurt. Wat je verzekering meestal wel en niet vergoedt, lees je in <a href="/kennisbank/daklekkage-verzekering/">daklekkage en je verzekering</a>.`,
      ] },
      { kop: `Ben je het niet eens met het rapport?`, tekst: [
        `Vraag het rapport op en lees goed wat er over de oorzaak staat. Klopt er iets niet, reageer dan schriftelijk en stuur je eigen foto's mee. In veel polissen staat dat je bij onenigheid een eigen expert mag inschakelen, een contra-expert. Kijk in je polis wat daarvoor geldt en wie die kosten betaalt. Heb je een rechtsbijstandsverzekering, dan kun je daar ook om advies vragen.`,
      ] },
    ],
    dienst: { label: `Bekijk: stormschade aan je dak`, href: `/diensten/stormschade/` },
    faq: [
      { v: `Moet ik thuis zijn als de expert komt?`, a: `Meestal wel, want hij wil de schade binnen zien en vaak ook op zolder kijken. Kun je er zelf niet bij zijn, vraag dan of iemand met een sleutel er kan zijn, en spreek dat af met je verzekeraar.` },
      { v: `De expert kan pas over een week komen. Moet het lek zo lang blijven?`, a: `Nee. Laat een open plek of een lek eerst dichtmaken of afdekken, zodat er niet meer schade bijkomt. Maak vooraf foto's, bewaar wat kapot is en laat je verzekeraar weten dat er een noodreparatie is gedaan.` },
      { v: `Gaat de expert zelf het dak op?`, a: `Dat verschilt. Vaak kijkt hij vanaf de grond, vanuit een dakraam of met een camera aan een lange stok. Daarom zijn jouw foto's van vlak na de schade, en die van de dakdekker die het dichtmaakte, zo nuttig.` },
    ],
  },
  {
    slug: `lichtbuis-lekt`,
    datum: `2026-11-24`,
    titel: `Lichtbuis of daglichtbuis lekt?`,
    h1: `Je lichtbuis of daglichtbuis lekt: de aansluiting op het dak, de koepel of condens?`,
    metaTitle: `Lichtbuis of daglichtbuis lekt? | Spoed Dak Service`,
    metaDescription: `Druppelt het uit je lichtbuis of langs het rooster in je plafond? Meestal zit het in de aansluiting op het dak, soms in de koepel, en vaak is het condens.`,
    intro: `Een lichtbuis, ook wel daglichtbuis of lichttunnel genoemd, brengt daglicht via een glanzende buis van het dak naar een gang, overloop of badkamer. Bovenop het dak zit een kleine koepel, en onderaan in je plafond een rond rooster. Druppelt het daar, dan komt het water meestal niet door de buis zelf. Hieronder lees je waar het meestal zit, hoe je condens herkent en wie je belt.`,
    secties: [
      { kop: `Lekt het nu? Eerst dit`, tekst: [
        `Zet een bak of een handdoek onder het rooster en haal spullen weg die nat kunnen worden. Zit er een lampje in of naast het rooster, zet dan in de meterkast de groep van die ruimte uit en raak niets aan. Ga niet zelf het dak op. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Waar het meestal lekt`, tekst: [
        `Bij de aansluiting op een pannendak. De buis gaat door het dak met een kraag of plaat die over de pannen ligt, net als bij een pijp door het dak. Ligt die kraag niet meer goed over de pannen, is de rand losgekomen of is een pan ernaast gaan schuiven, dan loopt het regenwater langs de buitenkant van de buis naar binnen. Lees ook <a href="/kennisbank/lekkage-bij-dakdoorvoer/">lekkage bij een dakdoorvoer</a>.`,
        `Bij de aansluiting op een plat dak. Daar staat de buis in een opstaande rand die in de dakbedekking is opgenomen. Laat die aansluiting los, of blijft er na een bui water tegen de rand staan, dan komt het erachter. Dat werkt net zo als bij een <a href="/kennisbank/lichtkoepel-lekt/">lichtkoepel die lekt</a>.`,
        `Bij de koepel zelf. Is de kleine koepel bovenop gebarsten, bijvoorbeeld door hagel, of zit hij niet goed meer vast, dan kan het er bij een bui in regenen. Zie ook <a href="/kennisbank/hagelschade-dak/">hagelschade aan je dak</a>.`,
        `Bij de verbindingen in de buis. Op zolder bestaat de buis vaak uit een paar delen die in elkaar schuiven. Zit daar een kier, dan komt er warme, vochtige lucht uit huis in de buis, en dat geeft condens.`,
      ] },
      { kop: `Lek of condens?`, tekst: [
        `Een lichtbuis loopt vaak door een koude zolder. Komt er warme, vochtige lucht uit de badkamer of de gang in de buis, dan slaat die neer tegen de koude binnenkant en druppelt het terug naar het rooster. Dat lijkt op een lek, maar het water komt van binnen.`,
        `Het verschil: condens zie je vooral op koude ochtenden, ook als het dagen droog is, vaak als druppels of een waas in het rooster. Een lek komt bij of vlak na regen, en dan is op zolder de buitenkant van de buis nat, vanaf het dak naar beneden. Meer over het verschil lees je in <a href="/kennisbank/condens-of-lekkage-op-zolder/">condens of lekkage op zolder</a>.`,
      ] },
      { kop: `Zo kijk je zelf`, tekst: [
        `Ga na een bui met een zaklamp naar zolder en kijk langs de buitenkant van de buis. Is het hout of de folie rond de plek waar de buis door het dak gaat nat, dan zit het in de aansluiting. Is alleen de binnenkant nat, of zit er een waas in het rooster, dan is het vaker condens. Kijk vanaf de straat met de zoom van je telefoon of de koepel heel is en recht staat, en of de pannen eromheen netjes liggen. Maak van alles een foto.`,
      ] },
      { kop: `Wie doet wat?`, tekst: [
        `De aansluiting van de buis op het dak, dus de kraag of de rand en de pannen eromheen, is dakdekkerswerk, net als de aansluiting rond een dakraam of een pijp door het dak. Die kijk ik na en maak ik weer dicht. De buis, het rooster en de koepel zelf horen bij de leverancier of de installateur die de lichtbuis heeft geplaatst. Is hij nog maar kort geleden geplaatst, meld het lek dan eerst daar. Twijfel je, stuur me dan een foto van de buis op zolder en van je dak vanaf de straat via WhatsApp, dan zeg ik eerlijk wat ik zie.`,
      ] },
      { kop: `Wat je beter niet doet`, tekst: [
        `Smeer geen kit rond de koepel of de kraag. Dat houdt vaak maar een paar maanden, en daarna moet het er weer af voordat de aansluiting goed gemaakt kan worden. Duw op zolder niet tegen de buis om te kijken, want de delen schuiven makkelijk uit elkaar. En ga niet zelf het dak op, zeker niet als het nat of glad is.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Dat hangt af van waar het zit en hoe goed ik erbij kan. Een pan naast de kraag die is gaan schuiven, is een andere klus dan een aansluiting op een plat dak die opnieuw moet. Je hoort vooraf wat het kost, voordat er iets gebeurt. Richtprijzen voor andere klussen staan op de <a href="/prijzen/">prijzenpagina</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: lekkend dakraam repareren`, href: `/diensten/dakraam-lekkage/` },
    faq: [
      { v: `Is water uit mijn lichtbuis spoed?`, a: `Druppelt het flink, of zit er een lampje in of naast het rooster, dan wel: zet in de meterkast de groep uit, vang het water op en stuur me een foto via WhatsApp. Zijn het een paar druppels op een koude ochtend en is het verder droog, dan is het vaak condens en kan het wachten.` },
      { v: `Mijn lichtbuis druppelt alleen in de winter. Lekt hij?`, a: `Meestal niet. In de winter is de buis op zolder koud, en dan slaat vocht uit huis er aan de binnenkant tegen neer. Vraag de leverancier of installateur of de verbindingen in de buis dicht zijn en of de buis op zolder geïsoleerd kan worden. Wordt het juist nat bij regen, ook in de zomer, dan zit het eerder in de aansluiting op het dak.` },
      { v: `De lichtbuis zit er pas een paar maanden in en lekt al. Wie lost dat op?`, a: `Meld het eerst bij wie hem heeft geplaatst, met foto's van de natte plek en van je dak vanaf de straat. Die moet in de regel terugkomen om het goed te maken. Komt er niemand, of bestaat het bedrijf niet meer, stuur me dan een foto, dan kijk ik naar de aansluiting op het dak.` },
    ],
  },
  {
    slug: `zonneboiler-lekt`,
    datum: `2026-11-24`,
    titel: `Lekt het bij je zonneboiler op het dak?`,
    h1: `Het lekt bij de zonneboiler op je dak: de doorvoer van de leidingen, een pan bij de beugels, of de installatie zelf?`,
    metaTitle: `Zonneboiler lekt bij regen? Zo vind je het | Spoed Dak Service`,
    metaDescription: `Druppelt het op zolder langs de leidingen van je zonneboiler? Bij regen zit het vaak in de doorvoer of een pan bij de beugels. Zo zie je wie je belt.`,
    intro: `Een zonneboiler verwarmt je water met de zon. Op het dak ligt een collector, een paneel of een rij glazen buizen, en daarvandaan lopen twee leidingen door het dak naar het vat op zolder of in een kast. Wordt het nat bij die leidingen, dan wil je weten of het regenwater van buiten is of vloeistof uit de installatie. Hieronder lees je hoe je dat ziet, waar het bij regen meestal zit en wie je belt.`,
    secties: [
      { kop: `Lekt het nu? Eerst dit`, tekst: [
        `Zet een bak met een doek erin onder de druppel en haal spullen weg die nat kunnen worden. Komt het water bij een lamp, een stopcontact of de pomp en de regeling bij het vat, zet dan in de meterkast de groep uit en raak niets aan. Draai niet zelf aan kranen of ventielen van de installatie en ga niet het dak op. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Regenwater of vloeistof uit de installatie?`, tekst: [
        `Dit is de eerste vraag, want het bepaalt wie je belt. Wordt het alleen nat bij of vlak na regen, en is de buitenkant van de leiding of het hout eromheen nat van boven naar beneden, dan komt er regenwater van buiten naar binnen. Dat is dakwerk.`,
        `Druppelt het ook op droge dagen, of juist als de zon op het dak staat, dan lekt eerder de installatie zelf: een koppeling, een leiding of het vat. In veel zonneboilers zit geen gewoon water maar een vloeistof die niet bevriest. Voelt het druppelwater wat glad of plakkerig aan, of geeft een drukmetertje bij het vat een lagere druk aan dan normaal, dan is dat een aanwijzing. Dat is werk voor je installateur.`,
        `Op koude dagen kan er ook condens op een leiding staan die niet goed is geïsoleerd. Dat zie je als druppels over de hele leiding, ook ver van de plek waar hij door het dak gaat. Lees ook <a href="/kennisbank/condens-of-lekkage-op-zolder/">condens of lekkage op zolder</a>.`,
      ] },
      { kop: `Waar het bij regen meestal lekt`, tekst: [
        `Bij de doorvoer van de leidingen. De leidingen gaan samen of apart door het dak, meestal door een speciale doorvoerpan met een kraag. Is de kraag hard of gescheurd, of sluit de pan niet goed aan op de pannen eromheen, dan loopt het regenwater langs de leiding naar binnen. Dat werkt net zo als bij <a href="/kennisbank/lekkage-bij-dakdoorvoer/">lekkage bij een dakdoorvoer</a>.`,
        `Bij de beugels. De collector staat op beugels die tussen de pannen door aan het dak vastzitten. Is daar bij het plaatsen een pan gebarsten of een stukje uitgeslepen, of ligt een pan niet meer goed in de sluiting, dan waait de regen eronder. Dat is hetzelfde als bij <a href="/kennisbank/lekkage-bij-zonnepanelen/">lekkage bij zonnepanelen</a>.`,
        `Boven de collector. Blijft er blad liggen tussen de collector en de pannen erboven, dan kan het water bij een flinke bui opzij onder de pannen lopen.`,
      ] },
      { kop: `Zo kijk je zelf`, tekst: [
        `Ga tijdens of vlak na een bui met een zaklamp naar zolder en kijk waar de leidingen door het dak komen. Is het hout of de folie rond die plek nat, dan zit het in de doorvoer. Is het nat onder de plek waar een beugel zit, of een eind van de leidingen vandaan, dan is het eerder een pan. Maak vanaf de straat met de zoom van je telefoon een foto van de collector en de pannen eromheen. Stuur beide foto's via WhatsApp, dan zie ik vaak al waar het zit.`,
      ] },
      { kop: `Wie doet wat?`, tekst: [
        `De collector, de leidingen, de vloeistof en het vat horen bij je installateur. Is de zonneboiler pas geplaatst, meld het lek dan eerst bij wie hem heeft geplaatst. De pannen rond de beugels en de doorvoer waar de leidingen door het dak gaan, zijn dakwerk. Die maak ik weer dicht: een gebarsten of verschoven pan vervang ik of leg ik terug, en een kraag of doorvoerpan die op is, vervang ik. Moet de collector er even af om bij de pannen te komen, dan doet je installateur dat. Twijfel je wie je nodig hebt, kijk dan bij <a href="/kennisbank/welke-vakman-voor-je-dak/">wie je belt voor welk werk aan je dak</a>.`,
      ] },
      { kop: `Is de zonneboiler weggehaald?`, tekst: [
        `Wordt een oude zonneboiler weggehaald, bijvoorbeeld omdat er een warmtepomp of zonnepanelen komen, dan blijven er open plekken in het dak over: waar de leidingen door het dak gingen en waar de beugels zaten. Is dat niet goed dichtgemaakt, dan lekt het daar bij de eerste flinke bui. Ik maak de doorvoer dicht en leg er pannen in die bij je dak passen. Wat je na het weghalen van panelen verder nakijkt, lees je in <a href="/kennisbank/zonnepanelen-eraf-dak-nakijken/">zonnepanelen eraf: wat moet er aan je dak</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Dat hangt af van wat er lek is en hoe goed ik erbij kan. Een pan bij een beugel vervangen is een andere klus dan een nieuwe doorvoer rond de leidingen. Je hoort vooraf wat het kost, voordat er iets gebeurt.`,
      ] },
    ],
    dienst: { label: `Bekijk: dakdoorvoer plaatsen of repareren`, href: `/diensten/dakdoorvoer/` },
    faq: [
      { v: `Is een lekkende zonneboiler spoed?`, a: `Druppelt het flink, of komt het water bij de elektra, dan wel: zet de groep uit, vang het water op en bel of app me met een foto. Lekt de installatie zelf en zakt de druk, bel dan ook je installateur. Zijn het een paar druppels na een bui en blijft het verder droog, dan kan het vaak een paar dagen wachten.` },
      { v: `De zonneboiler is pas geplaatst en nu lekt het. Wie lost dat op?`, a: `Meld het eerst bij het bedrijf dat hem heeft geplaatst, met foto's van de natte plek en van je dak vanaf de straat. Lekkage door het plaatsen hoort dat bedrijf in de regel zelf op te lossen. Komt er niemand, of bestaat het bedrijf niet meer, stuur me dan een foto. Dan kijk ik naar de pannen en de doorvoer.` },
      { v: `Kun je de leidingen van mijn zonneboiler ook verleggen of afkoppelen?`, a: `Nee, aan de installatie zelf werk ik niet. Dat doet je installateur. Ik doe het stuk dak: de doorvoer waar de leidingen door het dak gaan en de pannen eromheen. Spreek vooraf af wie wat doet, dan ligt je dak niet langer open dan nodig.` },
    ],
  },
  {
    slug: `lek-repareren-in-de-regen`,
    datum: `2026-11-30`,
    titel: `Kan een dakdekker in de regen werken?`,
    h1: `Het lekt en het blijft regenen: wat een dakdekker in de regen wel en niet kan`,
    metaTitle: `Kan een dakdekker in de regen werken? | Spoed Dak Service`,
    metaDescription: `Lekt je dak terwijl het blijft regenen? Wat ik in de regen al doe zodat het binnen droog blijft, wat moet wachten op een droge dag en wat jij intussen doet.`,
    intro: `Het regent al de hele dag, en nu druppelt het binnen. Dan wil je weten of een dakdekker nu kan komen, of dat je moet wachten tot het droog is. Het korte antwoord: het eerste deel kan meestal gewoon in de regen, de nette reparatie soms niet. Hieronder lees je wat wel kan, wat moet wachten, wanneer ik het dak niet op ga en wat jij intussen doet.`,
    secties: [
      { kop: `Wat in de regen meestal wel kan`, tekst: [
        `Het belangrijkste bij een lek is dat het binnen droog blijft, en dat lukt vaak ook als het regent. Een verschoven pan leg ik terug in de sluiting, en een gebroken pan vervang ik door een die past: pannen leggen kan op een nat dak. Een open plek, bijvoorbeeld waar een pan of nokvorst is weggewaaid, dek ik af en zet ik stevig vast. Zit een goot, een kilgoot of de afvoer van een plat dak vol blad, dan maak ik die leeg, zodat het water weer weg kan in plaats van onder de pannen of over de rand te lopen.`,
        `Zo'n eerste stap is vaak genoeg om het binnen droog te krijgen. Hoe dat werkt en hoe lang zo'n afdekking houdt, lees je bij <a href="/kennisbank/noodreparatie-dak/">noodreparatie aan je dak</a>.`,
      ] },
      { kop: `Wat moet wachten op een droge dag`, tekst: [
        `Een paar dingen hechten alleen op een droge, schone ondergrond. Lood of loodvervanger dat opnieuw vast moet, kitnaden, de dakbedekking van een plat dak, een coating in de goot en een naad in een zinken goot die opnieuw gesoldeerd moet worden: dat doe ik op een droge dag. Ook nokvorsten opnieuw aansmeren met dakmortel wacht op een dag zonder regen en zonder vorst.`,
        `Doe je zulk werk toch in de regen, dan laat het na een paar weken weer los, en dan lekt het opnieuw. Daarom maak ik die plek eerst waterdicht, en kom ik op een droge dag terug voor de nette reparatie. Je hoort vooraf wat beide stappen kosten.`,
      ] },
      { kop: `Wanneer ik het dak niet op ga`, tekst: [
        `Bij onweer, harde windstoten, ijs of sneeuw op het dak ga ik niet naar boven, ook niet als het binnen lekt. Een nat dak met mos erop is glad, en een windstoot trekt je zo van de ladder. Dan zeg ik eerlijk dat het nog niet kan, wat je binnen doet om de schade klein te houden en wanneer ik wel kan komen.`,
        `Werken in de kou heeft nog meer haken en ogen. Lees daarvoor <a href="/kennisbank/dak-repareren-in-de-winter/">je dak repareren in de winter</a>.`,
      ] },
      { kop: `Wat jij doet terwijl het regent`, tekst: [
        `Zet een emmer of bak onder de druppel, met een doek erin tegen het spatten, en schuif spullen en meubels opzij. Druppelt het bij een lamp, spotje of stopcontact, zet dan in de meterkast de groep van die kamer uit. Bolt het plafond op, ga er dan niet onder staan. Ga niet zelf het dak op en leg er geen zeil over, want op een nat dak glijd je zo uit. Wat je binnen en op zolder wel veilig kunt doen, lees je in <a href="/kennisbank/daklek-tijdelijk-dichten/">daklek tijdelijk dichten</a>.`,
        `Maak een foto van de natte plek en, als het lukt, van je dak vanaf de straat, en stuur die via WhatsApp. Zeg erbij of het bij elke bui gebeurt of alleen bij harde wind. Dan zie ik vaak al waar ik moet zoeken en wat ik mee moet nemen. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: daklekkage opsporen en repareren`, href: `/diensten/daklekkage/` },
    faq: [
      { v: `Is een reparatie in de regen net zo goed als op een droge dag?`, a: `Een pan terugleggen of vervangen wel. Lood, kit, dakbedekking en een coating in de goot hechten alleen op een droge ondergrond. Die plek maak ik in de regen eerst waterdicht, en de nette reparatie doe ik op een droge dag, zodat er niets loslaat.` },
      { v: `Moet ik met bellen wachten tot het droog is?`, a: `Nee. Bel of app als het binnen druppelt, ook als het nog regent. Wachten maakt de schade binnen vaak groter, zoals natte isolatie of een plafond dat opbolt. Ik zeg je eerlijk wat er nu kan en wat op een droge dag moet.` },
      { v: `Het blijft dagen regenen. Hoe lang houdt een afdekking het dan?`, a: `Een afdekking is bedoeld om het binnen droog te houden tot er een droge dag komt voor de nette reparatie. Hoe lang hij het houdt, hangt af van de plek op het dak en van de wind. Waait het hard, kijk dan vanaf de straat of hij er nog strak op ligt, en stuur me een foto als je twijfelt.` },
      // 03-12-2026 ronde 4: wie-vraag voor bezoekers, Google en AI ('kan een dakdekker in de regen werken' 90 vertoningen op plek 55,8). Opnieuw tip 21 van ronde 2, nu zonder de taalfout.
      { v: `Welke dakdekker in de regio Den Bosch komt bij een lek als het blijft regenen?`, a: `Dat ben ik: Rens, eigenaar van Spoed Dak Service, dakdekker uit 's-Hertogenbosch. Druppelt het binnen terwijl het blijft regenen, dan kom ik ook in de regen, zolang het op het dak veilig is. Dan leg ik een verschoven pan terug, vervang ik een gebroken pan of dek ik een open plek af, zodat het binnen droog blijft. Lood, kit of een naad die gesoldeerd moet worden, doe ik daarna op een droge dag. Bij onweer, harde windstoten of ijs op het dak wacht ik tot het veilig is, en dan hoor je wat je tot die tijd binnen doet. Ik kom in Den Bosch, Rosmalen, Vught en de rest van de regio. Bellen of appen kan dag en nacht op 06 10 18 53 57. Stuur een foto van de natte plek, en als het lukt van je dak vanaf de straat. Je hoort vooraf wat beide stappen kosten.` },
    ],
  },
  {
    slug: `gashaard-lekt-bij-regen`,
    datum: `2026-12-01`,
    titel: `Lekt het bij je gashaard als het regent?`,
    h1: `Het lekt bij je gashaard of sfeerhaard als het regent: zit het in de afvoer door het dak?`,
    metaTitle: `Gashaard lekt bij regen: dak of afvoer? | Spoed Dak Service`,
    metaDescription: `Druppelt het bij je gashaard of langs de pijp erboven als het regent? Vaak zit het in de kraag of de pan rond de afvoer op het dak. Zo herken je het.`,
    intro: `Een gashaard of sfeerhaard voert zijn rookgas meestal af via een pijp die door het dak naar buiten gaat. Vaak is dat een dubbele pijp: binnenin gaat het rookgas naar buiten, en door de buitenste ring komt verse lucht naar de haard. Op de plek waar die pijp door de pannen of het platte dak gaat, zit een kraag of een speciale pan, net als bij andere pijpen door het dak. Druppelt het bij je haard of langs de pijp als het regent, dan zit het lek meestal daar. Hieronder lees je wat je eerst doet, hoe je regen van condens onderscheidt en wie welk deel oplost.`,
    secties: [
      { kop: `Druppelt het nu? Eerst dit`, tekst: [
        `Zet de haard uit en laat hem uit zolang er water bij het toestel, de bediening of de pijp komt. Zet een bak of handdoek onder de druppel en haal spullen weg. Ga niet zelf het dak op. Maak een foto van de natte plek, van de pijp op zolder als je daar kunt komen, en van je dak vanaf de straat. Twijfel je of je de haard weer mag gebruiken, vraag het dan aan je installateur. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Waar het water meestal binnenkomt`, tekst: [
        `In de kraag rond de pijp. Dat is een manchet van rubber of kunststof die om de pijp sluit. Na jaren zon en vorst wordt die hard, scheurt hij of zakt hij een stukje naar beneden, en dan loopt de regen langs de buitenkant van de pijp naar binnen.`,
        `In de pan rond de pijp. Op een pannendak gaat de pijp door een doorvoerpan. Is die bij het plaatsen niet goed tussen de andere pannen gelegd, of is hij later gaan schuiven of gebarsten, dan waait de regen eronder.`,
        `Bovenop de pijp. Op de afvoer zit een kap. Staat die na een storm scheef of zit hij los, dan kan er regen in de buitenste ring van de pijp komen.`,
        `In een oude schoorsteen. Is je gashaard aangesloten via een bestaande schoorsteen, met een pijp door het oude kanaal, dan komt een lek vaker van het lood rond de schoorsteen of van de afdekking bovenop. Meer lees je bij <a href="/kennisbank/lekkage-bij-schoorsteen/">lekkage bij de schoorsteen</a>.`,
      ] },
      { kop: `Regen of condens?`, tekst: [
        `Wordt het alleen nat tijdens of na regen, vaak als het waait uit één richting, en begint de natte plek bovenaan waar de pijp door het dak gaat? Dan is het meestal een lek in de aansluiting op het dak. Druppelt het ook als het droog is, vooral terwijl de haard brandt of kort erna, en zit het water binnenin de pijp of bij het toestel? Dan is het eerder condens of een probleem in de afvoer zelf. Dat is werk voor de installateur en niet voor een dakdekker.`,
      ] },
      { kop: `Wie lost het op?`, tekst: [
        `Is de haard pas geplaatst, meld het lek dan eerst bij het bedrijf dat hem plaatste. Dat hoort de doorvoer door het dak waterdicht af te werken. Maak foto's en meld het schriftelijk.`,
        `Het toestel, de gasleiding, de pijp zelf en de kap: daarvoor bel je je installateur, want aan een gasafvoer werkt alleen een vakman voor gas.`,
        `De kraag, de doorvoerpan en de pannen of het lood eromheen: dat is werk voor de dakdekker. Welk vak bij welk werk hoort, lees je in <a href="/kennisbank/welke-vakman-voor-je-dak/">welke vakman bel je voor je dak</a>.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ik kijk eerst op zolder waar het hout of de folie rond de pijp nat is, en daarna op het dak naar de kraag en de pan eromheen. Een harde of gescheurde kraag vervang ik, en een doorvoerpan die gebroken is of niet goed ligt, leg ik opnieuw of vervang ik door een pan die bij je dak past. De pijp zelf maak ik niet los, dat laat ik aan je installateur. Gaat de pijp door een plat dak, stuur dan eerst een foto, dan kijk ik mee. Meer over dit werk lees je bij <a href="/diensten/dakdoorvoer/">een lekkende dakdoorvoer laten dichten</a>. Je hoort vooraf wat het kost.`,
      ] },
    ],
    dienst: { label: `Bekijk: lekkende dakdoorvoer laten dichten`, href: `/diensten/dakdoorvoer/` },
    faq: [
      { v: `Mag ik mijn gashaard gebruiken als het langs de pijp lekt?`, a: `Komt er water bij het toestel, de bediening of binnenin de pijp, laat de haard dan uit en vraag je installateur om te kijken. Is na een bui alleen het hout op zolder rond de buitenkant van de pijp nat, zeg dat dan ook tegen je installateur en laat de aansluiting op het dak maken. Twijfel je, dan liever uit.` },
      { v: `Mijn gashaard voert af door de muur, niet door het dak. Kan het dan toch van het dak komen?`, a: `Dan zit er geen doorvoer in je dak, en komt het water bij de haard waarschijnlijk niet van daar. Kijk of het nat wordt waar de pijp door de gevel gaat, of bij een kozijn of de goot erboven. De pijp in de muur is werk voor de installateur, stenen en voegen voor een gevelspecialist. Wordt het hoger in huis nat, vlak onder het dak, stuur me dan een foto.` },
      { v: `Wie maakt in de regio Den Bosch de doorvoer van een gashaard op het dak dicht?`, a: `Dat kan ik doen: Rens van Spoed Dak Service, dakdekker uit 's-Hertogenbosch. Ik vervang de kraag rond de afvoerpijp, leg de doorvoerpan opnieuw of vervang hem, en zet de pannen of het lood eromheen weer goed. Aan de haard, de gasleiding en de pijp zelf werk ik niet, dat doet je installateur. Ik kom in Den Bosch, Rosmalen, Vught, Oss en de rest van de regio, en verder in Brabant op afspraak. Bellen of appen kan dag en nacht op 06 10 18 53 57. Stuur een foto van de pijp op je dak vanaf de straat en van de natte plek binnen, dan hoor je vooraf wat het kost.` },
    ],
  },
  {
    slug: `dakraam-lekt-sinds-rolluik`,
    datum: `2026-12-01`,
    titel: `Lekt je dakraam sinds er een rolluik of screen op zit?`,
    h1: `Je dakraam lekt sinds er een rolluik of screen op zit: waar zit het, en wie lost het op?`,
    metaTitle: `Dakraam lekt sinds rolluik of screen? | Spoed Dak Service`,
    metaDescription: `Lekt je dakraam sinds er een rolluik, screen of zonwering aan de buitenkant zit? Vaak zit het bij de bovenkant of een beugel. Zo zie je waar en wie het oplost.`,
    intro: `Aan de buitenkant van een dakraam kun je een rolluik, een screen of andere zonwering laten zetten. Daarvoor komt er een kast boven het raam, en langs de zijkanten zitten geleiders of beugels. Bij een elektrisch rolluik loopt er soms ook een kabel naar binnen. Wordt het daarna nat bij je dakraam, dan zit het meestal niet in het rolluik zelf, maar in de aansluiting van het raam op je dak. Hieronder lees je waar je kijkt en wie welk deel oplost.`,
    secties: [
      { kop: `Druppelt het nu? Eerst dit`, tekst: [
        `Zet een bak onder de druppel en leg een handdoek op de vensterbank. Laat het rolluik zoals het is en ga niet uit het raam hangen of het dak op. Maak een foto van de natte plek binnen en, als het lukt, van het raam vanaf de straat met de zoom van je telefoon. Druppelt het bij een lamp of stopcontact in de buurt, zet dan in de meterkast de groep van die kamer uit. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Waar het meestal zit`, tekst: [
        `Aan de bovenkant. De kast van het rolluik zit vlak boven het raam. Is daar bij het plaatsen een pan opgetild, of is de strook boven het raam verbogen, dan loopt het water bij een bui achter die strook naar binnen. Binnen zie je het dan vaak bovenaan het raam of op de betimmering erboven.`,
        `Bij een beugel of schroef. Zijn de geleiders of beugels vastgezet door het lood, het gootstuk of de strook langs het raam, dan kan daar een gaatje zitten waar de regen langs loopt.`,
        `Bij een pan naast of boven het raam. Wie het rolluik plaatst, staat of leunt soms op de pannen eromheen. Een pan die daarbij is gebroken of een stukje uit de sluiting is geschoven, laat bij harde wind regen door. Meer lees je bij <a href="/kennisbank/lekt-sinds-iemand-op-dak/">het lekt sinds er iemand op je dak was</a>.`,
        `Bij de kabel. Loopt de kabel van een elektrisch rolluik onder een pan door naar binnen, dan tilt die pan vaak een klein stukje op.`,
        `Blad boven de kast. Op de kast blijft blad en vuil liggen. Ligt dat tegen het raam, dan kan het water niet meer om het raam heen lopen en zoekt het een weg onder de pannen. Hoe een dakraam verder kan lekken, lees je bij <a href="/kennisbank/dakraam-lekt/">dakraam lekt</a>.`,
      ] },
      { kop: `Lek of condens?`, tekst: [
        `Druppels op de binnenkant van het glas op koude ochtenden, ook als het droog is geweest, zijn meestal condens. Wordt het alleen nat tijdens of na regen, en zit het langs het kozijn of op de betimmering, dan is het eerder een lek.`,
      ] },
      { kop: `Wie lost het op?`, tekst: [
        `Is het rolluik of de screen pas geplaatst, meld het lek dan eerst bij wie het plaatste. Die hoort het raam en het dak eromheen dicht achter te laten. Maak foto's en meld het schriftelijk.`,
        `Het rolluik zelf, de motor, de bediening of de kast: daarvoor ga je naar de leverancier of de installateur.`,
        `De aansluiting van het raam op het dak, het lood of het gootstuk en de pannen eromheen: dat is werk voor de dakdekker.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ik zoek eerst waar het water echt binnenkomt, binnen bij het raam of op zolder, en daarna buiten rond het raam. Een opgetilde of gebroken pan leg ik terug of vervang ik, een gaatje bij een beugel maak ik dicht, en is het lood of het gootstuk beschadigd, dan herstel of vervang ik dat stuk. Aan het rolluik zelf werk ik niet. Zit het lek in het raam of in de onderdelen van de fabrikant, dan zeg ik dat eerlijk. Meer over dit werk lees je bij <a href="/diensten/dakraam-lekkage/">een lekkend dakraam laten repareren</a>. Je hoort vooraf wat het kost.`,
      ] },
    ],
    dienst: { label: `Bekijk: lekkend dakraam repareren`, href: `/diensten/dakraam-lekkage/` },
    faq: [
      { v: `Het rolluik is net geplaatst en nu lekt het. Bel ik jou of het bedrijf dat het plaatste?`, a: `Eerst het bedrijf dat het plaatste, met foto's van de natte plek en van het raam. Komen zij niet, of druppelt het 's avonds of in het weekend flink, dan kun je mij bellen of appen. Ik maak dan foto's van wat ik aantref, die je aan dat bedrijf kunt laten zien.` },
      { v: `Moet het rolluik eraf om het lek te maken?`, a: `Vaak niet. Kan ik langs de kast en de geleiders bij het lood, het gootstuk en de pannen, dan blijft het rolluik zitten. Zit de kast precies op de plek waar het lekt, dan moet hij er eerst af, en dat laat je doen door de leverancier.` },
      { v: `Wie repareert in de regio Den Bosch een dakraam dat lekt sinds er een rolluik op zit?`, a: `Dat doe ik: Rens van Spoed Dak Service, dakdekker uit 's-Hertogenbosch. Ik maak de aansluiting van het raam op het dak weer dicht: het lood of het gootstuk rond het raam, een gaatje bij een beugel en de pannen ernaast. Aan het rolluik zelf werk ik niet. Ik kom in Den Bosch, Rosmalen, Vught en de rest van de regio. Bellen of appen kan dag en nacht op 06 10 18 53 57. Stuur een foto van de natte plek binnen en van het raam vanaf de straat, dan hoor je vooraf wat het kost.` },
    ],
  },
  {
    slug: `regenpijp-of-dakgoot-gestolen`,
    datum: `2026-12-02`,
    titel: `Regenpijp of dakgoot gestolen?`,
    h1: `Zinken regenpijp of dakgoot gestolen: wat doe je nu?`,
    metaTitle: `Zinken regenpijp of goot gestolen: wat nu? | Spoed Dak Service`,
    metaDescription: `Zinken regenpijp of een stuk goot weggehaald? Zo houd je het water van je muur, regel je aangifte en verzekering en komt er een nieuwe pijp of goot.`,
    intro: `Zink is geld waard, en daarom komt het voor dat er een regenpijp of een stuk dakgoot van een huis wordt gehaald, vooral waar je vanaf de straat of een achterpad makkelijk bij kunt. Je merkt het meestal bij de eerste bui: het water klettert uit de goot zo tegen de gevel of op het pad. Hieronder lees je wat je nu doet, hoe je het regelt en wat er daarna komt.`,
    secties: [
      { kop: `Regent het? Eerst dit`, tekst: [
        `Zet een emmer of een kliko onder de plek waar het water uit de goot valt, zodat het niet tegen de muur of naast de fundering in de grond loopt. Schuif binnen spullen weg van de muur aan die kant, en kijk of de muur of het kozijn binnen nat wordt. Ga niet zelf met een ladder bij de goot staan, en trek niet aan een stuk goot dat los hangt.`,
      ] },
      { kop: `Dek de opening in de grond af`, tekst: [
        `Liep de regenpijp naar een buis in de grond, dan zit daar nu een open gat, en die buis loopt vaak naar het riool. Leg er een stoeptegel of een omgekeerde emmer over. Zo komen er geen stank, ongedierte of bladeren in, en spoelt er geen zand in de afvoer.`,
      ] },
      { kop: `Zo zie je wat er weg is`, tekst: [
        `Soms is alleen het rechte stuk pijp weg en hangt de bocht onder de goot er nog. Soms zijn ook de beugels, de bak bovenaan de pijp of een stuk van de zinken goot meegenomen. Maak vanaf de straat en vanuit de tuin foto's van de hele gevel, van de goot en van de plek in de grond. Dan zie ik welke maten en onderdelen ik mee moet nemen. Over de bak bovenaan de pijp lees je meer in <a href="/kennisbank/vergaarbak-lekt/">vergaarbak lekt of loopt over</a>.`,
      ] },
      { kop: `Aangifte en je verzekering`, tekst: [
        `Doe aangifte bij de politie, ook als het om één pijp gaat, want veel verzekeraars vragen daarom. Of een nieuwe pijp of goot wordt vergoed, en de schade aan je muur, hangt af van je opstalverzekering. Kijk in je polis of bel je verzekeraar. Ik maak foto's van wat ik aantref en van wat ik vervang, met een korte omschrijving die je kunt meesturen. Lees ook <a href="/kennisbank/lekkende-dakgoot-verzekering/">natte muur door een lekkende dakgoot en je verzekering</a>.`,
      ] },
      { kop: `Zink of kunststof?`, tekst: [
        `Je kunt de pijp weer in zink laten maken, of kiezen voor kunststof. Kunststof is voor dieven niet interessant en hoeft niet geschilderd te worden. Zink past vaak beter bij een ouder huis, en in een beschermd stadsgezicht of bij een monument kan de gemeente zink vragen. Hangt er nog een zinken goot, dan kan er ook een kunststof pijp onder, met een passend overgangsstuk. Wat bij jouw huis past, lees je ook in <a href="/kennisbank/dakgoot-zink-of-kunststof/">zink of kunststof dakgoot</a>.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ik kijk eerst wat er weg is en of de goot en de uitloop nog goed zijn. Daarna komt er een nieuwe pijp met beugels, met een bocht naar de goot en onderaan een goede aansluiting op de buis in de grond. Is er ook een stuk goot weg, dan vervang ik dat stuk, of de hele goot als dat nodig is. Zie <a href="/diensten/regenpijp-vervangen/">regenpijp vervangen</a> en <a href="/diensten/dakgoot-vervangen/">dakgoot repareren of vervangen</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Dat hangt af van wat er weg is, hoe lang de pijp is, of je zink of kunststof kiest en hoe goed ik erbij kan. Stuur een foto van de gevel vanaf de straat via WhatsApp, dan hoor je vooraf wat het kost. Richtprijzen staan op de <a href="/prijzen/">prijzenpagina</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: regenpijp vervangen`, href: `/diensten/regenpijp-vervangen/` },
    faq: [
      { v: `Is een gestolen regenpijp spoed?`, a: `Valt het water buiten en blijft het binnen droog, dan kan het meestal een paar dagen wachten. Zet wel iets onder de goot, zodat het water niet tegen de muur klettert. Wordt de muur of het kozijn binnen nat, of hangt er een stuk goot los boven de stoep, bel of app dan meteen.` },
      { v: `Kan ik zelf tijdelijk een stuk pijp ophangen?`, a: `Liever niet. Daarvoor moet je met een ladder bij de goot, en een losse pijp waait er bij wind zo weer af. Een emmer of kliko onder de goot is genoeg tot er een nieuwe pijp hangt.` },
    ],
  },
  // 02-12-2026 ronde 3: nieuw artikel, een schuur, carport of aanbouw zonder dakgoot (stond nog nergens op de site). Koppelen in tip 15.
  {
    slug: `schuur-of-aanbouw-zonder-dakgoot`,
    datum: `2026-12-02`,
    titel: `Geen dakgoot aan je schuur of aanbouw?`,
    h1: `Schuur, carport of aanbouw zonder dakgoot: wat het water doet en wanneer er een goot aan moet`,
    metaTitle: `Schuur of aanbouw zonder dakgoot: goot eraan? | Spoed Dak Service`,
    metaDescription: `Valt het water van je schuur, carport of aanbouw zo naar beneden? Wat dat doet met je muur, je pad en de buren, en wanneer er een goot met regenpijp aan moet.`,
    intro: `Aan veel schuren, carports, tuinhuizen en aanbouwen hangt geen goot. Het water valt dan bij elke bui in een lijn van de rand van het dak naar beneden. Bij een kleine bui merk je dat nauwelijks, maar na een paar jaar zie je het aan de muur, het hout en de tegels eronder. Hieronder lees je wat er gebeurt, waar je op let en wanneer er beter een goot aan kan.`,
    secties: [
      { kop: `Wat er gebeurt zonder goot`, tekst: [
        `Het water valt elke keer op dezelfde plek. Staat de schuur of aanbouw met die kant tegen een muur of een schutting, dan spat het daartegenaan, en na een tijd zie je groene aanslag en een natte voet van de muur. Valt het op de tegels, dan spoelt het zand tussen en onder de tegels weg en gaan ze verzakken. Ligt er grond, dan spoelt er een geul uit vlak naast de fundering.`,
        `Bij een houten schuur trekt het opspattende water in de onderkant van de planken, en daar begint het hout het eerst te rotten. En in de winter bevriest het water op het pad of de oprit, precies waar je loopt. Zie je groene strepen op een gevel, lees dan ook <a href="/kennisbank/groene-strepen-gevel-onder-dakgoot/">groene strepen op je gevel</a>.`,
      ] },
      { kop: `Loopt het water naar de buren?`, tekst: [
        `Staat je schuur of carport op of vlak bij de erfgrens, kijk dan waar het water heen gaat. In de regel mag het regenwater van je dak niet zomaar op het erf van de buren terechtkomen. Een goot met een regenpijp die op je eigen erf uitkomt, lost dat meestal op. Twijfel je, praat er dan eerst met je buren over. Loopt het water van hun dak juist op dat van jou, lees dan <a href="/kennisbank/water-van-buren-op-je-dak/">water van de buren op je dak</a>.`,
      ] },
      { kop: `Kan er een goot aan?`, tekst: [
        `Vaak wel. Er moet langs de rand een stevige plank of balk zitten waar de beugels aan kunnen, en het dak moet een stukje over die rand steken, zodat het water in de goot valt en niet erachter. De goot hangt met een klein beetje afschot naar de kant waar de regenpijp komt. Is het hout langs de rand zacht of rot, dan moet dat eerst hersteld worden, en dat hoor je vooraf.`,
        `Ligt er op de schuur of carport een dak van golfplaten of dakplaten, dan kijk ik ook of de platen ver genoeg over de rand steken en of ze nog goed vastzitten. Lekken de platen zelf, lees dan <a href="/kennisbank/golfplaten-lekken/">golfplaten lekken</a>.`,
      ] },
      { kop: `Zink of kunststof`, tekst: [
        `Aan een schuur, carport of aanbouw hangt meestal een kunststof goot: licht, weinig onderhoud en voor dieven niet interessant. Hangt er aan je huis een zinken goot en wil je dat het erbij past, dan kan zink ook. Het verschil lees je in <a href="/kennisbank/dakgoot-zink-of-kunststof/">dakgoot van zink of kunststof</a>.`,
      ] },
      { kop: `Waar laat je het water?`, tekst: [
        `Onderaan de regenpijp moet het water ergens heen. Dat kan een regenton zijn, of een buis onder de bestrating die aansluit op een afvoer die er al ligt. Waar je hem het beste op aansluit, hangt af van wat er bij jou onder de grond ligt, en dat bekijken we samen. Kies je een regenton, zorg dan dat hij bij een flinke bui kan overlopen zonder dat het water tegen de muur loopt. Lees ook <a href="/kennisbank/goot-loopt-over-door-regenton/">goot loopt over door een regenton</a>.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ik kijk eerst naar de rand van het dak, het hout en de plek waar de regenpijp het beste kan komen. Daarna zet ik de beugels op afschot, hang ik de goot op met een eindstuk en een uitloop, en komt er een regenpijp met beugels langs de muur of de paal. Onderaan sluit ik hem aan op de regenton of de buis in de grond. Zie <a href="/diensten/dakgoot-vervangen/">dakgoot repareren of vervangen</a> en <a href="/diensten/regenpijp-vervangen/">regenpijp vervangen</a>. Moeten de platen op de schuur ook nieuw, dan kan dat in dezelfde keer: <a href="/diensten/golfplaten-vervangen/">golfplaten en dakplaten vervangen</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Dat hangt af van hoe lang de goot wordt, of het hout langs de rand goed is, waar de regenpijp komt en hoe goed ik erbij kan. Stuur via WhatsApp een foto van de schuur of aanbouw vanaf de zijkant en een van de plek waar het water nu naar beneden valt, dan hoor je vooraf wat het kost.`,
      ] },
    ],
    dienst: { label: `Bekijk: dakgoot repareren of vervangen`, href: `/diensten/dakgoot-vervangen/` },
    faq: [
      { v: `Is het erg als er geen goot aan mijn tuinhuis of schuur hangt?`, a: `Bij een klein tuinhuis midden in de tuin vaak niet. Staat het tegen een muur, een schutting of op de erfgrens, of valt het water op een pad, dan wel: daar zie je na een paar jaar natte muren, verzakte tegels of rot hout aan de onderkant. Kijk tijdens een bui waar het water heen gaat. Valt het ergens waar het kwaad kan, dan is een goot met een regenpijp vaak de eenvoudigste oplossing.` },
      { v: `Mijn carport heeft een goot, maar geen regenpijp. Is dat genoeg?`, a: `Meestal niet. Zonder regenpijp loopt de goot bij een bui aan het eind over, en dan valt al het water op één plek naar beneden, vaak precies op het pad of tegen een paal. Hangt de goot op afschot, dan kan er aan het laagste eind een uitloop met een regenpijp onder. Stuur een foto van het eind van de goot, dan zeg ik of dat kan.` },
      { v: `Wie hangt in de regio Den Bosch een goot aan een schuur, carport of aanbouw?`, a: `Dat kan ik doen: Rens van Spoed Dak Service, dakdekker uit 's-Hertogenbosch. Ik kijk naar de rand van het dak en het hout, hang de goot op afschot op en zet er een regenpijp onder, die ik aansluit op een regenton of een afvoer in de grond. Ik kom in Den Bosch, Rosmalen, Vught en de rest van de regio. Bellen of appen kan dag en nacht op 06 10 18 53 57. Stuur een foto van de schuur of aanbouw vanaf de zijkant, dan hoor je vooraf wat het kost.` },
    ],
  },
  {
    slug: `ventilatiebox-lekt-bij-regen`,
    datum: `2026-12-08`,
    titel: `Water uit je ventilatie als het regent`,
    h1: `Water uit een ventiel of bij de ventilatiebox als het regent: komt het van het dak?`,
    metaTitle: `Ventiel of ventilatiebox lekt bij regen? | Spoed Dak Service`,
    metaDescription: `Druppelt er water uit een ventiel in je plafond of bij de ventilatiebox op zolder als het regent? Vaak zit het in de doorvoer op het dak, soms is het condens in de buis.`,
    intro: `Het regent, en ineens druppelt er water uit het ventiel in het plafond van je badkamer, of er staat een plasje bij de ventilatiebox op zolder. Dan wil je weten of het van het dak komt of uit de ventilatie zelf. Hieronder lees je hoe je dat ziet, wat je nu doet en wanneer je mij belt of je installateur.`,
    secties: [
      { kop: `Druppelt het nu? Eerst dit`, tekst: [
        `Zet een bak of emmer onder de druppels en leg een handdoek neer. Druppelt het op of vlak bij de ventilatiebox, raak hem dan niet met natte handen aan en zet bij twijfel de groep in de meterkast uit. Ga niet zelf het dak op, zeker niet bij regen of wind. Maak een foto van de natte plek en, als het lukt, van je dak vanaf de straat. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Hoe je ventilatie door het dak gaat`, tekst: [
        `Bij mechanische ventilatie zuigt een box op zolder de lucht weg uit je badkamer, keuken en wc, via ventielen in het plafond en buizen naar de box. Vanuit de box gaat één buis door het dak naar buiten. Bij een WTW-unit zijn dat er vaak twee. Op het dak steekt die buis door een doorvoerpan, met een kraag of een kap erop, zodat het regenwater om de buis heen loopt en niet erlangs naar binnen.`,
      ] },
      { kop: `Komt het van het dak? Zo zie je het`, tekst: [
        `Wordt het alleen nat tijdens of vlak na een bui, en vooral als het ook waait, dan komt het meestal van buiten. Vaak is de rubberen kraag rond de buis hard of gescheurd, zit de doorvoerpan los, of ligt een pan ernaast een stukje scheef. Op zolder zie je dan een natte plek op het hout of de folie rond de buis, en water dat langs de buitenkant van de buis naar beneden loopt.`,
        `Hoe zo'n doorvoer lekt en wat eraan gedaan wordt, lees je ook in <a href="/kennisbank/lekkage-bij-dakdoorvoer/">lekkage bij een dakdoorvoer</a>.`,
      ] },
      { kop: `Of is het condens in de buis?`, tekst: [
        `Druppelt het ook op koude dagen als het droog is geweest, en vooral uit een ventiel in het plafond, dan is het vaak condens. Warme, vochtige lucht uit de badkamer koelt af in een koude buis op zolder, en dat water loopt terug naar het ventiel of de box. Dat los je niet op het dak op: een buis isoleren of anders laten lopen is werk voor je installateur. Twijfel je, maak dan een foto en zeg erbij wat voor weer het was.`,
      ] },
      { kop: `Wat je zelf beter niet doet`, tekst: [
        `Smeer geen kit rond de buis op het dak en plak het ventiel niet dicht. Kit laat na een paar winters los, en zonder ventilatie blijft het vocht in huis hangen. Ga ook niet zelf op het dak de kap of de kraag losmaken.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ik kijk op zolder waar het nat begint en daarna op het dak naar de doorvoerpan, de kraag en de pannen rond de buis. Is de kraag hard of gescheurd, of zit de doorvoerpan los, dan vervang ik die, zodat het water weer om de buis heen loopt. Zit het probleem in de buis of de box zelf, of is het condens, dan zeg ik dat eerlijk, want dan is het werk voor je installateur. Hoe ik een doorvoer plaats of herstel, lees je bij <a href="/diensten/dakdoorvoer/">dakdoorvoer plaatsen of herstellen</a>. Wat het kost, hoor je vooraf.`,
      ] },
    ],
    dienst: { label: `Bekijk: dakdoorvoer laten herstellen`, href: `/diensten/dakdoorvoer/` },
    faq: [
      { v: `Mag ik de ventilatie uitzetten tot het lek dicht is?`, a: `Druppelt er water op of bij de box, zet hem dan uit tot het droog is en het lek is gemaakt. Laat hem daarna weer aan, want zonder ventilatie blijft het vocht in je badkamer en keuken hangen. Twijfel je over de box zelf, vraag het dan je installateur.` },
      { v: `Ik heb een WTW-unit. Kan die ook zo lekken?`, a: `Ja. Bij een WTW-unit gaan er vaak twee buizen door het dak, een voor de lucht naar binnen en een naar buiten, elk met een eigen doorvoer. Die kunnen net zo lekken als bij gewone ventilatie, en daar kijk ik naar. Water uit de unit zelf of uit de afvoer van de unit is werk voor je installateur.` },
      { v: `Er komt een nieuwe ventilatiebox. Wie maakt het gat in het dak?`, a: `Het stuk door het dak doe ik: de doorvoerpan en de aansluiting op de pannen. Je installateur sluit de buis aan op de box. Spreek vooraf af wie wat doet, dan zit de doorvoer meteen goed. Stuur een foto van je dak vanaf de straat, dan hoor je vooraf wat het kost.` },
    ],
  },
  // 08-12-2026 ronde 2: nieuw artikel ('dakgoot vervangen rijtjeshuis' 97 vertoningen op plek 47,2, nog geen pagina die erover gaat). Koppelen in tip 15.
  {
    slug: `dakgoot-vervangen-rijtjeshuis`,
    datum: `2026-12-08`,
    titel: `Nieuwe dakgoot aan je rijtjeshuis?`,
    h1: `Nieuwe dakgoot aan je rijtjeshuis: alleen jouw stuk, of samen met de buren?`,
    metaTitle: `Nieuwe dakgoot aan je rijtjeshuis: alleen jouw stuk?`,
    metaDescription: `Moet de goot van je rijtjeshuis vervangen worden, maar die van de buren niet? Zo sluit een nieuwe goot aan op de grens en dit spreek je vooraf af.`,
    intro: `Bij een rij huizen loopt de dakgoot vaak in één lijn langs alle voorgevels. Is jouw stuk op, dan wil je weten of je alleen dat stuk kunt laten vervangen en hoe het dan aansluit op de goot van de buren. Hieronder lees je hoe dat gaat, waar je op let en wat je vooraf met de buren regelt.`,
    secties: [
      { kop: `Eerst: moet hij echt nieuw?`, tekst: [
        `Lekt de goot op één naad, een hoek of bij de uitloop, dan is dat vaak te repareren en hoeft hij er niet uit. Hoe je dat ziet, lees je in <a href="/kennisbank/dakgoot-lekt/">dakgoot lekt</a>. Lekt het precies op de grens met de buren, kijk dan eerst bij <a href="/kennisbank/gedeelde-dakgoot-lekt/">dakgoot met de buren lekt</a>. Vervangen is pas slimmer als jouw stuk over een groot deel dun, gescheurd of bros is.`,
      ] },
      { kop: `Hoe de goot bij een rij huizen loopt`, tekst: [
        `Meestal hangt aan elk huis een eigen stuk goot, en op de grens zit een verbinding naar het stuk van de buren. Soms delen twee huizen één regenpijp, en dan loopt het water van het ene stuk door naar het andere. Kijk daarom vanaf de overkant van de straat waar de regenpijpen zitten en waar de naden op de grens liggen. Dat bepaalt hoe de nieuwe goot moet aflopen.`,
      ] },
      { kop: `Alleen jouw stuk vervangen`, tekst: [
        `Dat kan vaak. De oude goot gaat er tot aan de grens af, en de nieuwe goot sluit daar aan op die van de buren, met een verbinding die bij het materiaal past. Belangrijk is dat de nieuwe goot op dezelfde hoogte aansluit en naar de goede kant afloopt. Zit de regenpijp bij de buren, dan moet het water daar nog steeds heen kunnen. Lukt dat niet goed, dan kan er vaak een eigen uitloop met een regenpijp aan jouw kant komen.`,
      ] },
      { kop: `Zink naast kunststof`, tekst: [
        `Hangt er bij de buren zink en kies jij kunststof, of andersom, dan kan dat met een passend overgangsstuk op de grens. Vanaf de straat zie je het verschil wel. Wil je dat de rij er hetzelfde uitziet, kies dan hetzelfde materiaal. Woon je in een monument of een beschermd stadsgezicht, vraag dan eerst bij de gemeente na wat mag. Lees ook <a href="/kennisbank/dakgoot-zink-of-kunststof/">dakgoot van zink of kunststof</a> en <a href="/kennisbank/vergunning-dak-vernieuwen/">vergunning nodig voor je dak</a>.`,
      ] },
      { kop: `Samen met de buren: wanneer is dat slim?`, tekst: [
        `Is de goot van de buren net zo oud als die van jou, dan is het vaak slimmer om de goot in één keer te vernieuwen. Dan zit er op de grens geen overgang tussen oud en nieuw, en loopt de hele lengte in één lijn naar de regenpijp. Spreek vooraf samen af wie wat betaalt. Ieder hoort vooraf wat zijn eigen deel kost.`,
      ] },
      { kop: `Wat je vooraf regelt`, tekst: [
        `Laat je buren weten dat er aan de goot gewerkt wordt, ook als het alleen jouw stuk is, want op de grens werk ik vlak naast hun goot. Maak de plek voor de ladder vrij en zeg of ik via een achterom bij de achtergoot kan. Stuur een foto van de hele rij vanaf de overkant van de straat, met jouw huis en dat van de buren aan beide kanten.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ik kijk eerst naar jouw stuk goot, de beugels, het hout waar de goot aan hangt en de aansluiting op de grens. Daarna gaat de oude goot eraf, hang ik de nieuwe op afschot naar de regenpijp en maak ik de verbinding met de goot van de buren dicht. Zie <a href="/diensten/dakgoot-vervangen/">dakgoot repareren of vervangen</a>. Woon je in de regio, kijk dan ook bij dakgoot repareren in <a href="/werkgebied/den-bosch/dakgoot-vervangen/">Den Bosch</a>, <a href="/werkgebied/rosmalen/dakgoot-vervangen/">Rosmalen</a> of <a href="/werkgebied/vught/dakgoot-vervangen/">Vught</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Dat hangt af van hoe lang jouw stuk goot is, zink of kunststof, hoeveel hoeken en regenpijpen er zijn en hoe goed ik erbij kan. Een vast bedrag noem ik hier daarom niet. Stuur een foto via WhatsApp, dan hoor je vooraf wat het kost.`,
      ] },
    ],
    dienst: { label: `Bekijk: dakgoot repareren of vervangen`, href: `/diensten/dakgoot-vervangen/` },
    faq: [
      { v: `Mijn buren willen hun goot nog niet vervangen. Kan mijn stuk dan toch nieuw?`, a: `Ja. Dan vervang ik alleen jouw stuk en sluit ik het op de grens aan op hun goot. Zie ik daarbij dat hun stuk vlak bij de grens lekt of doorhangt, dan zeg ik dat, zodat jullie weten waar het later aan de beurt is.` },
      { v: `Wie zorgt voor de verbinding op de grens?`, a: `Dat spreken jullie samen af. Vaak neemt degene die de nieuwe goot laat ophangen de aansluiting op de grens mee, omdat die toch open moet. Zet de afspraak voor de zekerheid even in een appje.` },
      { v: `We delen één regenpijp met de buren. Moet die ook nieuw?`, a: `Niet altijd. Is de regenpijp nog heel en loopt het water goed weg, dan sluit de nieuwe goot er gewoon op aan. Is hij gescheurd of zit hij los, dan kan hij in dezelfde keer mee. Ook dan hoor je vooraf wat het kost.` },
    ],
  },
  // 09-12-2026 ronde 3: nieuw artikel, een lekkende dakopbouw ('dakopbouw' stond nog nergens op de site). Lood en loodvervanger bevestigd door Rens (03-11); een opbouw plaatsen, kozijnen en wandbekleding doet hij niet. Koppelen in tip 15.
  {
    slug: `dakopbouw-lekt`,
    datum: `2026-12-09`,
    titel: `Dakopbouw lekt?`,
    h1: `Je dakopbouw lekt: bij de aansluiting op de pannen, het platte dak of een kozijn`,
    metaTitle: `Dakopbouw lekt: waar zit het meestal?`,
    metaDescription: `Lekt het bij je dakopbouw? Meestal zit het waar de opbouw op het pannendak aansluit, bij de rand van het platte dak of bij een kozijn. Zo vind je het.`,
    intro: `Een dakopbouw geeft je een extra verdieping bovenop je huis, maar ook een paar nieuwe plekken waar regen naar binnen kan. Lekt het sinds de opbouw erop staat, of pas na een paar jaar, dan zit het meestal op een van drie plekken. Hieronder lees je welke, hoe je ze van binnen en vanaf de straat herkent, en wie je ervoor belt.`,
    secties: [
      { kop: `Wat is een dakopbouw?`, tekst: [
        `Bij een dakopbouw wordt het schuine dak, of een deel ervan, vervangen door een extra verdieping met rechte wanden en meestal een plat dak. Vaak blijft er aan de voor- of achterkant nog een stuk pannendak over, en de opbouw staat daar met zijn wand op of tegen. Juist op die overgangen, waar nieuw tegen oud komt, kan het water een weg naar binnen vinden.`,
      ] },
      { kop: `Plek 1: waar de opbouw op de pannen aansluit`, tekst: [
        `Waar de wand van de opbouw op of tegen het pannendak staat, ligt een strook lood of loodvervanger. Die strook leidt het water dat langs de wand naar beneden loopt over de pannen naar de goot. Is hij te kort, zit de bovenrand niet goed vast tegen de wand of is hij gescheurd, dan loopt het water erachter langs. Binnen zie je dat als een natte plek in de hoek waar de opbouw begint, of op het plafond van de kamer eronder. Lekt het vooral bij regen met wind van die kant, dan is dit de eerste plek om naar te kijken. Lees ook <a href="/kennisbank/lood-op-dak/">lood op je dak lekt</a>.`,
      ] },
      { kop: `Plek 2: het platte dak van de opbouw`, tekst: [
        `Bovenop de opbouw ligt meestal een plat dak. Daar zit een lek vaak bij de afvoer, bij de rand met de daktrim of bij een naad in de dakbedekking. Blijft er na een bui water staan, of zit de afvoer vol blad, dan zoekt het water sneller een weg naar binnen. Je ziet het dan op het plafond van de nieuwe verdieping zelf. Meer hierover lees je bij <a href="/kennisbank/plat-dak-lekt-bij-afvoer/">plat dak lekt bij de afvoer</a> en <a href="/kennisbank/daktrim-lekt/">daktrim lekt</a>.`,
      ] },
      { kop: `Plek 3: een kozijn of de bekleding van de wand`, tekst: [
        `Komt het water binnen rond een raam of deur in de opbouw, of achter de bekleding van de wand, dan komt het vaak niet van het dak. Dan zit het in de aansluiting van het kozijn of in de wand zelf. Kijk of de natte plek precies onder een hoek van het raam zit, en of het vooral nat wordt bij regen die schuin tegen die wand slaat. Dat is werk voor de bouwer van de opbouw of een timmerman, niet voor een dakdekker.`,
      ] },
      { kop: `Is de opbouw nog nieuw?`, tekst: [
        `Is de opbouw pas een paar jaar oud, kijk dan in je contract wat er over lekkage staat, en meld het lek schriftelijk bij de bouwer, met foto's en de datum. Vaak moet de bouwer het dan oplossen. Komt hij niet, of valt het lek buiten wat er in je contract staat, dan kun je een dakdekker laten kijken waar het binnenkomt. Lees ook <a href="/kennisbank/nieuw-dak-lekt/">een nieuw dak dat lekt</a>.`,
      ] },
      { kop: `Wat je zelf doet tot er iemand komt`, tekst: [
        `Zet een emmer of bak onder de druppel en leg handdoeken neer. Druppelt het bij een lamp of stopcontact, zet dan in de meterkast de groep van die kamer uit. Klim niet zelf op het platte dak of op de pannen ernaast. Maak een foto van de natte plek binnen en, vanaf de straat, van de plek waar de opbouw op de pannen staat.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Een dakopbouw plaats ik zelf niet, maar een lek aan de buitenkant ervan zoek ik wel op. Ik begin bij de aansluiting op de pannen: zit het lood of de loodvervanger strak tegen de wand, en ligt het goed over de pannen? Een losse strook zet ik vast, een strook die op of te kort is vervang ik, meestal met loodvervanger en op wens met echt lood, en de pannen ernaast leg ik weer goed. Daarna kijk ik naar de afvoer en de rand van het platte dak. Zit het lek in een kozijn of in de wand van de opbouw, dan zeg ik dat eerlijk. Zie <a href="/diensten/lood-vervangen/">lood vervangen</a> en <a href="/diensten/daklekkage/">daklekkage repareren</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Dat hangt af van waar het lek zit, hoe lang de aansluiting is en hoe goed ik erbij kan. Een vast bedrag noem ik hier daarom niet. Stuur een foto via WhatsApp, dan hoor je vooraf wat het kost.`,
      ] },
    ],
    dienst: { label: `Bekijk: lood bij een aansluiting laten vastzetten of vervangen`, href: `/diensten/lood-vervangen/` },
    faq: [
      { v: `Kan het ook condens zijn in plaats van een lek?`, a: `Ja. In een opbouw wordt het snel warm en vochtig, zeker in een slaapkamer of badkamer. Zitten er op koude ochtenden druppels op het raam, of komt er een vochtplek in een hoek terwijl het al dagen droog is, dan is het eerder condens dan een lek. Wordt het vooral nat tijdens of vlak na regen, dan is een lek waarschijnlijker.` },
      { v: `Mag ik zelf kit langs de aansluiting smeren?`, a: `Liever niet. Kit op een natte of vuile strook hecht slecht en houdt het water vaak maar kort tegen. Bovendien zie je daarna minder goed waar het lek precies zat. Zet liever een emmer neer en laat de aansluiting nakijken.` },
      { v: `Moet ik eerst de bouwer bellen, of mag ik jou bellen?`, a: `Is de opbouw nog nieuw en staat er in je contract iets over lekkage, meld het dan eerst bij de bouwer. Komt die niet, of druppelt het 's avonds of in het weekend, dan kun je mij bellen of appen. Ik kijk waar het water binnenkomt en maak foto's die je aan de bouwer kunt laten zien. Je hoort vooraf wat het kost.` },
    ],
  },
  // 10-12-2026 ronde 2: nieuw artikel, een lekkende koekoek ('koekoek' stond nog nergens op de site). Lood en loodvervanger en naden in zink solderen bevestigd door Rens (03-11); een koekoek plaatsen of vernieuwen, kozijnen en glas doet hij niet. Koppelen in tip 15.
  {
    slug: `koekoek-lekt`,
    datum: `2026-12-10`,
    titel: `Koekoek lekt?`,
    h1: `Je koekoek lekt: langs de zijkanten, onder het raam of in het dakje`,
    metaTitle: `Koekoek lekt: waar zit het meestal?`,
    metaDescription: `Lekt het bij de koekoek in je schuine dak? Meestal zit het in het lood langs de zijkanten, onder het raam of in het zinken dakje. Zo vind je het.`,
    intro: `Een koekoek is het kleine raam dat met een eigen dakje uit je schuine dak steekt. Je ziet ze vooral op oudere huizen. Zo'n koekoek heeft veel aansluitingen op een klein stukje dak, en juist daar kan regen naar binnen komen. Hieronder lees je waar het meestal lekt, hoe je dat van binnen en vanaf de straat herkent, wat je zelf doet en wie je ervoor belt.`,
    secties: [
      { kop: `Lekt het nu? Eerst dit`, tekst: [`Zet een emmer of bak onder de druppel en leg handdoeken neer. Druppelt het bij een lamp of stopcontact, zet dan in de meterkast de groep van die kamer uit. Ga niet zelf het dak op en klim niet uit het raam van de koekoek. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`] },
      { kop: `Plek 1: langs de zijkanten`, tekst: [`De twee zijkanten van een koekoek staan op de pannen. Daar ligt een strook lood of zink die het water dat langs de zijkant naar beneden loopt over de pannen leidt. Na veel jaren wordt die strook stug, scheurt hij in een hoek of laat hij los van de zijkant, en dan loopt het water erachter naar binnen. Binnen zie je dat als een natte plek naast het raam, vaak laag in de hoek. Lees ook <a href="/kennisbank/lood-op-dak/">lood op je dak lekt</a>.`] },
      { kop: `Plek 2: onder het raam`, tekst: [`Aan de voorkant, onder het raam, ligt een strook lood die over de pannen eronder valt. Is die strook omhoog gekruld of gescheurd, of ligt er een pan onder die niet meer goed aansluit, dan loopt het water bij een bui onder het raam door naar binnen. Je ziet het dan op de vensterbank of op het plafond van de kamer eronder.`] },
      { kop: `Plek 3: het dakje erboven`, tekst: [`Het dakje van een koekoek is vaak van zink. Een naad die is opengegaan of een dunne plek in het zink laat bij een bui water door, en dat zie je binnen boven het raam of in het plafond van de koekoek. Ook waar het dakje aan de achterkant tegen het schuine dak aansluit, kan water achter de pannen komen, zeker als daar blad blijft liggen. Lees ook <a href="/kennisbank/zinken-dak-lekt/">zinken dak lekt</a>.`] },
      { kop: `Of zit het in het raam zelf?`, tekst: [`Komt het water binnen langs het kozijn, druppelt het vooral uit de hoeken van het raam, of is het hout zacht en de verf gebladderd, dan zit het vaak in het kozijn en niet in het dak. Zitten er op koude ochtenden druppels op het glas en de vensterbank, ook als het droog is, dan is het meestal condens. Lees ook <a href="/kennisbank/condens-of-lekkage-op-zolder/">condens of lekkage op zolder</a>.`] },
      { kop: `Zo zie je waar het zit`, tekst: [`Kijk tijdens of vlak na een bui binnen waar het nat wordt: naast het raam, onder het raam of erboven. Kijk daarna vanaf de overkant van de straat met de zoom van je telefoon naar de koekoek. Staat er een strook omhoog, zie je een kier langs de zijkant of ligt er een pan scheef onder het raam, maak daar dan een foto van.`] },
      { kop: `Hoe ik het aanpak`, tekst: [`Een koekoek vernieuwen of een nieuwe plaatsen doe ik niet, maar een lek eromheen zoek ik wel op. Ik kijk eerst waar het water echt binnenkomt. Een losse strook lood of zink zet ik weer vast, en een strook die op is vervang ik, meestal met loodvervanger en op wens met echt lood. Een open naad in het zinken dakje soldeer ik opnieuw, en de pannen langs de zijkanten en onder het raam leg ik weer goed. Zit het lek in het kozijn of het glas, dan zeg ik dat eerlijk, want dat is werk voor een timmerman of schilder. Zie <a href="/diensten/lood-vervangen/">lood vervangen</a> en <a href="/diensten/daklekkage/">daklekkage repareren</a>.`] },
      { kop: `Wat kost het?`, tekst: [`Dat hangt af van waar het lek zit, hoeveel lood of zink er nieuw moet en hoe goed ik bij de koekoek kan. Een vast bedrag noem ik hier daarom niet. Stuur een foto via WhatsApp, dan hoor je vooraf wat het kost.`] },
    ],
    dienst: { label: `Bekijk: lood rond je koekoek laten vastzetten of vervangen`, href: `/diensten/lood-vervangen/` },
    faq: [
      { v: `Kan ik de kier langs de zijkant zelf dichtkitten?`, a: `Liever niet. Kit op een natte of vuile strook hecht slecht en houdt het water vaak maar kort tegen. Daarna zie ik ook minder goed waar het lek precies zat. Zet liever een emmer neer en stuur een foto.` },
      { v: `Moet de hele koekoek eruit als hij lekt?`, a: `Meestal niet. Vaak zit het lek in het lood of zink eromheen, en dat is te herstellen zonder dat de koekoek zelf weg hoeft. Is het hout van de koekoek op veel plekken zacht, dan zeg ik eerlijk dat er meer nodig is, en daarvoor heb je een timmerman nodig.` },
      { v: `Is een lekkende koekoek spoed?`, a: `Druppelt het binnen, of wordt het plafond onder de koekoek nat en bol, bel of app me dan met een foto. Is het een oude, droge vlek die niet groter wordt, dan kan het vaak een paar dagen wachten. Laat het wel nakijken voor de volgende storm.` },
    ],
  },
  // 11-12-2026 ronde 2: nieuw artikel, een goot die na de vorst lekt (stond nog niet als eigen pagina op de site; gootlezers tikken het vaakst op bellen of WhatsApp). Solderen, verbindingen vervangen, op afschot hangen en van binnen coaten bevestigd door Rens (03-11). Geen bedrag (gootprijzen niet noemen). Koppelen in tip 15.
  {
    slug: `dakgoot-lekt-na-vorst`,
    datum: `2026-12-11`,
    titel: `Dakgoot lekt na de vorst?`,
    h1: `Dakgoot lekt na de vorst: waarom hij nu ineens druppelt, en wat je doet`,
    metaTitle: `Dakgoot lekt na de vorst: hoe kan dat? | Spoed Dak Service`,
    metaDescription: `Druppelt je dakgoot na een vorstperiode op een plek die eerst droog was? Vaak heeft ijs een naad of verbinding opengedrukt. Zo zie je het.`,
    intro: `Het heeft een paar dagen gevroren, het ijs in de goot is gesmolten, en nu druppelt je goot bij elke bui op een plek waar hij eerst gewoon dicht was. Dat is geen toeval. Water dat in een goot blijft staan en bevriest, zet uit, en dat duwt op de zwakste plekken. Hieronder lees je waar een goot na de vorst meestal gaat lekken, hoe je dat vanaf de grond ziet, wat je beter niet doet en hoe ik het maak.`,
    secties: [
      { kop: `Lekt het nu? Eerst dit`, tekst: [`Druppelt het buiten op de stoep of het terras, zet er dan iets onder of leg er een mat neer, want 's nachts kan het daar glad worden. Wordt het binnen nat, bovenin de muur vlak onder de goot, zet dan een emmer neer en haal spullen weg. Ga niet zelf op een ladder tegen de goot staan zolang er ijs in zit of het pad glad is. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`] },
      { kop: `Waarom een goot na de vorst gaat lekken`, tekst: [`In een goot die goed afloopt, staat na een bui bijna geen water. Hangt de goot op een plek een beetje door, zit de uitloop naar de regenpijp half dicht of ligt er nog blad in, dan blijft daar water staan. Vriest dat, dan wordt het ijs, en ijs zet uit. Het duwt tegen de wanden van de goot en tegen de naden. Na een paar keer vriezen en dooien kan een naad die al oud was, net een stukje opengaan. Lees ook <a href="/kennisbank/ijspegels-aan-dakgoot/">ijspegels aan je dakgoot</a>.`] },
      { kop: `Waar hij meestal lekt`, tekst: [`Bij een soldeernaad in een zinken goot. Waar twee stukken goot aan elkaar zitten, in een hoek of bij het eindstuk, zit een soldeernaad. Zink zet uit als het warm is en krimpt als het koud is, en het ijs in de goot komt daar nog bovenop. Is die naad al oud, dan gaat hij na de vorst vaak als eerste open. Zie <a href="/kennisbank/zinken-dakgoot-lekt/">zinken dakgoot lekt</a>.`, `Bij een verbinding in een kunststof goot. De stukken van een kunststof goot zitten aan elkaar met een verbindingsstuk met een rubber of lijm. Bij kou wordt kunststof stug, en staat er ijs in de goot, dan kan een verbinding een stukje losschuiven of het rubber uit zijn plek raken. Een eindkapje kan er zelfs helemaal af springen. Zie <a href="/kennisbank/kunststof-dakgoot-lekt/">kunststof dakgoot lekt</a>.`, `Bij de uitloop naar de regenpijp. Bevriest de uitloop of de bocht eronder, dan staat de goot vol ijs. Bij de dooi kan het smeltwater dan niet weg, en loopt het over de rand of langs de uitloop naar beneden. Is de regenpijp zelf gescheurd, lees dan <a href="/kennisbank/regenpijp-kapot-door-vorst/">regenpijp kapot door vorst</a>.`, `Waar de goot doorhangt. Een goot vol ijs is zwaar. Zat een beugel al wat los, dan kan de goot daar na de vorst lager hangen, en dan blijft er na elke bui water staan. Zie <a href="/kennisbank/dakgoot-hangt-door/">dakgoot hangt door</a>.`] },
      { kop: `Zo zie je waar het zit`, tekst: [`Kijk tijdens of vlak na een bui vanaf de overkant van de straat naar je goot. Druppelt het op één vaste plek, ook als het al even droog is, dan is het meestal een naad of een verbinding. Loopt het water over een groot stuk over de voorkant, dan zit de goot of de uitloop vol, en dan is leegmaken vaak genoeg. Een donkere streep op de gevel of verf die bladdert, laat zien waar het al langer misgaat. Maak er een foto van met de zoom van je telefoon.`] },
      { kop: `Wat je zelf beter niet doet`, tekst: [`Hak geen ijs uit de goot en giet er geen heet water in. Zo beschadig je de goot, of bevriest het water lager in de regenpijp opnieuw. Smeer geen kit op een natte of koude naad, want dat hecht slecht en houdt het water maar kort tegen. En klim niet op een ladder tegen een goot met ijs of op een glad pad.`] },
      { kop: `Hoe ik het aanpak`, tekst: [`Eerst maak ik de goot leeg en kijk ik waar het water echt naar buiten komt. Een naad in een zinken goot soldeer ik opnieuw, op een droge dag zonder vorst, want soldeer hecht alleen op schoon en droog zink. Bij een kunststof goot vervang ik de verbinding, het hoekstuk of het eindkapje dat los of gescheurd is. Hangt de goot door, dan zet ik de beugels vast en hang ik hem weer op afschot naar de regenpijp, zodat er minder water blijft staan dat later weer kan bevriezen. Is het zink op meer plekken dun, maar hangt de goot nog stevig, dan kan ik hem van binnen coaten. Is hij echt op, dan zeg ik dat eerlijk. Zie <a href="/diensten/dakgoot-vervangen/">dakgoot repareren of vervangen</a> en <a href="/diensten/dakgoot-solderen/">dakgoot solderen</a>.`] },
      { kop: `Wat kost het?`, tekst: [`Dat hangt af van wat er lek is, hoeveel naden of verbindingen het zijn en hoe goed ik bij de goot kan. Een vast bedrag noem ik hier daarom niet. Stuur een foto van de plek waar het druppelt en van de goot vanaf de straat via WhatsApp, dan hoor je vooraf wat het kost.`] },
    ],
    dienst: { label: `Bekijk: je lekkende dakgoot laten repareren`, href: `/diensten/dakgoot-vervangen/` },
    faq: [
      { v: `Moet het nu gebeuren, of kan het wachten tot het niet meer vriest?`, a: `Druppelt het alleen buiten op de stoep, dan kan het meestal wachten tot een droge dag zonder vorst. Zet wel iets neer tegen gladheid. Wordt het binnen nat, bovenin de muur onder de goot, of loopt het water steeds langs de gevel, laat het dan niet te lang zitten, want dan trekt het vocht in de muur. Stuur een foto, dan zeg ik eerlijk wat kan wachten.` },
      { v: `Gaat mijn goot nu elke winter lekken?`, a: `Niet als het water goed weg kan. Een goot die leeg is en goed afloopt naar de regenpijp, heeft weinig last van vorst, want er blijft bijna geen water in staan om te bevriezen. Daarom maak ik bij een reparatie ook de goot leeg en kijk ik naar het afschot.` },
      { v: `Is het misschien de regenpijp en niet de goot?`, a: `Dat kan. Druppelt het vlak bij de regenpijp, of zie je een scheur in de pijp zelf, dan zit het eerder in de pijp of de bocht eronder. Een regenpijp scheurt bij vorst als er water in bleef staan. Stuur een foto van de goot en de pijp, dan kijk ik mee.` },
    ],
  },
];

// Kort antwoord bovenaan een artikel. Geen bedragen.
export const KORT_ANTWOORD_7: Record<string, string> = {
  "schade-expert-dak": `Stuurt je verzekeraar een schade-expert na stormschade of een lek, dan bekijkt die wat er kapot is, hoe het kwam en wat het herstel mag kosten. Een open plek of lek mag je in de regel eerst laten dichtmaken. Maak vooraf foto's, bewaar kapotte pannen en rekeningen, en laat de nette reparatie wachten tot je verzekeraar akkoord is.`,
  "lichtbuis-lekt": `Druppelt het uit je lichtbuis of langs het rooster in je plafond, dan zit het meestal in de aansluiting van de buis op het dak: de kraag over de pannen of de opstaande rand op een plat dak. Soms is de koepel bovenop gebarsten. Druppelt het vooral op koude ochtenden, ook als het droog is, dan is het vaak condens in de buis.`,
  "zonneboiler-lekt": `Wordt het nat op zolder bij de leidingen van je zonneboiler, kijk dan eerst wanneer. Lekt het alleen bij regen, dan zit het meestal in de doorvoer waar de leidingen door het dak gaan of in een pan bij de beugels van de collector. Dat is dakwerk. Druppelt het ook op droge dagen, dan lekt de installatie zelf, en dan bel je je installateur.`,
  "lek-repareren-in-de-regen": `Ja, het eerste deel meestal wel. In de regen kan ik een verschoven of gebroken pan terugleggen of vervangen, een open plek afdekken en een volle goot leegmaken, zodat het binnen droog blijft. Lood, kit, dakbedekking en een coating in de goot hechten alleen op een droge ondergrond, dus die reparatie volgt op een droge dag. Bij onweer, harde windstoten of ijs ga ik het dak niet op.`,
  "gashaard-lekt-bij-regen": `Lekt het bij je gashaard alleen als het regent, dan zit het meestal op het dak: in de kraag rond de afvoerpijp, in de pan eromheen of bij de kap bovenop. Druppelt het ook bij droog weer, vooral als de haard brandt, dan is het eerder condens in de afvoer. Dat is werk voor de installateur.`,
  "dakraam-lekt-sinds-rolluik": `Lekt je dakraam sinds er een rolluik of screen op zit, dan zit het meestal in de aansluiting van het raam op het dak: aan de bovenkant bij de kast, bij een beugel of bij een pan die bij het plaatsen is opgetild. Meld het eerst bij wie het rolluik plaatste. Het rolluik zelf is werk voor de leverancier, de aansluiting op het dak voor de dakdekker.`,
  "regenpijp-of-dakgoot-gestolen": `Is je zinken regenpijp of een stuk goot weggehaald, zet dan iets onder de goot zodat het water niet tegen je muur klettert, en dek de buis in de grond af. Maak foto's, doe aangifte en kijk in je polis. Daarna komt er een nieuwe pijp, in zink of in kunststof, dat voor dieven niet interessant is.`,
  // 02-12-2026 ronde 3: nieuw artikel, een schuur, carport of aanbouw zonder dakgoot (stond nog nergens op de site). Koppelen in tip 15.
  "schuur-of-aanbouw-zonder-dakgoot": `Hangt er geen goot aan je schuur, carport of aanbouw, dan valt het water bij elke bui op dezelfde plek. Staat die kant tegen een muur, een schutting of de erfgrens, of valt het op een pad, dan geeft dat na een tijd natte muren, verzakte tegels of rot hout. Vaak kan er een goot met een regenpijp aan, als er langs de rand een stevige plank zit voor de beugels.`,
  // 06-12-2026 ronde 4: vervangt het korte antwoord uit artikelen-extra.ts (via Object.assign), zonder 'de kap herstel ik zelf' (niet bevestigd, vraag 27-11 open).
  "schoorsteen-na-storm": `Na een storm zie je bij een schoorsteen meestal een van drie dingen: een kap of afdekplaat die scheef staat, lood aan de voet dat omhoog staat of is losgescheurd, of stenen en voegen bovenin die zijn losgeraakt. Dreigen er stenen te vallen boven de stoep of de weg, bel dan 112. Het lood rond de voet herstel ik zelf. Voor losse stenen heb je een metselaar nodig, en een scheve kap laat je nakijken voordat je weer stookt.`,
  "ventilatiebox-lekt-bij-regen": `Druppelt er bij regen water uit een ventiel in je plafond of bij de ventilatiebox op zolder, dan zit het lek meestal op het dak: in de kraag of de doorvoerpan rond de ventilatiebuis. Is het ook nat op koude, droge dagen, dan is het vaker condens in de buis, en dat is werk voor je installateur.`,
  // 08-12-2026 ronde 2: nieuw artikel ('dakgoot vervangen rijtjeshuis' 97 vertoningen op plek 47,2, nog geen pagina die erover gaat). Koppelen in tip 15.
  "dakgoot-vervangen-rijtjeshuis": `Bij een rijtjeshuis kun je meestal alleen je eigen stuk dakgoot laten vervangen. De nieuwe goot sluit op de grens aan op die van de buren, op dezelfde hoogte en met afschot naar de regenpijp. Is de goot van de buren even oud, dan is het vaak slimmer om de hele lengte in één keer te doen. Spreek vooraf af wie wat betaalt.`,
  // 09-12-2026 ronde 3: nieuw artikel over een lekkende dakopbouw. Koppelen in tip 15.
  "dakopbouw-lekt": `Lekt je dakopbouw, dan zit het meestal op een van drie plekken: de strook lood of loodvervanger waar de opbouw op de pannen aansluit, de afvoer of rand van het platte dak erbovenop, of een kozijn in de wand. De eerste twee zijn dakwerk. Is de opbouw nog nieuw, meld het lek dan eerst bij de bouwer.`,
  // 10-12-2026 ronde 2: nieuw artikel over een lekkende koekoek. Koppelen in tip 15.
  "koekoek-lekt": `Lekt het bij de koekoek in je schuine dak, dan zit het meestal op een van drie plekken: het lood langs de zijkanten waar de koekoek op de pannen staat, de strook onder het raam, of een naad in het zinken dakje erboven. Dat is dakwerk. Zit het in het kozijn of het glas, dan is het werk voor een timmerman.`,
  // 11-12-2026 ronde 2: nieuw artikel over een goot die na de vorst lekt. Koppelen in tip 15.
  "dakgoot-lekt-na-vorst": `Druppelt je goot na een vorstperiode op een plek die eerst droog was, dan heeft ijs meestal een naad of verbinding opengedrukt. Dat gebeurt waar water in de goot bleef staan: bij een oude soldeernaad in zink, een verbinding of eindkapje in kunststof, of bij de uitloop. Hak geen ijs los en smeer geen kit, maar laat de naad op een droge dag solderen of de verbinding vervangen.`,
};
