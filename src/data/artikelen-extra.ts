/**
 * Nieuwe kennisartikelen sinds 05-11-2026. artikelen.ts is te groot geworden voor de automatische controle,
 * daarom staan nieuwe artikelen hier. artikelen.ts zet ze achter de bestaande artikelen in ARTIKELEN.
 */
import type { Artikel } from "./artikelen";
import { prijsVan, inclBtw } from "./prijzen";
import { ARTIKELEN_EXTRA_2, KORT_ANTWOORD_2 } from "./artikelen-extra-2";

const platPrijs = inclBtw("platdak");
const apkPrijs = prijsVan("apk");
export const ARTIKELEN_EXTRA: Artikel[] = [
  {
    slug: `epdm-dak-lekt`,
    datum: `2026-11-05`,
    titel: `EPDM-dak lekt?`,
    h1: `EPDM-dak lekt: bij een naad, een hoek, de muur of een pijp`,
    metaTitle: `EPDM-dak lekt: oorzaak en reparatie | Spoed Dak Service`,
    metaDescription: `Lekt je platte dak met EPDM? Meestal zit het bij een naad, een hoek, de opstand tegen de muur of rond een pijp. Zo zie je waar het zit en hoe het gemaakt wordt.`,
    intro: `EPDM is een dakbedekking van rubber. Je vindt het op veel platte daken, vaak op een aanbouw, een garage of een berging. Het is sterk en soepel, en op een klein dak ligt het vaak in één stuk. Gaat het toch lekken, dan zit het bijna altijd op een paar vaste plekken. Hieronder lees je welke dat zijn, hoe je ze herkent en wat eraan te doen is.`,
    secties: [
      { kop: `Lekt het nu? Eerst dit`, tekst: [
        `Zet een emmer onder de druppel en haal spullen weg die niet nat mogen worden. Ga niet op het dak staan als het nat is of hard waait, want nat rubber is glad. Maak een foto van de natte plek binnen en, als het kan, vanuit een raam boven een foto van het dak. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Zo ligt EPDM op je dak`, tekst: [
        `Het rubber ligt op een houten of betonnen ondergrond, vaak met isolatie ertussen, en is daar meestal op vastgelijmd. Op een groter dak liggen twee of meer banen naast elkaar, die met een speciale tape aan elkaar zijn vastgemaakt. Aan de rand loopt het rubber over de kant van het dak, onder de daktrim. Tegen een muur loopt het een stukje omhoog: dat heet de opstand. Bovenaan de opstand zit een strook of profiel die het rubber tegen de muur houdt, zodat er geen water achter kan lopen.`,
      ] },
      { kop: `Waar EPDM meestal lekt`, tekst: [
        `Bij een naad. Waar twee banen over elkaar liggen, kan de tape na jaren loslaten, vooral als er vaak water op die plek blijft staan. Je ziet dan een randje dat een beetje omhoog staat.`,
        `Bij de opstand tegen de muur. Zit de strook bovenaan los, of is het rubber daar niet goed afgewerkt, dan loopt het regenwater van de gevel achter het rubber naar beneden. Binnen zie je dat vaak als een natte plek vlak langs de muur. Lees ook <a href="/kennisbank/lekkage-bij-aanbouw/">lekkage bij de aanbouw</a>.`,
        `In een hoek. In de hoeken is het rubber gevouwen of zit er een apart hoekstuk. Na jaren kan EPDM een klein beetje krimpen. Dan gaat het in een hoek strak staan, komt het los van de ondergrond en kan het daar inscheuren.`,
        `Rond een pijp of de afvoer. Om een ventilatiepijp zit een rubberen kraag, en bij de afvoer is het rubber aangesloten op een uitloop door de rand of het dak. Laat die aansluiting los, dan loopt het water langs de pijp of de afvoer naar binnen.`,
        `Een gaatje of een snee. EPDM is taai, maar een scherpe tak, een vallend stuk gereedschap of een steentje onder een schoen kan er toch een gaatje in maken. Dat zie je vooral op plekken waar vaak iemand over het dak loopt, bijvoorbeeld naar zonnepanelen of een airco.`,
        `Lekt het langs de buitenmuur, vlak onder de rand van het dak, kijk dan bij <a href="/kennisbank/daktrim-lekt/">plat dak lekt langs de rand</a>.`,
      ] },
      { kop: `Zo zie je waar het zit`, tekst: [
        `Op een plat dak komt het water vaak een eind verderop binnen dan waar het lek zit, want het loopt eerst over de ondergrond of door de isolatie. Kijk daarom na een bui vanuit een raam boven naar het dak. Blijft er een plas staan, dan zit een lek vaak in of vlak bij die plas. Let ook op een naad die omhoog staat, een kier of plooi bij de muur, een hoek waar het rubber strak staat en de kraag rond een pijp.`,
        `Een bobbel in het rubber is vaak lucht die eronder zit. Dat is op zich geen lek, maar kijk wel of er een scheurtje in zit.`,
      ] },
      { kop: `Of is het condens?`, tekst: [
        `Druppelt het vooral op koude ochtenden, ook als het dagen droog is geweest? Dan kan het condens zijn: warme, vochtige lucht uit het huis die onder het koude dak afkoelt en daar druppels vormt. Dat lijkt op een lek, maar de oplossing is anders. Lees <a href="/kennisbank/condens-of-lekkage-op-zolder/">condens of lekkage op zolder</a>.`,
      ] },
      { kop: `Wat je zelf beter niet doet`, tekst: [
        `Smeer geen bitumenkit of gewone kit op EPDM en plak er geen stuk dakleer op. Dat hecht niet goed op het rubber, en voordat het lek goed gemaakt kan worden, moet het er weer helemaal af. Loop niet met steentjes onder je schoenen over het dak en leg er geen scherp gereedschap op.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ik kijk eerst binnen waar het nat is, en daarna op het dak naar de naden, de hoeken, de opstand en de aansluitingen rond pijpen en de afvoer. Een losse naad of een gaatje maak ik schoon en droog, en dan dicht ik het met een stuk EPDM dat ruim over de plek heen valt. Zit het bij de opstand, dan zet ik het rubber en de strook bovenaan weer goed vast. Een uitgedroogde kraag rond een pijp vervang ik. Is het rubber op veel plekken los of gescheurd, dan zeg ik eerlijk dat een nieuwe bedekking beter is. Zie ook <a href="/diensten/platte-daken/">platte daken</a> en <a href="/kennisbank/plat-dak-vervangen-of-repareren/">plat dak repareren of vervangen</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Een gerichte reparatie van een lek in een klein plat dak kost ${platPrijs}. Moet er een groter stuk of een nieuwe bedekking op, dan kom ik eerst kijken en hoor je vooraf de vaste prijs. Richtprijzen staan op de <a href="/prijzen/">prijzenpagina</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: platte daken (EPDM)`, href: `/diensten/platte-daken/` },
    faq: [
      { v: `Kan een lek in EPDM gerepareerd worden, of moet alles eraf?`, a: `Meestal kan het gerepareerd worden. Een losse naad, een gaatje of een losse opstand maak ik op die plek dicht, en de rest van het dak blijft liggen. Pas als het rubber op veel plekken los zit, scheurt of flink is gekrompen, is een nieuwe bedekking de betere keus.` },
      { v: `Kun je EPDM repareren als het regent?`, a: `Een nette reparatie niet, want lijm en tape hechten alleen op een schoon en droog dak. Lekt het nu, dan dek ik het eerst tijdelijk af, zodat het binnen droog blijft, en maak ik het op een droge dag goed. Je hoort vooraf wat het kost.` },
      { v: `Er zit een bobbel in mijn EPDM-dak. Is dat erg?`, a: `Vaak niet. Meestal zit er wat lucht onder het rubber, bijvoorbeeld omdat de lijm op die plek niet goed heeft gepakt. Zolang er geen scheurtje in zit en niemand erop stapt, lekt het daar niet. Wordt de bobbel groter of zie je er een barstje in, stuur me dan een foto via WhatsApp.` },
      { v: `Is een lekkend EPDM-dak spoed?`, a: `Druppelt het in een kamer, bij een lamp of een stopcontact, of wordt een plafond bol, dan wel: bel of app me met een foto. Lekt het in een berging of garage op een plek waar niets kapot kan, dan kan het vaak een paar dagen wachten. Laat het niet de hele winter zitten, want water dat lang op de ondergrond blijft staan, maakt de reparatie later groter.` },
    ],
  },
  {
    slug: `golfplaten-lekken`,
    datum: `2026-11-07`,
    titel: `Golfplaten lekken?`,
    h1: `Golfplaten op je schuur, garage of carport lekken: waar het zit en wat je doet`,
    metaTitle: `Golfplaten lekken: oorzaak en reparatie | Spoed Dak Service`,
    metaDescription: `Lekt het dak van je schuur of garage met golfplaten? Vaak zit het bij een overlap, een schroef of de muur. Zo zie je waar, en dit check je eerst bij oude platen.`,
    intro: `Op veel schuren, garages, carports en oude werkplaatsen ligt een dak van golfplaten. Dat zijn grote, gegolfde platen van vezelcement, kunststof, bitumen of metaal, die over elkaar heen liggen en met schroeven op de balken vastzitten. Gaat zo'n dak lekken, dan zit het bijna altijd op een paar vaste plekken. Hieronder lees je welke dat zijn, hoe je ze herkent, en wat je bij oude platen eerst moet weten.`,
    secties: [
      { kop: `Eerst: hoe oud zijn de platen?`, tekst: [
        `Grijze golfplaten van vezelcement die er al van voor 1994 op liggen, kunnen asbest bevatten. Zolang je ze met rust laat, is dat meestal geen direct gevaar. Maar boren, zagen, breken, schuren of schoonspuiten maakt de vezels los. Ga er dan niet zelf aan werken. Weet je niet hoe oud het dak is, of twijfel je, laat de platen dan eerst onderzoeken door een gecertificeerd bedrijf. In zulke platen boor of zaag ik zelf niet, en weghalen mag alleen een gecertificeerd asbestbedrijf.`,
      ] },
      { kop: `Lekt het nu? Eerst dit`, tekst: [
        `Zet een emmer of bak onder de druppel en haal spullen weg die nat kunnen worden, zoals gereedschap, een fiets of dozen. Ligt er na een storm een plaat los, blijf dan uit de buurt zolang het waait, want een losse plaat kan verder losscheuren of wegwaaien. Ga nooit op golfplaten staan: veel platen houden je gewicht niet, en je zakt er zo doorheen. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Waar golfplaten meestal lekken`, tekst: [
        `Bij een schroef. Elke schroef heeft een rubberen ring onder de kop die het gat dicht houdt. Na jaren zon en vorst droogt die ring uit of scheurt hij, en dan loopt het water langs de schroef naar binnen. Zit een schroef in het dal van de golf in plaats van op de bolle kant, dan staat hij precies op de plek waar het water langs stroomt, en lekt hij nog sneller.`,
        `Bij een overlap. Waar twee platen over elkaar liggen, aan de zijkant of waar een bovenste plaat over een onderste valt, kan bij harde wind regen tussen de platen door waaien. Is de overlap te klein, of ligt het dak heel flauw, dan loopt het water daar terug en druppelt het binnen langs de naad.`,
        `Bij de muur. Staat de schuur of carport tegen een muur of tegen je huis, dan zit daar een strook lood, zink of een ander profiel tussen de platen en de muur. Laat die strook los, of is hij nooit goed afgewerkt, dan loopt het water van de muur achter de platen naar binnen. Lees ook <a href="/kennisbank/lekkage-bij-aanbouw/">lekkage bij de aanbouw</a>.`,
        `Een scheur of een gat in een plaat. Een tak die erop valt, een harde hagelbui of iemand die erop heeft gestaan, kan een plaat laten barsten. Een scheur zie je van binnen vaak als een streepje licht.`,
        `Bij de nok of de rand. Bovenop een zadeldak ligt een nokstuk over de platen, en aan de rand soms een randstuk. Waait dat los of scheurt het, dan regent het daar binnen.`,
      ] },
      { kop: `Of is het condens?`, tekst: [
        `Onder metalen golfplaten druppelt het soms ook als het droog is. Op koude nachten koelen de platen sterk af, en de vochtige lucht in de schuur of garage vormt daar druppels, die 's ochtends naar beneden vallen. Dat lijkt op een lek, maar het zit verspreid over het hele dak en niet op één plek. Ventileren helpt dan meer dan een reparatie. Lees ook <a href="/kennisbank/condens-of-lekkage-op-zolder/">condens of lekkage</a>.`,
      ] },
      { kop: `Zo zie je waar het zit`, tekst: [
        `Kijk tijdens of vlak na een bui van binnen naar de onderkant van het dak, met een zaklamp. Volg de natte streep naar boven: daar zit het lek meestal. Druppelt het precies onder een schroef, dan is het de ring. Loopt het langs een naad tussen twee platen, dan is het de overlap. Wordt het vooral nat langs de muur, dan is het de aansluiting. Maak er een foto van, en ook een foto van het dak van buiten, vanaf de grond of vanuit een raam.`,
      ] },
      { kop: `Wat je zelf beter niet doet`, tekst: [
        `Ga niet op het dak staan en leun niet met een ladder op de platen. Smeer geen kit of bitumen over schroeven of naden: dat houdt op een vuile plaat maar kort, en daarna moet het er weer af. En spuit oude golfplaten niet schoon met een hogedrukreiniger, zeker niet als ze van voor 1994 zijn.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Bij platen zonder asbest kijk ik eerst waar het water echt binnenkomt. Een schroef met een uitgedroogde ring vervang ik door een nieuwe schroef met een nieuwe ring. Een losse plaat zet ik weer vast, en een gescheurde plaat vervang ik door een plaat die past. Bij de muur maak ik de aansluiting opnieuw dicht. Zijn de platen over het hele dak bros of lek, dan hoor je eerlijk wat er nodig is. Heeft je schuur of garage een plat dak met dakleer of EPDM, lees dan <a href="/kennisbank/dakleer-repareren/">dakleer repareren</a> of <a href="/kennisbank/epdm-dak-lekt/">EPDM-dak lekt</a>. Lekt het bij een veranda met kunststof platen, kijk dan bij <a href="/kennisbank/veranda-of-overkapping-lekt/">veranda of overkapping lekt</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Dat hangt af van wat er mis is: een paar schroeven, één plaat of de aansluiting op de muur. Ook telt mee hoe hoog het dak is en hoe goed ik erbij kan. Stuur een foto van de plek waar het lekt en van het dak van buiten via WhatsApp, dan hoor je vooraf wat het kost.`,
      ] },
    ],
    dienst: { label: `Bekijk: spoed dakreparatie`, href: `/diensten/dakreparatie/` },
    faq: [
      { v: `Mag ik zelf een lekkende golfplaat vervangen?`, a: `Bij een plaat zonder asbest kan dat, maar het is lastiger dan het lijkt, want je kunt niet op het dak staan en de nieuwe plaat moet goed onder en over de platen ernaast vallen. Bij grijze platen van voor 1994 ga je er niet zelf aan werken voordat je weet of er asbest in zit. Laat ze eerst onderzoeken en vraag bij je gemeente wat er mag.` },
      { v: `Hoe weet ik of mijn golfplaten asbest bevatten?`, a: `Zeker weten doe je het alleen met een onderzoek door een gecertificeerd bedrijf. Wel geldt: grijze golfplaten van vezelcement die er al van voor 1994 op liggen, kunnen asbest bevatten. Twijfel je, laat het dan eerst nakijken voordat er iemand in boort of zaagt.` },
      { v: `Er druppelt water onder mijn metalen dak, ook als het droog is. Is het lek?`, a: `Waarschijnlijk niet. Onder metalen platen vormt zich op koude nachten condens, en die druppels vallen 's ochtends naar beneden. Dat zit verspreid over het hele dak. Lekt het vooral na een bui en op één vaste plek, dan is het eerder een schroef, een overlap of de aansluiting op de muur. Stuur me een foto van de plek, dan zeg ik eerlijk wat ik denk.` },
      { v: `Is een lekkend golfplatendak spoed?`, a: `Meestal niet, zolang het in een schuur of carport lekt en er niets kapot kan. Ligt er na een storm een plaat los boven de tuin, de oprit of het pad van de buren, dan wel: blijf eronder weg en bel of app me met een foto. Lekt het in een garage of werkplaats die tegen je huis staat en wordt de muur van het huis nat, laat het dan ook niet te lang zitten.` },
    ],
  },
  {
    slug: `kunststof-dakgoot-lekt`,
    datum: `2026-11-05`,
    titel: `Kunststof dakgoot lekt?`,
    h1: `Kunststof dakgoot lekt: bij een verbinding, een hoek of het eindstuk`,
    metaTitle: `Kunststof of pvc dakgoot lekt: wat nu? | Spoed Dak Service`,
    metaDescription: `Lekt je kunststof of pvc dakgoot? Vaak zit het bij een verbinding, een hoek of het eindstuk, of hangt de goot door. Zo zie je wat het is en wat eraan te doen is.`,
    intro: `Een kunststof goot roest niet en vraagt weinig onderhoud, en daarom hangt hij aan heel veel huizen. Toch gaat ook zo'n goot na een aantal jaren lekken, en bijna altijd op dezelfde plekken. Dat komt vooral doordat kunststof groter wordt als het warm is en kleiner als het koud is. Hieronder lees je waar het meestal zit, hoe je het vanaf de grond ziet en wat eraan te doen is.`,
    secties: [
      { kop: `Druppelt het nu? Eerst dit`, tekst: [
        `Valt de druppel buiten op de stoep of het terras, dan is het meestal geen spoed. Zet er bij vorst een bak onder, zodat er geen plek ijs komt. Loopt het water langs de gevel naar binnen, of wordt het nat bovenin de muur, dan wel. Kijk dan op de <a href="/spoed/">spoedpagina</a> wat je meteen doet. Maak tijdens een bui een foto of filmpje van de plek waar het druppelt, daar heb ik het meest aan.`,
      ] },
      { kop: `Zo zit een kunststof goot in elkaar`, tekst: [
        `Een kunststof goot bestaat uit lengtes die met verbindingsstukken aan elkaar vastzitten. In zo'n verbindingsstuk zit een rubber dat de naad dicht houdt, terwijl de goot toch een stukje kan schuiven als hij groter of kleiner wordt. Bij oudere goten zijn de stukken soms aan elkaar gelijmd. Op de hoeken zit een hoekstuk, aan het eind een eindstuk dat de goot afsluit, en onderin een uitloop naar de regenpijp. De goot hangt in beugels die aan het hout van de dakrand vastzitten.`,
      ] },
      { kop: `Waar het meestal lekt`, tekst: [
        `Bij een verbinding. Het rubber droogt na jaren uit en wordt hard, en dan sluit het niet meer. Of de goot is in een koude nacht zo ver gekrompen dat hij een stukje uit de verbinding is geschoven. Je ziet dan een druppel die steeds onder dezelfde verbinding valt.`,
        `Bij een gelijmde naad of een hoekstuk. Een lijmnaad kan niet meebewegen. Wordt de goot groter of kleiner, dan trekt hij aan die naad, en na een paar winters laat de naad los of komt er een scheurtje naast.`,
        `Bij het eindstuk. Is het eindstuk losgeschoten of zit er een scheurtje in, dan loopt het water aan het eind van de goot over de zijkant naar beneden. Dat zie je vaak na een vorstperiode.`,
        `Waar de goot doorhangt. Kunststof is minder stijf dan zink. Zitten de beugels ver uit elkaar of is er een gebroken, dan zakt de goot ertussen door en blijft daar water staan. Bij een flinke bui loopt hij op die plek over. Lees ook <a href="/kennisbank/dakgoot-hangt-door/">dakgoot hangt door</a>.`,
        `Bij de uitloop naar de regenpijp, waar al het water samenkomt. Daarover lees je meer in <a href="/kennisbank/dakgoot-lekt-bij-regenpijp/">dakgoot lekt bij de regenpijp</a>.`,
      ] },
      { kop: `Zo zie je wat het is`, tekst: [
        `Kijk tijdens of vlak na een bui vanaf de grond. Valt de druppel steeds op dezelfde plek, recht onder een verbinding of een hoek, dan zit het daar. Loopt het water aan het eind over de zijkant, dan is het het eindstuk. Loopt de goot halverwege over terwijl er geen blad in ligt, kijk dan of hij daar doorhangt. Met de zoom van je telefoon zie je een verbinding die scheef staat of een kier aan het eind vaak al. Groene strepen op de gevel onder de goot betekenen dat het daar al langer druppelt.`,
      ] },
      { kop: `Wat je zelf beter niet doet`, tekst: [
        `Smeer geen kit op een lekkende verbinding en lijm een verbinding met een rubber niet dicht. Dan kan de goot daar niet meer schuiven, en bij de volgende vorst scheurt hij ernaast. Zet ook geen ladder tegen de goot. Koud kunststof breekt snel, en een oude goot krijgt dan zo een scheur.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ik maak de goot eerst leeg, zodat ik goed zie waar het lekt. Een verbinding met een uitgedroogd rubber, of een verbinding die uit elkaar is geschoven, vervang ik door een nieuw verbindingsstuk. Een gescheurd hoekstuk of eindstuk vervang ik ook. Hangt de goot door, dan zet ik hem weer goed op afschot naar de regenpijp, en waar het nodig is komt er een extra beugel bij. Is het kunststof over de hele lengte bros en breekt het als ik erop druk, dan zeg ik eerlijk dat een nieuwe goot slimmer is. Lees ook <a href="/kennisbank/hoe-lang-gaat-een-dakgoot-mee/">hoe lang gaat een dakgoot mee</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Dat hangt af van wat er nodig is. Eén verbinding of een eindstuk vervangen is iets anders dan een stuk goot of de hele goot. Stuur een foto van de plek waar het lekt en van de goot vanaf de straat, dan hoor je vooraf wat het kost. Zie ook <a href="/diensten/dakgoot-vervangen/">dakgoot repareren of vervangen</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: dakgoot repareren of vervangen`, href: `/diensten/dakgoot-vervangen/` },
    faq: [
      { v: `Waarom lekt mijn kunststof goot vooral als het vriest?`, a: `Bij kou krimpt kunststof. Een lange goot wordt dan een stukje korter, en daardoor kan hij een eindje uit een verbinding schuiven, of trekt hij aan een gelijmde naad of een hoekstuk. Lekt het vooral na een koude periode, dan zit het meestal in een verbinding of een hoekstuk.` },
      { v: `Kan ik een lekkende verbinding zelf dichtmaken?`, a: `Liever niet met kit of tape. Op een natte of vuile goot houdt dat meestal maar kort, en het maakt de reparatie daarna lastiger. Een verbindingsstuk vervangen kan alleen als je veilig bij de goot kunt, en vanaf een ladder tegen de gevel is dat vaak niet zo. Stuur me een foto, dan zeg ik wat het is.` },
      { v: `Is een lekkende kunststof goot spoed?`, a: `Meestal niet, zolang het water buiten blijft. Loopt het langs de gevel naar binnen, of hangt de goot los boven de stoep of de oprit, dan wel: bel of app me met een foto.` },
    ],
  },
  {
    slug: `dakdekker-aan-de-deur`,
    datum: `2026-11-05`,
    titel: `Er belt een dakdekker aan?`,
    h1: `Er belt een dakdekker aan die zegt dat je dak kapot is: wat nu?`,
    metaTitle: `Dakdekker aan de deur: wat doe je? | Spoed Dak Service`,
    metaDescription: `Belt er iemand aan die zegt dat je dak kapot is en het meteen wil maken? Zo kijk je zelf of het klopt, hier let je op en zo zit het met je bedenktijd.`,
    intro: `Het gebeurt vooral na een storm, maar ook op een gewone dag: er staat iemand aan de deur die zegt dat hij in de straat aan het werk is en zag dat er iets mis is met je dak. Een losse nok, een kapotte pan of een goot die lekt, en hij kan het meteen maken. Soms klopt dat, soms niet. Hieronder lees je hoe je dat zelf nagaat voordat je iets afspreekt.`,
    secties: [
      { kop: `Wat je aan de deur doet`, tekst: [
        `Blijf vriendelijk, maar spreek niets af en teken niets. Laat niemand het dak op of je huis in die je niet zelf hebt gevraagd. Vraag naar de naam van het bedrijf, een telefoonnummer en het KvK-nummer, en zeg dat je er zelf even naar kijkt. Een vakman die echt iets heeft gezien, vindt dat geen probleem.`,
      ] },
      { kop: `Kijk zelf of het klopt`, tekst: [
        `Ga aan de overkant van de straat staan en kijk naar je dak, als het nodig is met de zoom van je telefoon. Ligt er een pan scheef, staat een nokvorst schuin of hangt de goot door? Kijk ook in de tuin en op de stoep of er stukjes pan of specie liggen. Na de eerstvolgende flinke bui kun je op zolder met een zaklamp kijken of er ergens een natte plek is.`,
        `Laat hij je een foto zien, kijk dan goed of het echt jouw dak is. Staan je eigen schoorsteen, je dakraam of het huis van de buren erop? Een foto met alleen een paar pannen kan overal gemaakt zijn.`,
      ] },
      { kop: `Hier let je op`, tekst: [
        `Haast: het moet vandaag nog, de prijs geldt alleen nu, of er komt een storm aan. Contant betalen, of een flink deel vooruit. Geen prijs op papier, of een prijs per meter of per pan waarvan je niet weet hoeveel het er worden. Geen KvK-nummer en geen vast adres of telefoonnummer. En werk dat al begint voordat je ja hebt gezegd. Hoe je een betrouwbare dakdekker herkent, lees je in <a href="/kennisbank/hoe-herken-je-een-betrouwbare-dakdekker/">betrouwbare dakdekker herkennen</a>.`,
      ] },
      { kop: `Al iets afgesproken aan de deur?`, tekst: [
        `Spreek je aan de deur een klus af met iemand die ongevraagd aanbelde, dan heb je als particulier in de regel 14 dagen bedenktijd. Wil je ervan af, stuur dan binnen die tijd een duidelijk bericht en bewaar dat. Meer over je rechten lees je op ConsuWijzer, de site van de overheid voor consumenten. Hoe het met bedenktijd zit als je een klus met mij afspreekt, staat op mijn pagina over <a href="/bedenktijd/">bedenktijd</a>.`,
      ] },
      { kop: `Al betaald of al gedaan?`, tekst: [
        `Heb je al betaald en twijfel je of het werk nodig was of goed is gedaan? Betaal dan niets meer, ook niet als er later nog een rekening komt. Maak vanaf de straat foto's van wat er op je dak is gedaan en laat het door een andere dakdekker nakijken. Wat je verder kunt doen als je denkt dat je bent opgelicht, staat bij de vragen onder <a href="/kennisbank/hoe-herken-je-een-betrouwbare-dakdekker/">betrouwbare dakdekker herkennen</a>.`,
      ] },
      { kop: `Een tweede mening`, tekst: [
        `Twijfel je, stuur dan een foto van je dak vanaf de straat naar een dakdekker die je zelf kiest. Dat kan bij mij via WhatsApp of telefoon, maar net zo goed bij een andere vakman. Wil je weten hoe je hele dak ervoor staat, dan kun je de <a href="/dak-apk/">Dak-APK</a> laten doen: voor ${apkPrijs} kijk ik je hele dak na en krijg je een rapport met foto's. Dan weet je zwart op wit wat er nu moet gebeuren en wat nog kan wachten.`,
      ] },
    ],
    dienst: { label: `Bekijk: de Dak-APK`, href: `/dak-apk/` },
    faq: [
      { v: `Hij zegt dat het vandaag nog moet, anders gaat het lekken. Klopt dat?`, a: `Meestal is het niet zo dringend dat je niet eerst zelf kunt kijken. Lekt het binnen niet en zie je vanaf de straat geen gat of losse pannen, neem dan rustig de tijd. Lekt het wel, of ligt er na een storm echt iets open, bel dan zelf een dakdekker die je kiest.` },
      { v: `Ik heb een foto van hem gekregen. Kun je die bekijken?`, a: `Ja. Stuur hem via WhatsApp, het liefst samen met een foto die je zelf vanaf de straat van je dak maakt. Dan zie ik of het om jouw dak gaat en of het er net zo uitziet. Je hoort eerlijk wat ik zie, ook als er niets aan de hand is.` },
      { v: `Ik heb al ja gezegd. Kan ik nog terug?`, a: `Vaak wel. Bij een klus die je aan de deur afspreekt met iemand die ongevraagd aanbelde, heb je als particulier in de regel 14 dagen bedenktijd. Twijfel je of dat bij jou geldt, vraag dan gratis advies bij het Juridisch Loket.` },
      { v: `Mag ik iemand die aanbelt gewoon wegsturen?`, a: `Ja. Je hoeft niemand te woord te staan en je hoeft niets uit te leggen. Zeg gewoon dat je zelf een dakdekker belt als het nodig is.` },
    ],
  },
  {
    slug: `nieuw-dak-lekt`,
    datum: `2026-11-05`,
    titel: `Nieuw dak lekt al?`,
    h1: `Je dak is nieuw en lekt al: nieuwbouw of net vernieuwd, wie lost het op?`,
    metaTitle: `Nieuw dak lekt: nieuwbouw of renovatie | Spoed Dak Service`,
    metaDescription: `Lekt het dak van je nieuwbouwhuis, of je dak dat net vernieuwd is? Meld het eerst bij wie het heeft gemaakt. Zo leg je het vast en zo beperk je de schade.`,
    intro: `Lekt je dak terwijl het nieuw is, dan meld je het eerst bij wie het heeft gemaakt: de aannemer bij een nieuwbouwhuis, of de dakdekker die je dak heeft vernieuwd. Dat voelt vreemd, want je verwacht juist dat een nieuw dak droog blijft. Toch komt het voor, vaak bij een aansluiting die net niet goed is afgewerkt. Hieronder lees je wat je meteen doet, wat je vastlegt en wanneer je zelf iemand anders kunt bellen.`,
    secties: [
      { kop: `Lekt het nu? Eerst dit`, tekst: [
        `Zet een emmer onder de druppel, haal spullen weg en leg handdoeken neer. Zit de natte plek bij een lamp of stopcontact, zet dan in de meterkast de groep van die kamer uit. Ga niet zelf het dak op, ook niet om even te kijken. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Waar een nieuw dak vaak lekt`, tekst: [
        `Bij een nieuw dak zit het lek zelden in de pannen of de dakbedekking zelf. Meestal zit het bij een aansluiting: het lood of de strook rond een dakraam, de schoorsteen of een ontluchtingspijp, de overgang van het schuine dak naar een plat dak of een aanbouw, of de rand waar het dak op de goot uitkomt. Ook een kabel van zonnepanelen die onder een pan door naar binnen gaat, is een bekende plek.`,
        `Druppelt het alleen op koude ochtenden, ook als het dagen droog is? Dan kan het ook condens zijn. In een nieuw huis zit vaak nog bouwvocht in de muren en vloeren, en een nieuw huis is goed dicht, zodat dat vocht langer binnen blijft. Lees <a href="/kennisbank/condens-of-lekkage-op-zolder/">condens of lekkage op zolder</a>.`,
      ] },
      { kop: `Een nieuwbouwhuis: eerst de aannemer`, tekst: [
        `Kort na de oplevering heb je meestal een onderhoudstermijn van een paar maanden. In die tijd hoort de aannemer gebreken op te lossen, en een lek is een gebrek. Meld het schriftelijk, met foto's en de datum, en bewaar wat je stuurt.`,
        `Daarna loopt bij veel nieuwbouwhuizen nog een regeling voor gebreken, bijvoorbeeld via Woningborg of SWK. Hoe lang die loopt en wat eronder valt, staat in je koop- of aanneemovereenkomst en in de papieren die je bij de oplevering kreeg. Kijk daar eerst in voordat je iemand anders laat komen.`,
      ] },
      { kop: `Net een nieuw dak laten leggen: eerst die dakdekker`, tekst: [
        `Is je dak kort geleden vernieuwd of gerepareerd, bel of app dan eerst de dakdekker die het werk heeft gedaan. Laat hem weten wat je ziet, stuur foto's en geef hem de kans om het op te lossen. Wat er voor afspraken gelden, staat meestal op de offerte of de factuur.`,
      ] },
      { kop: `Dit leg je vast`, tekst: [
        `Maak foto's van de natte plek binnen, het liefst met de datum erbij, en vanaf de straat van het dak. Schrijf op wanneer het lekt: bij elke bui, alleen bij harde wind of alleen bij een stortbui. Bewaar je berichten aan de aannemer of de dakdekker. Dat helpt als je het gebrek meldt, en ook als je de schade binnen bij je verzekering meldt. Lees ook <a href="/kennisbank/daklekkage-verzekering/">daklekkage en je verzekering</a>.`,
      ] },
      { kop: `Laat het niet zomaar door een ander maken`, tekst: [
        `Laat je het lek door een andere vakman repareren voordat de aannemer of de eerste dakdekker heeft kunnen kijken, dan kan het lastiger worden om je kosten later terug te krijgen. De schade beperken mag wel, en dat wordt in de regel ook van je verwacht: water opvangen en een open plek tijdelijk laten afdekken. Zeg dan wel tegen wie het werk heeft gedaan dat je dat doet, en bewaar de foto's en de rekening.`,
      ] },
      { kop: `Wanneer je mij belt`, tekst: [
        `Reageert de aannemer of de dakdekker niet, of pas over weken, terwijl het binnen druppelt? Dan kun je mij bellen of appen. Ik dek het eerst af, zodat het binnen droog blijft, en maak foto's van wat ik zie, met een korte omschrijving. Die kun je doorsturen naar wie het werk heeft gedaan. Valt het lek nergens meer onder of bestaat het bedrijf niet meer, dan zoek ik het lek en maak ik het goed. Je hoort vooraf wat het kost. Hoe ik een lek zoek, lees je in <a href="/kennisbank/daklekkage-opsporen/">daklekkage opsporen</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: daklekkage & spoed`, href: `/diensten/daklekkage/` },
    faq: [
      { v: `Mijn aannemer reageert niet en het lekt. Mag ik zelf een dakdekker bellen?`, a: `Om de schade te beperken wel. Laat een open plek tijdelijk afdekken, maak foto's en bewaar de rekening. Meld de aannemer schriftelijk dat je dat hebt gedaan en dat hij het lek nog moet oplossen. Twijfel je over je rechten, vraag dan advies bij het Juridisch Loket.` },
      { v: `Het lekt pas een paar jaar na de oplevering. Kan ik nog bij de aannemer terecht?`, a: `Vaak wel. Bij veel nieuwbouwhuizen loopt de regeling voor gebreken een aantal jaren door na de oplevering. Kijk in de papieren van je oplevering wat eronder valt en hoe je een gebrek meldt. Valt het er niet meer onder, dan kan ik kijken waar het lekt en hoor je vooraf wat het kost.` },
      { v: `Is het condens of een lek in mijn nieuwe huis?`, a: `Druppelt het vooral op koude ochtenden, ook als het dagen droog is, en zie je de druppels verspreid over de folie of het hout, dan is het vaak condens. Wordt een plek juist natter na een bui, dan is het eerder een lek. Ventileer goed, zeker het eerste jaar, en stuur me een foto als je twijfelt.` },
      { v: `Is een lek in een nieuw dak spoed?`, a: `Druppelt het in een kamer, bij een lamp of een stopcontact, of wordt een plafond bol, dan wel. Meld het meteen bij de aannemer of de dakdekker. Kunnen die niet snel komen, bel of app mij dan met een foto. Is het een vochtige plek die na de bui weer opdroogt, dan kan het vaak een paar dagen wachten.` },
    ],
  },
  {
    slug: `lichtstraat-lekt`,
    datum: `2026-11-07`,
    titel: `Lichtstraat lekt?`,
    h1: `Lichtstraat in je aanbouw lekt: waar het zit en wat je doet`,
    metaTitle: `Lichtstraat lekt: oorzaak en reparatie | Spoed Dak Service`,
    metaDescription: `Druppelt het bij de lichtstraat in je aanbouw? Vaak zit het in de aansluiting op het platte dak of in de rubbers van het glas, of is het condens. Zo zie je het.`,
    intro: `Een lichtstraat is een lange strook glas in het platte dak van een aanbouw of uitbouw, die extra daglicht in de keuken of woonkamer geeft. Mooi, maar het is ook een plek waar een plat dak vaak gaat lekken. Meestal zit het niet in het glas zelf, maar in de aansluiting tussen de lichtstraat en de dakbedekking eromheen. Hieronder lees je waar het meestal zit, hoe je het verschil met condens ziet en wie wat repareert.`,
    secties: [
      { kop: `Lekt het nu? Eerst dit`, tekst: [
        `Zet een emmer of bak onder de druppel en leg een handdoek op de vloer. Druppelt het vlak bij een lamp, een spotje of een stopcontact, zet dan in de meterkast de groep van die ruimte uit. Ga niet op het platte dak staan, en zeker niet op het glas. Maak een foto van de plek waar het druppelt en, als het kan, vanuit een raam boven een foto van het dak. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Zo zit een lichtstraat in je dak`, tekst: [
        `De lichtstraat staat op een opstand: een rand van hout of kunststof die een stukje boven het dak uitsteekt. Daarop ligt een frame met de glazen ruiten, die met rubbers of kit in het frame vastzitten. De dakbedekking van het platte dak, bitumen of EPDM, loopt tegen die opstand omhoog en wordt daar afgewerkt, zodat het regenwater langs de lichtstraat naar de afvoer loopt.`,
      ] },
      { kop: `Waar het meestal lekt`, tekst: [
        `Bij de opstand. Zit de dakbedekking tegen de opstand los, is er een hoek ingescheurd of is de afwerking bovenaan de opstand niet goed, dan loopt het water erachter. Binnen zie je dat vaak langs de rand van de lichtstraat, of een eind verderop op het plafond.`,
        `Bij de rubbers of de kit van het glas. Na jaren zon en vorst krimpen rubbers en droogt kit uit. Dan komt er water tussen het glas en het frame door, meestal bij een naad of aan de onderkant van een ruit.`,
        `Bij een plas tegen de lichtstraat. Ligt het dak naast de lichtstraat net te vlak, of zit de afvoer vol blad, dan blijft het water na een bui tegen de opstand staan. Vroeg of laat zoekt het daar een weg naar binnen. Lees ook <a href="/kennisbank/water-blijft-staan-op-plat-dak/">water blijft staan op je platte dak</a>.`,
        `Een barst in het glas. Door hagel, een vallende tak of spanning in het glas kan een ruit barsten. Dat zie je meestal van binnen al.`,
      ] },
      { kop: `Of is het condens?`, tekst: [
        `Een lichtstraat is vaak de koudste plek van de kamer. Warme, vochtige lucht van het koken of douchen slaat tegen het koude glas neer, en die druppels lopen naar beneden. Dat lijkt op een lek. Het verschil: condens zie je vooral op koude ochtenden, ook als het dagen droog is, en verspreid over het glas. Een lek komt bij of vlak na regen, en steeds op dezelfde plek. Lees meer in <a href="/kennisbank/condens-of-lekkage-op-zolder/">condens of lekkage</a>.`,
      ] },
      { kop: `Wat je zelf beter niet doet`, tekst: [
        `Smeer geen kit over de naden van het glas of over de rand van de dakbedekking. Kit op een vuile of natte ondergrond houdt maar kort, en het verstopt de plek waar het echte lek zit. Ga ook niet op het glas staan of leunen, ook niet om het schoon te maken.`,
      ] },
      { kop: `Wie repareert wat?`, tekst: [
        `De aansluiting tussen de dakbedekking en de opstand is dakwerk, en die maak ik weer dicht. Zit het lek in het glas, de rubbers of het frame van de lichtstraat zelf, dan is dat werk voor de leverancier of een glaszetter. Is de aanbouw nog vrij nieuw, neem dan eerst contact op met de bouwer of de leverancier, want dan hoort die het in de regel zelf op te lossen. Ik kijk eerst waar het water echt binnenkomt, en ik zeg je eerlijk wie je ervoor nodig hebt. Lees ook <a href="/kennisbank/lekkage-bij-aanbouw/">lekkage bij de aanbouw</a> en <a href="/kennisbank/lichtkoepel-lekt/">lichtkoepel lekt</a>.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ik kijk binnen waar het nat wordt en daarna op het dak naar de opstand, de hoeken en de afvoer. Zit de dakbedekking tegen de opstand los of is hij ingescheurd, dan maak ik die aansluiting opnieuw dicht. Blijft er water tegen de lichtstraat staan, dan maak ik de afvoer vrij en kijk ik of het water beter weg kan. Lekt het dak eromheen op meer plekken, dan zeg ik eerlijk of een nieuwe dakbedekking slimmer is. Zie ook <a href="/diensten/platte-daken/">platte daken</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Dat hangt af van waar het lek zit en hoe groot de lichtstraat is. Een losse aansluiting op één plek is iets anders dan de hele rand rond de lichtstraat. Stuur een foto van de plek waar het druppelt en van het dak, dan hoor je vooraf wat het kost.`,
      ] },
    ],
    dienst: { label: `Bekijk: platte daken`, href: `/diensten/platte-daken/` },
    faq: [
      { v: `Is een lekkende lichtstraat spoed?`, a: `Druppelt het in de keuken of de woonkamer, bij een lamp of een stopcontact, of wordt het plafond bol, dan wel: zet de groep uit en bel of app me met een foto. Zijn het een paar druppels bij een stortbui en blijft het verder droog, dan kan het vaak een paar dagen wachten. Laat het niet de hele winter zitten.` },
      { v: `Mijn lichtstraat lekt alleen bij een stortbui. Hoe kan dat?`, a: `Dan komt er bij veel regen in korte tijd meer water op het dak dan de afvoer aankan. Het water blijft dan even tegen de opstand staan en komt binnen waar de afwerking net niet goed is. Kijk na zo'n bui vanuit een raam boven of er een plas naast de lichtstraat staat. Maak er een foto van en stuur die via WhatsApp.` },
      { v: `Kun je ook het glas of de rubbers van mijn lichtstraat vervangen?`, a: `Dat is werk voor de leverancier van de lichtstraat of een glaszetter. Ik maak de aansluiting tussen de lichtstraat en het platte dak dicht. Twijfel je waar het zit, stuur dan een foto van de plek waar het druppelt, dan zeg ik eerlijk wie je het beste kunt bellen.` },
    ],
  },
  {
    slug: `plafond-drogen-na-lekkage`,
    datum: `2026-11-05`,
    titel: `Plafond drogen na een lekkage`,
    h1: `Plafond na een daklek: hoe lang laten drogen, en wanneer kun je schilderen?`,
    metaTitle: `Plafond drogen na lekkage | Spoed Dak Service`,
    metaDescription: `Lek dicht, maar nog een natte plek of bruine kring in je plafond? Zo laat je het drogen, zo zie je of het droog is en zo komt de vlek niet terug.`,
    intro: `Is het lek in je dak gemaakt, dan wil je die natte plek of bruine kring zo snel mogelijk weg hebben. Maar een plafond dat te vroeg wordt geschilderd, krijgt de vlek vaak gewoon terug. Hieronder lees je hoe lang drogen meestal duurt, hoe je ziet of het droog is, en wat het betekent als de vlek na een tijd weer terugkomt.`,
    secties: [
      { kop: `Eerst: is het lek echt dicht?`, tekst: [
        `Drogen heeft pas zin als er geen nieuw water meer bij komt. Wordt de plek na een flinke bui weer groter of natter, dan zit er nog een lek. Lekt het nu, kijk dan op de <a href="/spoed/">spoedpagina</a> wat je meteen doet. Bolt het plafond op, lees dan eerst <a href="/kennisbank/plafond-bolt-op-door-lekkage/">plafond bolt op na een lekkage</a>.`,
      ] },
      { kop: `Hoe lang duurt drogen?`, tekst: [
        `Dat hangt af van hoe nat het is geworden en waar het plafond van gemaakt is. Een kleine plek in een plafond van gipsplaat is vaak binnen een paar weken droog. Een betonnen plafond met een laag stucwerk erop houdt water veel langer vast, en dan kan het ruim een maand of langer duren. Is ook de isolatie op zolder nat geworden, dan duurt het langer, want die geeft het vocht langzaam af. Lees daarover <a href="/kennisbank/isolatie-nat-na-lekkage/">isolatie nat na een lekkage</a>.`,
      ] },
      { kop: `Zo help je het drogen`, tekst: [
        `Zet een raam op een kier of het rooster open, en houd de kamer op een gewone temperatuur. Zet geen kachel of bouwdroger vlak onder het plafond, want als het te snel droogt, kan het stucwerk scheuren of loslaten. Haal spullen weg die tegen de natte plek aan staan, en zet kasten een stukje van de muur af, zodat er lucht langs kan.`,
      ] },
      { kop: `Zo zie je dat het droog is`, tekst: [
        `Een natte plek is vaak donkerder en voelt kouder aan dan de rest. Is de kleur weer gelijk en voelt de plek net zo warm als het plafond eromheen, dan is hij meestal droog. Met een vochtmeter uit de bouwmarkt kun je het nameten: vergelijk de plek met een stuk plafond dat niet nat is geweest. Twijfel je, wacht dan liever nog een week.`,
      ] },
      { kop: `De bruine kring wegwerken`, tekst: [
        `Water neemt vuil en kalk mee uit het plafond, en bij het drogen blijft dat achter als een gele of bruine rand. Gewone muurverf dekt dat slecht: na een paar dagen schijnt de kring er weer doorheen. Zet de vlek daarom eerst in met een isolerende of vlekkendekkende grondverf, en schilder daarna het hele plafond, zodat je geen verschil ziet.`,
        `Is het stucwerk los, de gipsplaat zacht of doorgezakt, of zitten er scheuren in, dan moet dat stuk hersteld worden. Dat is werk voor een stukadoor of een klusbedrijf. Dat doe ik zelf niet.`,
      ] },
      { kop: `Komt de vlek terug?`, tekst: [
        `Komt de vlek na een paar weken of na de volgende flinke bui terug, dan komt er nog water bij. Dan zit het lek op een andere plek dan je dacht, of is er een tweede lek. Komt de vlek juist terug na koude dagen, terwijl het droog is geweest, dan kan het condens zijn. Lees <a href="/kennisbank/vochtplek-plafond/">vochtplek in het plafond</a> en <a href="/kennisbank/condens-of-lekkage-op-zolder/">condens of lekkage op zolder</a>. Stuur me een foto van de plek en vertel wanneer hij terugkwam, dan zeg ik eerlijk wat ik denk.`,
      ] },
      { kop: `Voor je verzekering`, tekst: [
        `Maak foto's van de vlek en het plafond voordat je gaat schilderen of iets laat herstellen, en bewaar de rekeningen. Kwam het lek plotseling, bijvoorbeeld door een storm, dan wordt de schade binnen vaak vergoed. Dat verschilt per polis. Lees <a href="/kennisbank/daklekkage-verzekering/">daklekkage en je verzekering</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: daklekkage & spoed`, href: `/diensten/daklekkage/` },
    faq: [
      { v: `Kan ik gewoon over een watervlek heen schilderen?`, a: `Liever niet met alleen muurverf. De bruine rand schijnt er dan na een paar dagen weer doorheen. Laat de plek eerst helemaal drogen, zet hem in met een isolerende of vlekkendekkende grondverf en schilder daarna het plafond.` },
      { v: `Hoe lang moet ik wachten voordat ik schilder?`, a: `Tot de plek helemaal droog is. Bij een kleine plek in gipsplaat is dat vaak een paar weken, bij een betonnen plafond met stucwerk soms een maand of langer. Schilder je te vroeg, dan blijft het vocht onder de verf zitten en kan de verf gaan bladderen of de vlek terugkomen.` },
      { v: `Het plafond is droog, maar het ruikt muf. Wat nu?`, a: `Zet de kamer en de zolder een paar dagen goed open. Blijft het muf ruiken of zie je zwarte puntjes, dan zit er nog vocht, vaak in de isolatie of het hout boven het plafond. Laat dat nakijken voordat je gaat schilderen.` },
      { v: `Betaalt de verzekering het herstel van mijn plafond?`, a: `Vaak wel, als het lek plotseling ontstond, bijvoorbeeld door storm. Komt het door slijtage of achterstallig onderhoud, dan wordt soms alleen de schade binnen vergoed, of niets. Kijk in je polis en maak foto's voordat je iets laat herstellen.` },
    ],
  },
  {
    slug: `offerte-dakdekker-vergelijken`,
    datum: `2026-11-05`,
    titel: `Offertes van dakdekkers vergelijken`,
    h1: `Twee offertes voor je dak: zo vergelijk je ze eerlijk`,
    metaTitle: `Offerte dakdekker vergelijken | Spoed Dak Service`,
    metaDescription: `Twee offertes voor je dak en een groot verschil in prijs? Zo zie je of ze over dezelfde klus gaan, wat er op papier hoort te staan en waar je op let.`,
    intro: `Vraag je bij twee dakdekkers een prijs, dan krijg je vaak twee heel verschillende offertes. De een wil een paar pannen vervangen, de ander het halve dak. De een noemt één bedrag, de ander een prijs per meter. Hieronder lees je hoe je ze eerlijk naast elkaar legt, wat er op papier hoort te staan en waar je beter even doorvraagt.`,
    secties: [
      { kop: `Gaat het over dezelfde klus?`, tekst: [
        `Kijk eerst wat er precies gaat gebeuren, niet naar het bedrag onderaan. Repareert de een het lek, en vervangt de ander het hele stuk dak? Gaat het om dezelfde pannen of hetzelfde materiaal? Dan vergelijk je twee verschillende klussen. Vraag allebei waarom ze voor hun aanpak kiezen, en wat ze op je dak zagen. Een vakman die echt heeft gekeken, kan dat uitleggen, het liefst met een foto erbij.`,
      ] },
      { kop: `Dit hoort op papier te staan`, tekst: [
        `Wat er gebeurt en waar op het dak. Hoeveel: hoeveel pannen, hoeveel meter goot of hoeveel vierkante meter dakbedekking. Welk materiaal er gebruikt wordt. Of de prijs met of zonder btw is. Wat er wel en niet bij zit, zoals een steiger, het afvoeren van oud materiaal of extra werk als er onder de pannen meer blijkt te zitten. Wanneer het werk gedaan wordt en hoe lang de prijs geldt. En de naam, het adres en het KvK-nummer van het bedrijf.`,
      ] },
      { kop: `Hier vraag je door`, tekst: [
        `Een prijs per meter of per pan, zonder dat erbij staat om hoeveel het gaat. Een post meerwerk die niet is uitgelegd. Een flink deel vooruit betalen, of contant. Een prijs die alleen vandaag geldt. En een offerte waar alleen 'dak repareren' op staat, zonder te zeggen wat. Dat hoeft niet te betekenen dat het niet klopt, maar vraag het na voordat je tekent. Lees ook <a href="/kennisbank/hoe-herken-je-een-betrouwbare-dakdekker/">betrouwbare dakdekker herkennen</a>.`,
      ] },
      { kop: `Goedkoop of duur?`, tekst: [
        `De laagste prijs is niet vanzelf de slechtste keus, en de hoogste niet vanzelf de beste. Het gaat erom wat je ervoor krijgt. Een reparatie die het lek echt oplost, is goedkoper dan een goedkope reparatie die na een jaar weer lekt. Ligt een prijs veel lager dan de andere, kijk dan of er iets mist, bijvoorbeeld het lood rond de schoorsteen of het afvoeren van het oude materiaal. Waar de prijs van een dakreparatie van afhangt, lees je in <a href="/kennisbank/wat-kost-een-dakdekker/">wat kost een dakdekker</a>.`,
      ] },
      { kop: `Kreeg je de offerte aan de deur?`, tekst: [
        `Heeft iemand ongevraagd aangebeld en meteen een prijs gegeven, neem dan rustig de tijd voordat je ja zegt. Lees <a href="/kennisbank/dakdekker-aan-de-deur/">er belt een dakdekker aan</a>. Spreek je aan de deur een klus af, dan heb je als particulier in de regel bedenktijd.`,
      ] },
      { kop: `Een derde blik`, tekst: [
        `Twijfel je tussen twee offertes, of vertrouw je het niet helemaal? Stuur me via WhatsApp een foto van je dak vanaf de straat en, als je wilt, de offerte. Dan zeg ik eerlijk wat ik zie en of de aanpak me logisch lijkt. Wil je weten hoe je hele dak ervoor staat, dan kun je de <a href="/dak-apk/">Dak-APK</a> laten doen: voor ${apkPrijs} kijk ik je hele dak na en krijg je een rapport met foto's. Dan weet je wat er nu echt moet gebeuren en wat nog kan wachten.`,
      ] },
      { kop: `Hoe ik zelf een prijs geef`, tekst: [
        `Ik kom kijken of je stuurt een foto, en dan hoor je vooraf één vaste prijs voor de klus. Zie ik onderweg dat er meer nodig is, dan hoor je dat eerst, en dan beslis jij. Richtprijzen staan op de <a href="/prijzen/">prijzenpagina</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: spoed dakreparatie`, href: `/diensten/dakreparatie/` },
    faq: [
      { v: `Moet ik meer dan één offerte vragen?`, a: `Bij een grote klus, zoals een nieuw dak of een nieuwe dakbedekking, is het slim om er twee of drie te vragen. Bij een lek dat nu binnen druppelt, is dat vaak niet handig, want dan wil je dat het snel dicht is. Laat het dan eerst afdekken en vraag voor de nette reparatie gerust een tweede prijs.` },
      { v: `Is een offerte van een dakdekker gratis?`, a: `Meestal wel, bij mij ook. Een keuring van je hele dak met een rapport en foto's is iets anders. Bij mij heet dat de Dak-APK, en daarvoor betaal je een vast bedrag.` },
      { v: `De ene dakdekker wil repareren, de andere alles vervangen. Wie heeft gelijk?`, a: `Dat hangt af van hoe je dak erbij ligt. Is het dak verder gezond en zit het lek op één plek, dan is repareren vaak genoeg. Zijn de pannen of de dakbedekking op veel plekken op, dan kan vervangen op termijn slimmer zijn. Vraag allebei om foto's van wat ze zagen. Twijfel je dan nog, laat er dan een derde naar kijken.` },
      { v: `Mag ik een andere offerte naar je sturen om te laten bekijken?`, a: `Ja. Stuur hem via WhatsApp, samen met een foto van je dak vanaf de straat. Ik zeg eerlijk wat ik ervan denk, ook als ik hetzelfde zou doen als die andere vakman.` },
    ],
  },
  {
    slug: `lekkende-dakgoot-tijdelijk-oplossen`,
    datum: `2026-11-05`,
    titel: `Dakgoot lekt: tijdelijk oplossen?`,
    h1: `Dakgoot lekt: wat je zelf tijdelijk kunt doen tot hij gemaakt is`,
    metaTitle: `Lekkende dakgoot tijdelijk oplossen | Spoed Dak Service`,
    metaDescription: `Lekt je dakgoot en duurt het nog even voor hij gemaakt is? Dit kun je zelf veilig doen om de muur en je huis droog te houden, en dit laat je beter liggen.`,
    intro: `Lekt je dakgoot op één plek, dan wil je dat het stopt, ook als de reparatie pas over een paar dagen kan. Dat kan vaak, zonder dat je zelf de ladder op hoeft. Hieronder lees je wat je vanaf de grond en binnen kunt doen, wat je beter laat, en wanneer je niet moet wachten.`,
    secties: [
      { kop: `Eerst: druppelt het buiten of binnen?`, tekst: [
        `Valt de druppel buiten op de stoep, het terras of in de tuin, dan is het vervelend, maar meestal geen spoed. Wordt de muur binnen nat, bovenin vlak onder het plafond of rond een kozijn, dan komt het water naar binnen en wil je het snel laten maken. Kijk dan op de <a href="/spoed/">spoedpagina</a> wat je meteen doet. Lees ook <a href="/kennisbank/natte-plek-bovenin-muur/">natte plek bovenin de muur</a>.`,
      ] },
      { kop: `Vol of lek?`, tekst: [
        `Loopt het water over de voorkant van de goot, of op veel plekken tegelijk, dan zit de goot of de uitloop naar de regenpijp waarschijnlijk vol. Dan is hij niet lek, en is leegmaken genoeg. Valt de druppel bij elke bui op dezelfde plek, ook als de goot leeg lijkt, dan zit er een lek in een naad, een hoek of bij de uitloop. Hoe je dat verschil ziet, lees je in <a href="/kennisbank/dakgoot-lekt/">dakgoot lekt</a>.`,
      ] },
      { kop: `Wat je vanaf de grond kunt doen`, tekst: [
        `Zet een emmer of een bak onder de plek waar het druppelt, zeker als het op de stoep of de oprit valt. Bij vorst wordt een plek met druppels zo een plek met ijs.`,
        `Kijk onderaan de regenpijp of het water er nog uitkomt. Gaat de pijp onderaan de grond in en staat het water daar hoog, dan kan de verstopping ook laag zitten. Lees dan <a href="/kennisbank/verstopte-regenpijp-lekkende-dakgoot/">verstopte regenpijp</a>.`,
        `Druppelt het tegen de gevel, op een kozijn of op een houten raam, zet dan weg wat nat kan worden, en kijk na een bui of het hout of de muur nat blijft.`,
      ] },
      { kop: `Binnen: houd het droog`, tekst: [
        `Is de muur binnen nat, schuif dan kasten en spullen een stukje van de muur af, zodat ze niet nat worden en er lucht langs kan. Leg een handdoek op de vensterbank als het langs het kozijn komt. Zit de natte plek bij een stopcontact of een lamp, zet dan in de meterkast de groep van die kamer uit. Maak foto's van de natte plek binnen en van de goot buiten, ook voor je verzekering.`,
      ] },
      { kop: `Wat je beter laat`, tekst: [
        `Ga niet met een ladder tegen de goot staan om hem dicht te plakken, zeker niet als het nat is of hard waait. Een ladder tegen een oude goot kan hem verbuigen of losdrukken, en een kunststof goot breekt bij kou snel. Kit en tape houden op een natte of vuile goot meestal maar kort, en daarna moet het er weer helemaal af voordat de goot goed gemaakt kan worden. Prik ook geen gaatje in de goot om het water ergens anders te laten weglopen.`,
      ] },
      { kop: `Wanneer je niet wacht`, tekst: [
        `Loopt het water binnen langs de muur, hangt de goot los boven de stoep of de oprit, of staat er na een bui water in de goot dat niet meer wegloopt, wacht dan niet op droog weer. Stuur me een foto via WhatsApp of bel. Hangt de goot alleen wat scheef, lees dan <a href="/kennisbank/dakgoot-hangt-door/">dakgoot hangt door</a>.`,
      ] },
      { kop: `Hoe ik het maak`, tekst: [
        `Ik maak de goot eerst leeg, zodat ik zie waar hij echt lekt. Een lekkende naad in een zinken goot kan ik vaak solderen, en een goot die nog stevig is maar op een paar plekken dun wordt, kan van binnen gecoat worden. Bij een kunststof goot vervang ik meestal de lekkende verbinding of het hoekstuk. Lees ook <a href="/kennisbank/zinken-dakgoot-lekt/">zinken dakgoot lekt</a> en <a href="/kennisbank/kunststof-dakgoot-lekt/">kunststof dakgoot lekt</a>. Stuur een foto van de goot vanaf de straat en van de plek waar het druppelt, dan hoor je vooraf wat het kost. Zie ook <a href="/diensten/dakgoot-vervangen/">dakgoot repareren of vervangen</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: dakgoot repareren of vervangen`, href: `/diensten/dakgoot-vervangen/` },
    faq: [
      { v: `Kan ik een lekkende dakgoot zelf tijdelijk dichtmaken?`, a: `Vanaf de grond niet, en vanaf een ladder liever ook niet. Kit of tape houdt op een natte of vuile goot meestal maar kort. Zet een emmer onder de druppel, houd binnen de muur vrij en stuur me een foto. Dan zeg ik of het kan wachten of dat het snel moet.` },
      { v: `Hoe lang kan een lekkende dakgoot wachten?`, a: `Valt de druppel buiten op de stoep, dan kan het vaak een paar dagen wachten. Laat het niet de hele winter zitten, want water dat steeds op dezelfde plek langs de gevel loopt, maakt de muur en het hout aan de dakrand nat. Komt het water binnen, dan wacht je liever niet.` },
      { v: `Mijn goot loopt over, maar lekt niet. Wat doe ik?`, a: `Dan zit hij of de uitloop naar de regenpijp meestal vol blad of mos. Ga er niet zelf met een ladder tegenaan staan als het nat of glad is. Kijk onderaan of de regenpijp nog water afvoert, en stuur me een foto van de goot tijdens of vlak na een bui.` },
      { v: `Is een lekkende dakgoot bij vorst erger?`, a: `Het kan. Water dat in de goot blijft staan, bevriest en zet dan uit, en dat kan een naad of hoekstuk verder openduwen. Bij vorst wordt een plek op de stoep met druppels ook glad. Zet er een bak onder en laat het na de vorst nakijken.` },
    ],
  },
  {
    slug: `dak-lekt-na-reparatie`,
    datum: `2026-11-05`,
    titel: `Dak lekt nog na de reparatie?`,
    h1: `Dak lekt nog na de reparatie: hoe kan dat, en wat doe je nu?`,
    metaTitle: `Dak lekt nog na reparatie: hoe kan dat? | Spoed Dak Service`,
    metaDescription: `Dak gerepareerd, maar na de volgende bui weer nat? Vaak is het restvocht, een tweede lek of water dat verderop binnenkomt. Zo zoek je uit wat het is.`,
    intro: `Het lek is gemaakt, en toch zie je na de volgende bui weer een natte plek. Dat is vervelend, maar het betekent niet meteen dat de reparatie niet goed is. Er zijn een paar bekende oorzaken, en de meeste zijn goed uit te zoeken. Hieronder lees je welke dat zijn, hoe je ze uit elkaar houdt en wat je nu doet.`,
    secties: [
      { kop: `Lekt het nu? Eerst dit`, tekst: [
        `Zet een emmer onder de druppel, haal spullen weg en maak een foto van de natte plek, met de datum erbij. Ga niet zelf het dak op. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Nieuw water, of oud water dat nog opdroogt?`, tekst: [
        `Na een lek zit er vaak nog water in het plafond, de isolatie of het hout erboven. Dat droogt langzaam, en een vlek kan nog weken donker blijven of zelfs een stukje groter worden, zonder dat er nieuw water bij komt. Teken met potlood de rand van de vlek af. Wordt hij na een droge week kleiner of lichter, dan is het restvocht. Wordt hij na een bui juist groter of natter, dan komt er nog water bij. Hoe lang drogen duurt, lees je in <a href="/kennisbank/plafond-drogen-na-lekkage/">plafond laten drogen na een lekkage</a>.`,
      ] },
      { kop: `Er zat een tweede lek`, tekst: [
        `Op een ouder dak is het niet gek als er meer dan één zwakke plek is. Het water van twee lekken kan op dezelfde plek binnenkomen, en dan merk je de tweede pas als de eerste dicht is. Dat zie je vaak bij een schoorsteen, waar het lood aan meer dan één kant kan lekken, en bij een dak waar ook de nok of een pan verderop los ligt.`,
      ] },
      { kop: `Het water loopt verder dan je denkt`, tekst: [
        `Water loopt onder de pannen en over de folie of het hout vaak een flink stuk naar beneden of opzij, voordat het binnen zichtbaar wordt. De natte plek binnen zit daardoor zelden recht onder het echte lek. Is er gerepareerd op de plek die het meest voor de hand lag, dan kan het echte lek hoger of opzij zitten. Lees <a href="/kennisbank/daklekkage-opsporen/">daklekkage opsporen</a>.`,
      ] },
      { kop: `Het lekt alleen bij wind, of alleen bij een stortbui`, tekst: [
        `Lekt het na de reparatie alleen bij harde wind uit één richting, of alleen bij een flinke stortbui, dan gaat het vaak om een plek die bij gewone regen droog blijft. Schrijf op bij wat voor weer het lekt, dat helpt bij het zoeken. Lees <a href="/kennisbank/dak-lekt-bij-harde-wind/">dak lekt bij harde wind</a> en <a href="/kennisbank/dak-lekt-bij-hevige-regen/">dak lekt bij hevige regen</a>.`,
      ] },
      { kop: `Of is het condens?`, tekst: [
        `Druppelt het vooral op koude ochtenden, ook als het dagen droog is geweest, en zie je druppels verspreid over de folie of het hout? Dan is het vaak condens en geen lek. Dat komt in de winter vaker voor, zeker na het isoleren. Lees <a href="/kennisbank/condens-of-lekkage-op-zolder/">condens of lekkage op zolder</a>.`,
      ] },
      { kop: `Bel eerst wie de reparatie deed`, tekst: [
        `Is de reparatie pas gedaan, bel of app dan eerst de dakdekker die hem deed. Vertel wat je ziet, stuur je foto's en zeg bij wat voor weer het lekte. Geef hem de kans om te kijken, want hij weet wat hij heeft gedaan en waar hij heeft gezocht. Wat er voor afspraken gelden, staat meestal op de offerte of de factuur. Ging het om een nieuw dak of een nieuwbouwhuis, lees dan <a href="/kennisbank/nieuw-dak-lekt/">nieuw dak lekt</a>.`,
        `Heb ik bij jou een lek gerepareerd en is het weer nat, bel of app me dan meteen, met een foto van de plek. Dan kijk ik waar het water nu vandaan komt.`,
      ] },
      { kop: `Een tweede mening`, tekst: [
        `Reageert de dakdekker niet, of kom je er samen niet uit? Dan kun je een andere vakman laten kijken. Bewaar de foto's, de offerte en de rekening van de eerste reparatie, en zeg erbij wat er toen is gedaan. Ik kijk dan waar het water nu binnenkomt, maak foto's van wat ik zie en zeg eerlijk of het om dezelfde plek gaat of om een andere. Je hoort vooraf wat het kost. Twijfel je over je rechten, vraag dan advies bij het Juridisch Loket.`,
      ] },
    ],
    dienst: { label: `Bekijk: daklekkage & spoed`, href: `/diensten/daklekkage/` },
    faq: [
      { v: `Hoe weet ik of de vlek nog restvocht is of een nieuw lek?`, a: `Teken de rand van de vlek af met potlood en kijk na een paar droge dagen en na de volgende bui. Wordt hij kleiner of lichter, dan droogt hij op. Wordt hij na regen groter of natter, dan komt er nog water bij. Stuur me een foto van voor en na de bui als je twijfelt.` },
      { v: `Moet de dakdekker die het repareerde terugkomen?`, a: `Is de reparatie pas gedaan, vraag hem dan eerst om te komen kijken. Lekt het op een andere plek dan waar hij heeft gewerkt, dan kan het ook een tweede lek zijn. Leg vast wat je ziet, met foto's en de datum, zodat jullie samen kunnen kijken wat er aan de hand is.` },
      { v: `Kan een dak op twee plekken tegelijk lekken?`, a: `Ja, zeker bij een ouder dak. Het water van twee lekken komt soms op dezelfde plek binnen. Dan zie je de tweede pas als de eerste dicht is. Daarom kijk ik bij een lek ook naar de plekken eromheen en erboven.` },
      { v: `Hoe lang moet ik wachten voordat ik het plafond schilder?`, a: `Tot de plek helemaal droog is en na een paar flinke buien droog blijft. Dan weet je ook zeker dat er geen nieuw water meer bij komt. Bij een kleine plek is dat vaak een paar weken, bij een betonnen plafond soms langer.` },
    ],
  },
  {
    slug: `lekkende-dakgoot-verzekering`,
    datum: `2026-11-05`,
    titel: `Lekkende dakgoot en je verzekering`,
    h1: `Lekkende dakgoot en een natte muur: betaalt de verzekering?`,
    metaTitle: `Dakgoot lekt: betaalt de verzekering? | Spoed Dak Service`,
    metaDescription: `Natte muur of plafond door een lekkende of overlopende dakgoot? Wat je verzekeraar vaak wel en niet vergoedt, wat je vastlegt en wanneer het onderhoud heet.`,
    intro: `Een goot die lekt of overloopt, maakt eerst de buitenmuur nat. Gaat dat lang door, of loopt het water achter de goot langs naar binnen, dan krijg je een natte plek bovenin de muur of op het plafond. Of je verzekering daar iets aan betaalt, hangt vooral af van hoe het kwam: plotseling, of door slijtage en een goot die al lang vol zat. Hieronder lees je hoe het meestal zit. Wat er in jouw polis staat, gaat voor.`,
    secties: [
      { kop: `Lekt het nu binnen? Eerst dit`, tekst: [
        `Zet een emmer neer, schuif spullen van de natte muur af en maak foto's, binnen en van de goot buiten, voordat je iets opruimt. Zit de natte plek bij een stopcontact of een lamp, zet dan in de meterkast de groep van die kamer uit. Wat je verder meteen doet, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Wat vaak wel wordt vergoed`, tekst: [
        `De schade binnen: een nat plafond, een vlek op de muur, behang dat loslaat of een vloer die nat is geworden. Veel inboedel- en opstalverzekeringen vergoeden dat als het water plotseling binnenkwam, bijvoorbeeld bij een storm, een zware stortbui of een goot die bij een windstoot losscheurde. Is een stuk goot afgewaaid of door een tak geraakt, dan valt de reparatie van de goot soms ook onder je opstalverzekering.`,
      ] },
      { kop: `Wat meestal niet wordt vergoed`, tekst: [
        `De goot zelf, als hij lekt door slijtage: een naad die na veel jaren loslaat, zink dat dun is geworden of kunststof dat bros is. En schade die langzaam is ontstaan, zoals een muur die al maanden nat werd omdat de goot steeds overliep. Verzekeraars zien dat in de regel als onderhoud. Ook een goot die lang vol blad zat en daardoor overliep, valt daar vaak onder.`,
      ] },
      { kop: `Buitenmuur of binnen: wat je ziet`, tekst: [
        `Loopt het water buiten langs de gevel, dan wordt vooral de buitenmuur nat. Groene strepen of afgebrokkelde stenen zie je daar pas na een tijd. Loopt het water achter de goot langs naar binnen, dan zie je het sneller binnen, bovenin de muur of op het plafond. Hoe dat komt, lees je in <a href="/kennisbank/water-achter-dakgoot/">water achter de dakgoot</a> en <a href="/kennisbank/natte-plek-bovenin-muur/">natte plek bovenin de muur</a>.`,
      ] },
      { kop: `Dit leg je vast`, tekst: [
        `Foto's van de natte plek binnen, met de datum, en van de goot buiten, vanaf de straat en het liefst tijdens een bui. Schrijf op wanneer het begon en bij wat voor weer het nat werd. Bewaar de rekening van de reparatie en van wat je verder hebt laten herstellen. Bel je verzekeraar of kijk in je polisvoorwaarden voordat je de schade binnen laat herstellen, want soms willen ze eerst zelf komen kijken.`,
      ] },
      { kop: `Wat je van mij krijgt`, tekst: [
        `Repareer ik je goot, dan maak ik foto's van wat ik aantref en van de reparatie, met een korte omschrijving van wat er aan de hand was. Die kun je naar je verzekeraar sturen. Of ze iets vergoeden, beslist je verzekeraar, niet ik.`,
      ] },
      { kop: `Woon je in een rij of in een huurhuis?`, tekst: [
        `Loopt de goot door naar de buren en zit het lek aan hun kant, dan is het slim om het samen op te lossen. Lees <a href="/kennisbank/lekkage-muur-buren/">nat langs de muur met de buren</a>. Huur je, meld het dan meteen bij je verhuurder, want de goot is in de regel zijn zaak. Lees <a href="/kennisbank/lekkage-huurhuis/">lekkage in een huurhuis</a>. Meer over je verzekering bij een daklek in het algemeen staat in <a href="/kennisbank/daklekkage-verzekering/">daklekkage en je verzekering</a>.`,
      ] },
      { kop: `Laat de goot op tijd maken`, tekst: [
        `Een goot die lekt, wordt niet vanzelf beter, en een verzekeraar verwacht in de regel dat je de schade beperkt. Hoe ik een lekkende naad, hoek of uitloop repareer, lees je in <a href="/kennisbank/dakgoot-lekt/">dakgoot lekt</a>. Stuur een foto van de goot vanaf de straat en van de natte plek, dan hoor je vooraf wat het kost. Zie ook <a href="/diensten/dakgoot-vervangen/">dakgoot repareren of vervangen</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: dakgoot repareren of vervangen`, href: `/diensten/dakgoot-vervangen/` },
    faq: [
      { v: `Betaalt de verzekering een nieuwe dakgoot?`, a: `Meestal niet als de goot lekt door ouderdom of slijtage. Is de goot bij een storm losgescheurd of door een vallende tak beschadigd, dan valt de reparatie soms wel onder je opstalverzekering. Kijk in je polisvoorwaarden of bel je verzekeraar.` },
      { v: `Mijn muur is nat door een overlopende goot. Wordt dat vergoed?`, a: `Dat hangt af van je polis en van hoe het kwam. Liep de goot over bij een zware stortbui, dan is dat eerder plotselinge schade. Liep hij over omdat hij al lang vol blad zat, dan zien verzekeraars dat vaak als onderhoud. Maak foto's van de goot en van de natte muur, en meld het bij je verzekeraar.` },
      { v: `Moet ik eerst mijn verzekeraar bellen of eerst de goot laten maken?`, a: `Druppelt het binnen, dan mag je de schade in de regel eerst beperken, bijvoorbeeld door de goot te laten leegmaken of een lek dicht te laten maken. Maak wel eerst foto's en bewaar de rekening. Meld het daarna zo snel als je kunt bij je verzekeraar.` },
      { v: `Krijg ik van jou iets voor mijn verzekeraar?`, a: `Ja. Ik maak foto's van wat ik aantref en van de reparatie, met een korte omschrijving van wat er aan de hand was. Die kun je meesturen. Of je verzekeraar iets vergoedt, beslist hij zelf.` },
    ],
  },
  {
    slug: `druppelen-horen-plafond`,
    datum: `2026-11-05`,
    titel: `Je hoort druppelen, maar ziet geen water?`,
    h1: `Je hoort water druppelen in je plafond of muur, maar ziet niets: waar komt het vandaan?`,
    metaTitle: `Druppelen horen in plafond of muur | Spoed Dak Service`,
    metaDescription: `Hoor je bij regen getik of gedruppel boven je plafond of in de muur, maar zie je geen natte plek? Zo zoek je uit of het van het dak, de goot of een leiding komt.`,
    intro: `Je ligt in bed en hoort boven je hoofd getik of gedruppel, maar op het plafond zie je niets. Dat is vervelend, want je weet niet of er iets aan de hand is. Vaak is er een gewone verklaring, maar soms is het het begin van een lek dat je pas later ziet. Hieronder lees je hoe je uitzoekt waar het geluid vandaan komt, en wanneer je beter even belt.`,
    secties: [
      { kop: `Eerst: wanneer hoor je het?`, tekst: [
        `Let goed op wanneer je het geluid hoort. Hoor je het alleen tijdens of vlak na regen, dan komt het water van buiten: van het dak, de goot of een regenpijp. Hoor je het ook als het dagen droog is, of juist als er iemand doucht of een kraan openstaat, dan is een leiding of de afvoer veel waarschijnlijker. Dan heb je een loodgieter nodig. Kijk ook of je watermeter draait terwijl alle kranen dicht zijn.`,
      ] },
      { kop: `Getik van buiten`, tekst: [
        `Niet elk getik is water dat binnenkomt. Regen die op een loodslab valt, op een metalen kap op de schoorsteen of op het profiel rond een dakraam, kan binnen klinken alsof het in je plafond druppelt. Dat merk je vooral op zolder of in een slaapkamer onder het schuine dak. Druppelt er water uit een goot op een vensterbank of op een plat dakje eronder, dan hoor je dat binnen ook. Kijk bij de volgende bui uit het raam of ga even naar buiten om te zien waar het water op valt.`,
      ] },
      { kop: `Water dat je nog niet ziet`, tekst: [
        `Komt er wel water binnen, dan loopt het eerst over de folie, de panlatten of een balk. Soms druppelt het op de isolatie of op de bovenkant van een plafond van gipsplaat. Daar trekt het in, en pas na een tijd zie je een vlek of een bolling. Ook in een spouwmuur, of langs een regenpijp die binnen in de muur zit, kan water naar beneden lopen zonder dat je het meteen ziet. Lees ook <a href="/kennisbank/regenpijp-in-de-muur-lekt/">regenpijp in de muur lekt</a> en <a href="/kennisbank/plafond-bolt-op-door-lekkage/">plafond bolt op na een lekkage</a>.`,
      ] },
      { kop: `Zo zoek je het zelf uit`, tekst: [
        `Kun je veilig op zolder komen, ga dan tijdens of vlak na een bui met een zaklamp kijken op de plek waar je het geluid hoort. Kijk naar de onderkant van de pannen of het dakbeschot, naar de balken, de isolatie en de pijpen die door het dak gaan. Een natte streep op het hout wijst vaak de weg naar boven. Leg een stuk karton of een oude handdoek onder die plek, dan zie je de volgende keer of er water op valt. Heb je geen zolder, kijk dan of het plafond onder de plek kouder of donkerder is dan de rest.`,
      ] },
      { kop: `Of is het condens?`, tekst: [
        `Hoor je het vooral op koude ochtenden, ook als het droog is geweest? Dan kan het condens zijn: vocht uit het huis dat tegen het koude dak of tegen een koude pijp neerslaat en naar beneden druppelt. Dat gebeurt ook bij een ontluchtingspijp of de afvoer van een afzuiging die over een koude zolder loopt. Lees <a href="/kennisbank/condens-of-lekkage-op-zolder/">condens of lekkage op zolder</a> en <a href="/kennisbank/lekkage-bij-dakdoorvoer/">lekkage bij een dakdoorvoer</a>.`,
      ] },
      { kop: `Wanneer je niet wacht`, tekst: [
        `Hoor je het druppelen boven een lamp, een stopcontact of een plafond van gipsplaat, of zie je de plek ineens bol staan of verkleuren? Wacht dan niet. Zet in de meterkast de groep van die kamer uit en blijf niet onder een bolling staan. Wat je verder meteen doet, staat op de <a href="/spoed/">spoedpagina</a>. Lees ook <a href="/kennisbank/water-uit-lamp-plafond/">water uit de lamp</a>.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Stuur me een bericht: wanneer je het hoort, waar in huis, en een foto van het plafond en van die kant van je dak vanaf de straat. Dan zeg ik eerlijk of het eerder van het dak, de goot of een leiding komt. Komt het van het dak, dan kijk ik eerst op zolder en daarna buiten waar het water binnenkomt, zonder onnodig iets open te breken. Je hoort vooraf wat het kost. Hoe ik een lek zoek, lees je in <a href="/kennisbank/daklekkage-opsporen/">daklekkage opsporen</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: daklekkage & spoed`, href: `/diensten/daklekkage/` },
    faq: [
      { v: `Ik hoor druppelen, maar mijn plafond is droog. Lekt mijn dak?`, a: `Niet per se. Hoor je het alleen bij regen, dan kan het water buiten op een loodslab, een kap of een vensterbank tikken. Het kan ook water zijn dat wel binnenkomt, maar nog op de isolatie of een balk blijft liggen. Kijk tijdens een bui met een zaklamp op zolder. Zie je nat hout of natte isolatie, dan lekt het wel. Stuur me een foto, dan kijk ik mee.` },
      { v: `Ik hoor het ook als het droog is. Wat is het dan?`, a: `Dan komt het meestal niet van het dak. Een lekkende leiding, de afvoer van de badkamer of condens in een koude pijp is dan waarschijnlijker. Kijk of je watermeter draait terwijl alle kranen dicht zijn. Bij een leiding heb je een loodgieter nodig.` },
      { v: `Kan ik wachten tot ik een vlek zie?`, a: `Liever niet te lang. Water dat steeds op dezelfde plek op de isolatie of het plafond valt, maakt het hout en de isolatie nat, en een plafond van gipsplaat kan daardoor gaan bollen. Hoor je het bij elke bui, laat het dan nakijken.` },
      { v: `Is druppelen in het plafond spoed?`, a: `Hoor je het boven een lamp of een stopcontact, of staat het plafond bol, dan wel. Zet de groep van die kamer uit in de meterkast en bel of app me. Hoor je alleen af en toe een tikje bij harde regen en blijft alles droog, dan kan het meestal een paar dagen wachten.` },
    ],
  },
  {
    slug: `dakterras-lekt`,
    datum: `2026-11-06`,
    titel: `Lekt je dakterras of balkon?`,
    h1: `Dakterras of balkon lekt naar de kamer eronder: waar het zit en wat je doet`,
    metaTitle: `Dakterras of balkon lekt | Spoed Dak Service`,
    metaDescription: `Lekt het in de kamer onder je dakterras of balkon? Vaak zit het onder de tegels, bij de afvoer, de rand of de muur. Zo zie je waar het zit en wat je doet.`,
    intro: `Een dakterras of balkon boven een kamer is eigenlijk een plat dak met tegels erop. Je loopt niet over de dakbedekking zelf, maar over de tegels die erop liggen. Lekt het in de kamer eronder, dan zit het lek meestal in die dakbedekking onder de tegels, en vaak op een paar vaste plekken. Hieronder lees je welke dat zijn, wat je zelf kunt nakijken en hoe het gemaakt wordt.`,
    secties: [
      { kop: `Lekt het nu? Eerst dit`, tekst: [
        `Zet een emmer onder de druppel en haal spullen weg die niet nat mogen worden. Druppelt het bij een lamp of spotje, zet dan in de meterkast de groep van die kamer uit. Maak een foto van de natte plek binnen en van het terras. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Zo zit een dakterras in elkaar`, tekst: [
        `Onder de tegels ligt een dakbedekking, meestal bitumen of EPDM, net als op een gewoon plat dak. De tegels liggen daar los bovenop, op tegeldragers of op een laag grind. Tegen de muur loopt de dakbedekking een stukje omhoog, en ergens zit een afvoer of een uitloop door de rand waar het water weg kan. Omdat de tegels erop liggen, zie je van al die plekken bijna niets.`,
      ] },
      { kop: `Waar het meestal lekt`, tekst: [
        `Bij de afvoer. Onder de tegels hoopt zich blad, zand en vuil op rond de afvoer. Loopt die langzaam weg of zit hij dicht, dan blijft het water op de dakbedekking staan en zoekt het een weg langs de aansluiting van de afvoer naar binnen.`,
        `Bij de deur naar het terras. Onder de dorpel van de deur loopt de dakbedekking vaak maar een klein stukje omhoog. Staat er na een bui water op het terras, of waait de regen tegen de deur, dan kan het over die rand onder de dorpel door lopen. Binnen zie je dat vaak bij de deur of op het plafond eronder, langs die muur.`,
        `Langs de muur en de rand. Waar de dakbedekking tegen de muur omhoog loopt, zit bovenaan een strook of profiel. Zit die los, dan loopt het regenwater van de gevel erachter naar beneden. Aan de buitenkant van het terras zit vaak een daktrim. Zie ook <a href="/kennisbank/daktrim-lekt/">plat dak lekt langs de rand</a>.`,
        `Bij een hek of reling. Is het hek door de dakbedekking heen vastgeschroefd, dan is elke schroef een plek waar water langs kan. Na jaren laat de afdichting daaromheen los.`,
        `Onder een zware bak of tegeldrager. Een grote bloembak die jaren op één plek staat, of een scherp steentje onder een tegeldrager, kan na een tijd een gaatje in de dakbedekking drukken. Dat zie je pas als de tegels eraf zijn.`,
      ] },
      { kop: `Wat je zelf kunt nakijken`, tekst: [
        `Kijk na een bui of er water op het terras blijft staan, en waar. Kijk of de afvoer vrij is: vaak kun je het roostertje erboven optillen en het blad eruit halen. Kijk langs de muur en bij de deur of je een kier, een losse strook of een opstaande rand ziet. Til geen tegels op langs de rand van het terras, en leun niet op een hek dat los zit.`,
      ] },
      { kop: `Of is het iets anders?`, tekst: [
        `Zit de natte plek midden in het plafond, onder een badkamer, of wordt hij ook groter als het dagen droog is, dan is het eerder een leiding. Lees <a href="/kennisbank/vochtplek-plafond/">vochtplek in het plafond</a>. Druppelt het vooral op koude ochtenden, dan kan het condens zijn: zie <a href="/kennisbank/condens-of-lekkage-op-zolder/">condens of lekkage op zolder</a>.`,
      ] },
      { kop: `Woon je in een appartement?`, tekst: [
        `Het dakterras of balkon van een appartement hoort meestal bij het gebouw, en het onderhoud daarvan ligt vaak bij de VvE. Meld een lek daarom ook bij het bestuur of de beheerder, en huur je, bij je verhuurder. Meer daarover lees je bij <a href="/diensten/daklekkage/">daklekkage</a>.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ik kijk eerst binnen waar het nat is, en daarna op het terras naar de afvoer, de deur, de rand en de muur. Op de plek waar ik het lek verwacht, haal ik de tegels weg en maak ik de dakbedekking schoon en droog. Een losse naad, een gaatje of een losse aansluiting bij de afvoer of de muur maak ik dicht, en daarna gaan de tegels er weer op. Is de dakbedekking op veel plekken versleten, dan zeg ik eerlijk dat een nieuwe laag beter is. Zie ook <a href="/diensten/platte-daken/">platte daken</a> en <a href="/kennisbank/epdm-dak-lekt/">EPDM-dak lekt</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Een gerichte reparatie van een lek in een klein plat dak kost ${platPrijs}. Moeten er veel tegels weg, of is er een nieuwe dakbedekking nodig, dan kom ik eerst kijken en hoor je vooraf de vaste prijs. Richtprijzen staan op de <a href="/prijzen/">prijzenpagina</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: platte daken (EPDM)`, href: `/diensten/platte-daken/` },
    faq: [
      { v: `Moeten alle tegels eraf om het lek te vinden?`, a: `Meestal niet. Ik kijk eerst waar het binnen nat is en waar het water op het terras blijft staan, en haal dan alleen op die plekken de tegels weg. Pas als de dakbedekking over het hele terras op is, moeten alle tegels eraf.` },
      { v: `Kan ik zelf kit langs de deur of de rand smeren?`, a: `Liever niet. Kit hecht slecht op een natte of vuile ondergrond, en op EPDM houdt het niet. Vaak zit het echte lek ook ergens anders, onder de tegels. Dan moet de kit er bij de reparatie weer af. Maak liever de afvoer vrij en stuur me een foto.` },
      { v: `Is een lekkend dakterras spoed?`, a: `Druppelt het in een kamer, bij een lamp of een stopcontact, of wordt het plafond bol, dan wel: bel of app me met een foto. Zie je alleen na een flinke bui een kleine vlek, dan kan het vaak een paar dagen wachten. Laat het niet de hele winter zitten, want het plafond en het hout eronder worden steeds natter.` },
      { v: `Kun je een dakterras repareren als het regent?`, a: `Een nette reparatie niet, want de dakbedekking moet schoon en droog zijn. Lekt het nu, dan kijk ik of ik het eerst tijdelijk kan afdekken, zodat het binnen droog blijft. De reparatie volgt op een droge dag. Je hoort vooraf wat het kost.` },
    ],
  },
  {
    slug: `poreuze-dakpannen`,
    datum: `2026-11-06`,
    titel: `Nemen je dakpannen water op?`,
    h1: `Poreuze dakpannen: zo zie je of je pannen water opnemen, en wat je eraan doet`,
    metaTitle: `Poreuze dakpannen herkennen | Spoed Dak Service`,
    metaDescription: `Blijven je dakpannen na een bui lang donker, groeit er veel mos op of liggen er schilfers in de goot? Dan nemen ze water op. Zo zie je hoe erg het is.`,
    intro: `Dakpannen gaan lang mee, maar niet eeuwig. Na veel jaren regen, vorst en zon worden sommige pannen poreus: ze nemen water op in plaats van het af te voeren. Dat gebeurt niet op één dag, en je dak lekt er ook niet meteen door. Maar een poreuze pan gaat bij vorst sneller kapot, en dan komt er wel water onder de pannen. Hieronder lees je hoe je het herkent, hoe erg het is en wat eraan te doen is.`,
    secties: [
      { kop: `Wat is een poreuze dakpan?`, tekst: [
        `Een dakpan is gemaakt van gebakken klei of van beton. Een goede pan laat het regenwater over zich heen lopen. Na jaren slijt de bovenkant: bij een betonpan verdwijnt de gekleurde toplaag, bij een kleipan gaat de harde buitenkant er langzaam af. Dan trekt het water de pan in. Nat worden is op zich niet erg, maar water in een pan dat bevriest, zet uit. Daardoor komen er kleine scheurtjes in, schilfert de pan af of breekt er een stuk af.`,
      ] },
      { kop: `Zo herken je het vanaf de straat`, tekst: [
        `Kijk na een flinke bui naar je dak, als het weer droog wordt. Blijven een paar pannen of een heel stuk dak veel langer donker dan de rest, dan nemen die pannen meer water op. Andere tekenen zijn veel mos of groene aanslag op dezelfde pannen, pannen die dof en ruw zijn geworden terwijl de rest nog glad is, en schilfers of stukjes pan in de goot. Maak een foto met de zoom van je telefoon, dan zie je meer dan met het blote oog.`,
      ] },
      { kop: `Zo zie je het op zolder`, tekst: [
        `Ligt er geen folie of houten beschot onder je pannen, dan zie je op zolder de onderkant van de pannen. Zijn sommige pannen na een natte week aan de onderkant donker of vochtig, dan trekt er water in. Ligt er wel folie of beschot, kijk dan na een natte periode of de panlatten donker zijn of er vochtplekken op het hout zitten. Lees ook <a href="/kennisbank/dakfolie-kapot/">dakfolie kapot of vergaan</a>.`,
      ] },
      { kop: `Hoe erg is het?`, tekst: [
        `Een paar poreuze pannen tussen pannen die nog goed zijn, is niet erg. Die vervang ik los, door pannen die passen bij de rest. Zitten er op veel plekken pannen die water opnemen, afbrokkelen of na elke vorstperiode weer een barst hebben, dan blijf je repareren. Dan is het vaak slimmer om dat dakvlak in één keer aan te pakken. De voorkant en de achterkant van een dak slijten vaak niet even snel, dus het hoeft niet meteen het hele dak te zijn.`,
      ] },
      { kop: `Wat het met lekkage te maken heeft`, tekst: [
        `Een poreuze pan lekt zelf zelden door. Het water dat erin trekt, komt meestal niet binnen. Het wordt een probleem als de pan bij vorst barst of er een stuk afvalt. Dan ligt er een gat in je dak en loopt de regen onder de pannen. Lees ook <a href="/kennisbank/vorstschade-dakpannen/">vorstschade aan dakpannen</a> en <a href="/kennisbank/dakpan-kapot-of-verschoven/">dakpan kapot of verschoven</a>.`,
      ] },
      { kop: `Wat je zelf beter niet doet`, tekst: [
        `Ga niet zelf op het dak lopen om te kijken. Een poreuze pan breekt makkelijker als je erop stapt, en een natte of bemoste pan is glad. Spuit het dak ook niet schoon met een hogedrukspuit. Daarmee haal je juist de laatste harde laag van de pannen af, en je spuit water onder de pannen door.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Stuur me een foto van je dak vanaf de straat, het liefst vlak na een bui, en als het kan een foto van de onderkant van de pannen op zolder. Dan zie ik vaak al of het om een paar pannen gaat of om meer. Ik kijk naar de pannen, maar ook naar de nok, het lood en de goot, want bij een ouder dak speelt er vaak meer. Wil je je hele dak laten nakijken, dan kan dat met de <a href="/dak-apk/">Dak-APK</a>. Moet een dakvlak opnieuw, lees dan <a href="/diensten/dakrenovatie/">dakrenovatie</a>. Hoe lang een pannendak meegaat, lees je in <a href="/kennisbank/hoe-lang-gaat-een-dak-mee/">hoe lang gaat een pannendak mee</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Een paar losse pannen vervangen kost ${prijsVan("dakpan")}. Moet er een groter stuk of een heel dakvlak opnieuw, dan kom ik eerst kijken en hoor je vooraf de vaste prijs. Richtprijzen staan op de <a href="/prijzen/">prijzenpagina</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: dakpannen vervangen`, href: `/diensten/dakpannen-vervangen/` },
    faq: [
      { v: `Is het erg als mijn dak na een bui lang donker blijft?`, a: `Niet meteen. Het betekent dat de pannen water opnemen. Dat is een teken dat ze ouder worden, en het is goed om ze een keer te laten nakijken, liefst voor de winter. Zie je ook schilfers in de goot of een natte plek op zolder, stuur me dan een foto via WhatsApp.` },
      { v: `Worden betonpannen eerder poreus dan kleipannen?`, a: `Dat verschilt per pan en per dak. Bij betonpannen zie je na veel jaren vaak dat de gekleurde toplaag weg is en de pan ruw en grijs wordt. Kleipannen gaan meestal langer mee, maar ook die kunnen na lange tijd water opnemen, vooral op de kant van het dak die weinig zon krijgt en lang nat blijft.` },
      { v: `Kan ik een paar nieuwe pannen tussen de oude laten leggen?`, a: `Ja, als er een pan te krijgen is die past. Bij oudere daken is niet elke pan nog te koop. Dan zoek ik een pan die in vorm en maat past. Een nieuwe pan heeft soms een iets andere kleur dan de oude ernaast. Stuur me een foto van je pannen, het liefst van dichtbij vanuit een raam, dan zie ik vaak al welke pan het is.` },
      { v: `Moet het hele dak eraf als mijn pannen poreus zijn?`, a: `Nee, niet meteen. Gaat het om een paar pannen, dan vervang ik die los. Pas als er op veel plekken pannen water opnemen of kapot gaan, is het slim om een dakvlak in één keer aan te pakken. Ik zeg eerlijk wat ik zie, en je hoort vooraf wat het kost.` },
    ],
  },
  {
    slug: `dakpan-lijmen-of-kitten`,
    datum: `2026-11-07`,
    titel: `Dakpan lijmen of kitten?`,
    h1: `Gebroken dakpan lijmen of kitten: houdt dat, en wat werkt wel?`,
    metaTitle: `Gebroken dakpan lijmen of kitten? | Spoed Dak Service`,
    metaDescription: `Gebarsten dakpan lijmen, kitten of plakken? Dat houdt zelden lang. Waarom niet, wanneer het even helpt en waarom een nieuwe pan meestal beter is.`,
    intro: `Een pan met een barst of een afgebroken hoek lijkt makkelijk te maken: een likje kit of lijm erop en klaar. Online zie je er allerlei middeltjes voor. Toch houdt dat op een dak zelden lang. Hieronder lees je waarom, wanneer het als noodoplossing even kan helpen, en hoe ik een kapotte pan aanpak.`,
    secties: [
      { kop: `Lekt het nu? Eerst dit`, tekst: [
        `Zet een emmer onder de druppel en maak een foto van de natte plek. Ga niet zelf het dak op om een pan te lijmen, zeker niet als het nat is of waait. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Waarom lijmen of kitten zelden houdt`, tekst: [
        `Een dakpan ligt het hele jaar in de zon, de regen en de vorst. Hij wordt overdag warm en 's nachts koud, en zet daarbij steeds een klein beetje uit en krimpt weer. Kit, lijm en tape kunnen dat niet lang bijhouden. Na een paar maanden laten ze los, en dan loopt het water weer op dezelfde plek naar binnen.`,
        `Kit hecht ook slecht op een pan die vuil, bemost of vochtig is, en dat zijn de meeste pannen op een dak. Zit er water in een barst en vriest het, dan duwt het ijs de barst verder open, ook als er een laagje kit overheen zit.`,
      ] },
      { kop: `Waarom een gelijmde pan vaak opnieuw breekt`, tekst: [
        `Een barst ontstaat meestal niet zomaar. De pan is oud en neemt water op, er heeft iemand op gestaan, of er viel een tak op. Lijm je de barst, dan blijft de pan zwak, en bij de volgende vorst of windstoot breekt hij vaak net naast de naad. Neemt je dak op meer plekken water op, lees dan ook <a href="/kennisbank/poreuze-dakpannen/">poreuze dakpannen</a>.`,
      ] },
      { kop: `Wanneer het even kan helpen`, tekst: [
        `Als noodoplossing, tot de pan vervangen wordt, kan een stuk tape of kit soms een paar dagen of weken het ergste water tegenhouden. Zie het als een emmer onder de druppel: het koopt tijd, meer niet. Zet er geen nieuwe laag overheen als het weer gaat lekken. Hoe je een lek tijdelijk dicht houdt zonder zelf het dak op te gaan, lees je in <a href="/kennisbank/daklek-tijdelijk-dichten/">daklek tijdelijk dichten</a>.`,
      ] },
      { kop: `Wat het wel oplost`, tekst: [
        `Een nieuwe pan die past bij de pannen eromheen. Ik haal de kapotte pan eruit, kijk of de panlat en de folie eronder nog goed zijn, en leg een passende pan terug die weer goed in de pannen ernaast haakt. Is een oud model niet meer te krijgen, dan zoek ik een oplossing, bijvoorbeeld een pan van een plek die je niet ziet. Hoe je zelf ziet welke pannen je hebt, lees je in <a href="/kennisbank/welke-dakpan-heb-ik/">welke dakpan heb ik</a>.`,
      ] },
      { kop: `Zit er al kit op je dak?`, tekst: [
        `Heeft iemand eerder een pan dichtgekit of met schuim vastgezet, dan haal ik dat weg waar het in de weg zit. Kit tussen de pannen houdt ook vocht vast, en dan worden de latten eronder sneller zacht. Lekt het na zo'n eerdere reparatie nog steeds, lees dan <a href="/kennisbank/dak-lekt-na-reparatie/">dak lekt na een reparatie</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Een paar losse of kapotte pannen vervangen valt meestal onder een kleine reparatie: ${inclBtw("dakpan")}. Zijn de panlatten of de folie eronder ook nat of zacht geworden, dan is het meer werk. Je hoort de vaste prijs vooraf, voordat ik begin. Zie ook <a href="/diensten/dakpannen-vervangen/">dakpannen vervangen</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: dakpannen vervangen`, href: `/diensten/dakpannen-vervangen/` },
    faq: [
      { v: `Welke kit of lijm werkt het best op een dakpan?`, a: `Geen enkele houdt het echt lang. Ook kit die voor buiten of voor daken is gemaakt, laat op een pan die in de zon en de vorst ligt na een tijd los. Als noodoplossing voor een paar dagen kan het, maar een nieuwe pan is de echte oplossing.` },
      { v: `Kan ik een gebarsten pan laten zitten als het binnen droog blijft?`, a: `Liever niet te lang. Ook als het binnen nu droog is, komt er bij elke bui wat water onder de pan, op de lat en de folie. En bij vorst of een flinke windstoot kan de pan verder breken of verschuiven. Stuur me een foto vanaf de straat, dan zeg ik eerlijk hoe snel het moet.` },
      { v: `Is een gebroken dakpan spoed?`, a: `Lekt het binnen of ligt er een stuk dak open, dan wel: bel of app me met een foto. Is het binnen droog en zit er alleen een barstje in, dan kan het meestal een paar dagen wachten. Wacht niet tot de volgende storm.` },
    ],
  },
  {
    slug: `wat-kost-een-dakinspectie`,
    datum: `2026-11-06`,
    titel: `Wat kost een dakinspectie?`,
    h1: `Wat kost een dakinspectie, en wat krijg je ervoor?`,
    metaTitle: `Wat kost een dakinspectie? | Spoed Dak Service`,
    metaDescription: `Wat kost een dakinspectie, en waar betaal je eigenlijk voor? Zo zie je het verschil tussen een snelle blik vanaf de straat en een keuring met fotorapport.`,
    intro: `Je wilt weten hoe je dak ervoor staat, bijvoorbeeld voor de winter, na een storm of omdat je een huis wilt kopen. Dan kom je al snel uit bij een dakinspectie. Maar wat kost dat, en wat krijg je er dan voor? Hieronder lees je waar de prijs van afhangt, wat er bij een goede inspectie hoort en wat de Dak-APK bij mij kost.`,
    secties: [
      { kop: `Waar de prijs van afhangt`, tekst: [
        `Een dakinspectie is niet overal hetzelfde. De ene keer kijkt iemand vijf minuten vanaf de straat, de andere keer gaat een vakman het dak op, kijkt hij op zolder en krijg je een rapport met foto's. Dat verschil zie je terug in de prijs. Verder maakt het uit hoe groot je dak is, hoe goed je erbij kunt en of er ook een plat dak of een schuur bij hoort.`,
      ] },
      { kop: `Wat er bij een goede inspectie hoort`, tekst: [
        `Bij een goede inspectie wordt het hele dak nagekeken, niet alleen de plek die je zelf al zag. Denk aan de pannen, de nok, het lood rond de schoorsteen en het dakraam, de goten en de afvoer, en de plekken waar al eens water is binnengekomen. Op zolder kijk je naar vochtplekken op het hout en of er folie onder de pannen ligt. Wat ik precies nakijk, lees je in <a href="/kennisbank/dakinspectie/">dakinspectie: wat ik nakijk</a>.`,
      ] },
      { kop: `Een snelle blik of een rapport?`, tekst: [
        `Een snelle blik vanaf de straat zegt al iets: een scheve pan of een nok die niet recht staat, zie je zo. Maar lood dat loslaat, een gescheurde pan of een goot die bij een naad lekt, zie je pas van dichtbij. Een rapport met foto's heeft als voordeel dat je zelf ziet wat er speelt, en dat je het kunt bewaren of aan iemand anders kunt laten zien, bijvoorbeeld als je een huis koopt.`,
      ] },
      { kop: `Wat de Dak-APK bij mij kost`, tekst: [
        `Bij mij heet de dakinspectie de Dak-APK. Die kost ${apkPrijs}. Ik kijk naar de pannen, de nokvorsten, de goot en de afwatering, mos en aanslag, het lood en de aansluitingen, sporen van vocht en, als ze er liggen, de bevestiging van zonnepanelen. Je krijgt een rapport met foto's. Is er iets nodig, dan hoor je wat het kost. Is er niets aan de hand, dan hoor je dat ook. Meer lees je op de pagina over de <a href="/dak-apk/">Dak-APK</a>.`,
      ] },
      { kop: `Wanneer een inspectie zin heeft`, tekst: [
        `Voor de winter, als je dak al lang niet is nagekeken. Na een zware storm, ook als het binnen droog lijkt. Als je een huis wilt kopen: lees dan <a href="/kennisbank/dak-keuren-bij-huis-kopen/">dak keuren bij een huis kopen</a>. En voordat er zonnepanelen op je dak komen, want daarna kom je slechter bij de pannen eronder.`,
      ] },
      { kop: `Belt er iemand aan voor een inspectie?`, tekst: [
        `Belt er iemand aan die zegt dat hij vanaf de straat schade aan je dak ziet en meteen wil kijken? Laat je niet overhaasten. Lees eerst <a href="/kennisbank/dakdekker-aan-de-deur/">er belt een dakdekker aan</a>, daar staat wat je dan het beste doet. Heb je al twee prijzen gekregen, lees dan <a href="/kennisbank/offerte-dakdekker-vergelijken/">offertes van dakdekkers vergelijken</a>.`,
      ] },
      { kop: `Lekt het al?`, tekst: [
        `Komt er nu water binnen, dan heb je geen inspectie nodig maar een reparatie. Kijk op de <a href="/spoed/">spoedpagina</a> wat je meteen doet, of lees <a href="/kennisbank/daklekkage-opsporen/">daklekkage opsporen</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: de Dak-APK`, href: `/dak-apk/` },
    faq: [
      { v: `Is een gratis dakinspectie te vertrouwen?`, a: `Dat hoeft niet slecht te zijn, maar vraag vooraf wat je krijgt. Kijkt hij alleen vanaf de straat, of ook op het dak en op zolder? Krijg je foto's van wat hij vindt? En neem niet meteen op de stoep een grote klus aan. Twijfel je over een advies, vraag dan een tweede mening.` },
      { v: `Moet ik thuis zijn bij de Dak-APK?`, a: `Het liefst wel, want dan kan ik ook op zolder kijken. Daar zie je vaak sporen van vocht die je van buiten niet ziet.` },
      { v: `Krijg ik na de inspectie meteen een prijs voor de reparatie?`, a: `Als er iets nodig is, hoor je wat het kost voordat er iets gebeurt. Jij beslist of en wanneer het gebeurt.` },
      { v: `Hoe vaak laat je je dak nakijken?`, a: `Voor een pannendak is eens in de paar jaar meestal genoeg, en na een zware storm. Is je dak ouder, of heb je een plat dak, dan liever eens per jaar, het liefst in het najaar.` },
    ],
  },
  {
    slug: `dakgoot-loopt-over`,
    datum: `2026-11-06`,
    titel: `Loopt je dakgoot over bij regen?`,
    h1: `Dakgoot loopt over bij regen: vol, verstopt, scheef of te weinig afvoer?`,
    metaTitle: `Dakgoot loopt over bij regen: oorzaken | Spoed Dak Service`,
    metaDescription: `Loopt je dakgoot over bij een bui? Meestal zit hij vol, is de uitloop verstopt, hangt hij scheef of kan één regenpijp het niet aan. Zo zie je wat het is.`,
    intro: `Het regent flink en het water klettert over de rand van je goot naar beneden, op het terras of langs de gevel. Een goot die overloopt, is meestal niet kapot. Vaak kan het water gewoon niet weg. Hieronder lees je hoe je vanaf de grond ziet waar het aan ligt, en wat eraan te doen is.`,
    secties: [
      { kop: `Loopt het nu over? Eerst dit`, tekst: [
        `Valt het water alleen buiten over de rand, dan is het meestal geen spoed. Valt het op een stoep of een drempel, zet er dan een bak onder, zodat er bij vorst geen plek ijs komt. Wordt het binnen nat, bovenin de muur of rond een kozijn, kijk dan op de <a href="/spoed/">spoedpagina</a> wat je meteen doet. Ga niet bij regen of wind de ladder op.`,
      ] },
      { kop: `Kijk eerst waar het overloopt`, tekst: [
        `Ga tijdens een bui buiten staan en kijk waar het water over de rand komt. Loopt het over vlak bij de regenpijp, dan zit het daar meestal dicht. Loopt het over in het midden, dan blijft het water daar staan, omdat de goot op die plek vol zit of doorhangt. Loopt hij over aan het eind waar geen regenpijp zit, dan loopt de goot de verkeerde kant op of kan het water niet snel genoeg weg. Kijk ook onderaan de regenpijp: komt er bijna niets uit terwijl de goot overloopt, dan zit het in de uitloop of in de pijp.`,
      ] },
      { kop: `De goot zit vol`, tekst: [
        `Blad, mos, dennennaalden en het zand dat van oude pannen afspoelt, blijven in de goot liggen. In de herfst gaat dat snel, zeker onder bomen. Een volle goot kan bij een flinke bui het water niet meer kwijt en loopt dan over de voorkant. Vaak zie je er dan plantjes of gras in groeien. Hoe vaak een goot leeg moet, lees je in <a href="/kennisbank/hoe-vaak-dakgoot-reinigen/">hoe vaak dakgoot reinigen</a>.`,
      ] },
      { kop: `De uitloop of de regenpijp zit dicht`, tekst: [
        `De meeste rommel komt samen bij de uitloop, het gat in de goot waar het water de regenpijp in loopt. Daar blijft een prop blad hangen, of in de bocht net onder de goot. Dan staat de goot vol water terwijl hij verder schoon lijkt. Meer daarover lees je in <a href="/kennisbank/verstopte-regenpijp-lekkende-dakgoot/">verstopte regenpijp</a>.`,
      ] },
      { kop: `De goot hangt scheef of door`, tekst: [
        `Een goot moet een klein beetje aflopen naar de regenpijp. Is een beugel los of krom, of is het hout erachter zacht geworden, dan zakt de goot op die plek door. Daar blijft water staan, en bij een bui loopt hij precies daar over. Vanaf de straat zie je dat als een knik in de goot, of als een plek waar na de bui nog lang water staat. Lees ook <a href="/kennisbank/dakgoot-hangt-door/">dakgoot hangt door</a>.`,
      ] },
      { kop: `Eén regenpijp voor een lange goot`, tekst: [
        `Aan een lange goot, of aan een groot dak dat op één goot afwatert, zit soms maar één regenpijp. Bij gewone regen gaat dat goed. Bij een stortbui kan die ene pijp het niet bijhouden, en dan loopt de goot over aan de kant waar geen pijp zit, terwijl hij schoon is en nergens lekt. Een tweede uitloop met een eigen regenpijp kan dat beter oplossen dan een nieuwe goot.`,
      ] },
      { kop: `Overlopen of lekken?`, tekst: [
        `Een goot die overloopt, laat het water over de voorkant vallen, meestal over een flink stuk. Een goot die lekt, druppelt op één vaste plek, ook als hij leeg is, vaak onder een naad of een hoek. Kijk dan bij <a href="/kennisbank/dakgoot-lekt/">dakgoot lekt</a>. Loopt het water niet over de voorkant maar achter de goot langs de muur, dan is het weer iets anders: lees <a href="/kennisbank/water-achter-dakgoot/">water achter de dakgoot</a>.`,
      ] },
      { kop: `Waarom je het niet laat zitten`, tekst: [
        `Water dat steeds over de rand valt, komt tegen de gevel en bij de fundering terecht. De muur wordt nat en groen, en op den duur trekt het vocht naar binnen. Blijft er in de winter water in de goot staan en bevriest dat, dan kan het een naad openduwen. Zie ook <a href="/kennisbank/dak-lekt-bij-sneeuw-of-vorst/">dak lekt bij sneeuw of vorst</a>.`,
      ] },
      { kop: `Wat je zelf beter niet doet`, tekst: [
        `Ga niet in de regen of op een natte ladder tegen de goot staan, en zet de ladder niet tegen een kunststof goot: die breekt makkelijk. Prik niet van onderen met een stok of een stuk draad in de regenpijp als je niet weet waar de prop zit. Dan druk je hem vaak verder vast. Wil je de goot zelf leegmaken, lees dan eerst <a href="/kennisbank/dakgoot-zelf-schoonmaken/">dakgoot zelf schoonmaken</a>.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Stuur me tijdens of vlak na een bui een foto of filmpje van de plek waar het overloopt, en een foto van de goot vanaf de straat. Dan zie ik vaak al of hij vol zit, scheef hangt of dat het aan de regenpijp ligt. Ter plekke maak ik de goot leeg en de uitloop vrij, en kijk ik of hij goed afloopt. Hangt hij door, dan zet ik hem weer op afschot naar de regenpijp. Zit er ook een lek in, dan hoor je dat eerlijk. Zie <a href="/diensten/goten-reinigen/">goten reinigen</a> en <a href="/diensten/dakgoot-vervangen/">dakgoot repareren of vervangen</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Eén goot leegmaken, bijvoorbeeld alleen de voorgoot, kost ${prijsVan("goot_reinigen")}: de goot leeg, de uitloop naar de regenpijp vrij en de troep gaat mee. Moeten beide goten schoon, of moet er ook iets aan de goot gebeuren, dan hoor je vooraf de vaste prijs. Richtprijzen staan op de <a href="/prijzen/">prijzenpagina</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: dakgoot schoonmaken`, href: `/diensten/goten-reinigen/` },
    faq: [
      { v: `Mijn goot loopt alleen bij een stortbui over. Is dat erg?`, a: `Niet altijd. Bij een echte wolkbreuk kan bijna elke goot het water even niet bijhouden. Gebeurt het bij elke flinke bui, of steeds op dezelfde plek, dan zit de goot vaak vol, hangt hij door of is er te weinig afvoer. Stuur me een filmpje van de goot tijdens een bui, dan zeg ik eerlijk wat ik zie.` },
      { v: `Mijn goot is pas schoongemaakt en loopt toch over. Hoe kan dat?`, a: `Dan zit het vaak in de uitloop of in de regenpijp zelf, of hangt de goot op een plek door. Kijk tijdens een bui onderaan de regenpijp. Komt er bijna niets uit, dan zit er ergens een prop. Komt er wel veel uit en loopt de goot toch over, dan kan één regenpijp het water van dat dak niet aan. Stuur me een foto van de goot en van de onderkant van de pijp.` },
      { v: `Is een overlopende goot spoed?`, a: `Meestal niet, zolang het water buiten blijft. Wordt het binnen nat, bovenin de muur, rond een kozijn of op het plafond, dan wel: bel of app me met een foto. Zit de natte plek bij een stopcontact of een lamp, zet dan eerst in de meterkast de groep van die kamer uit.` },
    ],
  },
  {
    slug: `ijspegels-aan-dakgoot`,
    datum: `2026-11-07`,
    titel: `IJspegels aan je dakgoot?`,
    h1: `IJspegels aan je dakgoot: wat ze zeggen over je goot en wat je doet`,
    metaTitle: `IJspegels aan de dakgoot: wat nu? | Spoed Dak Service`,
    metaDescription: `Hangen er ijspegels aan je dakgoot? Vaak zit de goot of de uitloop vol, hangt hij door of lekt er een naad. Zo zie je wat het is, en zo blijft het veilig.`,
    intro: `Na een koude nacht hangen er ijspegels aan je goot. Een paar kleine pegels na sneeuw zijn niet meteen erg. Maar hangen er steeds dikke pegels langs de voorkant, of telkens op dezelfde plek, dan zegt dat iets over je goot. IJspegels ontstaan waar water over de rand loopt of uit een naad druppelt en dan bevriest. Hieronder lees je wat de plek van de pegels je vertelt, wat je beter niet doet en wat er na de vorst moet gebeuren.`,
    secties: [
      { kop: `Eerst: houd het veilig`, tekst: [
        `Grote ijspegels kunnen bij dooi of een windstoot naar beneden vallen, en ze zijn zwaar en scherp. Hangen ze boven een voordeur, een stoep of een pad, zet daar dan iets neer zodat niemand eronder loopt, en gebruik zo nodig een andere deur. Druppelt het smeltwater op de stoep, dan wordt het daar 's nachts glad. Ga niet zelf met een ladder tegen een bevroren goot staan om de pegels eraf te slaan: de ladder glijdt op ijs, en een kunststof goot breekt bij kou snel.`,
      ] },
      { kop: `Pegels langs de hele voorkant: de goot zit vol`, tekst: [
        `Hangen er pegels over een flink stuk van de goot, dan loopt het water daar over de rand. Meestal zit de goot vol blad, mos of dennennaalden, of is de uitloop naar de regenpijp dicht. Het water kan dan niet weg, loopt over de voorkant en bevriest aan de rand. Lees ook <a href="/kennisbank/dakgoot-loopt-over/">dakgoot loopt over</a> en <a href="/kennisbank/verstopte-regenpijp-lekkende-dakgoot/">verstopte regenpijp</a>.`,
      ] },
      { kop: `Steeds op dezelfde plek: doorhangen of een lekke naad`, tekst: [
        `Hangt er telkens een pegel op één vaste plek midden in de goot, dan blijft daar water staan omdat de goot doorhangt. Lees <a href="/kennisbank/dakgoot-hangt-door/">dakgoot hangt door</a>. Hangt de pegel precies onder een naad, een hoek of het eindstuk, dan lekt de goot daar. Bij een zinken goot is het vaak een soldeernaad, bij kunststof een verbinding. Kijk bij <a href="/kennisbank/zinken-dakgoot-lekt/">zinken dakgoot lekt</a> of <a href="/kennisbank/kunststof-dakgoot-lekt/">kunststof dakgoot lekt</a>.`,
      ] },
      { kop: `Bij de regenpijp: de uitloop of de pijp is bevroren`, tekst: [
        `Hangen de pegels vooral rond de regenpijp, of zit er ijs in de bocht onder de goot, dan is de afvoer bevroren of verstopt. Het water blijft dan in de goot staan en bevriest daar ook. Staat er water in de regenpijp zelf, dan kan die bij vorst scheuren. Zie je na de dooi een lange scheur in de pijp, stuur me dan een foto.`,
      ] },
      { kop: `Na sneeuw: smeltwater van het dak`, tekst: [
        `Ligt er sneeuw op je dak, dan smelt die soms aan de onderkant door de warmte uit je huis, ook als het buiten vriest. Het smeltwater loopt naar beneden en bevriest weer bij de koude goot en de onderste rij pannen. Zo ontstaat een rand van ijs met pegels eronder. Achter zo'n ijsrand kan het water blijven staan en onder de onderste pannen door naar binnen lopen, en dan zie je een natte plek laag op zolder, vlak boven de goot. Lees ook <a href="/kennisbank/dak-lekt-bij-sneeuw-of-vorst/">dak lekt bij sneeuw of vorst</a>.`,
      ] },
      { kop: `Waarom je het niet laat zitten`, tekst: [
        `IJs is zwaar. Een goot die vol ijs zit, trekt aan de beugels en kan gaan doorhangen. Water dat in een naad of hoek bevriest, zet uit en kan die verder openduwen, zodat de goot na de vorst lekt op een plek waar hij eerst nog dicht was. En een goot die blijft overlopen, maakt de gevel eronder nat.`,
      ] },
      { kop: `Wat je zelf beter niet doet`, tekst: [
        `Gooi geen heet water in de goot of de regenpijp: dat bevriest daarna opnieuw, vaak lager in de pijp. Strooi geen zout in de goot, want zout is slecht voor zink en voor de gevel. En hak het ijs niet los met een schop of bezem vanaf een ladder: zo beschadig je de goot of de pannen erboven.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Bij ijzel of sneeuw op de pannen wacht ik tot het veilig is. Stuur me tot die tijd een foto van de plek waar de pegels hangen, vanaf de straat en het liefst met de hele goot erop, want die plek zegt vaak al waar het zit. Na de vorst maak ik de goot leeg en de uitloop vrij, en kijk ik of de goot goed afloopt naar de regenpijp. Hangt hij door, dan zet ik hem weer op afschot. Lekt er een naad, dan soldeer ik die bij zink of vervang ik de verbinding bij kunststof, en een goot die nog stevig is maar op meer plekken lekt, kan van binnen gecoat worden. Zie <a href="/diensten/goten-reinigen/">dakgoot schoonmaken</a> en <a href="/diensten/dakgoot-vervangen/">dakgoot repareren of vervangen</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Eén goot leegmaken, bijvoorbeeld alleen de voorgoot, kost ${prijsVan("goot_reinigen")}: de goot leeg, de uitloop naar de regenpijp vrij en de troep gaat mee. Moeten beide goten schoon, of moet er ook iets aan de goot gerepareerd worden, dan hoor je vooraf wat het kost. Richtprijzen staan op de <a href="/prijzen/">prijzenpagina</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: dakgoot schoonmaken`, href: `/diensten/goten-reinigen/` },
    faq: [
      { v: `Zijn ijspegels aan mijn dakgoot gevaarlijk?`, a: `Kleine pegels meestal niet. Grote pegels kunnen bij dooi of wind naar beneden vallen, en dat is gevaarlijk boven een deur, een stoep of een pad. Zet daar iets neer zodat niemand eronder loopt. Ga ze niet zelf vanaf een ladder weghalen.` },
      { v: `Kan mijn dakgoot kapot gaan door ijs?`, a: `Dat kan. Een goot vol ijs is zwaar en trekt aan de beugels, en water dat in een naad of hoek bevriest, kan die openduwen. Lekt je goot na een vorstperiode op een nieuwe plek, of hangt hij ineens scheef, stuur me dan een foto.` },
      { v: `Is het normaal dat er na sneeuw ijspegels aan mijn goot hangen?`, a: `Een paar kleine pegels na sneeuw komen vaak voor. Hangt er een dikke rand van ijs langs de hele goot, of zie je daarna een natte plek laag op zolder, dan kan het smeltwater achter het ijs onder de pannen door lopen. Laat dat na de dooi nakijken.` },
      { v: `Is een goot met ijspegels spoed?`, a: `Meestal niet. Het wordt pas spoed als het binnen nat wordt, als de goot los hangt boven de stoep of de oprit, of als er een zware pegel boven een deur hangt waar je niet omheen kunt. Bel of app me dan met een foto. Zit een natte plek bij een lamp of stopcontact, zet dan eerst in de meterkast de groep van die kamer uit.` },
    ],
  },
  {
    slug: `licht-tussen-dakpannen`,
    datum: `2026-11-06`,
    titel: `Zie je licht tussen je dakpannen?`,
    h1: `Licht tussen je dakpannen op zolder: is dat erg?`,
    metaTitle: `Licht tussen dakpannen op zolder: erg? | Spoed Dak Service`,
    metaDescription: `Zie je op zolder daglicht tussen je dakpannen? Bij een oud dak zonder folie is een beetje licht vaak normaal. Zo zie je wanneer het wel een probleem is.`,
    intro: `Je staat op zolder, kijkt omhoog en ziet hier en daar streepjes daglicht tussen de pannen. Daar hoef je niet altijd van te schrikken. Bij veel oudere huizen hoort een beetje licht erbij. Maar een gat waar je echt doorheen kijkt, of licht op een plek waar het eerst niet was, is wel een teken dat er iets los of kapot is. Hieronder lees je hoe je het verschil ziet.`,
    secties: [
      { kop: `Eerst: ligt er iets onder je pannen?`, tekst: [
        `Kijk eerst wat je op zolder eigenlijk ziet. Zie je de onderkant van de pannen en de latten waar ze aan hangen, dan ligt er niets tussen: geen folie en geen houten beschot. Dat is bij veel oudere huizen zo. Zie je folie of houten platen, dan kun je de pannen zelf niet zien, en dan betekent licht iets anders. Lees ook <a href="/kennisbank/dakfolie-kapot/">dakfolie kapot of vergaan</a>.`,
      ] },
      { kop: `Wat licht is normaal`, tekst: [
        `Pannen liggen in elkaar, maar niet potdicht. Bij een dak zonder folie zie je daarom vaak kleine streepjes licht waar de pannen elkaar overlappen, vooral langs de randen en vlak onder de nok. Bij gewone regen komt daar geen water door, want het water loopt over de pannen naar beneden. Bij harde wind of stuifsneeuw kan er wel wat doorheen komen. Zie <a href="/kennisbank/dak-lekt-bij-harde-wind/">dak lekt bij harde wind</a> en <a href="/kennisbank/dak-lekt-bij-sneeuw-of-vorst/">dak lekt bij sneeuw of vorst</a>.`,
      ] },
      { kop: `Wanneer licht wel een probleem is`, tekst: [
        `Een plek licht groter dan een vinger, of een plek waar je een stuk lucht ziet, betekent meestal dat een pan gebroken is, dat er een hoek af is of dat een pan is verschoven. Licht op een plek waar het eerst donker was, vaak na een storm, wijst ook op een pan die is gaan schuiven. En licht langs de schoorsteen, het dakraam of een pijp door het dak betekent vaak dat het lood of de aansluiting daar niet meer goed dicht zit. Zie <a href="/kennisbank/dakpan-kapot-of-verschoven/">dakpan kapot of verschoven</a> en <a href="/kennisbank/lood-op-dak/">lood op je dak</a>.`,
      ] },
      { kop: `Licht onder de nok`, tekst: [
        `Zie je bovenin, onder de nok, een rij streepjes licht? Ligt de nok in specie, dan kan die specie zijn uitgebrokkeld, zodat er kieren onder de nokvorsten zitten. Vanaf de straat zie je dat soms ook: stukjes specie in de goot of een vorst die scheef ligt. Lees <a href="/kennisbank/nokvorsten-los/">losse nokvorsten</a>.`,
      ] },
      { kop: `Licht door folie of beschot`, tekst: [
        `Ligt er folie onder de pannen en zie je toch licht, dan zit er een scheur of gat in de folie en ligt er waarschijnlijk ook een pan scheef of kapot boven die plek. Bij houten beschot zie je zelden licht. Zie je het daar toch, dan is het hout op die plek vaak kapot of zit er een open naad. Kijk dan ook of het hout eromheen donker of zacht is.`,
      ] },
      { kop: `Zo kijk je het veilig na`, tekst: [
        `Ga op een droge dag met een zaklamp naar zolder en doe daar het licht uit. Dan zie je het daglicht het best. Maak een foto van elke plek waar je licht ziet, en kijk op het hout eronder of er donkere strepen of natte plekken zitten. Ga daarna aan de overkant van de straat staan en kijk met de zoom van je telefoon of je aan de buitenkant een pan ziet die scheef ligt of mist. Druk niet van binnen tegen de pannen en ga niet zelf het dak op.`,
      ] },
      { kop: `Is het spoed?`, tekst: [
        `Zie je een groot gat en komt er regen of storm aan, of is het op zolder al nat? Dan wel. Zet een bak of emmer onder de plek, leg er een zeil of handdoek onder en stuur me een foto. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>. Zie je alleen kleine streepjes licht en blijft het droog, dan kan het meestal wachten tot een gewone werkdag.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Stuur me de foto's van zolder en een foto van je dak vanaf de straat. Dan zie ik vaak al of het om een paar pannen gaat, om de nok of om het lood. Een verschoven pan leg ik terug, een kapotte pan vervang ik door een pan die past, en een losse nok zet ik weer vast. Ligt er geen folie onder je pannen en gaat het je om de kieren zelf, dan zeg ik eerlijk wat er kan. Bij een dakrenovatie kan er op wens nieuwe folie onder de pannen. Zie <a href="/diensten/dakreparatie/">dakreparatie</a> en <a href="/diensten/dakrenovatie/">dakrenovatie</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Een paar pannen terugleggen of vervangen, of een losse nokvorst vastzetten, valt meestal onder een kleine reparatie: ${prijsVan("dakpan")}. Moet de hele nok opnieuw of gaat het om een groter stuk dak, dan hoor je vooraf de vaste prijs. Richtprijzen staan op de <a href="/prijzen/">prijzenpagina</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: dakreparatie`, href: `/diensten/dakreparatie/` },
    faq: [
      { v: `Ik zie licht tussen mijn pannen, maar het lekt niet. Moet ik iets doen?`, a: `Gaat het om kleine streepjes licht bij een dak zonder folie, en blijft het op zolder ook na een flinke bui droog, dan meestal niet. Zie je een groter gat, of licht op een plek waar het eerst niet was, laat het dan nakijken voordat de volgende storm komt. Stuur me een foto van de plek, dan zeg ik eerlijk wat ik zie.` },
      { v: `Kan ik de kieren tussen de pannen zelf dichtkitten of dichtschuimen?`, a: `Liever niet. Pannen moeten een beetje kunnen bewegen, en onder de pannen moet lucht kunnen. Kit of schuim tussen de pannen houdt vocht vast, en dan worden de latten eronder sneller rot. Bij een reparatie moet het er ook weer af. Een verschoven of kapotte pan los je op door hem goed te leggen of te vervangen.` },
      { v: `Moet er folie onder mijn pannen?`, a: `Dat hoeft niet. Veel oude daken liggen al lang zonder folie en blijven gewoon droog. Folie houdt wel stuifsneeuw en regen die bij harde wind onder de pannen waait beter tegen. Folie leg je alleen als de pannen eraf gaan, bijvoorbeeld bij een dakrenovatie. Dat doe ik als je dat wilt.` },
      { v: `Is licht tussen de pannen na een storm spoed?`, a: `Zie je na een storm ineens licht, of een gat waar eerst geen gat was, dan ligt er waarschijnlijk een pan scheef of is er een weggewaaid. Zet bij regen een bak onder de plek en stuur me een foto van zolder en van je dak vanaf de straat. Lekt het al, dan is het spoed: bel of app me.` },
    ],
  },
  {
    slug: `daktermen-uitgelegd`,
    datum: `2026-11-06`,
    titel: `Daktermen uitgelegd`,
    h1: `Daktermen uitgelegd: van nokvorst tot kilgoot`,
    metaTitle: `Daktermen uitgelegd: van nok tot goot | Spoed Dak Service`,
    metaDescription: `Wat is een nokvorst, een kilgoot, een windveer of een loodslab? Korte uitleg van de woorden die een dakdekker gebruikt, zodat je weet waar het over gaat.`,
    intro: `Heeft een dakdekker het over je nokvorsten, je kil of het lood bij de schoorsteen, dan is het handig als je weet wat hij bedoelt. Hieronder staan de woorden die ik het vaakst gebruik, kort uitgelegd. Bij elk woord staat een link naar meer uitleg voor als er iets mis mee is.`,
    secties: [
      { kop: `Het pannendak`, tekst: [
        `<strong>Nok</strong>: de bovenste rand van een schuin dak, waar twee dakvlakken samenkomen.`,
        `<strong>Nokvorsten</strong>: de ronde of hoekige pannen die bovenop de nok liggen. Ze liggen vaak in specie, of ze zijn met klemmen vastgezet op een ondervorst. Zitten ze los, lees dan <a href="/kennisbank/nokvorsten-los/">losse nokvorsten</a>.`,
        `<strong>Ondervorst</strong>: een strook onder de nokvorsten die de nok afsluit, zodat regen, wind en fijne sneeuw er niet onder kunnen. Een nok zonder specie heet ook wel een droge nok.`,
        `<strong>Hoekkeper</strong>: de schuine rand waar twee dakvlakken van een schilddak naar buiten toe samenkomen. Daarop liggen hoekvorsten, net als op de nok.`,
        `<strong>Gevelpannen</strong>: de pannen langs de schuine zijkant van het dak, met een rand die over de zijkant valt. Ze krijgen veel wind.`,
        `<strong>Windveer</strong>: de plank langs de schuine zijkant van het dak, onder de gevelpannen. Is hij los of rot, lees dan <a href="/kennisbank/windveer-los-of-rot/">windveer los of rot</a>.`,
        `<strong>Panlatten</strong>: de houten latten waar de pannen aan hangen. Daaronder lopen vaak tengels: latten van boven naar beneden die de panlatten een stukje van de folie of het beschot af houden, zodat water eronder weg kan lopen.`,
        `<strong>Dakfolie</strong>: een laag onder de pannen die regen en stuifsneeuw opvangt die onder de pannen door komt. Niet elk dak heeft folie. Zie <a href="/kennisbank/dakfolie-kapot/">dakfolie kapot of vergaan</a>.`,
        `<strong>Dakbeschot</strong>: houten platen of planken onder de pannen, of onder de dakbedekking van een plat dak.`,
        `<strong>Stormhaak</strong>: een metalen haakje of klem dat een pan aan de panlat vastzet, zodat de wind hem niet kan optillen. Zie <a href="/kennisbank/dakpannen-vastzetten-tegen-storm/">dakpannen vastzetten tegen storm</a>.`,
        `<strong>Dakvoet</strong>: de onderkant van het dak, vlak boven de goot. Daar komt de vogelwering. Zie <a href="/kennisbank/vogels-onder-dakpannen/">vogels onder je dakpannen</a>.`,
        `<strong>Knieschot</strong>: het lage wandje op zolder onder het schuine dak. Daarachter ligt de dakvoet. Zie <a href="/kennisbank/nat-achter-knieschot/">nat achter het knieschot</a>.`,
      ] },
      { kop: `Lood en aansluitingen`, tekst: [
        `<strong>Lood</strong>: stroken lood rond een schoorsteen of een dakraam, of tegen een muur, die zorgen dat het water over de pannen wegloopt in plaats van erachter. Zie <a href="/kennisbank/lood-op-dak/">lood op je dak</a>.`,
        `<strong>Loodslab</strong>: een strook lood die over de pannen ligt en met de bovenkant in de muur of de schoorsteen vastzit.`,
        `<strong>Loodvervanger</strong>: een lichter materiaal dat net als lood rond een schoorsteen of langs een muur wordt gelegd. Ik werk meestal met loodvervanger, en met echt lood als je dat liever hebt.`,
        `<strong>Dakdoorvoer</strong>: een pan of kraag waar een pijp door het dak gaat, bijvoorbeeld van de ventilatie of de ketel. Zie <a href="/kennisbank/lekkage-bij-dakdoorvoer/">lekkage bij een dakdoorvoer</a>.`,
      ] },
      { kop: `Goten en afvoer`, tekst: [
        `<strong>Hangende goot</strong>: een goot die met beugels aan de voorkant van het dak hangt, van zink of kunststof. Zie <a href="/kennisbank/dakgoot-lekt/">dakgoot lekt</a>.`,
        `<strong>Bakgoot</strong>: een goot die in de rand van het dak zelf zit, bovenop de muur, meestal bekleed met zink. Zie <a href="/kennisbank/bakgoot-lekt/">bakgoot lekt</a>.`,
        `<strong>Kilgoot</strong>: de goot in de hoek waar twee dakvlakken naar binnen toe samenkomen. Zie <a href="/kennisbank/kilgoot-lekt/">kilgoot lekt</a>.`,
        `<strong>Uitloop</strong>: het stuk onderin de goot waar het water de regenpijp in loopt. Daar blijft het meeste blad hangen. Zie <a href="/kennisbank/dakgoot-lekt-bij-regenpijp/">dakgoot lekt bij de regenpijp</a>.`,
        `<strong>Afschot</strong>: de kleine helling van een goot of een plat dak, zodat het water naar de afvoer loopt. Zonder afschot blijft er water staan. Zie <a href="/kennisbank/dakgoot-hangt-door/">dakgoot hangt door</a>.`,
        `<strong>Regenpijp</strong>: de pijp die het water van de goot naar beneden brengt, ook wel hemelwaterafvoer genoemd. Zie <a href="/kennisbank/verstopte-regenpijp-lekkende-dakgoot/">verstopte regenpijp</a>.`,
      ] },
      { kop: `Het platte dak`, tekst: [
        `<strong>EPDM</strong>: een dakbedekking van rubber, op een klein plat dak vaak in één stuk. Zie <a href="/kennisbank/epdm-dak-lekt/">EPDM-dak lekt</a>.`,
        `<strong>Bitumen en dakleer</strong>: dakbedekking op basis van bitumen, die in banen op het dak ligt. Dakleer is een dunne soort, vaak op een schuur of tuinhuis. Zie <a href="/kennisbank/dakleer-repareren/">dakleer repareren</a>.`,
        `<strong>Opstand</strong>: het stuk dakbedekking dat tegen een muur of tegen de rand van een lichtkoepel omhoog loopt.`,
        `<strong>Daktrim</strong>: de strip, meestal van aluminium, rondom op de rand van een plat dak. Zie <a href="/kennisbank/daktrim-lekt/">plat dak lekt langs de rand</a>.`,
        `<strong>Lichtkoepel</strong>: een koepel van kunststof in een plat dak, die licht binnenlaat. Zie <a href="/kennisbank/lichtkoepel-lekt/">lichtkoepel lekt</a>.`,
      ] },
      { kop: `Staat jouw woord er niet bij?`, tekst: [
        `Gebruikt een dakdekker een woord dat je niet kent, vraag dan gewoon wat hij bedoelt en laat het je op een foto zien. Stuur mij gerust een foto van je dak, dan leg ik uit wat ik zie. Twijfel je over een advies of een offerte, lees dan <a href="/kennisbank/offerte-dakdekker-vergelijken/">offertes van dakdekkers vergelijken</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: dakreparatie`, href: `/diensten/dakreparatie/` },
    faq: [
      { v: `Wat is het verschil tussen een nok en een nokvorst?`, a: `De nok is de bovenste rand van het dak, waar twee dakvlakken samenkomen. De nokvorsten zijn de pannen die daar bovenop liggen en de nok afdekken.` },
      { v: `Wat is het verschil tussen een bakgoot en een hangende goot?`, a: `Een hangende goot hangt met beugels aan de voorkant van het dak. Een bakgoot zit in de dakrand zelf, bovenop de muur, en is meestal bekleed met zink. Lekt een bakgoot, dan komt het water vaak binnen bovenin de muur, omdat hij op de muur ligt.` },
      { v: `Wat is een kilgoot?`, a: `Een kilgoot, of kortweg kil, is de goot in de hoek waar twee dakvlakken naar binnen toe samenkomen. Al het water van beide dakvlakken loopt erdoor, en blad blijft er makkelijk in hangen. Daarom gaat een kil vaker lekken dan de rest van het dak.` },
      { v: `Is loodvervanger net zo goed als lood?`, a: `Voor de meeste daken voldoet loodvervanger prima. Het is lichter en goed te vormen rond een schoorsteen of langs een muur. Wil je liever echt lood, bijvoorbeeld bij een oud huis, dan kan dat ook.` },
    ],
  },
  {
    slug: `lekkage-dakdekker-of-loodgieter`,
    datum: `2026-11-06`,
    titel: `Lekkage: dakdekker of loodgieter?`,
    h1: `Lekkage in huis: bel je een dakdekker of een loodgieter?`,
    metaTitle: `Lekkage: dakdekker of loodgieter? | Spoed Dak Service`,
    metaDescription: `Nat plafond of muur? Alleen nat bij regen: meestal dak of goot, dus een dakdekker. Ook nat als het droog is: vaak een leiding, dus een loodgieter. Zo zie je het.`,
    intro: `Een natte plek op je plafond of langs de muur, en dan de vraag: wie bel ik? Het korte antwoord: wordt het alleen nat tijdens of na regen, dan komt het water meestal van buiten, van het dak, de goot of een regenpijp, en dan heb je een dakdekker nodig. Wordt het ook nat als het dagen droog is, dan is een leiding, een afvoer of de cv veel waarschijnlijker, en dan bel je een loodgieter of installateur. Hieronder lees je hoe je dat in een paar minuten uitzoekt.`,
    secties: [
      { kop: `Lekt het nu? Eerst dit`, tekst: [
        `Zet een emmer onder de druppel en haal spullen weg. Zit de natte plek bij een lamp, een spotje of een stopcontact, zet dan in de meterkast de groep van die kamer uit. Lijkt het een leiding en blijft het lopen, draai dan de hoofdkraan dicht. Ga niet zelf het dak op. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `De snelste test: heeft het geregend?`, tekst: [
        `Kijk wanneer het nat wordt. Alleen tijdens of vlak na een bui, of bij harde wind met regen: dan komt het water van buiten. Ook als het al dagen droog is: dan komt het van binnen.`,
        `Doe daarna de watermetertest. Draai alle kranen dicht, zet de vaatwasser en de wasmachine uit en kijk of je watermeter nog draait. Draait hij, dan lekt er ergens een leiding. Staat hij stil en wordt het toch nat als het droog is, kijk dan naar de afvoer van de douche, het bad of de wc erboven.`,
        `Kijk ook naar de druk van je cv-ketel. Zakt die steeds, terwijl je niets bijvult, dan kan er een cv-leiding lekken. Dat is werk voor je installateur.`,
      ] },
      { kop: `Dan bel je een dakdekker`, tekst: [
        `De natte plek zit op de bovenste verdieping of op zolder, en wordt groter na regen.`,
        `Het is nat naast de schoorsteen, rond een dakraam of lichtkoepel, of rond een pijp die door het dak gaat. Zie <a href="/kennisbank/lekkage-bij-schoorsteen/">lekkage bij de schoorsteen</a> en <a href="/kennisbank/dakraam-lekt/">dakraam lekt</a>.`,
        `Het is nat bovenin een buitenmuur, vlak onder het plafond. Dan zit het vaak bij de goot erboven. Lees <a href="/kennisbank/natte-plek-bovenin-muur/">natte plek bovenin de muur</a>.`,
        `Het lekt alleen bij harde wind, of na sneeuw en bij dooi. Zie <a href="/kennisbank/dak-lekt-bij-harde-wind/">dak lekt bij harde wind</a>.`,
      ] },
      { kop: `Dan bel je een loodgieter of installateur`, tekst: [
        `De natte plek zit onder een badkamer, een wc of een keuken, of op een verdieping met nog een verdieping erboven.`,
        `Het wordt natter als er iemand doucht, in bad gaat of de wc doortrekt.`,
        `Je watermeter draait terwijl alle kranen dicht zijn, of de druk van je cv-ketel zakt steeds.`,
        `Het lekt uit een verbinding van een leiding of afvoer die je kunt zien, bijvoorbeeld in een kast of bij de cv-ketel.`,
      ] },
      { kop: `Twijfelgevallen`, tekst: [
        `Een regenpijp binnen in de muur. Lekt het bovenin, vlak onder de goot, dan zit het meestal bij de uitloop en kijk ik ernaar. Zit het halverwege de muur of lager, dan is het eerder de pijp zelf, en dat is werk voor een loodgieter. Lees <a href="/kennisbank/regenpijp-in-de-muur-lekt/">regenpijp in de muur lekt</a>.`,
        `De afvoer van de cv-ketel of de ventilatie door het dak. Komt het water van buiten langs de pijp naar binnen, waar die door het dak gaat, dan is het mijn werk. Lekt het binnen uit een verbinding van de pijp, dan is het voor de installateur. Zie <a href="/kennisbank/lekkage-bij-dakdoorvoer/">lekkage bij een dakdoorvoer</a>.`,
        `Druppels op zolder op koude, droge ochtenden, verspreid over de folie of het hout. Dan is het vaak condens, en dan heb je geen van beiden nodig: ventileren helpt dan meer. Lees <a href="/kennisbank/condens-of-lekkage-op-zolder/">condens of lekkage op zolder</a>.`,
        `Je hoort het druppelen, maar je ziet niets. Lees <a href="/kennisbank/druppelen-horen-plafond/">water horen druppelen in je plafond</a>.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Twijfel je, stuur me dan een foto van de natte plek en vertel erbij wanneer het nat wordt: bij regen, bij wind, of ook als het droog is. Vaak kan ik dan al zeggen of het bij mij hoort of bij een loodgieter. Kom ik kijken en zie ik dat het water niet van het dak of de goot komt, dan zeg ik dat voordat ik iets repareer. Zie ook <a href="/diensten/daklekkage/">daklekkage</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Een lek in het dak opsporen en dichtmaken kost ${inclBtw("daklekkage")}. Je hoort de vaste prijs vooraf, voordat ik begin. Richtprijzen staan op de <a href="/prijzen/">prijzenpagina</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: daklekkage`, href: `/diensten/daklekkage/` },
    faq: [
      { v: `Wie bel ik bij een natte plek op het plafond?`, a: `Wordt de plek alleen nat bij regen, bel dan een dakdekker. Wordt hij ook nat als het droog is, of zit hij onder een badkamer, wc of keuken, dan is een loodgieter waarschijnlijker. Kijk ook of je watermeter draait terwijl alle kranen dicht zijn.` },
      { v: `Het plafond van mijn badkamer wordt nat, maar alleen als het regent. Is het dan het dak?`, a: `Vaak wel. Boven een badkamer gaat vaak de afzuiging of de ontluchting door het dak naar buiten. Lekt de aansluiting rond die pijp, dan loopt het regenwater langs de pijp naar beneden en zie je het precies op het badkamerplafond. Wordt het ook nat na het douchen, dan kan het condens in de afzuigpijp zijn. Stuur me een foto van de plek en zeg erbij wanneer het nat wordt.` },
      { v: `Kun jij ook een lekkende leiding repareren?`, a: `Nee, dat doe ik niet. Leidingen, afvoeren en de cv zijn werk voor een loodgieter of installateur. Twijfel je of het van het dak komt, stuur dan eerst een foto. Dan zeg ik eerlijk of je mij nodig hebt of iemand anders.` },
      { v: `Ik weet het niet zeker en het blijft lekken. Wat doe ik?`, a: `Vang het water op, zet de stroom uit als het bij een lamp of stopcontact zit, en draai de hoofdkraan dicht. Stopt het daarna, dan is het een leiding en bel je een loodgieter. Blijft het lopen en heeft het geregend, bel of app me dan met een foto van de natte plek.` },
    ],
  },
  {
    slug: `dak-repareren-in-de-winter`,
    datum: `2026-11-06`,
    titel: `Dak repareren in de winter?`,
    h1: `Dak repareren in de winter: wat kan bij vorst, regen en wind?`,
    metaTitle: `Dak repareren in de winter: kan dat? | Spoed Dak Service`,
    metaDescription: `Lekt je dak in de winter? Veel reparaties kunnen gewoon, ook als het koud is. Lees wat bij vorst, regen en wind kan, en wat beter op een droge dag wacht.`,
    intro: `Lekt je dak in november of januari, dan hoef je meestal niet tot het voorjaar te wachten. Een losse pan, een verschoven nokvorst of een lek bij de schoorsteen kan ik in de winter vaak gewoon herstellen. Maar niet elk werk kan bij elk weer. Dakmortel hardt niet goed uit als het vriest, op een nat plat dak hecht niets, en bij ijzel of storm is een dak voor niemand veilig. Hieronder lees je wat wel kan, wat beter op een droge dag wacht en hoe het binnen ondertussen droog blijft.`,
    secties: [
      { kop: `Lekt het nu? Eerst dit`, tekst: [
        `Zet een emmer onder de druppel, leg er een handdoek onder en haal spullen weg die nat kunnen worden. Ga in de winter zeker niet zelf het dak of de ladder op: rijp, ijs of nat blad op de pannen maakt alles spiegelglad. Maak een foto van de natte plek en, vanaf de straat, van je dak. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Wat in de winter meestal gewoon kan`, tekst: [
        `Een losse of kapotte pan vervangen of terugleggen. Daar is geen mortel of lijm voor nodig, dus dat kan ook als het koud is, zolang de pannen niet glad zijn van ijs of rijp.`,
        `Lood rond een schoorsteen of langs een muur vastzetten of vervangen. Lood laat zich ook bij kou goed vormen. Werk ik met loodvervanger, dan kies ik een droge dag, want het moet goed hechten op de ondergrond.`,
        `Een volle goot leegmaken, zolang het blad er niet in is vastgevroren. Juist voor de winter is dat slim, want water dat in een volle goot blijft staan, kan bevriezen en een naad openduwen.`,
        `Een kap of afdekplaat zetten op een schoorsteen die je niet meer gebruikt, zodat het niet meer in het kanaal regent.`,
      ] },
      { kop: `Wat beter op het juiste weer wacht`, tekst: [
        `Een nok opnieuw aansmeren. Nokvorsten liggen vaak in dakmortel, en die moet een paar dagen kunnen uitharden zonder vorst. Vriest het, of komt er nachtvorst aan, dan dek ik een open stuk nok eerst tijdelijk af, zodat het niet binnen regent. Het aansmeren doe ik dan op een dag dat het een tijdje niet vriest. Meer over de nok lees je in <a href="/kennisbank/nokvorsten-los/">losse nokvorsten</a>.`,
        `Een plat dak repareren. Lijm, tape en dakbedekking hechten alleen op een schone, droge ondergrond. Op een nat dak, of met rijp of sneeuw erop, houdt een reparatie niet. Dan dek ik het lek eerst tijdelijk af en maak ik het goed op een droge dag. Zie ook <a href="/kennisbank/water-blijft-staan-op-plat-dak/">water blijft staan op je platte dak</a>.`,
        `Kitten of plakken. Kit en tape hechten slecht op een koude, natte ondergrond. Een lek dat in de winter met kit is dichtgesmeerd, gaat vaak binnen een paar weken weer lekken.`,
      ] },
      { kop: `Wanneer ik niet het dak op ga`, tekst: [
        `Bij ijzel, bij sneeuw of ijs op de pannen en bij storm ga ik niet het dak op. Dat is niet veilig, ook niet voor een dakdekker, en een pan die je dan terugduwt, breekt makkelijk. Dan wachten we tot het weer het toelaat. Tot die tijd vang je het water binnen op, en ik zeg je wat je verder kunt doen om de schade klein te houden. Zodra het kan, plannen we het in.`,
      ] },
      { kop: `Eerst dicht, daarna netjes`, tekst: [
        `In de winter werk ik vaak in twee stappen. Eerst zorg ik dat het binnen droog blijft: een pan terugleggen, een open plek afdekken of een volle goot leegmaken. Is er voor de nette reparatie droog weer nodig, of een passende pan die besteld moet worden, dan kom ik daarvoor terug. Hoe je een lek tot die tijd opvangt, lees je in <a href="/kennisbank/daklek-tijdelijk-dichten/">daklek tijdelijk dichten</a>.`,
      ] },
      { kop: `Wat je zelf beter niet doet`, tekst: [
        `Klim in de winter niet op het dak of op een ladder tegen de goot. Hak geen ijs uit de goot en giet er geen heet water in, want verderop bevriest het meteen weer. Schep geen sneeuw van je dak. En smeer een lek niet zelf dicht met kit of tape: dat laat bij vorst los, en voordat het lek goed gemaakt kan worden, moet het er weer af. Lekt het bij sneeuw of dooi, lees dan <a href="/kennisbank/dak-lekt-bij-sneeuw-of-vorst/">dak lekt bij sneeuw of vorst</a>.`,
      ] },
      { kop: `Voor de winter laten nakijken`, tekst: [
        `Wil je het voor zijn, laat dan in de herfst je goten leegmaken en kijken of de nok en het lood rond de schoorsteen nog goed vastzitten. Wat je per seizoen nakijkt, staat in <a href="/kennisbank/dakonderhoud-per-seizoen/">dakonderhoud per seizoen</a>. Wil je een rapport met foto's van je hele dak, dan kan dat met de <a href="/dak-apk/">Dak-APK</a> voor ${apkPrijs}.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Een paar losse of kapotte pannen vervangen kost ${inclBtw("dakpan")}. Een lek opsporen en dichtmaken kost ${inclBtw("daklekkage")}. Moet ik eerst tijdelijk afdekken en later terugkomen voor de nette reparatie, dan hoor je dat vooraf, met de prijs erbij. Richtprijzen staan op de <a href="/prijzen/">prijzenpagina</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: spoed dakreparatie`, href: `/diensten/dakreparatie/` },
    faq: [
      { v: `Kan een dakdekker in de winter werken?`, a: `Ja, het meeste werk kan gewoon. Pannen vervangen, lood vastzetten en goten leegmaken kan ook als het koud is. Alleen werk met dakmortel, lijm of kit wacht beter op een dag zonder vorst en zonder regen. Bij ijzel, sneeuw op de pannen of storm wacht ik tot het veilig is.` },
      { v: `Kan een nokvorst bij vorst vastgezet worden?`, a: `Aansmeren met dakmortel liever niet, want de mortel moet uitharden zonder vorst. Ligt er nu een vorst los, dan zorg ik eerst dat de nok dicht is en het niet binnen regent, en smeer ik hem aan zodra het een paar dagen niet vriest.` },
      { v: `Moet ik met een lek wachten tot het voorjaar?`, a: `Nee. Een lek wordt in de winter niet vanzelf kleiner, en water dat lang in het hout of de isolatie blijft zitten, droogt in de winter slecht. Laat het dichtmaken zodra het kan. Kan de nette reparatie pas op een droge dag, dan dek ik het eerst tijdelijk af.` },
      { v: `Is een reparatie in de winter minder goed?`, a: `Niet als het bij het goede weer gebeurt. Een pan of lood ligt in januari net zo goed als in juli. Waar het weer wel uitmaakt, zoals bij dakmortel of een plat dak, wacht ik op een geschikte dag, en zo lang blijft het tijdelijk dicht.` },
    ],
  },
  {
    slug: `welke-dakpan-heb-ik`,
    datum: `2026-11-06`,
    titel: `Welke dakpan heb ik?`,
    h1: `Welke dakpan heb ik? Zo herken je je pannen`,
    metaTitle: `Welke dakpan heb ik? Zo herken je hem | Spoed Dak Service`,
    metaDescription: `Gebakken of beton, oud-Hollands, sneldekker of Romaans? Zo zie je welke dakpannen er op je dak liggen, en hoe je aan een pan komt die past.`,
    intro: `Is er een pan kapot en wil je weten welke je nodig hebt? Dan helpt het om te weten wat er op je dak ligt. Kort gezegd let je op drie dingen: het materiaal (gebakken klei of beton), de vorm en de kleur. Op zolder zie je soms nog meer, want op de achterkant van een pan staat vaak een naam of nummer van de fabriek. Hieronder lees je hoe je het herkent en hoe je aan een pan komt die past.`,
    secties: [
      { kop: `Gebakken pan of betonpan?`, tekst: [
        `De meeste pannen zijn van gebakken klei of van beton. Een gebakken pan is vaak wat dunner en gladder, en aan de achterkant zie je dezelfde kleur klei als aan de voorkant. Een betonpan is dikker en zwaarder, voelt aan de achterkant ruw aan, een beetje als schuurpapier, en is daar vaak grijs. Bij een betonpan zit de kleur in een laag aan de bovenkant. Na veel jaren slijt die laag, en dan wordt de pan ruw en dof.`,
      ] },
      { kop: `De vorm: welke pan ligt er?`, tekst: [
        `Oud-Hollandse pan: de klassieke golvende pan met één grote golf, op veel oudere huizen en boerderijen.`,
        `Verbeterde Hollandse pan: lijkt op de oud-Hollandse, maar heeft aan de zijkant en de bovenkant sluitingen, zodat de pannen beter in elkaar grijpen. Die zie je op veel huizen, van oud tot vrij nieuw.`,
        `Sneldekker: een grotere, vrij vlakke pan met een golf aan de zijkant. Er gaan er minder van op een vierkante meter, en je ziet hem veel op huizen die na de oorlog zijn gebouwd.`,
        `Romaanse pan: een pan met een vlak stuk en een ronde rol, waardoor het dak er een beetje zuidelijk uitziet.`,
        `Tuile du Nord: een vlakke pan met een paar ribbels in de lengte.`,
        `Vlakke pan: een strakke, platte pan, vaak op nieuwere huizen.`,
        `Weet je niet hoe een deel van je dak heet, zoals de nok of de kil, kijk dan bij <a href="/kennisbank/daktermen-uitgelegd/">daktermen uitgelegd</a>.`,
      ] },
      { kop: `De kleur en de afwerking`, tekst: [
        `Rode en oranje pannen zijn vaak gewone gebakken pannen. Blauwgrijze of donkergrijze gebakken pannen heten gesmoord: ze zijn zo gebakken dat ze die kleur krijgen. Glanzende pannen hebben een glazuur, en een gebakken pan met een matte kleurlaag heet geëngobeerd. Een nieuwe pan naast een pan die al jaren in de zon ligt, ziet er bijna altijd iets anders uit, ook als het hetzelfde type is.`,
      ] },
      { kop: `Kijk op zolder naar de achterkant`, tekst: [
        `Kun je op zolder bij de pannen, omdat er geen beschot of isolatie onder zit, kijk dan naar de achterkant. Daar staat vaak een naam, een stempel of een nummer van de fabriek, soms met een jaartal. Maak daar een foto van. Zit er wel isolatie of beschot onder, haal dat dan niet zelf weg.`,
        `Liggen er in de schuur of op zolder nog losse pannen die na de bouw zijn overgebleven? Bewaar die. Dat is vaak precies de pan die je later nodig hebt.`,
      ] },
      { kop: `Wordt jouw pan niet meer gemaakt?`, tekst: [
        `Bij oudere daken komt dat vaak voor. Soms is er een pan van een andere fabriek met dezelfde maat en vorm. Soms is er nog een gebruikte pan van hetzelfde type te krijgen. En soms kan ik een pan van een plek die je vanaf de straat niet ziet, zoals de achterkant, verplaatsen naar de voorkant, en op die verborgen plek een pan leggen die er net iets anders uitziet. Ik kijk wat bij jouw dak kan.`,
      ] },
      { kop: `Waarom de juiste pan belangrijk is`, tekst: [
        `Een pan die net niet past, sluit niet goed aan op de pannen eromheen. Dan kan de regen er bij harde wind onderdoor waaien, en dat merk je pas als het binnen nat wordt. Lees ook <a href="/kennisbank/dak-lekt-bij-harde-wind/">dak lekt bij harde wind</a>. Is er een pan gebroken of verschoven, kijk dan bij <a href="/kennisbank/dakpan-kapot-of-verschoven/">dakpan kapot of verschoven</a>. Nemen je pannen water op, lees dan <a href="/kennisbank/poreuze-dakpannen/">poreuze dakpannen</a>.`,
      ] },
      { kop: `Stuur een foto`, tekst: [
        `Twijfel je welke pan je hebt, maak dan vanaf de straat een foto van je dak met de zoom van je telefoon, en als het kan een foto van de achterkant van een pan op zolder. Stuur ze via WhatsApp, dan zeg ik wat er ligt en of er een passende pan besteld moet worden. Ga niet zelf het dak op.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Een paar losse of kapotte pannen vervangen kost ${inclBtw("dakpan")}. Moet er eerst een pan besteld worden, dan hoor je dat vooraf, met de prijs erbij. Richtprijzen staan op de <a href="/prijzen/">prijzenpagina</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: dakpannen vervangen`, href: `/diensten/dakpannen-vervangen/` },
    faq: [
      { v: `Hoe weet ik of mijn dakpan van beton of van klei is?`, a: `Kijk naar de achterkant. Een betonpan is daar grijs en ruw, een gebakken pan heeft daar meestal dezelfde kleur klei als aan de voorkant. Een betonpan is ook dikker en zwaarder.` },
      { v: `Kan een kapotte betonpan vervangen worden door een gebakken pan?`, a: `Meestal niet zomaar. Ze verschillen vaak in maat, vorm en dikte, en dan sluit de nieuwe pan niet goed aan op de pannen eromheen. Er moet een pan in die past bij wat er al ligt.` },
      { v: `Waarom heeft een nieuwe pan een andere kleur dan de rest?`, a: `Omdat je oude pannen jaren in de zon, de regen en de wind hebben gelegen. Ook als het hetzelfde type is, is een nieuwe pan vaak wat feller. Na een paar jaar valt het verschil meestal minder op.` },
      { v: `Kun je aan een foto zien welke pan ik heb?`, a: `Vaak wel. Met een foto van je dak vanaf de straat en, als het kan, een foto van de achterkant van een pan op zolder, zie ik meestal welk soort pan het is. Soms moet ik er op het dak even naar kijken.` },
    ],
  },
  {
    slug: `storm-op-komst-dak`,
    datum: `2026-11-07`,
    titel: `Storm op komst?`,
    h1: `Storm op komst: zo maak je je dak en je huis stormklaar`,
    metaTitle: `Storm op komst? Je dak stormklaar maken | Spoed Dak Service`,
    metaDescription: `Wordt er een storm voorspeld? Zo kijk je vooraf vanaf de straat naar je dak, zet je losse spullen vast en weet je wat je doet als er toch iets losraakt.`,
    intro: `Zegt het weerbericht dat er een storm aankomt, of geeft het KNMI code geel of oranje voor wind? Dan heb je meestal nog een dag of twee. In die tijd kun je veel doen om schade te voorkomen, zonder zelf het dak op te gaan. Hieronder lees je waar je vooraf naar kijkt, wat je in en om het huis vastzet en wat je doet als er tijdens de storm toch iets losraakt.`,
    secties: [
      { kop: `Kijk vooraf vanaf de straat naar je dak`, tekst: [
        `Loop op een droge dag een rondje om je huis en kijk vanaf de overkant van de straat en uit de tuin naar je dak, met de zoom van je telefoon. Let op een pan die scheef ligt of mist, een nokvorst die niet meer recht ligt, brokjes specie in de goot of op de stoep, lood bij de schoorsteen of het dakraam dat omhoog staat, en de plank langs de zijkant van het dak, de windveer, als die los lijkt te zitten.`,
        `Zie je zoiets, maak er dan een foto van en stuur die via WhatsApp. Een losse pan of nokvorst vastzetten is meestal een kleine klus, en hoe eerder ik het weet, hoe groter de kans dat het voor de storm nog kan. Hoe dat gaat, lees je in <a href="/kennisbank/dakpannen-vastzetten-tegen-storm/">dakpannen vastzetten tegen storm</a> en <a href="/kennisbank/nokvorsten-los/">losse nokvorsten</a>.`,
      ] },
      { kop: `Maak foto's van je dak voordat de storm komt`, tekst: [
        `Maak vooraf een paar foto's van je dak, je goten en je schoorsteen, van de voorkant en de achterkant. Gaat er tijdens de storm iets kapot, dan kun je je verzekeraar laten zien hoe je dak er vlak voor de storm bij lag. Je telefoon bewaart de datum bij de foto. Meer over de verzekering lees je in <a href="/kennisbank/daklekkage-verzekering/">daklekkage en je verzekering</a>.`,
      ] },
      { kop: `Goot leeg voor de regen`, tekst: [
        `Een storm komt vaak met veel regen. Zit je goot vol blad, dan loopt hij over en komt het water langs de gevel naar beneden, of bij een bakgoot naar binnen. Kijk bij de eerste bui of het water over de rand komt. Laat hem leegmaken als hij vol zit, maar ga er zelf niet op een ladder voor staan als het al waait. Zie <a href="/kennisbank/dakgoot-loopt-over/">dakgoot loopt over</a>.`,
      ] },
      { kop: `Antenne, schotel en takken`, tekst: [
        `Staat er een oude antenne of schotel op je dak, kijk dan of de mast nog recht staat en of de kabel niet los over de pannen hangt. Een mast vangt veel wind en kan bij een storm aan de pannen of het lood trekken. Zie <a href="/kennisbank/lekkage-bij-schotel-of-antenne/">lekkage bij een schotel of antenne</a>. Hangen er takken boven of vlak naast je dak, laat die dan op tijd snoeien door een hovenier of boomverzorger. Wat je doet als er toch een tak op je dak valt, lees je in <a href="/kennisbank/tak-of-boom-op-dak/">tak of boom op je dak</a>.`,
      ] },
      { kop: `In en om het huis`, tekst: [
        `Zet tuinmeubels, een trampoline, losse plantenbakken en de kliko vast of zet ze binnen. Zulke spullen waaien bij een storm zo tegen een raam, een overkapping of het dak van je schuur. Doe zonneschermen in, sluit dakramen en lichtkoepels en kijk of de deuren van je schuur en garage goed dicht zitten. Leg alvast een emmer, een paar handdoeken en een zaklamp klaar, en zoek op welke groep in de meterkast bij welke kamer hoort.`,
      ] },
      { kop: `Tijdens de storm`, tekst: [
        `Blijf binnen en ga niet naar buiten om naar je dak te kijken. Loop niet langs de gevel of onder de dakrand, want een pan of nokvorst die eraf waait, valt zomaar naar beneden. Ga niet het dak of een ladder op. Hoor je getik of geklapper, schrijf dan op waar in huis je het hoort, dan weet ik later waar ik moet kijken. Zie ook <a href="/kennisbank/dakpannen-klapperen-bij-wind/">dakpannen klapperen bij wind</a>.`,
      ] },
      { kop: `Waait er toch iets los?`, tekst: [
        `Druppelt het binnen, zet dan een emmer onder de druppel en leg er een handdoek onder. Zit de natte plek bij een lamp of stopcontact, zet dan in de meterkast de groep van die kamer uit. Maak foto's van de natte plek en, als het veilig kan, van je dak vanaf de straat, en stuur die via WhatsApp of bel me. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>. Wat je na de storm nakijkt, lees je in <a href="/kennisbank/stormschade-eerste-hulp/">stormschade: eerste hulp</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Een losse pan of nokvorst weer vastzetten, of een paar pannen vervangen, kost ${inclBtw("dakpan")}. Is er na de storm meer kapot, dan hoor je vooraf wat het kost, voordat ik begin. Richtprijzen staan op de <a href="/prijzen/">prijzenpagina</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: stormschade aan je dak`, href: `/diensten/stormschade/` },
    faq: [
      { v: `Moet ik mijn dak laten nakijken als er een storm aankomt?`, a: `Niet als alles er vanaf de straat goed uitziet en je dak de vorige stormen goed heeft doorstaan. Zie je een pan die scheef ligt, specie in de goot of lood dat omhoog staat, stuur me dan zo vroeg mogelijk een foto. Dan zeg ik eerlijk of het voor de storm nog moet, of dat het kan wachten.` },
      { v: `Kan ik zelf een losse pan terugleggen voordat de storm komt?`, a: `Liever niet. Een pan moet precies in de pannen ernaast en erboven haken, en op een schuin dak sta je zo verkeerd. Ligt hij net niet goed, dan pakt de wind hem alsnog. Maak een foto vanaf de straat en stuur die via WhatsApp.` },
      { v: `Wat doe ik als er tijdens de storm een pan van mijn dak waait?`, a: `Blijf binnen en ga niet onder de dakrand staan. Kijk binnen of het ergens nat wordt, en zet een emmer neer als het druppelt. Maak, als het veilig kan, een foto van je dak vanaf de overkant van de straat, en bel of app me. Raap de stukken pas op als de wind is gaan liggen.` },
      { v: `Betaalt mijn verzekering stormschade aan mijn dak?`, a: `Dat hangt af van je polis en van wat er kapot is. Waait er bij een storm een pan of nokvorst van een dak dat goed onderhouden was, dan wordt de schade vaak vergoed. Lag de pan al los of was het lood al op, dan kan je verzekeraar dat als achterstallig onderhoud zien. Foto's van je dak van vlak voor de storm helpen dan. Kijk in je polisvoorwaarden of bel je verzekeraar.` },
    ],
  },
  {
    slug: `lekkage-warmtepomp-of-airco`,
    datum: `2026-11-07`,
    titel: `Lekt het sinds de warmtepomp of airco?`,
    h1: `Lekkage sinds de warmtepomp of airco er is: bij de leidingen, de poten of het condenswater`,
    metaTitle: `Lekt het sinds de warmtepomp of airco? | Spoed Dak Service`,
    metaDescription: `Lekt je dak of aanbouw sinds er een warmtepomp of airco is geplaatst? Vaak zit het bij de leidingen door het dak, de poten op de dakbedekking of het condenswater.`,
    intro: `Steeds meer huizen krijgen een warmtepomp of airco. De buitenunit staat vaak op het platte dak van een aanbouw, garage of berging, en de leidingen gaan door het dak of de muur naar binnen. Lekt het sinds die tijd, dan ligt het meestal niet aan het apparaat zelf, maar aan wat er bij het plaatsen met het dak is gebeurd. Hieronder lees je waar het meestal zit, wat je zelf kunt zien en wie je belt.`,
    secties: [
      { kop: `Lekt het nu? Eerst dit`, tekst: [
        `Zet een emmer onder de druppel en haal spullen weg die nat kunnen worden. Zit de natte plek bij een lamp of stopcontact, zet dan in de meterkast de groep van die kamer uit. Ga niet zelf het dak op. Maak een foto van de natte plek en, als het kan vanuit een raam boven, van de unit en het dak eromheen. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Waar het meestal zit`, tekst: [
        `Waar de leidingen door het dak gaan. De leidingen, de kabel en de afvoer van het condenswater moeten ergens naar binnen. Is daar een gat geboord en alleen met kit of schuim dichtgemaakt, dan houdt dat vaak maar kort. Zon en vorst laten de kit los, en dan loopt het regenwater langs de leidingen naar binnen. Een nette doorvoer heeft een kraag die in de dakbedekking is opgenomen.`,
        `Onder de poten of het frame. Staat de unit met de poten direct op de dakbedekking, dan drukken die er bij elke trilling een beetje in. Na een tijd slijt er een gat, of scheurt de bedekking bij de rand van een poot.`,
        `Door werk op het dak. Bij het plaatsen lopen er mensen met gereedschap over het dak. Een steentje onder een schoen, een gevallen boor of een scherpe hoek van een frame kan een gaatje maken dat je pas bij de eerste flinke bui merkt.`,
        `Bij het condenswater. Een warmtepomp of airco maakt water, en een warmtepomp ontdooit in de winter af en toe, dan komt er in korte tijd flink wat water uit. Loopt dat niet naar de afvoer, dan blijft het op het dak staan, en bij vorst kan het in de afvoer bevriezen. Een plas die steeds terugkomt, vindt na een tijd een zwakke naad. Lees ook <a href="/kennisbank/water-blijft-staan-op-plat-dak/">water blijft staan op je platte dak</a>.`,
        `Langs de muur. Gaan de leidingen eerst door de gevel en dan over het platte dak, dan kan het water ook langs de leidingen de muur in lopen, vlak boven de aanbouw. Binnen zie je dat als een natte plek langs de muur. Zie <a href="/kennisbank/lekkage-bij-aanbouw/">lekkage bij de aanbouw</a>.`,
      ] },
      { kop: `Gaan de leidingen door een pannendak?`, tekst: [
        `Dan is de leiding soms door een gewone pan geboord of onder een pan door gelegd. Die pan ligt dan niet meer goed in de sluiting, en bij een bui loopt het water langs de leiding naar binnen. Hoe dat zit, lees je in <a href="/kennisbank/lekkage-bij-dakdoorvoer/">lekkage bij een ontluchtingspijp of dakdoorvoer</a>.`,
      ] },
      { kop: `Of is het condens binnen?`, tekst: [
        `De leidingen van een airco worden koud als hij koelt. Lopen ze binnen door een warme, vochtige ruimte, dan kunnen er druppels aan de buitenkant van de leiding komen. Dat lijkt op een lek, maar het komt niet van het dak. Druppelt het ook op droge dagen, en vooral als het apparaat draait, dan is dat werk voor je installateur. Meer over het verschil lees je in <a href="/kennisbank/condens-of-lekkage-op-zolder/">condens of lekkage op zolder</a>.`,
      ] },
      { kop: `Wie bel je?`, tekst: [
        `Is de warmtepomp of airco pas geplaatst, meld het lek dan eerst bij het bedrijf dat hem heeft geplaatst. Lekkage door het plaatsen hoort dat bedrijf in de regel zelf op te lossen. Het apparaat, de leidingen en de afvoer van het condenswater zijn werk voor de installateur. Het dak eromheen is werk voor mij: een doorvoer netjes dichtmaken, een gat of scheur in de dakbedekking herstellen, of een plek repareren waar de poten de bedekking hebben beschadigd. Moet de unit daarvoor even opzij, dan is het handig als de installateur erbij is.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ik kijk eerst binnen waar het nat is, en daarna op het dak naar de doorvoer, de plek onder de poten en de naden en de afvoer eromheen. Een doorvoer die alleen met kit is dichtgemaakt, maak ik opnieuw dicht met een kraag of manchet die in de dakbedekking wordt opgenomen. Een beschadigde plek in de bedekking herstel ik. Alleen een rand kit erom vind ik geen goede oplossing, want die laat na een paar jaar weer los. Zie ook <a href="/diensten/platte-daken/">platte daken</a> en <a href="/diensten/dakdoorvoer/">dakdoorvoer</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Een gerichte reparatie van een lek in een klein plat dak kost ${platPrijs}. Moet er meer gebeuren, bijvoorbeeld omdat het water al een tijd in de isolatie of het hout is getrokken, dan hoor je vooraf de vaste prijs, voordat ik begin. Richtprijzen staan op de <a href="/prijzen/">prijzenpagina</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: platte daken`, href: `/diensten/platte-daken/` },
    faq: [
      { v: `Mijn warmtepomp is net geplaatst en nu lekt het. Wie moet het oplossen?`, a: `Meld het eerst bij het bedrijf dat de warmtepomp heeft geplaatst. Lekkage door het plaatsen hoort dat bedrijf in de regel zelf op te lossen. Maak foto's van de natte plek en van de unit op het dak, en schrijf op wanneer het lekte. Komt het bedrijf niet, of staat de unit er al langer, dan kijk ik waar het water binnenkomt.` },
      { v: `Kan het condenswater van de warmtepomp mijn dak beschadigen?`, a: `Niet als het goed wegloopt. Blijft het op het dak staan of loopt het steeds over dezelfde naad, dan slijt die plek sneller. En bevriest het in de winter in de afvoer, dan kan het regenwater daarna niet weg. Kijk na een koude nacht of er ijs of een plas bij de unit ligt, en stuur me een foto als dat steeds terugkomt.` },
      { v: `Is lekkage bij de warmtepomp spoed?`, a: `Druppelt het binnen bij een lamp, een stopcontact of op spullen die niet nat mogen worden, dan wel: zet de stroom van die groep uit en bel of app me met een foto. Is het een vochtige plek die na de bui weer opdroogt, dan kan het vaak een paar dagen wachten. Laat het niet de hele winter zitten.` },
      { v: `Moet de warmtepomp eraf voor de reparatie?`, a: `Meestal niet. Zit het lek bij de doorvoer of naast de unit, dan kan ik daar vaak gewoon bij. Zit het precies onder de unit, dan moet hij soms even opzij. Dat doe ik niet zonder de installateur, want aan de leidingen en de aansluiting zit ik niet.` },
    ],
  },
  {
    slug: `plat-dak-onderhouden`,
    datum: `2026-11-07`,
    titel: `Plat dak onderhouden?`,
    h1: `Plat dak onderhouden: wat je elk jaar nakijkt, zodat het droog blijft`,
    metaTitle: `Onderhoud plat dak: dit kijk je na | Spoed Dak Service`,
    metaDescription: `Een plat dak gaat langer mee als de afvoer vrij blijft en je op tijd ziet dat een naad, de rand of de opstand loslaat. Zo kijk je het zelf na, en dit laat je doen.`,
    intro: `Een plat dak vraagt weinig onderhoud, maar het vraagt wel iets. Het meeste gaat mis op een paar vaste plekken: de afvoer, de naden, de rand en de plek waar het dak tegen de muur omhoog loopt. Kijk je daar een of twee keer per jaar naar, dan zie je een probleem meestal voordat het binnen lekt. Hieronder lees je wanneer je kijkt, waar je op let en wat je beter laat doen.`,
    secties: [
      { kop: `Wanneer je kijkt`, tekst: [
        `Een goed moment is laat in de herfst, als het meeste blad van de bomen is, en nog eens in het voorjaar. Kijk ook na een storm of een flinke hagelbui. Het makkelijkst kijk je vanuit een raam boven. Kun je het dak zo niet goed zien, ga er dan niet zelf op staan: een nat plat dak is glad, en niet elk dak houdt je gewicht.`,
      ] },
      { kop: `De afvoer vrij`, tekst: [
        `Op een plat dak moet het water naar een afvoer, meestal een uitloop door de rand naar een regenpijp. Ligt daar blad, mos of grind voor, dan blijft het water staan. Staat er na een paar droge dagen nog een plas, dan loopt het niet goed weg. Lees ook <a href="/kennisbank/water-blijft-staan-op-plat-dak/">water blijft staan op je platte dak</a>. Zit er een rooster of korf op de afvoer, kijk dan of die er nog op zit en niet vol zit.`,
      ] },
      { kop: `Blad, takken en mos`, tekst: [
        `Blad en takjes die op het dak blijven liggen, houden vocht vast en schuiven bij een bui naar de afvoer. Mos op een plat dak laat vooral zien dat het daar lang nat blijft. Kijk dan of het water op die plek wel weg kan. Veeg niet met een harde bezem of een schep over de bedekking en gebruik geen hogedrukspuit, want daarmee maak je hem kapot.`,
      ] },
      { kop: `Naden, rand en opstand`, tekst: [
        `Kijk naar de naden waar twee banen over elkaar liggen. Staat er een randje omhoog of zie je een kier, dan kan daar water onder. Kijk ook naar de rand van het dak, onder de daktrim, en naar de plek waar het dak tegen de muur omhoog loopt: de opstand. Laat de bedekking daar los, dan loopt het water erachter. Zie <a href="/kennisbank/daktrim-lekt/">plat dak lekt langs de rand</a> en <a href="/kennisbank/lekkage-bij-aanbouw/">lekkage bij de aanbouw</a>.`,
      ] },
      { kop: `Lichtkoepel en pijpen`, tekst: [
        `Kijk rond een lichtkoepel en rond een pijp die door het dak gaat. Zit de aansluiting nog strak, of is er alleen kit gebruikt die loslaat of scheurt? Zie <a href="/kennisbank/lichtkoepel-lekt/">lichtkoepel lekt</a>.`,
      ] },
      { kop: `Bobbels, scheurtjes en grind`, tekst: [
        `Een bobbel is vaak lucht onder de bedekking en hoeft niet erg te zijn, zolang er geen scheurtje in zit. Kleine scheurtjes of een bedekking die er droog en gebarsten uitziet, laten wel zien dat hij ouder wordt. Ligt er grind op je dak, laat dat dan liggen, want het beschermt de bedekking. Kijk alleen of het niet in de afvoer spoelt.`,
      ] },
      { kop: `Wat je beter niet zelf doet`, tekst: [
        `Smeer geen kit of bitumen uit de bouwmarkt op een plek die je niet vertrouwt. Dat hecht slecht op een natte of vuile ondergrond, en voordat het goed gemaakt kan worden, moet het er weer af. Loop niet met steentjes onder je schoenen over het dak, en zet er niets zwaars op zonder te weten of het dak dat kan hebben.`,
      ] },
      { kop: `Laten nakijken`, tekst: [
        `Twijfel je, maak dan een paar foto's vanuit een raam boven en stuur die via WhatsApp. Dan zeg ik eerlijk of er iets moet gebeuren of dat het nog goed is. Zie ik een losse naad, een losse opstand of een lek bij de afvoer, dan maak ik alleen die plek dicht. Is de bedekking op veel plekken op, dan hoor je dat ook. Meer daarover lees je in <a href="/kennisbank/plat-dak-vervangen-of-repareren/">plat dak repareren of vervangen</a> en bij <a href="/diensten/platte-daken/">platte daken</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Een gerichte reparatie van een lek in een klein plat dak kost ${platPrijs}. Moet er meer gebeuren, dan kom ik eerst kijken en hoor je vooraf de vaste prijs. Richtprijzen staan op de <a href="/prijzen/">prijzenpagina</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: platte daken`, href: `/diensten/platte-daken/` },
    faq: [
      { v: `Wanneer kijk ik mijn platte dak het beste na?`, a: `Een of twee keer per jaar: laat in de herfst, als het blad gevallen is, en in het voorjaar. Kijk ook na een storm. Staan er veel bomen in de buurt, dan blijft er meer blad liggen en kijk je vaker naar de afvoer.` },
      { v: `Mag ik zelf op mijn platte dak lopen?`, a: `Liever niet als het niet nodig is. Een nat of bemost dak is glad, en niet elk plat dak is gemaakt om op te lopen, zeker niet het dak van een berging of garage met dunne platen eronder. Kijk liever vanuit een raam en stuur me een foto.` },
      { v: `Er groeit mos op mijn platte dak. Is dat erg?`, a: `Een beetje mos is meestal geen ramp, maar het laat zien dat het daar lang nat blijft. Kijk of het water op die plek naar de afvoer kan. Haal het niet weg met een harde bezem, een schep of een hogedrukspuit, want dan beschadig je de bedekking. Stuur me een foto als er een plas blijft staan of als de bedekking eronder er kapot uitziet.` },
    ],
  },
  {
    slug: `lekkage-bij-de-nok`,
    datum: `2026-11-07`,
    titel: `Nat bovenin je zolder, onder de nok?`,
    h1: `Dak lekt bij de nok: een natte plek bovenin je zolder, waar komt het vandaan?`,
    metaTitle: `Dak lekt bij de nok: nat op zolder? | Spoed Dak Service`,
    metaDescription: `Nat bovenin je zolder, vlak onder de nok? Vaak zit het in een losse nokvorst, een kapotte pan vlak onder de nok of een pijp door het dak. Soms is het condens.`,
    intro: `Zie je op zolder een natte plek helemaal bovenin, waar de twee dakvlakken samenkomen? Of druppelt het langs de balk die onder de nok loopt? Dan komt het water meestal van de nok zelf of van vlak eronder. Hieronder lees je waar het meestal zit, hoe je condens herkent en wat je doet tot het gemaakt is.`,
    secties: [
      { kop: `Lekt het nu? Eerst dit`, tekst: [
        `Zet een emmer onder de druppel en leg er een handdoek onder. Zit de natte plek boven een lamp of bij een stopcontact, zet dan in de meterkast de groep van die kamer uit. Ga niet zelf het dak op: de nok is het hoogste en steilste stuk van je dak. Maak een foto van de natte plek en, als het kan, van je dak vanaf de overkant van de straat. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Waar het water bij de nok binnenkomt`, tekst: [
        `<strong>Een losse nokvorst.</strong> Op oudere daken liggen de nokvorsten in specie. Die wordt na jaren bros en brokkelt af, en dan waait de regen onder de vorsten door naar binnen. Vanaf de straat zie je dan vaak een vorst die scheef ligt, of brokjes specie in de goot. Lees ook <a href="/kennisbank/nokvorsten-los/">losse nokvorsten</a>.`,
        `<strong>Een gescheurde strook onder een droge nok.</strong> Ligt je nok droog, zonder specie, dan zit er onder de vorsten een strook die de nok dichthoudt. Scheurt die of laat hij los, dan kan er bij harde wind regen onder de nok door waaien, ook als de vorsten zelf nog netjes liggen.`,
        `<strong>Een kapotte pan vlak onder de nok.</strong> De bovenste rij pannen schuift onder de nokvorsten. Is daar een pan gebroken of verschoven, dan loopt het water er op het hoogste punt onder, en zie je het binnen bovenin. Zo'n pan zie je van beneden bijna niet. Zie <a href="/kennisbank/dakpan-kapot-of-verschoven/">dakpan kapot of verschoven</a>.`,
        `<strong>Een pijp vlak bij de nok.</strong> Een ontluchtingspijp of afvoer komt vaak hoog door het dak naar buiten. Is de kraag eromheen gescheurd, dan loopt het water langs de pijp naar binnen, en dat lijkt dan op een lek bij de nok. Lees <a href="/kennisbank/lekkage-bij-dakdoorvoer/">lekkage bij een ontluchtingspijp of doorvoer</a>.`,
        `<strong>De schoorsteen op de nok.</strong> Staat de schoorsteen op of vlak naast de nok, dan kan het water ook langs het lood rond de schoorsteen binnenkomen. Lees <a href="/kennisbank/lekkage-bij-schoorsteen/">lekkage bij de schoorsteen</a>.`,
      ] },
      { kop: `Of is het condens?`, tekst: [
        `Warme, vochtige lucht uit je huis stijgt op en komt bovenin de zolder terecht. Is het daar koud, dan slaat dat vocht neer tegen het hout of de folie onder de nok. Dan zie je druppels of een natte plek bovenin, vooral na een koude nacht, ook als het niet heeft geregend. Wordt het alleen nat na een bui of bij harde wind, dan is het eerder een lek. Hoe je het verschil ziet, lees je in <a href="/kennisbank/condens-of-lekkage-op-zolder/">condens of lekkage op zolder</a>.`,
      ] },
      { kop: `Zo kijk je zelf, zonder het dak op te gaan`, tekst: [
        `Kijk vanaf de overkant van de straat naar de nok, het liefst met de zoom van je telefoon. Ligt er een vorst scheef, zit er een kier tussen twee vorsten, of ligt er specie in de goot of op de stoep? Kijk ook vanuit de tuin naar de achterkant. Op zolder kun je met een zaklamp kijken waar het hout donker of nat is. Volg zo'n streep naar boven, want het water loopt vaak een stuk over de balk voordat het druppelt.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ik kijk eerst op zolder waar het hout nat is, en daarna buiten naar de nok, de bovenste rij pannen en wat er vlak onder de nok door het dak steekt. Een losse vorst zet ik weer vast, een kapotte pan vervang ik door een die past, en is de strook onder een droge nok gescheurd, dan vervang ik die. Is de specie onder de hele nok op, dan zeg ik eerlijk dat het slimmer is om de hele nok in één keer opnieuw te doen. Ligt de nok open, dan maak ik hem eerst dicht. Zie ook <a href="/diensten/nokvorsten-vervangen/">nokvorsten repareren of vervangen</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Een paar losse pannen vervangen of een nokvorst weer vastzetten kost ${inclBtw("dakpan")}. De nokvorsten opnieuw aansmeren met dakmortel kost ${inclBtw("nok_repareren")}. Moeten de vorsten vervangen worden, stuur dan een foto, dan hoor je wat het kost. Je hoort de prijs voordat ik begin. Richtprijzen staan op de <a href="/prijzen/">prijzenpagina</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: nokvorsten repareren of vervangen`, href: `/diensten/nokvorsten-vervangen/` },
    faq: [
      { v: `Is een lek bij de nok spoed?`, a: `Druppelt het binnen, of zie je vanaf de straat een open plek op de nok of een vorst die er bijna af ligt, dan wel: bel of app me met een foto. Zeker als er een storm aankomt, want dan kan een losse vorst eraf waaien. Is het een oude, droge kring bovenin die niet groter wordt, dan kan het vaak een paar dagen wachten.` },
      { v: `Wat kan ik op zolder doen tot het gemaakt is?`, a: `Zet een bak of emmer onder de druppel en leg plastic of een handdoek op de vloer eronder. Duw geen isolatie of doeken tussen de pannen en het hout, want dan blijft het water juist hangen. Ga niet zelf de nok op om iets af te dekken.` },
      { v: `Mijn nok is een paar jaar geleden nog opnieuw gelegd. Kan het daar dan toch lekken?`, a: `Dat kan. Bij een droge nok zit elke vorst vast met een klem of schroef, en schiet er één los, dan gaat die vorst bij harde wind schuiven. Ook de strook onder de vorsten kan bij een schoorsteen of de rand van het dak loslaten. Is het werk nog maar kort geleden gedaan, neem dan eerst contact op met wie het heeft gedaan. Anders kijk ik wat er los zit.` },
      { v: `Waarom is het alleen nat bij harde wind?`, a: `Bij gewone regen loopt het water netjes over de nok en de pannen naar beneden. Bij harde wind waait de regen schuin onder een losse vorst, een kier in de specie of een gescheurde strook onder de nok door. Let op bij welke windrichting het nat wordt, dan weet ik aan welke kant van de nok ik moet zoeken.` },
    ],
  },
  {
    slug: `lekkage-badkamer-plafond`,
    datum: `2026-11-08`,
    titel: `Nat plafond in de badkamer?`,
    h1: `Natte plek op het plafond van je badkamer: komt het van het dak, de afzuiging of is het condens?`,
    metaTitle: `Badkamerplafond nat: dak of condens? | Spoed Dak Service`,
    metaDescription: `Een natte plek of druppels op het plafond van je badkamer? Vaak is het condens of water uit de pijp van de afzuiging, soms het dak of een dakraam. Zo zie je het verschil.`,
    intro: `Zit je badkamer bovenin het huis, onder een schuin dak of een plat dak, dan kan een natte plek op het plafond van drie kanten komen: van het dak zelf, van de pijp van de afzuiging die door het dak naar buiten gaat, of van de damp van je eigen douche. Dat verschil zie je vaak al aan het moment waarop het nat wordt. Hieronder lees je waar je op let, wat je zelf kunt testen en wanneer je mij of juist een installateur belt.`,
    secties: [
      { kop: `Lekt het nu? Eerst dit`, tekst: [
        `Zet een emmer of bak onder de druppel en leg er een handdoek onder. Zit de natte plek bij een spotje, een lamp of de afzuiger in het plafond, zet dan in de meterkast de groep van de badkamer uit en gebruik de afzuiger niet. Lees ook <a href="/kennisbank/water-uit-lamp-plafond/">water uit een lamp in het plafond</a>. Ga niet zelf het dak op. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Na het douchen of na een bui?`, tekst: [
        `Let op wanneer het nat wordt. Wordt het plafond nat vlak na het douchen, ook op dagen dat het droog is, dan is het meestal condens. De warme, vochtige lucht slaat neer tegen het koudste stuk van het plafond, vaak in een hoek, boven de douche of tegen de buitenmuur. Je ziet dan vaak ook zwarte puntjes van schimmel. Wordt het nat na regen, ook als er die dag niemand heeft gedoucht, dan komt het water eerder van buiten.`,
      ] },
      { kop: `De pijp van de afzuiging`, tekst: [
        `In veel badkamers zit een afzuiger of een ventiel in het plafond, met een pijp die over de zolder naar het dak loopt en daar naar buiten gaat. Op het dak zit om die pijp een kraag op een speciale pan. Is die kraag gescheurd of uitgedroogd, of ligt de pan niet meer goed, dan loopt het regenwater langs de pijp naar binnen en zie je de natte plek rond het ventiel. Lees ook <a href="/kennisbank/lekkage-bij-dakdoorvoer/">lekkage bij een ontluchtingspijp of doorvoer</a>.`,
        `Druppelt het uit het ventiel ook als het droog is, vooral na het douchen of op koude dagen, dan is het vaak condens in de pijp zelf. De vochtige lucht koelt af in een koude pijp op zolder, en het water loopt terug naar het ventiel. Dat is geen daklek, en dat los je niet op het dak op. Daarvoor bel je een installateur, die kan kijken of de pijp goed loopt en geïsoleerd is.`,
      ] },
      { kop: `Een dakraam boven de douche`, tekst: [
        `Zit er een dakraam in je badkamer, dan slaat de damp ook op het glas neer en loopt het langs het kozijn naar beneden. Dat lijkt op een lek. Wordt het alleen nat na het douchen, dan is het condens. Wordt het nat na een bui, ook als het raam dicht zat, dan kan het in de aansluiting van het raam op het dak zitten. Zie <a href="/kennisbank/dakraam-lekt/">dakraam lekt</a>.`,
      ] },
      { kop: `Het dak boven de badkamer`, tekst: [
        `Ligt je badkamer onder een schuin pannendak, dan kan het water binnenkomen bij een pan die is gaan schuiven, bij het lood rond een schoorsteen of bij een pijp door het dak, en daarna een stuk over het hout lopen voordat het op het plafond uitkomt. Ligt hij onder een plat dak, bijvoorbeeld in een aanbouw, dan zit het vaker bij een naad, de rand of de afvoer. Lees ook <a href="/kennisbank/vochtplek-plafond/">vochtplek in het plafond</a> en <a href="/kennisbank/lekkage-bij-aanbouw/">lekkage bij de aanbouw</a>.`,
      ] },
      { kop: `Of een leiding?`, tekst: [
        `Druppelt het ook na een paar droge dagen nog, terwijl er niet gedoucht is, dan kan het van een leiding komen, bijvoorbeeld van de cv-ketel of een waterleiding op zolder. Dan is een loodgieter de juiste persoon. Twijfel je, lees dan <a href="/kennisbank/lekkage-dakdekker-of-loodgieter/">dakdekker of loodgieter</a>.`,
      ] },
      { kop: `Zo test je het zelf`, tekst: [
        `Zet met potlood een streepje langs de rand van de natte plek. Douche een paar dagen met het raam open of de afzuiger aan, en kijk of de plek groter wordt. Kijk ook na de eerstvolgende flinke bui, liefst als er die dag nog niet gedoucht is. Wordt hij alleen na een bui groter, dan is het waarschijnlijk het dak of de kraag om de pijp. Maak elke keer een foto, dan zie je het verschil en kan ik meekijken.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ik kijk op zolder waar het water langs het hout of de pijp loopt, en daarna buiten naar de kraag rond de pijp, de pannen en het lood boven de badkamer. Een gescheurde kraag of een doorvoerpan die niet goed ligt, vervang ik, en een verschoven pan leg ik terug. Is het condens of zit het in de pijp of een leiding, dan zeg ik dat eerlijk, en dan hoor je wie je beter kunt bellen. Zie ook <a href="/diensten/daklekkage/">daklekkage opsporen en repareren</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Een lek opsporen en dichtmaken kost ${inclBtw("daklekkage")}. Gaat het om de kraag of de pan rond de pijp van de afzuiging, stuur dan een foto van die plek op het dak vanaf de straat, dan hoor je wat het kost. Je hoort de prijs voordat ik begin.`,
      ] },
    ],
    dienst: { label: `Bekijk: daklekkage opsporen en repareren`, href: `/diensten/daklekkage/` },
    faq: [
      { v: `Er zitten zwarte puntjes op mijn badkamerplafond. Is dat een lek?`, a: `Meestal niet. Zwarte puntjes zijn vaak schimmel, en die groeit waar vocht van het douchen steeds op dezelfde koude plek neerslaat. Ventileer tijdens en na het douchen, met het raam open of de afzuiger aan. Komt er na een bui ook een natte, bruine kring bij, dan kan er wel water van buiten bij komen. Stuur me dan een foto.` },
      { v: `Het druppelt uit het ventiel van de afzuiging. Moet het dak open?`, a: `Meestal niet. Druppelt het vooral na het douchen of op koude dagen, ook als het droog is, dan is het vaak condens in de pijp, en dan helpt een installateur je verder. Druppelt het alleen bij regen, dan kan de kraag rond de pijp op het dak lekken, en daar kijk ik naar. Stuur me een foto van het ventiel en van de pijp op het dak, als je die vanaf de straat kunt zien.` },
      { v: `Is een nat badkamerplafond spoed?`, a: `Druppelt het bij een lamp, een spotje of de afzuiger, of bolt het plafond op, dan wel: zet de groep van de badkamer uit en bel of app me met een foto. Is het een vochtige plek die na het douchen weer opdroogt, dan is het meestal condens en kan het wachten.` },
      { v: `Mijn badkamer zit in de aanbouw onder een plat dak. Waar lekt het dan meestal?`, a: `Vaak bij de rand van het dak, bij een naad, bij de afvoer of op de plek waar het platte dak tegen de muur van het huis omhoog loopt. Ook een lichtkoepel of de pijp van de afzuiging door het platte dak kan lekken. Kijk vanuit een raam boven of er na een bui water op het dak blijft staan, en stuur me daar een foto van, samen met een foto van de natte plek binnen.` },
    ],
  },
  {
    slug: `lekkage-bij-kachelpijp`,
    datum: `2026-11-08`,
    titel: `Lekt het bij de pijp van je houtkachel?`,
    h1: `Lekkage bij de pijp van je houtkachel of pelletkachel: waar het zit en wat je doet`,
    metaTitle: `Lekkage bij de kachelpijp door het dak | Spoed Dak Service`,
    metaDescription: `Druppelt het langs de pijp van je houtkachel? Vaak zit het in de kraag of de slab op het dak, soms is het condens of regen in de pijp zelf. Zo zie je het verschil.`,
    intro: `Heb je een houtkachel of pelletkachel met een eigen pijp door het dak, dan is dat een plek waar een dak kan gaan lekken. Je ziet het aan een natte plek of bruine kring op het plafond rond de pijp, of aan druppels langs de pijp naar beneden. Vaak zit het op het dak, in de aansluiting rond de pijp. Soms komt het water uit de pijp zelf. Hieronder lees je hoe je het verschil ziet, wat je zelf doet en wat ik eraan doe.`,
    secties: [
      { kop: `Lekt het nu? Eerst dit`, tekst: [
        `Zet een bak onder de druppel en haal spullen weg die nat kunnen worden. Raak de pijp niet aan als de kachel brandt of net uit is. Stook liever niet tot je weet waar het water vandaan komt. Ga niet zelf het dak op. Maak een foto van de natte plek en, als dat veilig kan, van de pijp op het dak vanaf de straat. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Hoe de pijp door het dak gaat`, tekst: [
        `Op een pannendak gaat de pijp van een kachel meestal door een slab van lood of aluminium, of door een speciale doorvoerpan. Rond de pijp zit een kraag die de kier tussen de pijp en de slab dichthoudt, en vaak zit er boven die kraag nog een stormkraag om de pijp, die het water over de kraag heen leidt. Op een plat dak zit er een opstaande manchet om de pijp, die in de dakbedekking is meegenomen.`,
      ] },
      { kop: `Waar het water binnenkomt`, tekst: [
        `<strong>Een gescheurde of losse kraag.</strong> Een kachelpijp wordt warm en weer koud, en de kraag eromheen werkt mee. Na een aantal jaren kan hij uitdrogen, scheuren of loskomen van de pijp. Dan loopt het regenwater langs de pijp naar binnen.`,
        `<strong>Een stormkraag die los zit of ontbreekt.</strong> Zakt de stormkraag naar beneden of zit hij scheef, dan loopt het water tussen de pijp en de kraag door.`,
        `<strong>Een slab of doorvoerpan die niet goed ligt.</strong> Is de slab bij het plaatsen niet goed onder de pannen erboven geschoven, of is de pan ernaast verschoven, dan loopt het water onder de slab door.`,
        `<strong>Een gat in een gewone pan, dichtgekit.</strong> Soms is er een gat in een gewone pan gemaakt en is de kier rond de pijp dichtgekit. Kit laat na een tijd los, en dan lekt het rond de pijp.`,
        `Lees ook <a href="/kennisbank/lekkage-bij-dakdoorvoer/">lekkage bij een ontluchtingspijp of doorvoer</a>.`,
      ] },
      { kop: `Of komt het uit de pijp zelf?`, tekst: [
        `Druppelt er bruin of zwart water onderaan de pijp of bij de kachel, dat naar rook ruikt, ook op dagen dat het droog is? Dan is het vaak condens in de pijp. Dat gebeurt sneller als het hout nat is of de pijp koud blijft. Regent het bovenin de pijp naar binnen omdat er geen goede kap op zit, dan wordt de binnenkant van de pijp nat, ook als de aansluiting op het dak dicht is. In beide gevallen is het geen daklek, en dan is je kachelinstallateur of schoorsteenveger de juiste persoon. Heb je een gemetselde schoorsteen, lees dan <a href="/kennisbank/schoorsteen-lekt-open-haard/">water in je open haard of kachel</a>.`,
      ] },
      { kop: `Zo kijk je zelf, zonder het dak op te gaan`, tekst: [
        `Kijk vanaf de straat of de tuin, met de zoom van je telefoon, naar de plek waar de pijp door het dak gaat. Zit de kraag strak om de pijp, staat de stormkraag er nog boven, en ligt de slab of de pan plat tussen de pannen eromheen? Kijk binnen of het nat wordt na een bui of juist als je stookt. Wordt het alleen nat bij regen, ook als de kachel al dagen uit is, dan zit het meestal op het dak.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ik doe het stuk door het dak: de slab of doorvoerpan, de kraag en de aansluiting op de pannen eromheen. Een uitgedroogde of gescheurde kraag vervang ik, een slab of pan die niet goed ligt leg ik opnieuw, en een gekit gat in een gewone pan vervang ik door een doorvoer die past bij je pannen. Aan de kachelpijp zelf, de stormkraag en de kap bovenop werkt je kachelinstallateur. Moet de pijp eruit om het dak goed dicht te maken, dan stemmen we af wie wat doet. Zie ook <a href="/diensten/dakdoorvoer/">dakdoorvoer plaatsen of herstellen</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Dat hangt af van wat er mis is. Een nieuwe kraag is een andere klus dan een nieuwe slab of doorvoerpan. Stuur een foto van de pijp op het dak vanaf de straat en van de natte plek binnen via WhatsApp, dan hoor je wat het kost. Je weet de prijs voordat ik begin.`,
      ] },
    ],
    dienst: { label: `Bekijk: dakdoorvoer plaatsen of herstellen`, href: `/diensten/dakdoorvoer/` },
    faq: [
      { v: `Mag ik blijven stoken zolang het lekt?`, a: `Liever niet tot je weet waar het water vandaan komt. Zit het in de pijp zelf, dan wil je dat je installateur er eerst naar kijkt. Zit het in de aansluiting op het dak, dan maak ik die dicht, en daarna kun je weer gewoon stoken. Zet tot die tijd een bak onder de druppel en stuur me een foto.` },
      { v: `Vervang je ook de pijp van mijn kachel?`, a: `Nee. De pijp, de stormkraag, de kap en de aansluiting op de kachel horen bij je kachelinstallateur. Ik doe het stuk door het dak, zodat het daar dicht is. Laat je een nieuwe kachel plaatsen, dan kunnen we afspreken dat ik de doorvoer in het dak maak en de installateur de pijp.` },
      { v: `Is het condens of een lek?`, a: `Wordt het alleen nat als je stookt, en is het water bruin of ruikt het naar rook, dan is het vaak condens in de pijp. Wordt het nat na een bui, ook als de kachel al dagen uit is, dan is het eerder een lek bij de aansluiting op het dak. Let een paar dagen op wanneer het nat wordt, en maak er foto's van.` },
      { v: `Mijn kachelpijp gaat door een plat dak. Kun je daar ook naar kijken?`, a: `Stuur een foto van de pijp op het dak en van de natte plek binnen, dan kijk ik mee. Op een plat dak zit het lek vaak in de manchet om de pijp of in de dakbedekking ernaast. Op een pannendak doe ik deze klus het vaakst.` },
    ],
  },
  {
    slug: `dakgoot-losgeraakt`,
    datum: `2026-11-08`,
    titel: `Dakgoot los of losgewaaid?`,
    h1: `Dakgoot losgeraakt of losgewaaid na een storm: wat doe je nu?`,
    metaTitle: `Dakgoot los of losgewaaid: wat nu? | Spoed Dak Service`,
    metaDescription: `Hangt je dakgoot na een storm los of staat hij schuin van de muur? Zo houd je het veilig, zo zie je wat er los zit en zo wordt het gemaakt.`,
    intro: `Na een storm zie je het soms vanaf de straat: de dakgoot hangt aan één kant lager, staat een stukje van de muur af of hangt half los boven de stoep. Dat is meer dan een schoonheidsfoutje. Bij de volgende bui loopt het water langs je muur in plaats van naar de regenpijp, en bij harde wind kan een los stuk verder losscheuren. Hieronder lees je wat je meteen doet, hoe je ziet wat er los zit en hoe het gemaakt wordt.`,
    secties: [
      { kop: `Hangt hij los boven de stoep? Eerst dit`, tekst: [
        `Blijf onder de goot weg en zorg dat niemand eronder loopt, fietst of parkeert. Zet er als het kan een kliko of een paar stoelen neer, zodat mensen eromheen lopen. Trek niet aan de goot, duw hem niet terug en zet geen ladder tegen de goot of de gevel, want een goot die half los hangt, kan dan helemaal loskomen. Maak vanaf een veilige plek een foto en bel of app me. Hangt er iets los boven de stoep, de oprit of je terras, dan is het spoed. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Zo hangt een dakgoot aan je huis`, tekst: [
        `Een dakgoot hangt in beugels. Bij de meeste huizen zitten die met schroeven vast aan een houten plank langs de onderkant van het dak, het boeiboord, of aan houten klossen die onder de dakrand uitsteken. Een kunststof goot klikt in zijn beugels, een zinken goot ligt erin. De goot hangt net onder de onderste rij pannen, met een klein beetje afschot naar de regenpijp. Een bakgoot is anders: die ligt in een houten bak bovenop de muur. Lees daarover <a href="/kennisbank/bakgoot-lekt/">bakgoot lekt</a>.`,
      ] },
      { kop: `Waarom een goot losraakt`, tekst: [
        `<strong>Wind die onder de goot slaat.</strong> Bij een storm trekt de wind niet alleen aan de pannen, maar ook aan de goot, vooral op de hoek van een huis en aan het eind van een rij. Zitten de beugels al wat losser, dan wipt de goot eruit of buigt een beugel weg.`,
        `<strong>Een volle goot.</strong> Een goot vol nat blad, zand en water is zwaar. Komt daar bij een flinke bui nog water bij, dan trekt dat gewicht de beugels langzaam scheef, tot de goot bij een windstoot loslaat. Lees ook <a href="/kennisbank/dakgoot-loopt-over/">dakgoot loopt over</a>.`,
        `<strong>Hout dat zacht is geworden.</strong> Zitten de beugels in een boeiboord of klossen waar al jaren water in trekt, dan houden de schroeven op een gegeven moment geen houvast meer. Dan zakt de goot eerst een stukje, en bij een storm laat hij los.`,
        `<strong>Een tak of een ladder.</strong> Een tak die op de goot valt, of een ladder die er hard tegenaan heeft gestaan, kan een beugel verbuigen of een kunststof goot laten scheuren.`,
        `<strong>IJs.</strong> Blijft er in de winter ijs in de goot staan, dan is hij veel zwaarder dan normaal. Lees daarover <a href="/kennisbank/ijspegels-aan-dakgoot/">ijspegels aan je dakgoot</a>.`,
      ] },
      { kop: `Losgeraakt of doorgezakt?`, tekst: [
        `Hangt de goot over een groot stuk een beetje lager in het midden, en blijft daar na een bui water staan, dan is hij vaak in de loop van de jaren doorgezakt en niet ineens losgeraakt. Dat lees je in <a href="/kennisbank/dakgoot-hangt-door/">dakgoot hangt door</a>. Hangt hij na een storm ineens scheef, staat hij van de muur af of steekt er een beugel omhoog, dan is hij losgeraakt.`,
      ] },
      { kop: `Zo kijk je zelf, vanaf de grond`, tekst: [
        `Ga aan de overkant van de straat of achter in de tuin staan en kijk langs de goot, met de zoom van je telefoon. Hangt hij op één plek lager? Zit er een kier tussen de goot en het hout erachter? Steekt er een beugel uit, of ligt er een stuk goot of een eindstuk in de tuin? Kijk ook naar de regenpijp: raakt de goot los, dan schiet de uitloop vaak uit de pijp. Maak een paar foto's, en als je het kunt zien ook een van het hout boven de goot.`,
      ] },
      { kop: `Wat je zelf beter niet doet`, tekst: [
        `Ga niet op een ladder staan om de goot terug te duwen of met tape of touw vast te binden. Een ladder tegen een losse goot heeft geen houvast, en je staat dan precies onder het stuk dat los zit. Zet hem ook niet zelf vast met een paar extra schroeven. Is het hout zacht, dan houdt dat niet, en de volgende keer komt er een groter stuk los.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Hangt de goot los boven de stoep, dan maak ik hem eerst veilig: ik zet hem tijdelijk vast of haal het losse stuk weg. Daarna kijk ik waarom hij los is gekomen. Zijn de beugels verbogen of afgebroken en is het hout nog stevig, dan zet ik nieuwe beugels en hang ik de goot weer op afschot naar de regenpijp. Is een stuk goot gescheurd of geknikt, dan vervang ik dat stuk. Zit het hout waar de beugels in zitten zacht, dan hoor je dat van me voordat ik verder ga, want dan moet eerst dat hout gemaakt worden. Zie ook <a href="/diensten/dakgoot-vervangen/">dakgoot repareren of vervangen</a>.`,
      ] },
      { kop: `Valt het onder je verzekering?`, tekst: [
        `Is een goede goot bij een storm losgewaaid, dan valt het herstel vaak onder je opstalverzekering. Was het hout al zacht of hing de goot al lang scheef, dan zien verzekeraars dat meestal als onderhoud. Dat verschilt per polis. Maak foto's voordat er iets wordt gemaakt. Ik maak foto's van wat ik aantref en van de reparatie, met een korte omschrijving, die je naar je verzekeraar kunt sturen. Lees ook <a href="/kennisbank/lekkende-dakgoot-verzekering/">lekkende dakgoot en je verzekering</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Dat hangt af van hoeveel er los zit, of er beugels of een stuk goot vervangen moeten worden en hoe hoog en bereikbaar de goot hangt. Stuur een foto van de goot vanaf de straat via WhatsApp, dan hoor je vooraf wat het kost.`,
      ] },
    ],
    dienst: { label: `Bekijk: dakgoot repareren of vervangen`, href: `/diensten/dakgoot-vervangen/` },
    faq: [
      { v: `Is een losgeraakte dakgoot spoed?`, a: `Hangt hij los boven de stoep, de oprit, je terras of het pad van de buren, dan wel: blijf eronder weg en bel of app me met een foto. Is hij alleen een stukje gezakt en loopt het water bij een bui over de rand, dan is het geen spoed, maar laat het niet de winter over zitten. Het water loopt dan langs je muur, en dat trekt op den duur naar binnen.` },
      { v: `Kan een losgeraakte goot gewoon terug in de beugels?`, a: `Soms wel. Is een kunststof goot uit zijn beugels gewipt en zijn de goot en de beugels nog heel, dan kan hij vaak terug, en waar het nodig is zet ik er een beugel bij. Is een beugel verbogen, een stuk goot geknikt of het hout erachter zacht, dan moet er meer gebeuren. Dat zie ik als ik ervoor sta, en je hoort vooraf wat het kost.` },
      { v: `De regenpijp is met de goot mee losgekomen. Is dat erg?`, a: `Dan loopt het water bij een bui naast de pijp langs de muur naar beneden. Laat het daarom snel maken. Vaak is de pijp alleen uit de uitloop van de goot geschoten of zit een beugel van de pijp los. Is de pijp daarbij gescheurd of geknikt, dan vervang ik dat stuk. Stuur een foto van de goot en de pijp via WhatsApp.` },
      { v: `Kan ik voorkomen dat mijn goot bij de volgende storm losraakt?`, a: `Voor een groot deel wel. Houd de goot leeg, zeker na de bladval, zodat hij niet zwaar wordt van nat blad en water. Kijk na een storm vanaf de straat of hij nog recht hangt. En laat een goot die op één plek zakt op tijd nakijken, want dat is vaak het eerste teken dat een beugel of het hout erachter het begeeft.` },
    ],
  },
  {
    slug: `wat-kost-nokvorsten-repareren`,
    datum: `2026-11-08`,
    titel: `Wat kost nokvorsten repareren?`,
    h1: `Wat kost het om nokvorsten te repareren of te vervangen?`,
    metaTitle: `Wat kost nokvorsten repareren? | Spoed Dak Service`,
    metaDescription: `Losse nokvorst of brokkelige specie op de nok? Een vorst vastzetten kost ${inclBtw("dakpan")}, de nok opnieuw aansmeren ${inclBtw("nok_repareren")}. Zo zit het met de prijs.`,
    intro: `Ligt er een nokvorst scheef, zitten er brokjes specie in je goot of is er na een storm een vorst van je dak gewaaid? Dan wil je weten wat het kost om dat te laten maken. Dat hangt vooral af van de vraag of het om één vorst gaat of om de hele nok. Hieronder lees je wat het bij mij kost, waar de prijs van afhangt en wanneer je beter eerst een foto stuurt.`,
    secties: [
      { kop: `Dit kost het bij mij`, tekst: [
        `Eén losse nokvorst weer vastzetten, of een paar losse pannen vervangen, kost ${inclBtw("dakpan")}.`,
        `De nokvorsten opnieuw aansmeren met dakmortel, als de oude specie onder de nok op is, kost ${inclBtw("nok_repareren")}.`,
        `Moeten er nokvorsten vervangen worden, of moet de hele nok opnieuw, dan noem ik geen bedrag zonder het te zien. Stuur een foto van de nok, dan hoor je wat het kost. De vaste prijs hoor je voordat ik begin. Alle richtprijzen staan op de <a href="/prijzen/">prijzenpagina</a>.`,
      ] },
      { kop: `Ligt de nok nu open? Eerst dit`, tekst: [
        `Mist er na een storm een vorst, of ligt er een vorst half los, dan ligt het hoogste punt van je dak open. Zet op zolder een emmer onder de nok als je daar veilig kunt komen, en ga zelf niet het dak op. Heb je een vorst of een stuk ervan gevonden, leg het dan apart: aan de vorm en de kleur zie ik welke vorst er op je dak hoort. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Vastzetten, opnieuw aansmeren of vervangen`, tekst: [
        `<strong>Vastzetten.</strong> Ligt er één vorst scheef of los en zit de rest van de nok nog goed, dan zet ik alleen die vorst weer vast. Dat is een kleine reparatie.`,
        `<strong>Opnieuw aansmeren.</strong> Op oudere daken liggen de vorsten in specie. Brokkelt die op veel plekken af, dan haal ik de oude specie weg en zet ik de vorsten opnieuw vast met dakmortel. De vorsten zelf gaan terug op hun plek.`,
        `<strong>Vervangen.</strong> Zijn er vorsten gebroken, of is de nok over de hele lengte op, dan vervang ik wat nodig is. Dat is meer werk, en daarvoor hoor je vooraf een prijs voor jouw dak. Hoe je ziet dat je nok los zit, lees je in <a href="/kennisbank/nokvorsten-los/">losse nokvorsten</a>.`,
      ] },
      { kop: `Waar de prijs van afhangt`, tekst: [
        `Hoeveel vorsten los zitten. Eén vorst is iets anders dan een nok waar op drie of vier plekken de specie uit ligt. Zit het op veel plekken los, dan is de hele nok in één keer vaak voordeliger dan elk jaar een stukje.`,
        `Hoe lang de nok is. Een rijtjeshuis heeft een korte nok. Een vrijstaand huis of een boerderij heeft een lange, en bij een schilddak liggen er ook vorsten op de schuine hoeken van het dak.`,
        `Of de vorsten nog heel zijn. Een gebroken vorst vervang ik door een die past bij je pannen. Bij oude pannen moet ik zo'n vorst soms eerst zoeken. Lees ook <a href="/kennisbank/welke-dakpan-heb-ik/">welke dakpan heb ik</a>.`,
        `Hoe goed ik bij de nok kan. Een nok op een laag huis is sneller gedaan dan een nok hoog op een steil dak, of een nok met zonnepanelen tot vlak eronder.`,
      ] },
      { kop: `Wat ik meteen meeneem`, tekst: [
        `Sta ik toch bij de nok, dan kijk ik ook naar de bovenste rijen pannen, want een kapotte pan vlak onder de nok zie je van beneden bijna niet. Zie ik nog iets anders, zoals lood dat loslaat bij de schoorsteen, dan laat ik het je zien en hoor je wat het kost. Extra werk doe ik pas als jij akkoord geeft.`,
      ] },
      { kop: `Na een storm en je verzekering`, tekst: [
        `Is een nokvorst bij een storm losgewaaid, dan valt het herstel vaak onder je opstalverzekering. Was de specie al jaren aan het afbrokkelen, dan zien verzekeraars het eerder als onderhoud. Dat verschilt per polis. Ik maak foto's van wat ik aantref en van de reparatie, met een korte omschrijving, die je naar je verzekeraar kunt sturen. Lees ook <a href="/kennisbank/daklekkage-verzekering/">daklekkage en je verzekering</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: nokvorsten repareren of vervangen`, href: `/diensten/nokvorsten-vervangen/` },
    faq: [
      { v: `Wat kost één losse nokvorst vastzetten?`, a: `Eén of een paar losse vorsten vastzetten valt onder een kleine reparatie: ${inclBtw("dakpan")}. Zit de specie onder de hele nok los, dan is opnieuw aansmeren slimmer, en dat kost ${inclBtw("nok_repareren")}. Stuur een foto van de nok vanaf de straat, dan zeg ik eerlijk wat bij jouw dak nodig is.` },
      { v: `Is de hele nok laten doen duurder dan een paar vorsten?`, a: `Ja, want het is meer werk. Maar zit de specie op veel plekken los, dan komt er anders elk jaar wel ergens een vorst los, en dan betaal je steeds opnieuw. Ik zeg eerlijk of een paar vorsten genoeg is of dat de hele nok slimmer is.` },
      { v: `Hoor ik de prijs voordat je begint?`, a: `Ja. Bij een kleine reparatie hoor je de prijs meestal al als je me een foto stuurt. Moet de nok opnieuw of moeten er vorsten vervangen worden, dan kom ik eerst kijken of vraag ik om een paar extra foto's, en dan hoor je de vaste prijs voordat ik begin.` },
      { v: `Mijn nok ligt droog, zonder specie. Kost repareren dan hetzelfde?`, a: `Niet altijd. Bij een droge nok zit elke vorst met een klem of schroef vast, en onder de vorsten ligt een strook die de nok dicht houdt. Is er één vorst losgeschoten, dan is dat een kleine reparatie. Is de strook eronder gescheurd of losgekomen, dan is het meer werk. Stuur een foto van de nok, dan hoor je vooraf wat het kost.` },
    ],
  },
  {
    slug: `lood-van-dak-gestolen`,
    datum: `2026-11-08`,
    titel: `Lood van je dak gestolen?`,
    h1: `Lood van je dak gestolen: wat doe je nu?`,
    metaTitle: `Lood van je dak gestolen: wat nu? | Spoed Dak Service`,
    metaDescription: `Mist er lood rond je schoorsteen, langs een muur of onder je dakraam? Zo beperk je de schade, zo regel je aangifte en verzekering, en zo wordt je dak weer dicht.`,
    intro: `Het komt voor dat er lood van een dak wordt gehaald, vooral van daken waar je makkelijk bij kunt, zoals bij een aanbouw, een garage of een plat dak naast het huis. Vaak merk je het pas bij de eerste bui: ineens is het nat naast de schoorsteen of onder het dakraam. Waar het lood weg is, ligt je dak open. Hieronder lees je wat je meteen doet, hoe je het regelt met de politie en je verzekering en hoe het weer dicht wordt.`,
    secties: [
      { kop: `Lekt het nu? Eerst dit`, tekst: [
        `Zet een emmer onder de druppel, leg er een handdoek onder en haal spullen weg die nat kunnen worden. Zit de natte plek bij een lamp of stopcontact, zet dan in de meterkast de groep van die kamer uit. Ga niet zelf het dak op en klim ook niet op de aanbouw of de garage om te kijken, want waar het lood is weggetrokken kunnen pannen of de dakbedekking beschadigd zijn. Maak vanaf de grond een foto van de plek en een van de natte plek binnen. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Zo zie je dat er lood weg is`, tekst: [
        `Rond de voet van de schoorsteen hoort een grijze strook te liggen die over de pannen valt. Ook langs een muur waar een lager dak tegen je huis zit, en onder een dakraam, ligt zo'n strook. Zie je daar nu kale steen, een open kier of een rij spijkers of klemmen zonder iets eronder, dan is het lood weg. Soms is er nog een gescheurd stuk blijven hangen, of liggen er pannen scheef op de plek waar het lood onder vandaan is getrokken. Waar het lood normaal zit, lees je in <a href="/kennisbank/lood-op-dak/">lood op je dak</a>.`,
      ] },
      { kop: `Aangifte en je verzekering`, tekst: [
        `Doe aangifte bij de politie, ook als het om een klein stuk gaat, want je verzekeraar vraagt daar vaak om. Maak foto's van de plek waar het lood zat en van de schade binnen, voordat er iets wordt gemaakt. Of het nieuwe lood en de schade binnen worden vergoed, hangt af van je opstalverzekering en je polis. Bel je verzekeraar of kijk in je polisvoorwaarden. Ik maak foto's van wat ik aantref en van de reparatie, met een korte omschrijving, die je kunt meesturen. Lees ook <a href="/kennisbank/daklekkage-verzekering/">daklekkage en je verzekering</a>.`,
      ] },
      { kop: `Wat je zelf beter niet doet`, tekst: [
        `Plak de open plek niet zelf af met tape, folie of kit vanaf een ladder of het dak. Op natte steen hecht dat niet, en een zeil vangt bij wind zoveel kracht dat het je zo van de ladder trekt. Vang het water liever binnen op en stuur me een foto.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Lekt het, dan maak ik de plek eerst dicht, zodat het binnen droog blijft. Daarna leg ik nieuwe stroken rond de schoorsteen, langs de muur of onder het dakraam, en leg ik de pannen eromheen weer goed. Meestal werk ik met loodvervanger. Dat is lichter, laat zich goed vormen en is voor dieven niet interessant. Wil je liever echt lood, bijvoorbeeld bij een oud huis of een monument, dan kan dat ook. Zie <a href="/diensten/lood-vervangen/">lood vervangen</a>.`,
      ] },
      { kop: `Zeg het ook tegen je buren`, tekst: [
        `Is er bij jou lood weggehaald, zeg het dan ook tegen je buren, zodat zij even naar hun schoorsteen en dakraam kunnen kijken. Ligt jouw dak tegen dat van de buren, dan kijk ik ook naar de aansluiting op de grens, zodat het daar dicht blijft. Zie ook <a href="/kennisbank/lekkage-muur-buren/">lekkage langs de muur met de buren</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Dat hangt af van hoeveel lood er weg is, of het om de schoorsteen, een muur of een dakraam gaat en of er binnen al schade is. Stuur een foto van de plek vanaf de straat en van de natte plek binnen via WhatsApp, dan hoor je vooraf wat het kost.`,
      ] },
    ],
    dienst: { label: `Bekijk: lood vervangen`, href: `/diensten/lood-vervangen/` },
    faq: [
      { v: `Is gestolen lood spoed?`, a: `Regent het of wordt het binnen nat, dan wel: bel of app me met een foto, want waar het lood weg is, ligt je dak open. Is het droog en zie je binnen nog niets, dan kan het meestal een dag of twee wachten. Wacht niet tot na de volgende flinke bui.` },
      { v: `Moet ik eerst aangifte doen voordat je het maakt?`, a: `De reparatie hoeft daar meestal niet op te wachten. Maak wel eerst foto's van de plek en van de schade binnen, en doe daarna zo snel mogelijk aangifte. Twijfel je, bel dan eerst even je verzekeraar.` },
      { v: `Kun je het lood vervangen door iets wat niet gestolen wordt?`, a: `Ja. Meestal werk ik met loodvervanger. Van beneden lijkt dat op lood, maar het is voor dieven niet interessant. Bij een monument of een oud huis kan echt lood beter passen, en dat bespreek ik dan eerst met je.` },
      { v: `Zie ik het altijd van buiten als er lood weg is?`, a: `Niet altijd. Rond een schoorsteen aan de voorkant zie je het vaak vanaf de straat, maar lood aan de achterkant of langs de muur van een aanbouw zie je pas vanuit de tuin of vanuit een raam boven. Wordt het ineens nat op een plek die altijd droog was, kijk dan vanaf de grond of uit een raam naar het lood boven die plek.` },
    ],
  },
  {
    slug: `vuurwerk-schade-dak`,
    datum: `2026-11-08`,
    titel: `Vuurwerk en je dak`,
    h1: `Vuurwerk en je dak: een pijl in de goot, een kapotte pan of een brandplek`,
    metaTitle: `Vuurwerkschade aan je dak: wat nu? | Spoed Dak Service`,
    metaDescription: `Na oud en nieuw een vuurpijl in je goot, een kapotte pan of een brandplek op je platte dak? Zo kijk je veilig, zo regel je je verzekering en zo wordt het gemaakt.`,
    intro: `Rond oud en nieuw komt er van alles op daken terecht: afgeschoten vuurpijlen, stukken karton van een cakebox en soms een pijl die nog nasmeult. Meestal blijft het bij troep in de goot. Maar soms is er een pan gebroken, zit er een gat of brandplek in de dakbedekking van een plat dak of in een kunststof goot, of is er droog blad in de goot gaan smeulen. Hieronder lees je wat je voor oud en nieuw kunt doen, waar je op 1 januari naar kijkt en hoe het gemaakt wordt.`,
    secties: [
      { kop: `Rookt of brandt er iets? Eerst dit`, tekst: [
        `Zie je rook of vuur op je dak, in de goot of onder de pannen, bel dan meteen 112. Ga niet zelf het dak op of op een ladder staan om het te blussen. Is het uit en lekt het binnen, zet dan een emmer onder de druppel en kijk op de <a href="/spoed/">spoedpagina</a> wat je verder meteen doet.`,
      ] },
      { kop: `Voor oud en nieuw: dit kun je vooraf doen`, tekst: [
        `Ligt er nog veel blad in je goot, laat hem dan voor de jaarwisseling leegmaken. Droog blad en takjes in een volle goot vatten makkelijker vlam als er een pijl in terechtkomt. Hoe vaak een goot leeg moet, lees je in <a href="/kennisbank/hoe-vaak-dakgoot-reinigen/">hoe vaak dakgoot schoonmaken</a>.`,
        `Steek je zelf vuurwerk af, doe dat dan op een plek waar het niet richting je eigen dak of dat van de buren gaat. Ligt er na de jaarwisseling karton of andere troep op je platte dak, laat het dan niet liggen, want het zet de afvoer zo dicht. Kun je er niet veilig bij, laat het dan doen. Zie ook <a href="/kennisbank/water-blijft-staan-op-plat-dak/">water blijft staan op je platte dak</a>.`,
      ] },
      { kop: `Op 1 januari: zo kijk je vanaf de grond`, tekst: [
        `Kijk op een droge dag vanaf de overkant van de straat en vanuit de tuin naar je dak, met de zoom van je telefoon. Ligt er een pijl of een stuk karton in de goot of tegen de schoorsteen? Is er een pan gebroken, of zie je een zwarte plek? Kijk bij een plat dak vanuit een raam boven of er gaatjes of brandplekken in de dakbedekking zitten. Een kunststof goot kan op de plek van een pijl gesmolten of gescheurd zijn. Maak foto's van wat je ziet.`,
      ] },
      { kop: `Wat je zelf beter niet doet`, tekst: [
        `Ga niet op het dak of op een ladder bij de goot staan om vuurwerk weg te halen, zeker niet als het nat is of vriest. Raak vuurwerk dat niet is afgegaan niet aan.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ik haal de resten uit de goot en van het dak, en kijk meteen of de goot nog goed afloopt naar de regenpijp. Een gebroken pan vervang ik door een pan die past. Zit er een gat of brandplek in de dakbedekking van een plat dak, dan maak ik die plek dicht. Is een stuk kunststof goot gesmolten of gescheurd, dan vervang ik dat stuk. Zie ik daarbij nog iets anders, dan laat ik het je zien en hoor je vooraf wat het kost. Zie ook <a href="/diensten/dakreparatie/">dakreparatie</a> en <a href="/diensten/goten-reinigen/">dakgoot schoonmaken</a>.`,
      ] },
      { kop: `Valt het onder je verzekering?`, tekst: [
        `Schade door vuurwerk valt vaak onder je opstalverzekering, maar dat verschilt per polis. Maak foto's voordat er iets wordt opgeruimd of gemaakt, en kijk in je polisvoorwaarden. Weet je wie het vuurwerk heeft afgestoken, dan kan de schade ook bij die persoon of diens verzekering liggen. Ik maak foto's van wat ik aantref en van de reparatie, met een korte omschrijving, die je naar je verzekeraar kunt sturen. Lees ook <a href="/kennisbank/daklekkage-verzekering/">daklekkage en je verzekering</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Dat hangt af van wat er kapot is: alleen troep in de goot, een gebroken pan, een stuk goot of een plek in een plat dak. Stuur een foto van je dak vanaf de straat via WhatsApp, dan hoor je vooraf wat het kost.`,
      ] },
    ],
    dienst: { label: `Bekijk: spoed dakreparatie`, href: `/diensten/dakreparatie/` },
    faq: [
      { v: `Er ligt een vuurpijl in mijn dakgoot. Is dat erg?`, a: `Meestal niet, zolang hij niet meer smeult. Een pijl of een stuk karton kan wel de uitloop naar de regenpijp dichtzetten, en dan loopt de goot bij de volgende bui over. Ga er niet zelf met een ladder bij staan. Stuur me een foto, dan haal ik het eruit en kijk ik meteen of de goot nog heel is.` },
      { v: `Er zit een brandplek in mijn platte dak. Lekt het dan?`, a: `Dat kan. Een vuurpijl of een stuk vuurwerk kan een gaatje of een zwakke plek in de dakbedekking maken, en daar komt bij de volgende bui water door. Kijk binnen onder die plek of het nat wordt, en stuur een foto van de plek, eventueel vanuit een raam boven. Ik maak die plek dicht, en je hoort vooraf wat het kost.` },
      { v: `Is vuurwerkschade aan mijn dak spoed?`, a: `Rookt of brandt er iets, bel dan 112. Komt er water binnen of ligt er een stuk dak open, bel of app me dan met een foto. Ligt er alleen troep in de goot of op het dak en blijft het binnen droog, dan kan het meestal een paar dagen wachten.` },
      { v: `Moet ik mijn goot voor oud en nieuw laten leegmaken?`, a: `Ligt er nog veel droog blad in, dan is het slim. Droog blad vat makkelijker vlam als er een pijl in terechtkomt, en een lege goot loopt na de jaarwisseling ook beter af als er resten in vallen. Stuur een foto van je goot vanaf de straat, dan hoor je vooraf wat het kost.` },
    ],
  },
  {
    slug: `daklek-hoe-lang-wachten`,
    datum: `2026-11-08`,
    titel: `Hoe lang kan een daklek wachten?`,
    h1: `Daklek: hoe lang kun je wachten met repareren?`,
    metaTitle: `Daklek: hoe lang kun je wachten? | Spoed Dak Service`,
    metaDescription: `Druppelt het, of zie je alleen een oude kring? Wanneer een daklek spoed is, wanneer het een paar dagen kan wachten en wat er gebeurt als je te lang wacht.`,
    intro: `Je ziet een natte plek of hoort het druppelen, en je vraagt je af of het vandaag nog moet of dat het tot volgende week kan. Dat hangt af van hoeveel water er binnenkomt, waar het naartoe loopt en wat voor weer er aankomt. Hieronder lees je wanneer je niet moet wachten, wanneer een paar dagen geen kwaad kan en wat een lek doet als je het te lang laat zitten.`,
    secties: [
      { kop: `Wanneer je niet moet wachten`, tekst: [
        `Bel of app als het binnen druppelt of stroomt, als het plafond opbolt of scheuren krijgt, als het water bij een lamp, spotje of stopcontact komt, of als er na een storm een pan, nokvorst of stuk lood mist en je dak open ligt. Ook als er nog een flinke bui of storm wordt voorspeld, wacht je liever niet. Wat je in de tussentijd zelf kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Wanneer het meestal een paar dagen kan wachten`, tekst: [
        `Zie je een oude, droge kring op het plafond die niet groter wordt, ligt er een pan scheef terwijl het binnen droog blijft, of zie je alleen na een stortbui een paar druppels op zolder die daarna weer opdrogen? Dan kan het meestal een paar dagen wachten, tot een droge werkdag. Zet wel een bak onder de plek en kijk na elke bui even of het erger wordt.`,
        `Twijfel je, stuur dan een foto van de natte plek en van je dak vanaf de straat via WhatsApp. Dan zeg ik eerlijk of het vandaag moet of dat het kan wachten.`,
      ] },
      { kop: `Wat er gebeurt als je te lang wacht`, tekst: [
        `<strong>Het hout wordt nat.</strong> Water loopt eerst over de panlatten, het dakbeschot of de folie voordat je het binnen ziet. Blijft dat hout steeds nat, dan gaat het op den duur rotten, en dan is een kleine reparatie een grotere klus geworden.`,
        `<strong>De isolatie zuigt zich vol.</strong> Natte isolatie houdt minder warmte binnen en droogt slecht. Lees ook <a href="/kennisbank/isolatie-nat-na-lekkage/">isolatie nat na een lekkage</a>.`,
        `<strong>Het plafond raakt beschadigd.</strong> Een kring wordt een bruine vlek, en bij meer water kan het stucwerk of de gipsplaat loslaten of gaan doorhangen. Zie <a href="/kennisbank/plafond-bolt-op-door-lekkage/">plafond bolt op door lekkage</a>.`,
        `<strong>Schimmel.</strong> Waar het lang vochtig blijft, op zolder of in een hoek van de kamer, kan schimmel gaan groeien.`,
        `<strong>In de winter wordt het erger.</strong> Bevriest het water in een scheur of onder een pan, dan zet het uit en wordt de kier groter. Lees ook <a href="/kennisbank/dak-repareren-in-de-winter/">dak repareren in de winter</a>.`,
      ] },
      { kop: `Wachten en je verzekering`, tekst: [
        `Verzekeraars verwachten in de regel dat je de schade beperkt zodra je een lek ziet. Laat je een lek weken of maanden zitten, dan kan de verzekeraar de schade die daardoor erger is geworden zien als je eigen schuld of als achterstallig onderhoud. Hoe dat bij jou zit, staat in je polis. Maak foto's zodra je het lek ziet, ook als je nog even moet wachten. Lees ook <a href="/kennisbank/daklekkage-verzekering/">daklekkage en je verzekering</a>.`,
      ] },
      { kop: `Moet je even wachten? Dit doe je tot het gemaakt is`, tekst: [
        `Vang het water op met een emmer of bak, leg er een handdoek of plastic onder en zet spullen opzij. Kijk op zolder of je veilig bij de plek kunt en zet daar ook een bak neer. Ga niet zelf het dak op en plak geen zeil of tape op natte pannen. Meer lees je in <a href="/kennisbank/daklek-tijdelijk-dichten/">daklek tijdelijk dichten</a>.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Bij spoed zorg ik eerst dat het binnen droog blijft: een pan terugleggen, een open plek afdekken of een volle goot leegmaken. Daarna zoek ik waar het water echt binnenkomt en maak ik het lek dicht. Kan het wachten, dan plannen we een moment op een droge dag. Zie ook <a href="/diensten/daklekkage/">daklekkage opsporen en repareren</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Een lek opsporen en dichtmaken kost ${inclBtw("daklekkage")}. Is er door het wachten meer kapot, zoals rotte panlatten, dan is het meer werk. Je hoort de prijs voordat ik begin.`,
      ] },
    ],
    dienst: { label: `Bekijk: daklekkage opsporen en repareren`, href: `/diensten/daklekkage/` },
    faq: [
      { v: `Kan een daklek een nacht wachten?`, a: `Vaak wel, als je het water goed kunt opvangen en het niet bij een lamp, een stopcontact of een opbollend plafond komt. Zet een emmer onder de druppel, leg er een handdoek onder en zet spullen opzij. Bolt het plafond op of komt het water bij de elektra, wacht dan niet en bel of app me met een foto.` },
      { v: `Het lekt alleen bij een stortbui. Kan dat wachten?`, a: `Meestal een paar dagen, zolang het daarna weer opdroogt. Laat het niet de winter over zitten, want elke flinke bui maakt het hout eronder weer nat. Vaak zit het bij een goot die het water niet snel genoeg kwijt kan, of bij de afvoer van een plat dak.` },
      { v: `Ik zie een oude, droge kring op het plafond. Moet daar nog iets aan gebeuren?`, a: `Zet met potlood een streepje langs de rand en kijk na de volgende flinke bui of hij groter wordt of weer nat aanvoelt. Blijft hij droog en even groot, dan is het lek misschien al eerder gemaakt. Wordt hij groter, dan lekt het nog, en dan laat je het beter nakijken voordat het hout erboven gaat rotten.` },
      { v: `Hoe snel kun je komen?`, a: `Bel of app me met een foto van de natte plek, dan hoor je wanneer ik kan komen. Bij spoed in de regio Den Bosch lukt dat vaak nog dezelfde dag. Na een storm, als veel mensen tegelijk bellen, gaat een dak dat open ligt of waar het binnen nat wordt voor.` },
    ],
  },
  {
    slug: `wat-kost-plat-dak-repareren`,
    datum: `2026-11-08`,
    titel: `Wat kost plat dak repareren?`,
    h1: `Wat kost het om een lekkend plat dak te repareren?`,
    metaTitle: `Wat kost plat dak repareren? | Spoed Dak Service`,
    metaDescription: `Lekt het platte dak van je aanbouw of garage? Een klein plat dak repareren kost ${platPrijs}. Zo zit het met de prijs, en wanneer vervangen slimmer is.`,
    intro: `Lekt het platte dak van je aanbouw, garage of berging, dan wil je vooral weten of het met een reparatie klaar is of dat er een nieuw dak op moet. Dat scheelt veel in de prijs. Hieronder lees je wat een reparatie bij mij kost, waar de prijs van afhangt en wanneer vervangen de betere keus is.`,
    secties: [
      { kop: `Dit kost het bij mij`, tekst: [
        `Een klein plat dak repareren, zoals een lek in het dak van een aanbouw, garage of berging, kost ${platPrijs}. Je hoort vooraf wat er bij jouw dak nodig is.`,
        `Moet de hele dakbedekking eraf, of gaat het om een groot dak, dan noem ik geen bedrag zonder het te zien. Stuur een paar foto's, dan hoor je wat het ongeveer kost, en daarna de vaste prijs voordat ik begin. Alle richtprijzen staan op de <a href="/prijzen/">prijzenpagina</a>.`,
      ] },
      { kop: `Lekt het nu? Eerst dit`, tekst: [
        `Zet een emmer onder de druppel en haal spullen weg. Ga niet zelf het platte dak op als het nat, glad of donker is, en loop niet over een stuk dat zacht aanvoelt. Kijk vanuit een raam boven of er water op het dak blijft staan, en maak daar een foto van. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Waar de prijs van afhangt`, tekst: [
        `<strong>Waar het lek zit.</strong> Een losse naad of een scheur midden op het dak is sneller dicht dan een lek in een hoek, langs de muur van het huis of rond een lichtkoepel of afvoer, waar meer aansluitingen samenkomen.`,
        `<strong>Hoe groot het beschadigde stuk is.</strong> Eén plek is iets anders dan een dak met blazen en scheuren op meer plekken.`,
        `<strong>Wat eronder zit.</strong> Heeft het dak lang gelekt, dan kan het hout onder de dakbedekking zacht of rot zijn. Dan moet dat eerst vervangen worden, en dat is meer werk.`,
        `<strong>Wat erop ligt.</strong> Ligt er grind, staan er zonnepanelen of een airco op het dak, dan moet ik daar eerst omheen werken of iets opzij leggen voordat ik bij de plek kan.`,
        `<strong>Hoe goed ik erbij kan.</strong> Een lage aanbouw aan de achterkant is iets anders dan een plat dak op de tweede verdieping.`,
      ] },
      { kop: `Repareren of vervangen?`, tekst: [
        `Zit het lek op één plek en is de rest van de dakbedekking nog soepel en heel, dan is een reparatie meestal genoeg. Is de bedekking overal bros, zitten er op veel plekken blazen of scheuren, of komt er na elke reparatie ergens anders een nieuw lek bij, dan is een nieuwe dakbedekking op den duur goedkoper dan steeds opnieuw repareren. Ik zeg eerlijk wat ik zie. Meer lees je in <a href="/kennisbank/plat-dak-vervangen-of-repareren/">plat dak repareren of vervangen</a>.`,
      ] },
      { kop: `EPDM of bitumen`, tekst: [
        `Op de meeste platte daken ligt bitumen of EPDM. Aan de prijs van een kleine reparatie verandert dat weinig: de plek wordt dichtgemaakt met hetzelfde soort materiaal dat er al ligt. Lekt een EPDM-dak, lees dan <a href="/kennisbank/epdm-dak-lekt/">EPDM-dak lekt</a>. Gaat het om dakleer op een schuur of tuinhuis, kijk dan bij <a href="/kennisbank/dakleer-repareren/">dakleer repareren</a>.`,
      ] },
      { kop: `Wat je zelf beter niet doet`, tekst: [
        `Smeer geen kit of teer over een natte plek in de hoop dat het dan dicht is. Op een nat of vuil dak hecht dat niet, en het maakt het later lastiger om het echte lek te vinden en goed te repareren.`,
      ] },
      { kop: `Na een storm of hagel`, tekst: [
        `Is de dakbedekking bij een storm losgewaaid of door hagel beschadigd, dan valt het herstel vaak onder je opstalverzekering. Was het dak al op, dan zien verzekeraars het eerder als onderhoud. Dat verschilt per polis. Ik maak foto's van wat ik aantref en van de reparatie, met een korte omschrijving, die je naar je verzekeraar kunt sturen.`,
      ] },
    ],
    dienst: { label: `Bekijk: plat dak repareren of vervangen`, href: `/diensten/platte-daken/` },
    faq: [
      { v: `Wat kost een lek in het platte dak van mijn aanbouw?`, a: `Een klein plat dak repareren, zoals het dak van een aanbouw, kost ${platPrijs}. Is het hout eronder rot of moet er een groter stuk nieuw, dan hoor je dat voordat ik verder ga, met de prijs erbij.` },
      { v: `Wat kost een nieuwe dakbedekking op een plat dak?`, a: `Dat hangt af van hoe groot het dak is, wat er nu op ligt en hoe het hout eronder erbij ligt. Daarom noem ik geen bedrag zonder het te zien. Stuur een paar foto's van het dak, bijvoorbeeld vanuit een raam boven, en zeg ongeveer hoe groot het is. Dan hoor je wat het ongeveer kost, en na het kijken de vaste prijs.` },
      { v: `Kun je een lekkend plat dak in de winter repareren?`, a: `Vaak wel, op een droge dag. Op een nat of bevroren dak hecht een reparatie slecht. Lekt het nu en is het te nat, dan maak ik het eerst zo goed mogelijk dicht, zodat het binnen droog blijft, en kom ik op een droge dag terug voor de nette reparatie. Ook daarvan hoor je vooraf wat het kost.` },
      { v: `Rekenen dakdekkers per vierkante meter?`, a: `Sommige wel. Een prijs per vierkante meter zegt vooral iets over een nieuw dak. Bij een reparatie gaat het om de plek waar het lekt, en daarom hoor je bij mij één vaste prijs voor de hele klus, voordat ik begin.` },
    ],
  },
  {
    slug: `lekkage-weggehaalde-schoorsteen`,
    datum: `2026-11-08`,
    titel: `Lekt het waar je schoorsteen zat?`,
    h1: `Lekkage op de plek waar vroeger een schoorsteen stond: waar het zit en wat je doet`,
    metaTitle: `Lekkage na weggehaalde schoorsteen | Spoed Dak Service`,
    metaDescription: `Schoorsteen weggehaald en lekt het nu op die plek? Vaak zit het in de pannen of de aansluiting waar het gat is gedicht. Zo zie je het en zo wordt het dicht.`,
    intro: `Bij veel huizen is de oude schoorsteen weggehaald, omdat de kachel of open haard er al lang uit was. Op het dak is het gat dan dichtgemaakt met pannen of met een stuk dakbedekking. Gaat het daarna lekken, dan zie je een natte plek op zolder of een bruine vlek op de muur, precies waar het kanaal vroeger liep. Hieronder lees je waar het meestal zit, hoe je het herkent en hoe het weer dicht wordt.`,
    secties: [
      { kop: `Lekt het nu? Eerst dit`, tekst: [
        `Zet een emmer onder de druppel en leg er een handdoek onder. Ga niet zelf het dak op. Maak een foto van de natte plek binnen en, als dat kan, van die plek op het dak vanaf de straat. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Zo wordt het gat van een schoorsteen meestal gedicht`, tekst: [
        `Wordt een schoorsteen tot onder het dak weggehaald, dan blijft er een gat in de pannen over. Dat wordt dichtgemaakt met panlatten en pannen, zodat het dak daar weer gewoon doorloopt. Soms is alleen het stuk boven het dak weggehaald en is de stomp afgedekt met een plaat of een kap. En soms ligt er nog een stuk lood of een strook die bij de oude schoorsteen hoorde.`,
      ] },
      { kop: `Waar het water binnenkomt`, tekst: [
        `<strong>Pannen die net niet passen.</strong> Zijn er in het gat pannen gelegd van een ander model of een andere maat, dan haken ze niet goed in de pannen ernaast. Bij een flinke bui of harde wind loopt het water dan onder die pannen door.`,
        `<strong>Panlatten of folie die niet doorlopen.</strong> Sluiten de panlatten niet goed aan op die van de rest van het dak, of mist er op die plek folie, dan liggen de pannen er net anders bij, of loopt het water dat onder de pannen komt niet meer netjes naar de goot.`,
        `<strong>Oud lood dat is blijven liggen.</strong> Ligt er nog een stuk lood of een strook van de oude schoorsteen, dan kan het water daaronder of erachter lopen.`,
        `<strong>Een stomp met een plaat erop.</strong> Is alleen de bovenkant weggehaald, dan zit het lek vaak bij de plaat of kap bovenop, of bij het lood rond de voet van wat er nog staat. Lees dan ook <a href="/kennisbank/lekkage-bij-schoorsteen/">lekkage bij de schoorsteen</a>.`,
      ] },
      { kop: `Of is het vocht uit het oude kanaal?`, tekst: [
        `Zit de bruine vlek op de muur waar het kanaal binnen nog in de muur zit, en wordt hij vooral groter bij regen met wind tegen die gevel, dan kan het water ook door de stenen van de muur naar binnen trekken, en niet via het dak. Een oude vlek van roet kan na jaren ook doorkomen in nieuwe verf, zonder dat hij nat is. Voel of de plek nat of koud aanvoelt, en kijk of hij na een bui groter wordt. Zit het in de muur zelf, dan zeg ik dat eerlijk, want dan heb je een metselaar nodig.`,
      ] },
      { kop: `Zo kijk je zelf, zonder het dak op te gaan`, tekst: [
        `Kijk vanaf de overkant van de straat of vanuit de tuin naar de plek waar de schoorsteen stond, met de zoom van je telefoon. Zie je pannen in een andere kleur of vorm, een rij die niet recht loopt, een kier of een stuk lood? Kijk ook bij regen met een zaklamp op zolder langs de plek waar het kanaal doorliep, en kijk of het hout daar nat is of donkere strepen heeft.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ik kijk op zolder en buiten waar het water binnenkomt. Liggen er pannen die niet passen, dan vervang ik ze door pannen die wel bij de rest van je dak passen, en sluiten de panlatten eronder niet goed aan, dan maak ik dat eerst goed. Oud lood dat geen nut meer heeft en water doorlaat, haal ik weg of leg ik opnieuw, meestal met loodvervanger. Zie ook <a href="/diensten/dakreparatie/">dakreparatie</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Een paar pannen die niet goed liggen vervangen kost ${inclBtw("dakpan")}. Moeten er panlatten of folie worden aangepast, of zit het in het lood, dan is het meer werk. Stuur een foto van de plek vanaf de straat en van de natte plek binnen via WhatsApp, dan hoor je vooraf wat het kost.`,
      ] },
    ],
    dienst: { label: `Bekijk: dakreparatie`, href: `/diensten/dakreparatie/` },
    faq: [
      { v: `Is lekkage op de plek van een oude schoorsteen spoed?`, a: `Druppelt het binnen, dan wel: zet een emmer neer en bel of app me met een foto. Is het een vlek die alleen na een flinke bui wat groter wordt en daarna opdroogt, dan kan het meestal een paar dagen wachten. Laat het niet de winter over zitten, want het hout eronder wordt bij elke bui weer nat.` },
      { v: `De schoorsteen is pas weggehaald en nu lekt het. Wie lost het op?`, a: `Is het werk nog maar kort geleden gedaan, neem dan eerst contact op met wie het heeft gedaan, want die hoort het in de regel zelf op te lossen. Komt die niet, of is het al jaren geleden, dan kijk ik waar het lekt en hoor je vooraf wat de reparatie kost. Ik maak foto's van wat ik aantref.` },
      { v: `Kun je een pan vinden die past bij de rest van mijn dak?`, a: `Meestal wel. Stuur een foto van je dak vanaf de straat, dan zie ik vaak al welk model het is. Is jouw model niet meer te koop, dan zijn er vaak nog pannen te vinden die in vorm en maat passen. Lukt dat niet, dan kan ik voor de kant die je ziet pannen gebruiken van een stuk dak dat je vanaf de straat niet ziet. Dat overleg ik eerst met je.` },
      { v: `Op zolder zie ik nog een stuk van het oude kanaal. Kan dat kwaad?`, a: `Meestal niet, zolang het droog is en het kanaal boven goed is afgesloten. Voelt de bovenkant nat aan, of zie je na regen water langs de stenen lopen, dan komt er nog water in van boven. Maak een foto en stuur die via WhatsApp, dan kijk ik mee.` },
    ],
  },
  {
    slug: `gedeelde-dakgoot-lekt`,
    datum: `2026-11-09`,
    titel: `Gedeelde dakgoot met de buren lekt?`,
    h1: `Dakgoot lekt op de grens met de buren: wie maakt het en wie betaalt?`,
    metaTitle: `Gedeelde dakgoot met de buren lekt | Spoed Dak Service`,
    metaDescription: `Lekt de dakgoot die je deelt met de buren? Vaak zit het in de naad op de grens of bij de regenpijp die jullie samen gebruiken. Zo zie je waar het zit en regel je het samen.`,
    intro: `In een rij huizen of bij een twee-onder-een-kap loopt de dakgoot vaak gewoon door van jouw huis naar dat van de buren. Soms delen jullie ook één regenpijp. Lekt het op of vlak bij de grens, dan wil je weten waar het precies zit en wie het laat maken. Hieronder lees je waar zo'n goot meestal lekt, hoe je het herkent en hoe je het met de buren regelt.`,
    secties: [
      { kop: `Zo zit een gedeelde goot in elkaar`, tekst: [
        `Bij oudere rijtjes ligt er vaak één lange zinken goot over meerdere huizen, met een gesoldeerde naad ergens rond de grens. Bij kunststof goten zit er meestal een koppelstuk tussen jouw stuk en dat van de buren. Soms is er later aan één kant een stuk vervangen, en dan zit er op de grens zink aan kunststof vast. En vaak loopt het water van twee huizen naar één regenpijp, die precies op de grens of net aan één kant staat.`,
      ] },
      { kop: `Waar het meestal lekt`, tekst: [
        `Bij de naad of het koppelstuk op de grens. Daar komen twee stukken goot samen, vaak van een andere leeftijd. Een oude soldeernaad scheurt, of het rubber in een kunststof koppelstuk droogt uit.`,
        `Waar zink en kunststof aan elkaar zitten. Die twee zetten bij warmte en kou niet even veel uit, en daardoor laat de verbinding na een tijd los.`,
        `Bij de uitloop die jullie samen gebruiken. Al het water van twee daken komt daar samen. Zit die uitloop vol blad, dan loopt de goot bij een flinke bui over, vaak precies boven de muur tussen de twee huizen.`,
        `Een goot die op de grens doorhangt. Heeft één van de twee huizen nieuwe beugels gekregen en de ander niet, dan ligt de goot op de grens soms niet meer op één lijn. Dan blijft daar water staan.`,
      ] },
      { kop: `Zo zie je waar het zit`, tekst: [
        `Kijk tijdens of vlak na een bui vanaf de straat. Druppelt het op één plek, ook nog als het gestopt is met regenen, dan zit het meestal in een naad of koppelstuk. Komt het water bij een bui over de voorkant van de goot, dan zit hij vol of hangt hij door. Binnen zie je een lekkende goot vaak als een natte plek bovenin de muur of bij het plafond, langs de muur met de buren. Lees ook <a href="/kennisbank/lekkage-muur-buren/">lekkage langs de muur met de buren</a> en <a href="/kennisbank/natte-plek-bovenin-muur/">natte plek bovenin de muur</a>. Maak een foto van de goot vanaf de straat, zo dat je ook het stuk van de buren ziet.`,
      ] },
      { kop: `Wie maakt het en wie betaalt?`, tekst: [
        `Meestal hoort het stuk goot op jouw huis bij jouw huis, en het stuk op het huis van de buren bij hen. Maar bij een lek precies op de grens, of bij een regenpijp die jullie samen gebruiken, is vaak niet duidelijk van wie het is. Praat er daarom eerst met je buren over, liefst met de foto erbij, en spreek vooraf af hoe jullie de kosten verdelen. Huur je, meld het dan bij je verhuurder. Lees ook <a href="/kennisbank/lekkage-huurhuis/">lekkage in een huurhuis</a> en <a href="/kennisbank/lekkende-dakgoot-verzekering/">lekkende dakgoot en je verzekering</a>.`,
      ] },
      { kop: `Wat je zelf beter niet doet`, tekst: [
        `Smeer geen kit op de naad en plak er geen tape over. Op een natte of vuile goot hecht dat slecht, en bij zink moet het er weer af voordat een naad gesoldeerd kan worden. Ga niet zelf aan het stuk van de buren zitten zonder dat zij het weten. En zet geen ladder tegen een goot die al doorhangt.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ik maak eerst de goot rond de grens en de uitloop leeg, zodat ik goed kan zien waar het lekt. Een lekkende naad in een zinken goot soldeer ik opnieuw. Bij kunststof vervang ik het koppelstuk of maak ik de verbinding opnieuw. Zit er zink aan kunststof vast, dan kijk ik of die verbinding opnieuw kan of dat een ander overgangsstuk beter is. Is de goot op de grens gezakt, dan hang ik hem weer op afschot naar de regenpijp. Ik kijk naar het stuk aan beide kanten van de grens en zeg eerlijk aan wiens kant het lek zit. Zie ook <a href="/diensten/dakgoot-vervangen/">dakgoot repareren of vervangen</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Dat hangt af van wat het is: een naad opnieuw solderen is iets anders dan een koppelstuk vervangen of een stuk goot opnieuw ophangen. Stuur een foto van de goot vanaf de straat, dan hoor je vooraf wat het kost. Laten jij en je buren het samen doen, dan noem ik de prijs voor het hele stuk, zodat jullie die samen kunnen verdelen. Zit de goot alleen vol, dan is het gewoon <a href="/diensten/goten-reinigen/">goten reinigen</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: dakgoot repareren of vervangen`, href: `/diensten/dakgoot-vervangen/` },
    faq: [
      { v: `Mijn buren willen hun deel van de goot niet laten repareren. Wat nu?`, a: `Zit het lek aan jouw kant van de grens, dan kan ik dat stuk repareren zonder aan hun deel te komen. Zit het precies in de naad of aan hun kant, dan helpt een reparatie aan alleen jouw stuk meestal niet. Laat ze dan de foto zien van de plek waar het lekt. Komen jullie er samen niet uit, dan kun je advies vragen bij buurtbemiddeling of bij je rechtsbijstandsverzekering, als je die hebt.` },
      { v: `Kunnen we de goot van twee huizen in één keer laten doen?`, a: `Ja, dat kan. Is de goot bij jou en bij de buren even oud, dan is het vaak handig om het in één keer te doen, met één nette verbinding op de grens. Jullie horen vooraf de prijs en spreken samen af hoe je die verdeelt. Wil maar één van jullie iets laten doen, dan maak ik de verbinding met het stuk van de ander weer dicht.` },
      { v: `Is een lekkende goot op de grens spoed?`, a: `Meestal niet, zolang het water buiten blijft. Loopt het tegen de muur tussen de huizen en wordt het bij jou of bij de buren binnen nat, dan wel: stuur dan meteen een foto via WhatsApp.` },
    ],
  },
  {
    slug: `gevelpannen-los`,
    datum: `2026-11-09`,
    titel: `Gevelpannen los na storm?`,
    h1: `Gevelpannen los: de pannen langs de zijkant van je dak`,
    metaTitle: `Gevelpannen los na storm: wat nu? | Spoed Dak Service`,
    metaDescription: `Liggen de pannen langs de zijkant van je dak los of scheef na een storm? Zo herken je losse gevelpannen, wat je zelf doet en hoe ze weer vast komen te zitten.`,
    intro: `Aan de zijkant van een pannendak, boven de kopgevel, liggen bij veel huizen speciale pannen met een omgezette rand: de gevelpannen. Ze dekken de rand van het dak af, zodat wind en regen er niet onder komen. Juist daar trekt de wind bij een storm het hardst aan. Hieronder lees je hoe je ziet dat ze los zitten, wat je zelf doet en hoe ik ze weer vastzet.`,
    secties: [
      { kop: `Zo liggen gevelpannen op je dak`, tekst: [
        `Een gevelpan lijkt op een gewone dakpan, maar heeft aan één kant een rand die naar beneden is gebogen. Die rand valt over de <a href="/kennisbank/windveer-los-of-rot/">windveer</a>, de plank die schuin langs de zijkant van het dak loopt. Zo is de rand van het dak dicht. Op veel daken zit elke gevelpan met een spijker, schroef of klem vast. Op oudere daken liggen ze soms los op de panlatten, of zijn ze met specie vastgezet. Er zijn ook daken zonder gevelpannen, met een strook zink of een houten afwerking langs de rand.`,
      ] },
      { kop: `Zo zie je dat ze los zitten`, tekst: [
        `Kijk vanaf de straat of de tuin, met de zoom van je telefoon, langs de zijkant van het dak. Een gevelpan die scheef ligt of omhoog staat, valt daar meteen op. Ook een kier tussen de rand van de pan en de windveer, een gat in de rij of stukken pan op de grond naast het huis wijzen erop. Hoor je bij harde wind getik of geklapper aan de kant van de kopgevel, dan is het vaak een gevelpan die beweegt. Lees ook <a href="/kennisbank/dakpannen-klapperen-bij-wind/">dakpannen klapperen bij wind</a>.`,
      ] },
      { kop: `Waarom ze loskomen`, tekst: [
        `Bij de rand van het dak komt de wind van opzij onder de pannen en tilt ze op. Zit een gevelpan niet goed vast, omdat de spijker is weggeroest, de klem is verbogen of de specie is verbrokkeld, dan schuift hij bij elke storm een stukje verder. Is de windveer eronder zacht of los, dan houdt ook een nieuwe spijker het niet lang.`,
      ] },
      { kop: `Wat je zelf doet`, tekst: [
        `Ga niet zelf het dak op en zet geen ladder tegen de kopgevel als het hard waait. Ligt er een pan los of scheef, blijf dan bij harde wind uit de buurt van die kant van je huis, en zet de auto of de fietsen daar weg. Komt er water binnen, zet dan een emmer neer en haal spullen weg. Maak een foto van de zijkant van het dak vanaf de straat en stuur die via WhatsApp. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ik kijk eerst of de windveer eronder nog stevig is. Is die zacht of los, dan moet die eerst gemaakt worden, anders houdt niets het lang. Losse gevelpannen leg ik terug en zet ik weer vast. Een kapotte gevelpan vervang ik door een die bij je dak past. Zitten er meer gevelpannen los, dan kijk ik de hele rij na, zodat je bij de volgende storm niet weer hetzelfde hebt. Zie ook <a href="/diensten/windveer-vervangen/">windveer vervangen</a> en <a href="/diensten/dakreparatie/">dakreparatie</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Een paar losse pannen terugleggen of vervangen valt meestal onder een kleine reparatie: ${inclBtw("dakpan")}. Moet de windveer ook vervangen worden, of de hele rij gevelpannen opnieuw, dan hoor je vooraf de vaste prijs. Stuur een foto van de zijkant van je dak, dan zie ik vaak al wat er nodig is.`,
      ] },
    ],
    dienst: { label: `Bekijk: spoed dakreparatie`, href: `/diensten/dakreparatie/` },
    faq: [
      { v: `Is een losse gevelpan spoed?`, a: `Ligt hij scheef maar nog op zijn plek, en blijft het binnen droog, dan kan het meestal wachten tot een droge dag. Laat het wel voor de volgende storm maken, want een gevelpan die eraf waait, kan op straat of op een auto vallen. Hangt hij half over de rand of zit er al een gat in de rij, bel of app me dan meteen met een foto.` },
      { v: `Waarom waaien juist de pannen aan de zijkant los?`, a: `Aan de rand van het dak komt de wind van opzij onder de pannen. In het midden van het dak houden de pannen elkaar op hun plek, maar aan de rand heeft een gevelpan maar aan één kant een buurpan. Daarom moet juist die pan goed vastzitten.` },
      { v: `Kan ik een losse gevelpan zelf vastkitten?`, a: `Liever niet. Je moet daarvoor op de rand van het dak zijn, en daar val je het makkelijkst. Kit houdt een gevelpan ook niet goed tegen de wind, en het maakt het later lastiger om hem netjes vast te zetten. Stuur liever een foto via WhatsApp.` },
    ],
  },
  {
    slug: `bladvanger-dakgoot`,
    datum: `2026-11-09`,
    titel: `Bladvanger of gaas in je dakgoot?`,
    h1: `Bladvanger of gaas in je dakgoot: helpt dat tegen een volle goot?`,
    metaTitle: `Gaas of bladvanger in de dakgoot: zin? | Spoed Dak Service`,
    metaDescription: `Helpt een gaas, borstel of bolletje in je dakgoot tegen blad? Soms wel, maar je goot moet nog steeds schoon. Zo zie je wat bij jouw goot past en waar het misgaat.`,
    intro: `In de herfst zit je goot zo weer vol blad, en dan ligt een gaas of een bladvanger voor de hand. Dat kan helpen, maar het lost niet alles op, en soms maakt het het zelfs lastiger. Hieronder lees je welke soorten er zijn, wanneer ze zin hebben en waar je op moet letten.`,
    secties: [
      { kop: `Welke soorten er zijn`, tekst: [
        `Een bolletje of korfje van draad in de uitloop naar de regenpijp. Dat houdt blad uit de regenpijp, zodat die niet verstopt raakt.`,
        `Een gaas of rooster over de hele goot. Dat ligt bovenop de goot en houdt grof blad tegen, zodat het eroverheen waait of erop blijft liggen.`,
        `Een borstel die in de goot ligt. Het water loopt tussen de haren door, en het blad blijft er bovenop hangen.`,
      ] },
      { kop: `Wat het wel doet`, tekst: [
        `Een gaas of borstel houdt grote bladeren en takjes uit de goot. Staat er één boom met groot blad naast je huis, dan blijft je goot daardoor langer schoon. Een bolletje in de uitloop zorgt dat de regenpijp niet verstopt raakt, en een verstopte pijp is lastiger te verhelpen dan een volle goot.`,
      ] },
      { kop: `Waar het misgaat`, tekst: [
        `Fijn spul gaat er gewoon doorheen. Dennennaalden, zaadjes, mos van het dak en zand dat van oude pannen afspoelt, komen toch in de goot. Dan ligt het vuil onder het gaas, en is het lastiger weg te halen. Op een gaas of borstel blijft nat blad ook liggen, en dat wordt een mat waar het water bij een bui overheen loopt. En een bolletje in de uitloop raakt zelf ook vol. Dan loopt de goot over, terwijl de regenpijp er schoon uitziet. Lees ook <a href="/kennisbank/dakgoot-loopt-over/">dakgoot loopt over</a>.`,
      ] },
      { kop: `Wanneer het zin heeft`, tekst: [
        `Bij een lage goot onder één of twee bomen met groot blad, zoals een eik, esdoorn of kastanje, helpt een gaas vaak goed. Bij veel dennen, bij een goot vol mos of bij een bakgoot of kilgoot helpt het weinig, want daar komt vooral fijn vuil in. Daar is de goot op tijd leegmaken beter. Hoe vaak dat moet, lees je bij <a href="/kennisbank/hoe-vaak-dakgoot-reinigen/">hoe vaak dakgoot reinigen</a>.`,
      ] },
      { kop: `Waar je op let`, tekst: [
        `Kijk na een flinke bui of het water nog in de goot loopt, en niet over het gaas heen. Haal het blad dat erbovenop ligt weg, en kijk een keer per jaar onder het gaas. Ga voor een hoge goot niet zelf op de ladder staan. Hoe je een lage goot veilig zelf doet, lees je bij <a href="/kennisbank/dakgoot-zelf-schoonmaken/">dakgoot zelf schoonmaken</a>.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Als ik je goot leegmaak, haal ik ook het vuil onder een gaas of uit een borstel weg, als ik erbij kan, en maak ik de uitloop naar de regenpijp vrij. Zit er een bolletje in de uitloop, dan kijk ik of dat niet zelf de verstopping is. Ik zeg je eerlijk of een gaas bij jouw goot zin heeft, of dat je beter af bent met de goot op tijd leegmaken. Zie <a href="/diensten/goten-reinigen/">goten reinigen</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Een goot leegmaken kost bij mij ${inclBtw("goot_reinigen")} voor één goot, bijvoorbeeld alleen de voorgoot. Voor beide goten of een groter huis hoor je de prijs vooraf. Stuur gerust een foto van je goot vanaf de straat.`,
      ] },
    ],
    dienst: { label: `Bekijk: goten reinigen`, href: `/diensten/goten-reinigen/` },
    faq: [
      { v: `Hoeft mijn goot met een gaas erop niet meer schoon?`, a: `Toch wel. Een gaas houdt grof blad tegen, maar fijn vuil, naalden en mos komen er toch onder. Meestal hoeft de goot dan minder vaak leeg, maar af en toe blijft nodig. Kijk na de herfst of het water nog goed wegloopt.` },
      { v: `Mijn goot loopt over, maar er zit een bolletje in de uitloop. Hoe kan dat?`, a: `Dan zit het bolletje waarschijnlijk zelf vol blad. Het water kan dan niet meer de regenpijp in en loopt over de rand van de goot. Is het bolletje schoongemaakt, dan loopt het water vaak meteen weer weg.` },
      { v: `Helpt een gaas tegen dennennaalden?`, a: `Meestal niet goed. Naalden zijn dun en glijden door de meeste gazen en borstels heen, of blijven erin steken. Staat je huis tussen de dennen, dan is de goot op tijd leegmaken vaak beter.` },
    ],
  },
  {
    slug: `schoorsteen-na-storm`,
    datum: `2026-11-09`,
    titel: `Schoorsteen beschadigd na storm?`,
    h1: `Schoorsteen beschadigd na een storm: kap scheef, lood los of stenen los`,
    metaTitle: `Schoorsteen beschadigd na storm: wat nu? | Spoed Dak Service`,
    metaDescription: `Staat de kap op je schoorsteen scheef, ligt er lood los of vallen er stenen na een storm? Zo kijk je veilig, wat je meteen doet en wat er gerepareerd moet worden.`,
    intro: `Een schoorsteen steekt boven het dak uit, en daar pakt de wind hem van alle kanten. Na een flinke storm zie je soms dat de kap scheef staat, dat er een strook lood omhoog staat of dat er stukjes steen of voeg in de goot of op de stoep liggen. Hieronder lees je hoe je dat veilig bekijkt, wanneer het spoed is en wat er gemaakt moet worden.`,
    secties: [
      { kop: `Eerst veilig`, tekst: [
        `Liggen er stenen of stukken voeg op de stoep, of staat de schoorsteen zichtbaar scheef, blijf dan uit de buurt van die kant van het huis en zet de auto ergens anders neer. Dreigt er iets te vallen boven de stoep of de weg, bel dan 112, dan kan de brandweer de plek afzetten. Ga zelf niet het dak op en zet geen ladder tegen de schoorsteen of de goot. Wat je binnen meteen kunt doen als het lekt, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Zo kijk je vanaf de straat`, tekst: [
        `Ga aan de overkant van de straat staan, of kijk vanuit een raam boven, en zoom met je telefoon in op de schoorsteen. Let op vier dingen: staat de kap of de afdekplaat bovenop nog recht, ligt het lood aan de voet nog plat over de pannen, zitten er gaten in de voegen of ontbreken er stenen, en liggen de pannen rond de schoorsteen nog op hun plek. Maak er een paar foto's van, ook van wat er op de grond ligt.`,
      ] },
      { kop: `Wat je vaak ziet na een storm`, tekst: [
        `Een kap of afdekplaat die scheef staat of los ligt. Die zit vaak met een paar schroeven of klemmen vast, en na jaren roesten die door. Een losse kap kan bij de volgende storm van het dak waaien, en zonder kap regent het in het kanaal.`,
        `Lood dat omhoog staat of is losgescheurd. Het lood aan de voet van de schoorsteen zorgt dat het water over de pannen wegloopt. Staat er een strook open, dan waait de regen erachter en zie je binnen een natte plek naast de schoorsteen. Lees ook <a href="/kennisbank/lood-op-dak/">lood op je dak</a>.`,
        `Losse stenen of voegen bovenin. Het bovenste stuk van een schoorsteen krijgt de meeste regen en wind. Brokkelen de voegen al, dan kan een storm er stukken uit trekken.`,
        `Een band of beugel van een oude antenne die is losgetrokken. Hangt die nog aan de schoorsteen, dan trekt hij bij elke windstoot aan het metselwerk en het lood. Zie <a href="/diensten/antenne-verwijderen/">antenne of schotel weghalen</a>.`,
      ] },
      { kop: `Is het spoed?`, tekst: [
        `Ja, als er stenen dreigen te vallen, als de schoorsteen zichtbaar scheef staat, of als het binnen naast de schoorsteen druppelt. Bel of app me dan met een foto. Staat alleen de kap een beetje scheef en blijft het binnen droog, dan kan het meestal een paar dagen wachten. Wacht niet tot de volgende storm, want dan wordt het vaak erger.`,
      ] },
      { kop: `Stook je op de schoorsteen?`, tekst: [
        `Laat de kachel of open haard dan uit tot de schoorsteen is nagekeken. Er kunnen stukken steen of een losgeraakte kap in het kanaal zijn gevallen, en dan kan de rook niet goed weg. Laat het kanaal nakijken door een schoorsteenveger voordat je weer stookt. Lekt het bij de afvoer van je cv-ketel, kijk dan bij <a href="/kennisbank/lekkage-bij-dakdoorvoer/">lekkage bij een dakdoorvoer</a>.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ik kijk eerst of het veilig is om bij de schoorsteen te werken. Lekt het, dan maak ik de plek eerst dicht. Losgeraakt lood zet ik weer vast of vervang ik, meestal met loodvervanger en met echt lood als je dat liever hebt. Een scheve of losse kap of afdekplaat zet ik weer vast of vervang ik door een die past. Pannen rond de schoorsteen die zijn gaan schuiven, leg ik terug. Zijn de stenen of voegen zelf beschadigd, dan zeg ik dat eerlijk, want metselwerk doe ik niet. Daarvoor heb je een metselaar nodig. Zie ook <a href="/diensten/lood-vervangen/">lood vervangen</a> en <a href="/diensten/stormschade/">stormschade</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Dat hangt af van wat er stuk is en hoe goed ik bij de schoorsteen kan. Een kap vastzetten is iets anders dan nieuw lood rondom. Stuur een foto van de schoorsteen vanaf de straat en, als het lekt, van de natte plek binnen. Dan hoor je vooraf wat het kost. Stormschade valt vaak onder je opstalverzekering, dus maak foto's voordat er iets wordt weggehaald. Lees ook <a href="/kennisbank/daklekkage-verzekering/">daklekkage en je verzekering</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: lood vervangen`, href: `/diensten/lood-vervangen/` },
    faq: [
      { v: `Mag ik de kachel gebruiken als de kap van mijn schoorsteen scheef staat?`, a: `Liever niet tot het is nagekeken. Een scheve kap kan de rook tegenhouden, en er kunnen stukken in het kanaal zijn gevallen. Laat de kachel of haard uit, laat de kap weer goed zetten en laat het kanaal daarna nakijken door een schoorsteenveger.` },
      { v: `Er ligt een stuk steen in mijn tuin. Komt dat van de schoorsteen?`, a: `Vaak wel, zeker als het een stuk baksteen is met een randje voeg eraan. Een stuk dakpan is dunner en heeft aan de achterkant vaak een ribbel of een nokje. Bewaar het stuk, maak er een foto van en kijk vanaf de straat of er bovenin de schoorsteen iets mist. Stuur die foto's via WhatsApp, dan zeg ik wat ik zie.` },
      { v: `Valt een beschadigde schoorsteen onder mijn verzekering?`, a: `Dat hangt af van je polis en van de oorzaak. Waait er bij een storm een kap los of scheurt het lood, dan wordt dat vaak vergoed. Waren de voegen of het lood al lang op, dan zien verzekeraars het meestal als onderhoud. Maak foto's voordat er iets gebeurt en meld het bij je verzekeraar. Van mij krijg je foto's van wat ik aantref en van de reparatie, met een korte omschrijving.` },
    ],
  },
  {
    slug: `huis-gekocht-dak-lekt`,
    datum: `2026-11-09`,
    titel: `Net een huis gekocht en het dak lekt?`,
    h1: `Net een huis gekocht en het dak lekt: wat doe je nu?`,
    metaTitle: `Huis gekocht en het dak lekt: wat nu? | Spoed Dak Service`,
    metaDescription: `Lekt het dak van het huis dat je net hebt gekocht? Zo beperk je eerst de schade, leg je het lek vast voor de verkoper en zoek je uit wie de reparatie betaalt.`,
    intro: `Je hebt net de sleutel, en bij de eerste flinke bui zie je een natte plek op zolder of op het plafond. Dat is schrikken, en je vraagt je meteen af of de verkoper dit wist. Hieronder lees je wat je eerst doet, hoe je het lek vastlegt en hoe je uitzoekt wie de reparatie betaalt. Ik ben dakdekker en geen jurist, dus voor dat laatste stuk wijs ik je de weg.`,
    secties: [
      { kop: `Eerst de schade beperken`, tekst: [
        `Zet een emmer onder de druppel, leg handdoeken neer en haal spullen weg, zeker verhuisdozen die nog op zolder staan. Druppelt het bij een lamp of stopcontact, zet dan in de meterkast de groep van die kamer uit. Ga niet zelf het dak op. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Leg alles vast voordat er iets gerepareerd wordt`, tekst: [
        `Maak foto's en een kort filmpje van de natte plek binnen, van de druppel en van het dak vanaf de straat. Schrijf erbij op welke dag het begon en wat voor weer het was. Bewaar ook het koopcontract, de lijst van zaken en eventueel het bouwkundig rapport. Wil de verkoper of je verzekeraar het lek eerst zelf zien, dan heb je zo bewijs van hoe het eruitzag.`,
      ] },
      { kop: `Had de verkoper het moeten melden?`, tekst: [
        `Dat hangt af van wat er in je koopcontract staat en van wat de verkoper wist. Een verkoper moet gebreken die hij kent in de regel melden, en een koper moet zelf ook goed kijken. Was het lek te zien bij de bezichtiging, of staat er in het contract iets over het dak, dan ligt het weer anders. Meld het lek zo snel als je kunt bij de verkoper, het liefst per mail met de foto's erbij. Voor advies kun je terecht bij je rechtsbijstandsverzekering als je die hebt, bij het Juridisch Loket, of je vraagt het na bij je makelaar of notaris.`,
      ] },
      { kop: `Waar het lek vaak zit`, tekst: [
        `Vaak is het geen nieuw lek, maar een plek die bij droog weer niet opviel. Bijvoorbeeld een pan die al langer scheef lag, lood rond de schoorsteen dat los is gaan zitten, of een goot die vol blad zit en overloopt. Een verse natte plek naast een oude, droge kring zegt vaak dat het al eerder heeft gelekt. Dat is handig om te weten, maar of het de verkoper iets aangaat, hangt af van wat hij wist. Lees ook <a href="/kennisbank/vochtplek-plafond/">vochtplek in het plafond</a> en <a href="/kennisbank/daklekkage-opsporen/">daklekkage opsporen</a>.`,
      ] },
      { kop: `Wacht niet te lang met repareren`, tekst: [
        `Ook als nog niet duidelijk is wie betaalt, wil je niet dat het bij elke bui natter wordt. Het is vaak verstandig om het lek eerst te laten dichtmaken of tijdelijk te laten afdekken, nadat je hebt vastgelegd hoe het eruitzag. Wil de verkoper het eerst zien, laat hem dan weten dat het binnen druppelt en spreek snel een moment af. Bewaar de rekening van de reparatie.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ik zoek waar het water echt binnenkomt en maak het lek dicht. Daarbij maak ik foto's van wat ik aantref en van de reparatie, met een korte omschrijving van wat er mis was. Die kun je aan de verkoper, je makelaar of je verzekeraar laten zien. Zie ik dat de plek al langer lekt, bijvoorbeeld aan zacht hout of oude kringen, dan zeg ik dat eerlijk. Wil je meteen weten hoe de rest van je dak erbij ligt, dan kan dat met de <a href="/dak-apk/">Dak-APK</a>: een rapport met foto's van je hele dak, voor ${apkPrijs}.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Een daklek opsporen en dichtmaken kost bij mij ${inclBtw("daklekkage")}. Is er meer nodig, zoals nieuw lood of een groter stuk dak, dan hoor je dat en de prijs voordat ik verder ga. Stuur een foto van de natte plek en van je dak vanaf de straat via WhatsApp.`,
      ] },
    ],
    dienst: { label: `Bekijk: daklekkage opsporen en repareren`, href: `/diensten/daklekkage/` },
    faq: [
      { v: `Kan ik de kosten van de reparatie bij de verkoper terughalen?`, a: `Soms wel. Dat hangt af van je koopcontract, van wat de verkoper wist en van wat je bij de bezichtiging had kunnen zien. Meld het zo snel mogelijk bij de verkoper, met foto's en de datum, en vraag advies bij je rechtsbijstandsverzekering of het Juridisch Loket. Bewaar de rekening en de foto's van de reparatie.` },
      { v: `Moet ik met repareren wachten tot de verkoper heeft gekeken?`, a: `Druppelt het binnen, wacht dan niet te lang, want de schade wordt bij elke bui groter. Maak eerst goede foto's en laat de verkoper weten dat het lekt. Wil hij het zelf zien, spreek dan snel een moment af. Lukt dat niet op korte termijn, dan kan ik het eerst tijdelijk afdekken, zodat het binnen droog blijft.` },
      { v: `Ik heb het huis laten keuren. Waarom staat het lek niet in het rapport?`, a: `Een bouwkundige keuring is een momentopname. Op een droge dag zie je een lek vaak niet, en een keurder kan niet altijd van dichtbij naar elk stuk van het dak kijken. Kijk in je rapport wat er over het dak staat, bijvoorbeeld over de leeftijd van de pannen of het lood. Heb je vragen over het rapport, stel ze dan aan de keurder.` },
    ],
  },
  {
    slug: `dakgoot-zink-of-kunststof`,
    datum: `2026-11-09`,
    titel: `Dakgoot vervangen: zink of kunststof?`,
    h1: `Dakgoot vervangen: zink of kunststof, en wat past bij jouw huis?`,
    metaTitle: `Dakgoot vervangen: zink of kunststof? | Spoed Dak Service`,
    metaDescription: `Moet je dakgoot vervangen worden: zink of kunststof? Het verschil in levensduur, onderhoud en uiterlijk, en wat past bij jouw huis en dat van de buren.`,
    intro: `Is je dakgoot op, dan moet je kiezen: weer zink, of kunststof. Allebei kunnen ze goed werken, maar ze verschillen in hoe lang ze meegaan, hoe ze eruitzien en wat ze nodig hebben. Hieronder lees je waar het verschil zit en waar ik naar kijk als ik je help kiezen.`,
    secties: [
      { kop: `Moet hij er echt uit?`, tekst: [
        `Vaak niet. Lekt een goot op één naad, een hoek of bij de uitloop naar de regenpijp, en is de rest nog goed, dan is repareren meestal genoeg. Lees dan eerst <a href="/kennisbank/zinken-dakgoot-lekt/">zinken dakgoot lekt</a> of <a href="/kennisbank/kunststof-dakgoot-lekt/">kunststof dakgoot lekt</a>. Vervangen is pas slimmer als de goot op veel plekken lek, dun of bros is, of als hij blijft doorhangen. Hoe je dat ziet, lees je in <a href="/kennisbank/hoe-lang-gaat-een-dakgoot-mee/">hoe lang gaat een dakgoot mee</a>.`,
      ] },
      { kop: `Zink: lang mee en klassiek`, tekst: [
        `De stukken van een zinken goot worden aan elkaar gesoldeerd, dus er zitten geen losse verbindingen met rubbers in. Lekt er later een naad, dan is die meestal opnieuw te solderen. Zink is grijs en mat en wordt na een paar jaar donkerder. Bij oudere huizen en bij een monument past zink vaak het best.`,
        `Zink zet uit als het warm is en krimpt als het koud is. Een lange goot moet daarom ergens kunnen werken, anders trekt hij na jaren een naad los. Daar let ik op bij het ophangen.`,
      ] },
      { kop: `Kunststof: licht en weinig onderhoud`, tekst: [
        `Een kunststof goot is licht, roest niet en hoeft niet geschilderd te worden. De stukken zitten met verbindingsstukken in elkaar, met een rubber of lijm erin. Na veel jaren in de zon wordt kunststof stugger, en dan kan een hoekstuk of eindstuk eerder scheuren of een verbinding gaan lekken. Kunststof is er in grijs, wit, zwart en bruin, en past goed bij veel huizen van na de oorlog en bij nieuwbouw. Meestal is het ook voordeliger dan zink.`,
      ] },
      { kop: `Waar ik naar kijk als ik je help kiezen`, tekst: [
        `Wat er nu hangt en hoe oud je huis is. Hangt er zink en is het huis van voor de oorlog, dan past zink er vaak het best bij.`,
        `Wat de buren hebben. In een rij huizen loopt de goot vaak door. Kies je iets anders dan de buren, dan zit er op de grens een overgangsstuk, en zink en kunststof werken bij warmte en kou niet even veel. Zo'n overgang moet goed gemaakt worden, anders laat hij na een paar jaar los. Lees ook <a href="/kennisbank/gedeelde-dakgoot-lekt/">gedeelde dakgoot lekt</a>.`,
        `Of het een hangende goot is of een bakgoot. Een bakgoot ligt in de rand van het dak, en dat is een andere klus. Lees daarvoor <a href="/kennisbank/bakgoot-lekt/">bakgoot lekt</a>.`,
        `Of je in een monument of een beschermd stadsgezicht woont. Dan mag je niet zomaar ander materiaal gebruiken. Vraag het eerst na bij de gemeente.`,
      ] },
      { kop: `Ook de regenpijp en de beugels`, tekst: [
        `Komt er een nieuwe goot, kijk dan meteen naar de regenpijp en de beugels. Een nieuwe goot aan een oude regenpijp kan prima, maar de aansluiting moet passen. Hangt er aan een lange goot maar één regenpijp en loopt hij bij een stortbui over, dan is dit een goed moment om een tweede uitloop te overwegen. Zie <a href="/diensten/regenpijp-vervangen/">regenpijp vervangen</a>.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ik kijk eerst of vervangen echt nodig is. Is dat zo, dan bespreek ik met je wat bij je huis past. Daarna haal ik de oude goot weg, zet ik de beugels op afschot naar de regenpijp en hang ik de nieuwe goot op. Zink soldeer ik aan elkaar, bij kunststof gebruik ik passende verbindingsstukken. Tot slot kijk ik of de uitloop goed aansluit en of het water van onder de pannen in de goot loopt. Zie <a href="/diensten/dakgoot-vervangen/">dakgoot repareren of vervangen</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Dat hangt af van hoe lang de goot is, welk materiaal je kiest, hoe hoog hij hangt en of de regenpijp mee moet. Stuur een foto van je huis vanaf de straat, met de goot en de regenpijp erop, dan hoor je vooraf wat het kost. Je weet de prijs voordat ik begin.`,
      ] },
    ],
    dienst: { label: `Bekijk: dakgoot repareren of vervangen`, href: `/diensten/dakgoot-vervangen/` },
    faq: [
      { v: `Wat gaat langer mee, zink of kunststof?`, a: `Als hij goed hangt en op tijd wordt leeggemaakt, houdt zink het meestal langer vol. Kunststof wordt na veel jaren in de zon stugger, en dan breekt een hoek of eindstuk sneller. Maar een goed opgehangen kunststof goot doet het ook lang. Hoe lang het bij jou wordt, hangt vooral af van het ophangen en het onderhoud.` },
      { v: `Kan ik een zinken goot laten vervangen door kunststof?`, a: `Bij een hangende goot kan dat meestal. Woon je in een monument of in een beschermd stadsgezicht, vraag dan eerst bij de gemeente of het mag. Loopt je goot door naar die van de buren, dan maak ik op de grens een nette overgang. Stuur een foto van je huis en dat van de buren vanaf de straat.` },
      { v: `Kan alleen de voorgoot vervangen worden?`, a: `Ja. De voorgoot en de achtergoot zijn twee aparte goten. Is de achterste nog goed, dan kan die blijven hangen. Ik kijk wel even naar de andere goot, zodat je weet hoe die erbij ligt.` },
    ],
  },
  {
    slug: `lekkage-na-dakwerk-buren`,
    datum: `2026-11-09`,
    titel: `Lekt het sinds de buren hun dak lieten doen?`,
    h1: `Lekt het bij jou sinds er aan het dak van de buren is gewerkt?`,
    metaTitle: `Lekkage na dakwerk bij de buren | Spoed Dak Service`,
    // 09-12-2026 ronde 1: omschrijving korter dan 155 tekens, zodat Google hem niet afkapt (scan 09-12: 168 tot 170 tekens).
    metaDescription: `Lekt het sinds de buren een nieuw dak, goot of zonnepanelen kregen? Vaak zit het op de grens of bij een pan waar iemand op stond. Zo pak je het aan.`,
    intro: `De buren hebben hun dak laten vernieuwen, een nieuwe goot gekregen of zonnepanelen laten leggen, en kort daarna lekt het bij jou. Dat is geen toeval: in een rij huizen liggen de daken tegen elkaar aan, en wie bij de buren werkt, komt vaak ook aan de rand van jouw dak. Hieronder lees je waar het dan meestal lekt, hoe je ziet of het met dat werk te maken heeft en hoe je het met de buren regelt.`,
    secties: [
      { kop: `Lekt het nu? Eerst dit`, tekst: [
        `Zet een emmer onder de druppel, haal spullen weg en maak foto's van de natte plek, met de datum erbij. Ga niet zelf het dak op, en ook niet op een steiger die er nog van de buren staat. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Waarom werk bij de buren jouw dak kan raken`, tekst: [
        `Bij rijtjeshuizen en twee-onder-een-kappers lopen de pannen, de nok en de goot vaak gewoon over de grens door. Wie bij de buren werkt, moet die overgang openmaken en daarna weer dicht. En om bij de grens of de nok te komen, stapt een dakdekker of installateur soms een stukje op jouw dak.`,
      ] },
      { kop: `Waar het daarna meestal lekt`, tekst: [
        `Op de grens tussen de twee daken. Krijgen de buren nieuwe pannen, dan liggen er op de grens twee soorten pannen naast elkaar. Die passen niet vanzelf op elkaar, en daarom hoort daar een overgang die het water tegenhoudt. Is die niet goed gemaakt, dan loopt het water erlangs naar jouw kant. Meer over lekken op de grens lees je in <a href="/kennisbank/lekkage-muur-buren/">lekkage langs de muur met de buren</a>.`,
        `Bij de nok. Is bij de buren de nok opnieuw gelegd en bij jou niet, dan zit de zwakke plek waar de nieuwe vorsten op je oude nok aansluiten. Soms is daar bij het werk ook oude specie losgeraakt. Zie <a href="/kennisbank/nokvorsten-los/">losse nokvorsten</a>.`,
        `Een pan waar iemand op heeft gestaan. Een pan kan dan barsten of net uit de sluiting schuiven. Vanaf de straat zie je dat vaak niet, maar bij de volgende flinke bui loopt het water eronder door.`,
        `In de goot. Hebben de buren een nieuwe goot gekregen, dan zit er op de grens een nieuwe verbinding met jouw goot. Lekt die, of liggen de twee stukken niet op één lijn, dan blijft daar water staan of loopt het langs de muur. Lees <a href="/kennisbank/gedeelde-dakgoot-lekt/">gedeelde dakgoot lekt</a>.`,
        `Bij zonnepanelen van de buren. Liggen de panelen vlak bij de grens, dan kan er bij het plaatsen een pan zijn verschoven of gebroken, of loopt er een kabel onder de pannen door. Zie <a href="/kennisbank/lekkage-bij-zonnepanelen/">lekkage bij zonnepanelen</a>.`,
      ] },
      { kop: `Zo zie je of het met het werk te maken heeft`, tekst: [
        `Kijk wanneer het begon. Bleef het voor het werk droog en wordt het nu bij een flinke bui nat, dan ligt een verband voor de hand. Kijk op zolder waar de natte plek zit: vlak langs de muur met de buren of onder de nok wijst naar de grens. Ga dan aan de overkant van de straat staan en maak met de zoom van je telefoon een foto van beide daken. Soms zie je dan al een pan die scheef ligt of een strook die openstaat.`,
      ] },
      { kop: `Praat eerst met de buren`, tekst: [
        `Laat je buren de foto's zien en vraag wie het werk heeft gedaan. Komt het lek door dat werk, dan is het in de regel netjes als hun dakdekker of installateur terugkomt om het te herstellen. Een goed bedrijf wil dat meestal ook zelf, want het gaat om zijn eigen werk. Spreek wel af wanneer, want elke bui maakt de schade binnen groter. Huur je, meld het dan ook bij je verhuurder.`,
      ] },
      { kop: `Komt hun dakdekker niet, of twijfel je?`, tekst: [
        `Dan kom ik kijken. Ik zoek waar het water binnenkomt, aan jouw kant en op de grens, en maak foto's van wat ik aantref, met een korte omschrijving erbij. Daarmee kun je je buren of hun dakdekker laten zien wat er mis is. Lekt het nu en kan het niet wachten, dan maak ik het eerst waterdicht. Wie de rekening krijgt, spreken jullie samen af. Zie ook <a href="/diensten/daklekkage/">daklekkage opsporen en repareren</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Een verschoven of gebarsten pan terugleggen of vervangen valt meestal onder een kleine reparatie: ${inclBtw("dakpan")}. Moet ik zoeken waar het water binnenkomt en het lek dichtmaken, dan is het meestal een gerichte lekreparatie: ${inclBtw("daklekkage")}. Je hoort vooraf de vaste prijs, zodat je met je buren kunt afspreken wie wat betaalt.`,
      ] },
    ],
    dienst: { label: `Bekijk: daklekkage & spoed`, href: `/diensten/daklekkage/` },
    faq: [
      { v: `De buren zeggen dat het al lekte voordat hun dak gedaan werd. Wat nu?`, a: `Dat kan ook zo zijn. Daarom zijn foto's met een datum zo handig, van voor en na het werk als je die hebt. Ik kijk waar het water echt binnenkomt en zeg eerlijk wat ik zie, ook als het met het werk van de buren niets te maken heeft. Komen jullie er samen niet uit, dan kun je advies vragen bij buurtbemiddeling of bij je rechtsbijstandsverzekering, als je die hebt.` },
      { v: `Mijn buren gaan hun dak laten vernieuwen. Moet ik iets regelen?`, a: `Praat er vooraf even over. Vraag hoe de overgang op de grens gemaakt wordt en of er iemand op jouw dak moet staan. Maak voor het werk een paar foto's van je dak vanaf de straat en van je zolder langs de muur met de buren, dan heb je later iets om mee te vergelijken. Is jouw dak net zo oud, dan kan het handig zijn om de grens of de nok in één keer mee te laten nemen.` },
      { v: `Is een lek na werk bij de buren spoed?`, a: `Druppelt het binnen, of zit de natte plek bij een lamp of stopcontact, dan wel: bel of app me met een foto. Is het een vochtige plek langs de muur die alleen na harde regen terugkomt, dan heb je meestal een paar dagen om het met de buren te regelen. Laat het niet de hele winter zitten.` },
    ],
  },
  {
    slug: `dakgoot-schoonmaken-in-de-winter`,
    datum: `2026-11-09`,
    titel: `Dakgoot schoonmaken in de winter?`,
    h1: `Dakgoot schoonmaken in de winter: kan dat nog, en wanneer wacht je beter?`,
    metaTitle: `Dakgoot schoonmaken in de winter? | Spoed Dak Service`,
    metaDescription: `Is het blad gevallen en zit je goot nog vol? Ook in de winter kan een goot leeg, op een droge dag zonder ijs. Zo zie je of het nog moet en waarom wachten tot het voorjaar riskant is.`,
    intro: `Veel mensen denken pas aan hun dakgoot als het blad al gevallen is en de eerste vorst eraan komt. Is het dan te laat? Meestal niet. Hieronder lees je wanneer een goot in de winter nog leeg kan, wanneer je beter even wacht en waarom het niet tot het voorjaar moet blijven liggen.`,
    secties: [
      { kop: `Kan het nog?`, tekst: [
        `Ja, meestal wel. Een goot leegmaken kan ook in december of januari, zolang het droog is en er geen ijs in de goot of sneeuw op het dak ligt. Na de bladval is het zelfs een goed moment, want dan ligt er een paar weken later niet alweer een nieuwe laag in.`,
      ] },
      { kop: `Wanneer je beter even wacht`, tekst: [
        `Ligt er ijs in de goot of sneeuw op het dak, dan wacht ik tot het gedooid is. Bevroren blad zit vast in de goot, en wie het eruit hakt, beschadigt zo een zinken naad of een kunststof goot die door de kou bros is. Bij harde wind, of als de ladder op een gladde ondergrond moet staan, plan ik het ook op een andere dag. Dat geldt net zo goed als je het zelf wilt doen.`,
      ] },
      { kop: `Waarom je niet tot het voorjaar wacht`, tekst: [
        `Een volle goot houdt water vast. Gaat het vriezen, dan zet dat water uit en drukt het naden en hoeken open, vooral bij zinken goten en bij een goot die een beetje doorhangt. Bij dooi kan het smeltwater nergens heen en loopt het terug onder de pannen of achter de goot langs de muur. Meer daarover lees je in <a href="/kennisbank/ijspegels-aan-dakgoot/">ijspegels aan je dakgoot</a> en <a href="/kennisbank/water-achter-dakgoot/">water achter de dakgoot</a>.`,
      ] },
      { kop: `Zo zie je of je goot nog vol zit`, tekst: [
        `Kijk tijdens een bui vanaf de straat. Loopt het water over de voorkant van de goot, of komt er bijna niets uit de regenpijp, dan zit hij vol. Steken er plantjes of mos boven de goot uit, dan blijft er ook water in staan. Hoe vaak een goot leeg moet, lees je in <a href="/kennisbank/hoe-vaak-dakgoot-reinigen/">hoe vaak dakgoot reinigen</a>.`,
      ] },
      { kop: `Zelf doen in de winter?`, tekst: [
        `Een lage goot aan een berging of een overkapping kun je op een droge dag zelf leegmaken. Hoe je dat veilig doet, lees je in <a href="/kennisbank/dakgoot-zelf-schoonmaken/">dakgoot zelf schoonmaken</a>. Een goot op hoogte laat je in de winter beter liggen. Een ladder op natte tegels of tegen een koude, gladde goot glijdt snel weg.`,
      ] },
      { kop: `Hoe ik het in de winter doe`, tekst: [
        `Ik maak de goot leeg op een droge dag zonder ijs in de goot, maak de uitloop naar de regenpijp vrij en kijk meteen of er een naad of hoek lekt of dat de goot ergens doorhangt. Zie ik dat de vorst al een naad heeft opengedrukt, dan zeg ik dat eerlijk. Solderen of een goot van binnen coaten doe ik alleen als het droog is en niet vriest, want anders hecht het niet. Dan maak ik de goot eerst leeg, zodat het water weer naar de regenpijp loopt, en kom ik op een droge dag terug.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Een goot schoonmaken kost bij mij ${inclBtw("goot_reinigen")} voor één goot, bijvoorbeeld alleen de voorgoot: goot leeg, de uitloop naar de regenpijp vrij en de troep gaat mee. Voor beide goten of een groter huis hoor je de prijs vooraf. Stuur gerust eerst een foto van je goot vanaf de straat. Zie ook <a href="/diensten/goten-reinigen/">dakgoot schoonmaken</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: dakgoot schoonmaken`, href: `/diensten/goten-reinigen/` },
    faq: [
      { v: `Is het erg als mijn goot de hele winter vol blijft zitten?`, a: `Het hoeft niet meteen mis te gaan, maar de kans op schade wordt groter. Bij elke flinke bui loopt hij over langs je muur, en bij vorst kan het ijs een naad of hoek openduwen. Is de goot nu leeg, dan heb je daar de rest van de winter veel minder last van.` },
      { v: `Kun je in de winter ook mijn regenpijp vrijmaken?`, a: `Zit de prop bovenin, bij de uitloop van de goot, dan maak ik die vrij als ik de goot leegmaak. Is de pijp lager bevroren, dan wacht ik tot het dooit, want ijs in een pijp krijg je er niet uit zonder iets te beschadigen.` },
      { v: `Wanneer laat ik mijn goot het beste leegmaken?`, a: `Het liefst als het meeste blad gevallen is, in november of begin december. Dan blijft hij de rest van de winter vaak schoon. Staan er dennen of veel bomen vlak bij je huis, dan is het slim om in het voorjaar nog een keer te laten kijken.` },
    ],
  },
  {
    slug: `dakgoot-schoonmaken-huurder-of-verhuurder`,
    datum: `2026-11-09`,
    titel: `Dakgoot schoonmaken: huurder of verhuurder?`,
    h1: `Wie maakt de dakgoot schoon: de huurder of de verhuurder?`,
    metaTitle: `Goot schoonmaken: huurder of verhuurder? | Spoed Dak Service`,
    metaDescription: `Huur je en zit de dakgoot vol? Een lage goot waar je veilig bij kunt, is vaak jouw klus, een goot op hoogte meestal die van de verhuurder. Zo zit het en zo regel je het.`,
    intro: `Huur je je huis en loopt de dakgoot bij een bui over, dan wil je weten wie hem moet laten schoonmaken: jij of je verhuurder. Dat hangt af van je huurcontract en van hoe goed je bij de goot kunt. Hieronder lees je hoe het meestal zit, wat je zelf kunt doen en wat ik doe als een huurder of een verhuurder me belt.`,
    secties: [
      { kop: `Hoe het meestal zit`, tekst: [
        `In de regel zijn kleine dingen die je makkelijk en veilig zelf kunt doen voor de huurder. Denk aan het gootje van een lage berging of een overkapping, waar je vanaf de grond of een trapje bij kunt. Een dakgoot op hoogte, waar een lange ladder of een steiger voor nodig is, hoort meestal bij de verhuurder. Dat geldt ook voor een goot die lekt, doorhangt of los zit: repareren is in de regel de zaak van de eigenaar.`,
        `Wat er bij jou precies geldt, staat in je huurcontract. Twijfel je, vraag het dan na bij je verhuurder of kijk bij het Juridisch Loket.`,
      ] },
      { kop: `Huur je van een woningcorporatie?`, tekst: [
        `Kijk dan op hun website bij onderhoud of reparaties. Daar staat vaak precies wie wat doet, en soms kun je voor klein onderhoud, zoals de goot, een onderhoudsabonnement afsluiten. Huur je van een particuliere verhuurder, meld het dan gewoon met een foto.`,
      ] },
      { kop: `Zo meld je het`, tekst: [
        `Maak tijdens of vlak na een bui een foto of filmpje van de goot die overloopt. Wordt het binnen of tegen de muur nat, maak daar dan ook een foto van. Stuur het naar je verhuurder, met de datum erbij, en bewaar dat bericht. Loopt het water al naar binnen, zeg dat er dan duidelijk bij, want dan is het geen klein klusje meer. Lees ook <a href="/kennisbank/lekkage-huurhuis/">lekkage in een huurhuis</a>.`,
      ] },
      { kop: `Zelf schoonmaken? Alleen als het veilig kan`, tekst: [
        `Een lage goot aan een berging of een overkapping kun je vaak zelf leegmaken. Hoe je dat veilig doet, lees je in <a href="/kennisbank/dakgoot-zelf-schoonmaken/">dakgoot zelf schoonmaken</a>. Een goot op de eerste verdieping of hoger laat je beter liggen, ook als je het zelf zou mogen. Van een ladder tegen een volle, natte goot val je zo.`,
      ] },
      { kop: `Wat ik doe als een huurder of verhuurder belt`, tekst: [
        `Ben je verhuurder, dan spreek ik een moment af met je huurder, zodat je er zelf niet bij hoeft te zijn. Ben je huurder en wil je het zelf laten doen, bijvoorbeeld omdat het in je contract staat of omdat je verhuurder dat goed vindt, dan kan dat ook. Zie ik bij het schoonmaken dat de goot lekt of los hangt, dan zeg ik dat eerlijk en maak ik er een foto van, zodat je het aan je verhuurder kunt laten zien.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Eén goot schoonmaken, bijvoorbeeld alleen de voorgoot, kost bij mij ${inclBtw("goot_reinigen")}: goot leeg, de uitloop naar de regenpijp vrij en de troep gaat mee. Voor beide goten of een groter huis hoor je de prijs vooraf. Zo kunnen huurder en verhuurder vooraf afspreken wie de rekening krijgt. Zie ook <a href="/diensten/goten-reinigen/">dakgoot schoonmaken</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: dakgoot schoonmaken`, href: `/diensten/goten-reinigen/` },
    faq: [
      { v: `Mijn verhuurder reageert niet en de goot loopt bij elke bui over. Wat nu?`, a: `Stuur nog een keer een bericht met foto's en de datum, en bewaar alles. Loopt het water naar binnen, zet dat er dan duidelijk bij. Reageert je verhuurder ook dan niet, kijk dan bij het Juridisch Loket of de Huurcommissie wat je kunt doen. Laat je het zelf doen, spreek dan eerst af wie betaalt, anders blijf je misschien zelf met de rekening zitten.` },
      { v: `Wie betaalt als er door een volle goot schade binnen komt?`, a: `Dat hangt af van de oorzaak en van je contract. Schade aan het huis zelf is meestal iets voor de verhuurder en zijn opstalverzekering, schade aan je eigen spullen voor je eigen inboedelverzekering. Meer lees je in het artikel over een lekkende dakgoot en je verzekering.` },
      { v: `Hoe vaak moet de goot van een huurhuis leeg?`, a: `Net als bij elk ander huis: meestal één keer per jaar, het liefst in het najaar als het blad gevallen is. Staan er bomen vlak bij het huis, dan soms twee keer.` },
    ],
  },
  {
    slug: `plat-dak-lekt-bij-afvoer`,
    datum: `2026-11-09`,
    titel: `Plat dak lekt bij de afvoer?`,
    h1: `Plat dak lekt bij de afvoer: waar het water langs de uitloop naar binnen komt`,
    metaTitle: `Plat dak lekt bij de afvoer? | Spoed Dak Service`,
    metaDescription: `Lekt je platte dak bij de afvoer of vlak bij de regenpijp? Meestal zit het in de aansluiting op de uitloop, of staat de afvoer half dicht. Zo zie je waar het zit.`,
    intro: `Op een plat dak loopt al het regenwater naar één of twee plekken: de afvoer. Daar gaat het water door de rand of door het dak naar de regenpijp. Juist daar komt bij een bui het meeste water samen, en juist daar lekt een plat dak vaak. Binnen zie je dat als een natte plek in een hoek van de aanbouw, de garage of de berging, vaak aan de kant waar de regenpijp zit. Hieronder lees je hoe zo'n afvoer in elkaar zit, waar het lekt en wat eraan te doen is.`,
    secties: [
      { kop: `Lekt het nu? Eerst dit`, tekst: [
        `Zet een emmer onder de druppel en haal spullen weg die niet nat mogen worden. Ga niet op het platte dak staan als het nat of glad is of hard waait. Kun je vanuit een raam boven het dak zien, maak dan een foto van de afvoer en van de plek eromheen. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Zo zit de afvoer van een plat dak in elkaar`, tekst: [
        `Bij de meeste aanbouwen, garages en bergingen zit de afvoer in de dakrand. Het water stroomt door een korte buis door de rand naar buiten, in een bak of trechter aan de gevel, en van daar de regenpijp in. Soms zit de afvoer midden in het dak en gaat de pijp binnen naar beneden. De dakbedekking loopt over de rand van de uitloop heen en zit daarop vast, zodat het water erin loopt en niet eronder. Vaak ligt er een rooster of korf op tegen blad. Op sommige daken zit iets hoger in de rand nog een tweede opening, de noodoverloop, voor als de afvoer verstopt raakt.`,
      ] },
      { kop: `Waar het meestal lekt`, tekst: [
        `Bij de aansluiting op de uitloop. Waar de dakbedekking over de rand van de uitloop valt, kan hij na jaren loslaten of scheuren. Dan loopt het water niet in de buis, maar ernaast, onder de bedekking door naar binnen. Rond de afvoer gaat het hier het vaakst mis.`,
        `Een afvoer die half dicht zit. Blad, mos, zand of grind in de afvoer houdt het water tegen. Dan blijft er na een bui een plas rond de afvoer staan, en dat water zoekt de kleinste kier in de aansluiting op. Lees ook <a href="/kennisbank/water-blijft-staan-op-plat-dak/">water blijft staan op je platte dak</a>.`,
        `De bak of trechter aan de gevel. Loopt die over omdat hij vol zit, of is de regenpijp eronder verstopt, dan loopt het water langs de gevel en soms terug achter de rand. Binnen zie je dan een natte plek bovenin de muur, vlak onder het platte dak.`,
        `Een uitloop die gescheurd of losgeraakt is. Een oude uitloop van zink of kunststof kan na veel jaren scheuren of loskomen van de buis. Ook vorst kan dat doen, als er water in de afvoer bevriest.`,
        `Een pijp die binnen naar beneden gaat. Zit de afvoer midden in het dak en loopt de pijp door je huis, dan kan het ook bij een verbinding in die pijp lekken. Lees dan <a href="/kennisbank/regenpijp-in-de-muur-lekt/">regenpijp in de muur lekt</a>.`,
      ] },
      { kop: `Zo zie je waar het zit`, tekst: [
        `Kijk na een bui vanuit een raam boven naar het dak. Staat er een plas rond de afvoer, of ligt er blad of grind op het rooster, dan loopt het water daar niet goed weg. Kijk buiten ook naar de bak aan de gevel en de regenpijp: komt er bij een bui bijna niets uit de pijp, dan zit er onderweg iets dicht. Zit de natte plek binnen vlak bij de afvoer, in de hoek waar buiten de regenpijp loopt, dan is de aansluiting op de uitloop de eerste plek om te kijken. Zit de natte plek langs de muur van het huis of langs de rand, kijk dan bij <a href="/kennisbank/lekkage-bij-aanbouw/">lekkage bij de aanbouw</a> of <a href="/kennisbank/daktrim-lekt/">plat dak lekt langs de rand</a>.`,
      ] },
      { kop: `Wat je zelf kunt doen`, tekst: [
        `Kun je er veilig bij, bijvoorbeeld vanuit een raam of op een droge dag met een stevige ladder, haal dan het blad en vuil van het rooster en uit de afvoer. Prik niet met iets scherps in de afvoer, want dan maak je zo een gat in de bedekking of de uitloop. Smeer geen kit rond de afvoer: op een natte of vuile ondergrond hecht dat niet, en het maakt een nette reparatie later lastiger. Lekt het daarna nog, stuur me dan een foto via WhatsApp.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ik maak eerst de afvoer, het rooster en de bak aan de gevel leeg, zodat het water weer weg kan. Daarna kijk ik naar de aansluiting van de dakbedekking op de uitloop. Zit die los of is hij gescheurd, dan maak ik die plek schoon en droog en sluit ik de bedekking weer goed op de uitloop aan. Is de uitloop zelf gescheurd of op, dan vervang ik hem. Bij EPDM gaat dat anders dan bij bitumen, lees ook <a href="/kennisbank/epdm-dak-lekt/">EPDM-dak lekt</a>. Is de dakbedekking op veel plekken op, dan zeg ik eerlijk dat een nieuwe bedekking beter is. Zie <a href="/diensten/platte-daken/">platte daken</a> en <a href="/kennisbank/plat-dak-vervangen-of-repareren/">plat dak repareren of vervangen</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Een gerichte reparatie van een lek in een klein plat dak, zoals een losse aansluiting bij de afvoer, kost ${platPrijs}. Zit de afvoer alleen dicht, dan is het vaak een kleinere klus. Moet er een nieuwe uitloop in of een groter stuk dakbedekking, dan kom ik eerst kijken en hoor je vooraf de vaste prijs. Richtprijzen staan op de <a href="/prijzen/">prijzenpagina</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: platte daken (EPDM)`, href: `/diensten/platte-daken/` },
    faq: [
      { v: `Hoe vaak moet de afvoer van een plat dak schoongemaakt worden?`, a: `Meestal één keer per jaar, het liefst laat in de herfst als het blad gevallen is. Staan er bomen bij je huis, of liggen er zonnepanelen op het dak waar blad tussen blijft hangen, dan is twee keer per jaar slimmer. Kijk na een flinke bui of er een plas rond de afvoer blijft staan. Is dat zo, dan zit hij waarschijnlijk half dicht.` },
      { v: `Het druppelt binnen alleen bij een stortbui. Kan dat de afvoer zijn?`, a: `Ja, dat past er goed bij. Bij een gewone bui kan de afvoer het water nog aan. Bij een stortbui komt er in korte tijd veel water, en zit de afvoer half dicht, dan staat het water rond de uitloop hoger dan normaal. Dan komt het bij een kier in de aansluiting die bij gewone regen droog blijft. Kijk tijdens of vlak na een stortbui of er een plas rond de afvoer staat, en stuur me daar een foto van.` },
      { v: `Is een lek bij de afvoer spoed?`, a: `Druppelt het in een kamer, bij een lamp of een stopcontact, of wordt het plafond bol, dan wel: bel of app me met een foto. Lekt het in een berging of garage op een plek waar niets kapot kan, dan kan het vaak een paar dagen wachten. Haal in de tussentijd het blad van de afvoer als je er veilig bij kunt, dan staat er minder water rond de uitloop.` },
    ],
  },
  {
    slug: `verzekering-betaalt-daklekkage-niet`,
    datum: `2026-11-10`,
    titel: `Verzekering betaalt je daklekkage niet?`,
    h1: `Je verzekering betaalt de daklekkage niet: waarom, en wat kun je nog doen?`,
    metaTitle: `Verzekering betaalt daklekkage niet? | Spoed Dak Service`,
    metaDescription: `Wijst je verzekeraar de daklekkage af omdat het onderhoud zou zijn? Zo lees je de afwijzing, zo maak je bezwaar en daarom laat je het lek toch snel maken.`,
    intro: `Je hebt de lekkage gemeld, en je verzekeraar laat weten dat hij niet betaalt. Vaak staat er dan iets als 'achterstallig onderhoud' of 'geleidelijk ontstaan'. Dat is zuur, zeker als je plafond net nat is geworden. Het korte antwoord: lees eerst waarom het is afgewezen, want de reparatie van het dak en de schade binnen worden vaak apart beoordeeld. Ben je het er niet mee eens, dan kun je bezwaar maken. En laat het lek ondertussen gewoon maken. Hieronder lees je hoe dat gaat.`,
    secties: [
      { kop: `Waarom een verzekeraar een daklek afwijst`, tekst: [
        `Een opstalverzekering is meestal bedoeld voor schade die plotseling en onverwacht ontstaat, zoals een storm die pannen van je dak blaast. Een dak dat langzaam slijt, valt daar in de regel niet onder. Dit zijn de redenen die je het vaakst in een afwijzing leest.`,
        `<strong>Onderhoud.</strong> Het lood rond de schoorsteen was na jaren gescheurd, de kit was uitgedroogd of de dakbedekking was op. Dat zien verzekeraars als slijtage die je had kunnen zien aankomen.`,
        `<strong>Geleidelijk ontstaan.</strong> Het lekte al een tijd voordat je het merkte, bijvoorbeeld boven een plafond of achter een knieschot. Ook dat valt bij veel polissen buiten de dekking.`,
        `<strong>Een fout bij de bouw of bij een eerdere reparatie.</strong> Is het dak niet goed gelegd, dan verwijst de verzekeraar je vaak naar wie het werk heeft gedaan. Is je huis nieuw, lees dan <a href="/kennisbank/nieuw-dak-lekt/">je dak is nieuw en lekt al</a>.`,
      ] },
      { kop: `Het dak en de schade binnen zijn twee verschillende dingen`, tekst: [
        `Kijk goed wat er precies is afgewezen. Bij veel polissen betaalt de verzekeraar de reparatie van de oorzaak niet, zoals nieuw lood of een nieuwe pan, maar de waterschade binnen soms wel, als het water plotseling naar binnen kwam. Denk aan een plafond, een muur of een vloer. Schade aan je spullen hoort meestal bij je inboedelverzekering. Staat dat niet duidelijk in de brief, vraag het dan na. Wat er meestal wel en niet onder valt, lees je in <a href="/kennisbank/daklekkage-verzekering/">daklekkage en je verzekering</a>.`,
      ] },
      { kop: `Lees de afwijzing goed`, tekst: [
        `Vraag de afwijzing op papier of per mail, met de reden en het artikel uit je polisvoorwaarden waar de verzekeraar zich op beroept. Leg dat naast je eigen polis. Kijk ook of iemand echt naar je dak heeft gekeken, of dat de beslissing alleen is genomen op foto's van de natte plek binnen.`,
      ] },
      { kop: `Ben je het er niet mee eens?`, tekst: [
        `Reageer schriftelijk en leg uit waarom je denkt dat het wel plotseling ontstond. Bijvoorbeeld omdat het pas begon te lekken na een storm, of omdat je dak kort ervoor nog is nagekeken. Stuur foto's mee en, als je die hebt, een omschrijving van de dakdekker van wat hij op het dak aantrof.`,
        `Blijft de verzekeraar bij zijn besluit, dan kun je een klacht indienen bij de klachtenafdeling van de verzekeraar zelf. Kom je er daarna nog niet uit, dan kun je terecht bij het Klachteninstituut Financiële Dienstverlening (Kifid). Daar gelden eigen regels en termijnen, dus kijk op hun site wat er voor jou geldt.`,
      ] },
      { kop: `Laat het lek toch snel maken`, tekst: [
        `Een afwijzing is geen reden om te wachten. Elke bui maakt de schade binnen groter: natte isolatie, rot hout, schimmel en een plafond dat gaat bollen. Die extra schade wordt meestal ook niet vergoed, juist omdat je van het lek wist. Maak dus eerst foto's van alles, binnen en van je dak vanaf de straat, en laat het daarna maken. Bewaar de rekening en de foto's voor als je toch bezwaar maakt. Lees ook <a href="/kennisbank/daklek-hoe-lang-wachten/">hoe lang kun je wachten met een daklek?</a>`,
      ] },
      { kop: `Wat ik voor je doe`, tekst: [
        `Ik zoek waar het water echt binnenkomt en maak foto's van wat ik aantref, bijvoorbeeld een pan die is weggewaaid, lood dat is losgescheurd of een naad die al lang open zat. Daar schrijf ik een korte omschrijving bij, zonder iets mooier of erger te maken dan het is. Die kun je naar je verzekeraar sturen. Of de schade gedekt is, beslist je verzekeraar, niet ik. Voor de reparatie hoor je vooraf wat het kost. Zie <a href="/diensten/daklekkage/">daklekkage opsporen en repareren</a>.`,
      ] },
      { kop: `Zo voorkom je een volgende afwijzing`, tekst: [
        `Veel afwijzingen gaan over onderhoud dat te lang is blijven liggen. Laat je dak daarom eens in de paar jaar nakijken, en zeker na een flinke storm. Met de <a href="/dak-apk/">Dak-APK</a> krijg je een rapport met foto's van je hele dak, zodat je weet wat er moet gebeuren voordat het gaat lekken.`,
      ] },
    ],
    dienst: { label: `Bekijk: daklekkage opsporen en repareren`, href: `/diensten/daklekkage/` },
    faq: [
      { v: `Betaalt de verzekering de schade binnen als de reparatie van het dak niet wordt vergoed?`, a: `Soms wel. Bij veel polissen valt de reparatie van de oorzaak, zoals versleten lood, er niet onder, maar de waterschade aan je plafond, muur of vloer wel, als het water plotseling naar binnen kwam. Schade aan je spullen hoort meestal bij je inboedelverzekering. Kijk in je polisvoorwaarden of vraag het je verzekeraar.` },
      { v: `Mag ik het lek laten maken voordat de expert is geweest?`, a: `Overleg het eerst met je verzekeraar. Dreigt er meer schade, dan mag je die in de regel beperken, bijvoorbeeld door een open plek tijdelijk te laten afdekken. Maak vooraf foto's van alles en bewaar de kapotte stukken en de rekening.` },
      { v: `Kun jij zeggen of mijn lek onder de verzekering valt?`, a: `Nee, dat beslist je verzekeraar. Ik kan wel laten zien wat ik op je dak aantref, met foto's en een korte omschrijving. Daarmee kan je verzekeraar beter beoordelen wat er is gebeurd.` },
      { v: `Wat is het Kifid?`, a: `Het Klachteninstituut Financiële Dienstverlening. Daar kun je een klacht over je verzekeraar indienen als je er met de verzekeraar zelf niet uitkomt. Je moet eerst bij de klachtenafdeling van je verzekeraar zijn geweest. Op de site van het Kifid lees je hoe het werkt en welke termijnen er gelden.` },
    ],
  },
  {
    slug: `plat-dak-losgewaaid-na-storm`,
    datum: `2026-11-10`,
    titel: `Dakbedekking losgewaaid na storm?`,
    h1: `Dakbedekking van je platte dak losgewaaid na een storm: wat nu?`,
    metaTitle: `Plat dak losgewaaid na storm: wat nu? | Spoed Dak Service`,
    metaDescription: `Staat de rand van je platte dak omhoog, klappert er een baan of ligt er een stuk dakbedekking in de tuin? Zo zie je hoe erg het is en wat je nu doet.`,
    intro: `Na een storm zie je vanuit een raam boven dat de rand van het platte dak op je aanbouw, garage of berging omhoog staat. Of je hoort iets klapperen, of er ligt een stuk dakbedekking in de tuin. Bij een plat dak heeft de wind de meeste grip op de randen en de hoeken. Komt de bedekking daar los, dan kan de wind er bij de volgende windstoot verder onder, en bij regen loopt het water onder de bedekking door naar binnen. Hieronder lees je hoe je inschat hoe erg het is, wat je zelf doet en wat ik eraan doe.`,
    secties: [
      { kop: `Waar het meestal loskomt`, tekst: [
        `<strong>De rand en de daktrim.</strong> Het metalen randprofiel langs de buitenkant houdt de bedekking aan de rand vast. Zit de trim los, dan krult de rand van de bedekking omhoog. Meer daarover lees je in <a href="/kennisbank/daktrim-lekt/">plat dak lekt langs de rand</a>.`,
        `<strong>De hoeken.</strong> Op de hoeken trekt de wind van twee kanten tegelijk. Daar laat een naad of de lijmlaag vaak als eerste los.`,
        `<strong>De naden.</strong> Ligt de bedekking in banen, dan kan een naad bij harde wind open gaan staan, en dan klappert de baan.`,
        `<strong>De strook tegen de muur.</strong> Waar het platte dak tegen de gevel van het huis omhoog loopt, kan de bovenkant loskomen van de muur. Dan loopt het water bij de volgende bui achter de strook naar binnen, vaak vlak langs de muur.`,
      ] },
      { kop: `Zo zie je hoe erg het is`, tekst: [
        `Kijk vanuit een raam boven of vanaf de grond, niet vanaf het dak. Staat er alleen een randje van een paar centimeter omhoog en blijft het binnen droog, dan kan het meestal een paar dagen wachten. Klappert er een hele baan, ligt er een stuk bedekking los of zie je het hout of de isolatie eronder, dan is het spoed, want bij de volgende bui komt het water direct naar binnen. Kijk ook binnen, in de aanbouw of de garage, of het plafond of de muur langs de rand nat wordt.`,
      ] },
      { kop: `Wat je zelf nu doet`, tekst: [
        `Ga niet zelf het dak op zolang het waait. Een plat dak lijkt veilig, maar een natte bedekking is glad en een losse baan brengt je zo uit balans. Haal losse stukken uit de tuin weg, zodat ze niet verder waaien. Zet binnen een bak onder een druppel en haal spullen weg die nat kunnen worden. Leg geen stenen of tegels op het dak om de bedekking vast te houden: die kunnen bij de volgende windstoot verschuiven of eraf waaien, en ze beschadigen de bedekking. Maak foto's van het dak en van de schade binnen, voor je verzekering.`,
      ] },
      { kop: `Wat ik eraan doe`, tekst: [
        `Ligt de bedekking over een groot stuk open, dan dek ik dat eerst af, zodat het binnen droog blijft. Op een droge dag zet ik de losse rand of naad weer vast, maak ik de daktrim of de strook tegen de muur weer goed, of vervang ik het stuk dat is losgewaaid. Is het hout onder de bedekking nat en zacht geworden, dan vervang ik dat als het nodig is. Ik kijk ook naar de rest van het dak, want waar de wind op één plek grip kreeg, zit het op andere plekken vaak ook al los. Je hoort vooraf wat het kost. Zie <a href="/diensten/platte-daken/">platte daken repareren</a>.`,
      ] },
      { kop: `Moet de hele dakbedekking eraf?`, tekst: [
        `Niet altijd. Is de bedekking verder nog goed en is alleen een rand of een naad losgekomen, dan is een gerichte reparatie meestal genoeg. Is de bedekking oud, bros of al een paar keer gelapt, en laat hij bij elke storm ergens anders los, dan is een nieuwe bedekking op termijn slimmer. Dat zeg ik eerlijk als ik heb gekeken. Wat een reparatie van een klein plat dak meestal kost, lees je in <a href="/kennisbank/wat-kost-plat-dak-repareren/">wat kost een plat dak repareren</a>.`,
      ] },
      { kop: `En je verzekering?`, tekst: [
        `Schade door een storm valt bij veel opstalverzekeringen onder de dekking. Was de bedekking al oud of los, dan kan je verzekeraar het als onderhoud zien. Maak foto's voordat er iets wordt gerepareerd, en kijk in je polis wat er voor jou geldt. Ik maak foto's van wat ik aantref en van de reparatie, met een korte omschrijving, die je kunt meesturen. Lees ook <a href="/kennisbank/daklekkage-verzekering/">daklekkage en je verzekering</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: platte daken repareren`, href: `/diensten/platte-daken/` },
    faq: [
      { v: `Is een losgewaaide dakbedekking spoed?`, a: `Klappert er een baan, ligt er een stuk los of zie je het hout eronder, dan wel, want bij de volgende bui komt het water direct naar binnen. Staat er alleen een klein randje omhoog en blijft het binnen droog, dan kan het meestal een paar dagen wachten. Stuur me een foto vanuit een raam boven, dan zeg ik eerlijk wat ik zie.` },
      { v: `Kun je een plat dak repareren als het nog nat is?`, a: `De bedekking vastzetten of een stuk vervangen gaat het best op een droge dag. Is het nat en ligt het dak open, dan dek ik het eerst af, zodat het binnen droog blijft, en kom ik op een droge dag terug voor de reparatie.` },
      { v: `Helpen stenen of tegels op het dak tegen loswaaien?`, a: `Liever niet. Losse stenen of tegels kunnen bij de volgende windstoot verschuiven of eraf waaien, en ze drukken en schuren op de bedekking. Een losse rand of naad moet echt vast, aan de daktrim of met een nieuw stuk bedekking.` },
    ],
  },
  {
    slug: `dakpan-op-auto-buren`,
    datum: `2026-11-10`,
    titel: `Dakpan op de auto of bij de buren?`,
    h1: `Dakpan van je dak gewaaid op de auto of het huis van de buren: wat nu, en wie betaalt?`,
    metaTitle: `Dakpan op auto of bij de buren gewaaid? | Spoed Dak Service`,
    metaDescription: `Viel er bij storm een dakpan van je dak op een auto of bij de buren? Zo handel je het veilig af, zo zit het met de verzekering en zo gaat je dak weer dicht.`,
    intro: `Na een flinke windstoot ligt er een pan van jouw dak op de auto van de buren, in hun tuin of op hun dak. Je schrikt, en je hebt meteen twee zorgen: er zit een gat in je eigen dak, en er is schade bij een ander. Hieronder lees je stap voor stap wat je doet: eerst de veiligheid, dan foto's, dan het gesprek met je buren en je verzekeraar, en tot slot je eigen dak weer dicht voordat de volgende bui komt.`,
    secties: [
      { kop: `Eerst: veiligheid`, tekst: [
        `Hangt er nog een pan of een stuk nokvorst los boven de stoep, de oprit of de tuin, houd mensen en kinderen dan op afstand en zet de auto als het kan ergens anders neer. Ga zelf niet het dak op en zet geen ladder tegen de gevel zolang het nog hard waait. Is er direct gevaar, bijvoorbeeld een losse schoorsteenkap of een stuk dak boven de weg, bel dan 112.`,
      ] },
      { kop: `Maak foto's voordat je iets opruimt`, tekst: [
        `Maak foto's van de pan of de stukken op de auto of in de tuin, van de schade bij de buren en van je eigen dak vanaf de straat, met de zoom van je telefoon. Schrijf de datum en het tijdstip op en bewaar de stukken pan. Die foto's heb je straks nodig, voor je eigen verzekeraar en voor die van de buren.`,
      ] },
      { kop: `Praat meteen met je buren`, tekst: [
        `Ga even langs, vertel wat er is gebeurd en wissel jullie gegevens en die van jullie verzekeraars uit. Beloof niet meteen dat jij alles betaalt, want dat hangt af van de situatie en van de polissen. Een rustig gesprek op de eerste dag voorkomt een hoop gedoe later.`,
      ] },
      { kop: `Wie betaalt de schade bij de buren?`, tekst: [
        `Dat hangt vooral af van de storm en van hoe je dak erbij lag. Bij een zware storm gaan verzekeraars er vaak van uit dat niemand er iets aan kon doen. Dan meldt je buurman de schade meestal bij zijn eigen verzekering, zoals de autoverzekering met cascodekking of zijn opstalverzekering. Lag de pan al langer los, of was je dak duidelijk slecht onderhouden, dan kun jij aansprakelijk zijn, en dan komt je eigen aansprakelijkheidsverzekering in beeld. Wat er precies onder valt, staat in de polissen. Twijfel je, bel dan je verzekeraar en vertel wat er is gebeurd.`,
        `Hoe het meestal zit met je eigen dak en je opstalverzekering, lees je in <a href="/kennisbank/daklekkage-verzekering/">daklekkage en je verzekering</a>.`,
      ] },
      { kop: `Je eigen dak weer dicht`, tekst: [
        `Waar een pan is weggewaaid, zit een open plek, en bij de volgende bui loopt het water daar onder de pannen door naar binnen. Kijk op zolder of het onder die plek nat wordt en zet er zo nodig een bak onder. Stuur me een foto van je dak vanaf de straat via WhatsApp. Een open plek dek ik eerst af, en daarna leg ik er een pan in die past bij de rest van je dak. Je hoort vooraf wat het kost. Wat je verder na een storm doet, lees je in <a href="/kennisbank/stormschade-eerste-hulp/">stormschade: eerste hulp</a>.`,
      ] },
      { kop: `Zo voorkom je het bij de volgende storm`, tekst: [
        `Een pan waait er zelden zomaar af. Meestal lag hij al een beetje scheef, zat hij niet vast of was de nokvorst los. Langs de zijkant van het dak, bij de onderste rij boven de goot en vlak onder de nok heeft de wind de meeste grip. Laat die plekken nakijken als er een storm is voorspeld, of als je na een storm brokjes specie of stukjes pan in de goot ziet. Lees ook <a href="/kennisbank/dakpannen-vastzetten-tegen-storm/">dakpannen vastzetten tegen storm</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: stormschade`, href: `/diensten/stormschade/` },
    faq: [
      { v: `Moet ik de schade bij mijn buren zelf betalen?`, a: `Niet meteen. Wissel eerst jullie gegevens uit en meld het allebei bij je eigen verzekeraar. Of jij aansprakelijk bent, hangt af van de storm en van de staat van je dak. Beloof daarom niets voordat je verzekeraar ernaar heeft gekeken.` },
      { v: `Kan ik de pan zelf terugleggen?`, a: `Liever niet. Een dak is na een storm vaak nat en glad, en waar één pan los is, liggen er vaak meer los. Bovendien moet de pan goed in de pannen ernaast haken, anders waait hij er bij de volgende storm zo weer af. Stuur me een foto, dan kijk ik wat er nodig is.` },
      { v: `Krijg ik iets van je voor mijn verzekeraar?`, a: `Ik maak foto's van wat ik op je dak aantref en van de reparatie, met een korte omschrijving erbij. Die kun je naar je verzekeraar sturen. Of de schade vergoed wordt, beslist je verzekeraar.` },
      { v: `De pan is op het dak van de buren gevallen. Kijk je daar ook naar?`, a: `Als de buren het goed vinden, kijk ik ook even naar hun dak, bijvoorbeeld of er een pan is gebroken waar de jouwe op viel. Dat spreek ik dan apart met hen af, en zij horen vooraf wat het kost.` },
    ],
  },
  {
    slug: `zachte-plek-plat-dak`,
    datum: `2026-11-10`,
    titel: `Zachte plek op je platte dak?`,
    h1: `Zachte of verende plek op je platte dak: is het hout eronder rot?`,
    metaTitle: `Plat dak zacht of verend: hout rot? | Spoed Dak Service`,
    metaDescription: `Veert je platte dak op één plek of voelt het zacht? Dan is het hout onder de dakbedekking vaak nat of rot. Zo herken je het, en zo wordt het hersteld.`,
    intro: `Je loopt over het platte dak van je aanbouw, garage of berging om blad weg te halen, en op één plek geeft het mee. Of je ziet vanuit een raam boven dat er een kuil in het dak zit waar steeds een plas blijft staan. Meestal betekent dat dat het hout onder de dakbedekking op die plek nat is geworden en zacht wordt. Hieronder lees je hoe het zover komt, hoe je het veilig nakijkt en wat eraan te doen is.`,
    secties: [
      { kop: `Eerst: ga er niet meer op staan`, tekst: [
        `Een plek die meegeeft, kan verder inzakken als je erop staat. Dan scheurt de dakbedekking, of zak je met je voet door het hout. Blijf van die plek af en loop er ook niet langs om te kijken. Kijk vanuit een raam boven of vanaf een ladder aan de rand, en maak daar een foto. Druppelt het binnen al, zet dan een bak neer en haal spullen weg. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Hoe een plat dak in elkaar zit`, tekst: [
        `Onder de dakbedekking, of dat nu dakleer, bitumen of EPDM is, ligt een houten dak: planken of platen op houten balken. Dat hout heet het dakbeschot. Bij een aanbouw of uitbouw van een huis zit er vaak isolatie tussen of op het hout. Zolang de bedekking dicht is en het hout droog blijft, gaat dat lang mee. Komt er water bij het hout en kan het niet meer weg, dan wordt het op die plek zacht en gaat het uiteindelijk rotten.`,
      ] },
      { kop: `Hoe het hout nat wordt`, tekst: [
        `<strong>Een lek dat al een tijd zit.</strong> Een klein gaatje, een losse naad of een scheurtje rond een pijp of de afvoer laat bij elke bui een beetje water door. Binnen zie je daar soms nog niets van, omdat het hout en de isolatie het water eerst opnemen.`,
        `<strong>Water dat blijft staan.</strong> Zakt een stuk van het dak een beetje door, dan blijft daar na elke bui een plas staan. Dat water zoekt elk naadje op, en het hout eronder wordt steeds natter. Zo wordt de kuil groter. Lees ook <a href="/kennisbank/water-blijft-staan-op-plat-dak/">water blijft staan op je platte dak</a>.`,
        `<strong>Vocht van binnen.</strong> In een aanbouw met een keuken of badkamer hangt veel warme, vochtige lucht. Is het dak aan de binnenkant niet goed afgesloten, dan kan dat vocht in het koude hout neerslaan. Dan wordt het hout van onderen nat, ook als de bedekking heel is. Lees ook <a href="/kennisbank/condens-of-lekkage-op-zolder/">condens of lekkage</a>.`,
        `<strong>Een afvoer of rand die niet goed werkt.</strong> Loopt het water niet goed weg bij de afvoer, of komt het achter de daktrim, dan wordt vooral het hout langs de rand nat. Lees <a href="/kennisbank/plat-dak-lekt-bij-afvoer/">plat dak lekt bij de afvoer</a> en <a href="/kennisbank/daktrim-lekt/">plat dak lekt langs de rand</a>.`,
      ] },
      { kop: `Zo kijk je het na zonder erop te staan`, tekst: [
        `Van buiten: kijk na een bui vanuit een raam boven. Blijft er op één plek een plas staan die er vroeger niet was, of zie je een kuil, een plooi of een scheur in de bedekking, dan is dat de plek om op te letten.`,
        `Van binnen: kun je in de aanbouw, de garage of de berging bij de onderkant van het dak, kijk dan met een zaklamp. Donkere kringen, zwarte plekken van schimmel, hout dat doorbuigt of een plaat die bol staat, wijzen op hout dat al een tijd nat is. Zit er een afgewerkt plafond onder, dan zie je vaak een vlek of een plek die bol gaat staan. Ruik ook even, want rot hout ruikt muf.`,
      ] },
      { kop: `Is het erg?`, tekst: [
        `Een kleine zachte plek is vaak goed te herstellen als je er op tijd bij bent. Hoe langer het hout nat blijft, hoe groter de plek wordt. Het rot kan zich uitbreiden naar de planken ernaast en soms naar de balken eronder, en dan wordt de reparatie groter. Is de isolatie ook nat geworden, lees dan <a href="/kennisbank/isolatie-nat-na-lekkage/">isolatie nat na een lekkage</a>.`,
      ] },
      { kop: `Wat je zelf beter niet doet`, tekst: [
        `Leg geen plaat of tegel op de plek om er toch over te kunnen lopen, en smeer geen kit of een nieuw stuk bedekking over de kuil. Daarmee los je het rotte hout eronder niet op, en het water blijft eronder zitten. Een plak op zacht hout houdt ook niet, want hij moet ergens stevig op vastzitten.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ik kijk eerst van binnen en van buiten hoe groot de zachte plek is en waar het water vandaan komt. Op die plek haal ik de dakbedekking weg en kijk ik hoe ver het hout is aangetast. Rotte planken of platen vervang ik door nieuw hout, en als het nodig is ook de natte isolatie. Daarna maak ik de bedekking weer dicht, met een nieuw stuk dat goed aansluit op wat er al ligt. Ik los ook de oorzaak op, zoals een losse naad, een verstopte afvoer of een kuil waar water bleef staan. Is het hout op veel plekken zacht, of is de bedekking zelf ook op, dan zeg ik eerlijk dat een nieuw dak beter is. Zie <a href="/diensten/platte-daken/">platte daken repareren</a> en <a href="/kennisbank/plat-dak-vervangen-of-repareren/">plat dak repareren of vervangen</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Een lek in een klein plat dak dichtmaken kost ${platPrijs}. Moet er ook rot hout vervangen worden, dan is het meer werk. Hoeveel hout eruit moet, zie ik pas goed als de bedekking op die plek open is. Je hoort vooraf de vaste prijs. Kom ik onderweg meer tegen, dan laat ik je dat eerst zien voordat ik verder ga. Richtprijzen staan op de <a href="/prijzen/">prijzenpagina</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: platte daken repareren`, href: `/diensten/platte-daken/` },
    faq: [
      { v: `Kan ik nog op mijn platte dak lopen als het op één plek zacht is?`, a: `Liever niet. Blijf in elk geval van de zachte plek af, en ook van de stukken eromheen, want hoe ver het hout is aangetast, zie je van bovenaf niet. Moet er blad of een tak van het dak, doe dat dan vanaf een ladder aan de rand, of laat het mij meenemen als ik kom kijken.` },
      { v: `Ik zie binnen geen vlek. Kan het hout dan toch rot zijn?`, a: `Ja. Hout en isolatie nemen eerst veel water op voordat je binnen iets ziet, en bij een garage of berging zonder plafond kijk je er vaak niet naar. Een plek die meegeeft of een plas die steeds terugkomt, is dan vaak het eerste teken. Kijk met een zaklamp tegen de onderkant van het dak, als je erbij kunt.` },
      { v: `Betaalt mijn verzekering het rotte hout?`, a: `Meestal niet. Hout dat langzaam rot door een lek of door vocht, zien verzekeraars in de regel als slijtage of onderhoud. De schade binnen wordt soms wel vergoed, als die plotseling ontstond. Kijk in je polis en maak foto's voordat er iets wordt gerepareerd. Meer lees je in het artikel over daklekkage en je verzekering.` },
      { v: `Is een zachte plek in mijn platte dak spoed?`, a: `Lekt het binnen bij een lamp of een stopcontact, of zakt het plafond van de aanbouw door, dan wel: bel of app me met een foto. Is het binnen droog en gaat het om een garage of berging, dan kan het meestal een paar dagen wachten. Laat het niet de hele winter zitten, want nat hout droogt in de winter slecht en de plek wordt groter.` },
    ],
  },
  {
    slug: `duiven-onder-zonnepanelen`,
    datum: `2026-11-10`,
    titel: `Duiven onder je zonnepanelen?`,
    h1: `Duiven onder je zonnepanelen: wat het kwaad kan en hoe je ze eronder vandaan houdt`,
    metaTitle: `Duiven onder zonnepanelen: wat nu? | Spoed Dak Service`,
    metaDescription: `Nestelen er duiven onder je zonnepanelen? Ze laten poep en takken achter, zetten de goot dicht en kunnen pannen laten schuiven. Zo pak je het aan.`,
    intro: `Sinds er zonnepanelen op je dak liggen, zie je steeds duiven op de nok zitten en onder de panelen verdwijnen. Op je dak en in de goot liggen poep en takjes, en 's ochtends hoor je gekoer en gekrabbel. Onder de panelen is het droog, warm en uit de wind, en daarom is het voor duiven een ideale plek. Hieronder lees je wat het kwaad kan, wat je zelf beter niet doet en hoe de rand rond de panelen wordt afgesloten.`,
    secties: [
      { kop: `Zo zie je dat er duiven onder zitten`, tekst: [
        `Je ziet duiven onder de rand van de panelen in en uit lopen, vaak aan de onderkant of de zijkant. Er steken takjes onder de panelen uit, en op de pannen eronder, in de goot en op de grond liggen poep en veertjes. Soms hoor je ze binnen, vooral als je slaapkamer of zolder vlak onder de panelen ligt.`,
      ] },
      { kop: `Wat het kwaad kan`, tekst: [
        `Nesten en poep spoelen bij regen naar beneden en komen in de goot terecht. Daar zetten ze de uitloop naar de regenpijp dicht, en dan loopt de goot over. Lees ook <a href="/kennisbank/dakgoot-loopt-over/">dakgoot loopt over</a>.`,
        `Onder de panelen hoopt nestmateriaal zich op. Daar droogt het slecht, en de pannen eronder blijven langer nat. Duiven lopen ook over de pannen en duwen soms een pan net uit de sluiting. Dan kan de regen er bij harde wind onder waaien.`,
        `De kabels van de panelen lopen onder de panelen door. Vogels kunnen daaraan pikken of er hun nest tegenaan bouwen. Zie je beschadigde kabels, laat dan je installateur kijken.`,
        `En duivenpoep is vies en ruikt, zeker als het op je terras of je vensterbank terechtkomt.`,
      ] },
      { kop: `Wanneer je er iets aan doet`, tekst: [
        `Duiven kunnen bijna het hele jaar broeden. Zit er een nest met eieren of jongen onder de panelen, dan sluit je die plek niet af voordat de jongen uitgevlogen zijn. Weet je niet of er nog jongen zitten, of gaat het om andere vogels dan duiven, vraag het dan eerst na bij je gemeente. Is er geen nest met jongen, dan kan de rand meteen dicht. Hoe eerder, hoe minder troep er onder de panelen ligt. Hoe het zit met mussen en andere vogels onder de pannen, lees je in <a href="/kennisbank/vogels-onder-dakpannen/">vogels onder je dakpannen</a>.`,
      ] },
      { kop: `Wat je zelf beter niet doet`, tekst: [
        `Ga niet zelf het dak op en klim niet op de panelen. Je kunt een paneel beschadigen, en een nat dak met poep erop is glad. Prop geen gaas, schuim of doeken onder de rand van de panelen, want dat waait los, houdt water vast of beschadigt de kabels. Een nepuil of glimmende stroken helpen meestal ook niet lang, want duiven wennen daar snel aan.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ik kijk eerst hoe de panelen liggen en waar de duiven eronder komen. Liggen er nesten of takken aan de rand, dan haal ik weg wat ik daar veilig kan bereiken. Daarna sluit ik de rand rond het hele veld met panelen af met vogelwering, zodat de duiven er niet meer onder kunnen. Ik kijk naar de hele rand en niet alleen naar de plek waar je ze ziet, anders schuiven ze een stukje op. De panelen zelf maak ik niet los, en schoonmaken doe ik ook niet. Dat is werk voor je installateur of voor iemand die zonnepanelen schoonmaakt. Zie ik bij het afsluiten een pan die scheef ligt of gebroken is, dan zeg ik dat erbij. Zie <a href="/diensten/vogelwering/">vogelwering</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Dat hangt af van hoe groot het veld met panelen is, hoeveel rand er afgesloten moet worden en hoe goed ik erbij kan. Stuur een foto van je dak vanaf de straat en, als het kan, een foto van dichtbij van de rand van de panelen. Dan hoor je vooraf de vaste prijs, voordat ik begin.`,
      ] },
    ],
    dienst: { label: `Bekijk: vogelwering`, href: `/diensten/vogelwering/` },
    faq: [
      { v: `Komen de duiven terug als de rand dicht is?`, a: `Onder de panelen in de regel niet meer, als de hele rand dicht is. Ze blijven soms nog een tijd op de nok of de rand van het dak zitten, omdat ze de plek kennen, maar ze kunnen er niet meer onder. Daarom sluit ik de hele rand af en niet alleen de plek waar je ze nu ziet.` },
      { v: `Kan het lekken door duiven onder de panelen?`, a: `Niet meteen, maar het kan wel. Nestmateriaal en poep zetten de goot dicht, en dan loopt hij over. En een pan die door de duiven of hun nest een stukje uit de sluiting is geduwd, laat bij harde wind de regen door. Zie je binnen een natte plek onder de panelen, lees dan het artikel over lekkage bij zonnepanelen, of stuur me een foto via WhatsApp.` },
      { v: `Moeten de panelen eraf om de duiven weg te krijgen?`, a: `Meestal niet. De rand rond de panelen kan worden afgesloten terwijl de panelen gewoon blijven liggen. Ligt er onder de panelen veel nestmateriaal waar ik niet bij kan, dan zeg ik dat eerlijk. Om dat weg te halen moeten er soms panelen los, en dat doet je installateur.` },
      { v: `Wanneer kan de vogelwering er het best op?`, a: `Zodra er geen nest met eieren of jongen meer onder de panelen zit. Bij duiven kan dat ook in de herfst of de winter zijn. Hoe eerder de rand dicht is, hoe minder troep er onder de panelen en in je goot komt. Stuur me een foto, dan kijk ik mee.` },
    ],
  },
  {
    slug: `dak-vernieuwen-rijtjeshuis`,
    datum: `2026-11-10`,
    titel: `Dak vernieuwen in een rijtjeshuis?`,
    h1: `Je dak vernieuwen in een rijtjeshuis: samen met de buren of alleen?`,
    metaTitle: `Dak vernieuwen in een rijtjeshuis | Spoed Dak Service`,
    metaDescription: `Wil je het dak van je rijtjeshuis vernieuwen en de buren nog niet? Dat kan vaak. Zo gaat het op de grens, bij de nok en de goot, en zo maak je afspraken.`,
    intro: `In een rij huizen zijn de daken vaak in hetzelfde jaar gelegd, met dezelfde pannen. Na veertig of vijftig jaar is het dak bij het ene huis eerder op dan bij het andere, of wil de ene buur er nu geld aan uitgeven en de andere nog niet. Moet je dan wachten tot de hele rij meedoet? Meestal niet. Hieronder lees je wat er op de grens gebeurt als je alleen vernieuwt, wanneer samen slimmer is en wat je met je buren afspreekt.`,
    secties: [
      { kop: `Kan het alleen?`, tekst: [
        `Ja, in de regel wel. Elk huis in de rij heeft zijn eigen stuk dak, en de grens ligt meestal boven de muur tussen jullie huizen. Jouw kant kan nieuwe pannen en nieuwe panlatten krijgen, en als je dat wilt ook nieuwe folie, terwijl het dak van de buren blijft liggen. Het gaat er vooral om hoe het op de grens wordt afgewerkt.`,
      ] },
      { kop: `Wat er op de grens gebeurt`, tekst: [
        `Op de grens komen jouw nieuwe pannen tegen de oude pannen van de buren. Passen de nieuwe pannen in vorm en maat bij de oude, dan haken ze gewoon in elkaar. Is dat niet zo, bijvoorbeeld omdat de oude pan niet meer gemaakt wordt, dan maak ik op de grens een nette overgang met een strook loodvervanger of lood, zodat het water er niet tussen kan lopen.`,
        `De nok loopt bij een rij huizen vaak in één lijn over alle daken. Op de grens laat ik de nieuwe nokvorsten goed aansluiten op die van de buren. Loopt je goot door naar die van de buren, dan maak ik ook daar een nette overgang. Krijgt jouw kant nieuwe folie, dan laat ik die op de grens goed aansluiten, zodat er geen water onder kan komen.`,
      ] },
      { kop: `Wanneer samen slimmer is`, tekst: [
        `Als het dak van de buren net zo oud is en ook al lekt of pannen verliest. Dan worden de twee daken in één keer gedaan, en zit er op de grens geen overgang van oud naar nieuw.`,
        `Als jullie op de grens een schoorsteen, een goot of een kilgoot delen. Dat stuk pak je het best in één keer aan, anders blijf je op die plek lappen. Lees ook <a href="/kennisbank/lekkage-gedeelde-schoorsteen/">lekkage bij een gedeelde schoorsteen</a> en <a href="/kennisbank/gedeelde-dakgoot-lekt/">gedeelde dakgoot lekt</a>.`,
        `Als jullie allebei dezelfde pan willen, zodat de rij er weer als één geheel uitziet. En als er voor het werk een steiger nodig is: die hoeft er dan maar één keer te staan.`,
      ] },
      { kop: `Wat je met je buren afspreekt`, tekst: [
        `Vertel je buren ruim van tevoren dat je je dak laat vernieuwen, en wanneer. Voor het werk op de grens moet ik soms een paar pannen aan hun kant optillen of mijn ladder bij hen neerzetten. Hun pannen leg ik daarna weer netjes terug.`,
        `Doen jullie het samen, spreek dan op papier af wie wat betaalt, vooral voor de stukken die jullie delen, zoals de nok op de grens, een gedeelde goot of de schoorsteen. Dan weet ieder waar hij aan toe is.`,
        `Werkt je buur niet mee terwijl het werk anders niet kan? Buren moeten in de regel toestaan dat je hun grond of dak even gebruikt voor noodzakelijk onderhoud aan je eigen huis, als het anders niet of alleen heel lastig kan. Advies daarover kun je vragen bij het Juridisch Loket. Meestal komt het met een goed gesprek vooraf gewoon goed.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ik kom eerst kijken naar jouw dak en naar dat van de buren op de grens: welke pannen er liggen, hoe de nok en de goot doorlopen en of er een gedeelde schoorsteen is. Willen de buren ook, dan krijgt ieder een eigen prijs voor zijn eigen huis, zodat duidelijk is wie wat betaalt. Doe je het alleen, dan zeg ik eerlijk hoe de overgang op de grens wordt en hoe die eruitziet. Voor grotere klussen plannen we een paar weken vooruit, en ik werk op droge dagen. Zie <a href="/diensten/dakrenovatie/">dakrenovatie</a>.`,
      ] },
      { kop: `Is je dak echt aan vernieuwen toe?`, tekst: [
        `Of je dak echt op is, lees je in <a href="/kennisbank/hoe-lang-gaat-een-dak-mee/">hoe lang gaat een pannendak mee</a>. Wil je eerst weten hoe je hele dak ervoor staat, met foto's van elke plek, dan is de <a href="/dak-apk/">Dak-APK</a> een goed begin.`,
      ] },
    ],
    dienst: { label: `Bekijk: dakrenovatie`, href: `/diensten/dakrenovatie/` },
    faq: [
      { v: `Ziet het er raar uit als alleen mijn kant nieuwe pannen heeft?`, a: `Dat hangt af van de pan. Kies je een pan in dezelfde vorm en kleur als die van de buren, dan valt het verschil na een paar jaar weinig meer op, omdat nieuwe pannen ook verweren. Kies je een andere pan of kleur, dan zie je de grens altijd. Woon je in een monument of in een beschermd stadsgezicht, vraag dan eerst bij de gemeente wat mag.` },
      { v: `Kunnen de buren later nog aansluiten?`, a: `Ja. Ik maak de overgang op de grens zo dat de buren later hun eigen kant kunnen laten vernieuwen. Dan gaat de overgang eruit, en sluiten hun nieuwe pannen gewoon aan op de jouwe.` },
      { v: `Wie betaalt de nok op de grens?`, a: `Dat spreken jullie samen af. Vaak betaalt ieder het stuk boven zijn eigen huis, en wordt het stuk precies op de grens gedeeld. Vernieuw je alleen, dan hoort de aansluiting op de nok van de buren bij jouw klus.` },
      { v: `Moet ik de buren om toestemming vragen?`, a: `Voor het werk aan je eigen dak niet. Moet ik voor de aansluiting een paar pannen aan hun kant optillen of mijn ladder bij hen neerzetten, dan wel. Vraag het ze vooraf, dan kunnen ze zeggen wanneer het hun uitkomt.` },
    ],
  },
  {
    slug: `dak-lekt-na-schoonmaken`,
    datum: `2026-11-10`,
    titel: `Lekt je dak sinds het is schoongemaakt?`,
    h1: `Dak lekt na het schoonspuiten of ontmossen: hoe kan dat, en wat nu?`,
    metaTitle: `Dak lekt na schoonspuiten of ontmossen | Spoed Dak Service`,
    metaDescription: `Lekt het sinds je dak is schoongespoten of ontmost? Vaak zit er water onder de pannen, is een pan gebroken of de nok losgespoten. Zo zie je wat het is.`,
    intro: `Je dak is schoongemaakt, door een bedrijf of door jezelf met een hogedrukspuit, en kort daarna zie je een natte plek op zolder of op het plafond. Dat is minder vreemd dan het klinkt. Bij het spuiten en het lopen op het dak kan er iets verschuiven of kapotgaan, en soms zat het lek er al, verstopt onder het mos. Hieronder lees je hoe je het verschil ziet, wat je eerst doet en hoe het wordt opgelost.`,
    secties: [
      { kop: `Lekt het nu? Eerst dit`, tekst: [
        `Zet een emmer onder de druppel, haal spullen weg en maak foto's van de natte plek. Je telefoon bewaart de datum erbij. Ga niet zelf het dak op: een pas schoongespoten dak is nat en glad, en een pan die al gescheurd is, breekt onder je voet. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Alleen op de dag van het spuiten, of bij elke bui?`, tekst: [
        `Werd het nat op de dag van het schoonmaken zelf, en blijft het daarna bij gewone regen droog? Dan is er waarschijnlijk spuitwater onder de pannen terechtgekomen. Een harde straal duwt water omhoog onder de pannen door, tegen de folie of het hout erachter, op plekken waar gewone regen niet komt. Dat droogt meestal vanzelf op. Kijk bij de eerstvolgende flinke bui of de plek droog blijft.`,
        `Wordt het bij elke bui opnieuw nat, of komt er een nieuwe plek bij, dan is er iets kapot of verschoven. Dat droogt niet vanzelf op en moet gemaakt worden.`,
      ] },
      { kop: `Wat er bij het schoonmaken mis kan gaan`, tekst: [
        `Een pan die gebroken of gescheurd is. Wie over een dak loopt, stapt al snel op een pan die dat niet houdt. Een haarscheur zie je vanaf de straat niet, maar bij regen loopt het water er wel doorheen.`,
        `Pannen die verschoven zijn. Door het lopen of door de straal kan een pan een stukje uit de sluiting raken. Dan waait de regen er bij wind onder.`,
        `Specie die uit de nok is gespoten. Ligt de nok nog in oude specie, dan spuit een harde straal daar zo stukken uit. Dan liggen er brokjes in de goot en komt de regen onder de nok door. Zie <a href="/kennisbank/nokvorsten-los/">losse nokvorsten</a>.`,
        `Lood dat is opgetild. Een straal onder de rand van het lood bij de schoorsteen of het dakraam kan een strook omhoog duwen. Zie <a href="/kennisbank/lood-op-dak/">lood op je dak</a>.`,
        `Een goot vol mos en slib. Wat er van het dak af komt, belandt in de goot. Wordt die daarna niet goed leeggemaakt, dan loopt hij bij de eerste bui over. Zie <a href="/kennisbank/dakgoot-loopt-over/">dakgoot loopt over</a>.`,
      ] },
      { kop: `Of het lek zat er al`, tekst: [
        `Soms dichtte het mos een kier die er al jaren zat, bijvoorbeeld bij een gescheurde pan of bij de nok. Is het mos weg, dan komt het water er ineens wel door. Ook oude, ruwe pannen kunnen na hard spuiten meer water opnemen, omdat de bovenste laag eraf is. Lees daarover <a href="/kennisbank/poreuze-dakpannen/">nemen je dakpannen water op?</a>`,
      ] },
      { kop: `Heeft een bedrijf je dak schoongemaakt?`, tekst: [
        `Neem dan eerst contact op met dat bedrijf. Vertel wat je ziet, stuur je foto's en zeg wanneer het nat werd. Geef ze de kans om te komen kijken. Wat er voor afspraken gelden, staat meestal op de offerte of de factuur. Werd het je aan de deur aangeboden, lees dan ook <a href="/kennisbank/dakdekker-aan-de-deur/">er belt een dakdekker aan</a>. Komt het bedrijf niet, of heb je het dak zelf schoongemaakt, dan kijk ik waar het water binnenkomt.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Een dak schoonmaken of ontmossen doe ik zelf niet. Ik zoek waar het water nu binnenkomt en maak dat dicht. Ik begin buiten, boven de natte plek en een flink stuk hoger, en kijk naar gebroken en verschoven pannen, de nok, het lood en de goot. Een gebroken pan vervang ik, een verschoven pan leg ik terug in de sluiting en losse nokvorsten zet ik weer vast. Zit de goot vol slib, dan maak ik hem leeg. Je krijgt foto's van wat ik aantref, die je kunt laten zien aan het bedrijf dat het dak schoonmaakte of aan je verzekeraar.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Een gebroken pan vervangen of een losse pan of nokvorst vastzetten valt meestal onder een kleine reparatie: ${inclBtw("dakpan")}. Moet ik eerst zoeken waar het water binnenkomt, dan is het een gerichte lekreparatie: ${inclBtw("daklekkage")}, inclusief materiaal. Je hoort vooraf de vaste prijs. Stuur een foto van je dak vanaf de straat en van de natte plek binnen via WhatsApp.`,
      ] },
    ],
    dienst: { label: `Bekijk: daklekkage opsporen en repareren`, href: `/diensten/daklekkage/` },
    faq: [
      { v: `Hoe lang na het schoonspuiten kan er nog water binnenkomen?`, a: `Spuitwater dat onder de pannen is gekomen, druppelt meestal alleen op de dag zelf en soms nog een dag erna. Daarna droogt het op. Wordt het bij een latere bui opnieuw nat, dan is het geen spuitwater meer, maar zit er echt iets los of kapot.` },
      { v: `Is mijn dak door het schoonspuiten kapot?`, a: `Niet per se. Vaak gaat het om een paar pannen of een stukje nok, en dat is goed te herstellen. Zijn de pannen al oud en zijn ze hard gespoten, dan kan de bovenste laag eraf zijn, waardoor ze sneller water opnemen. Dat zie je aan pannen die na een bui lang donker blijven. Stuur me een foto, dan zeg ik eerlijk wat ik zie.` },
      { v: `Kun je ook mijn dak schoonmaken?`, a: `Nee, daken schoonmaken of ontmossen doe ik niet. Ik repareer wat er aan je dak kapot of los is, zoals pannen, de nok, het lood en de goot, en ik maak je goten leeg.` },
      { v: `Is het spoed?`, a: `Druppelt het bij elke bui, of zit de natte plek bij een lamp of stopcontact, dan wel: bel of app me met een foto, en zet bij een lamp of stopcontact eerst in de meterkast de groep van die kamer uit. Werd het alleen nat op de dag van het spuiten en blijft het daarna droog, dan kan het meestal wachten. Houd het bij de volgende buien in de gaten.` },
    ],
  },
  {
    slug: `dak-nakijken-voor-zonnepanelen`,
    datum: `2026-11-10`,
    titel: `Komen er zonnepanelen op je dak?`,
    h1: `Zonnepanelen op je dak: laat eerst je dak nakijken`,
    metaTitle: `Dak nakijken voor zonnepanelen | Spoed Dak Service`,
    metaDescription: `Komen er zonnepanelen op je dak? Laat eerst kapotte pannen, de nok en het lood nakijken, want daarna kom je er lastig bij. Zo zie je wat vooraf moet.`,
    intro: `Zonnepanelen liggen er jarenlang. In die tijd kom je slecht bij de pannen eronder: wil je daar iets aan laten doen, dan moet er eerst een paneel los. Daarom is het slim om je dak te laten nakijken voordat de panelen erop komen. Hieronder lees je waar je op let, wat er vooraf geregeld moet zijn en wie wat doet.`,
    secties: [
      { kop: `Waarom vooraf`, tekst: [
        `Een kapotte pan onder een paneel zie je niet, en je komt er niet bij zonder dat je installateur het paneel eerst losmaakt. Dat kost later extra tijd en geld. Een dak dat vooraf in orde is, scheelt dat gedoe. Bovendien loopt de installateur bij het leggen over je pannen, en een pan die al zwak was, breekt dan sneller.`,
      ] },
      { kop: `Waar je vooraf naar kijkt`, tekst: [
        `De pannen. Liggen er gebroken, gescheurde of verschoven pannen op het dakvlak waar de panelen komen? Zijn het oude pannen die veel water opnemen of schilferen, lees dan <a href="/kennisbank/poreuze-dakpannen/">nemen je dakpannen water op?</a>`,
        `De nok. Ligt de nok nog in oude specie die brokkelt, laat hem dan eerst vastzetten, zeker als de panelen tot vlak onder de nok komen. Zie <a href="/kennisbank/nokvorsten-los/">losse nokvorsten</a>.`,
        `Het lood. Rond de schoorsteen of een dakraam naast de panelen moet het lood goed liggen. Ligt er straks een paneel vlak naast, dan kom je er later moeilijk bij.`,
        `De leeftijd van je dak. Is je dak al oud en moet het over een paar jaar toch vernieuwd worden, dan kan het slimmer zijn dat eerst te doen. Anders moeten de panelen er straks weer af. Lees <a href="/kennisbank/hoe-lang-gaat-een-dak-mee/">hoe lang gaat een pannendak mee</a>.`,
        `De goot. Liggen de panelen straks tot vlak boven de goot, dan blijft daar vaker blad en nestmateriaal hangen. Laat de goot vooraf leegmaken en kijk of hij nog goed vastzit.`,
      ] },
      { kop: `Wie doet wat`, tekst: [
        `Het nakijken en herstellen van de pannen, de nok, het lood en de goot doe ik. Aan de zonnepanelen zelf werk ik niet: het leggen, de dakhaken en de kabels doet je installateur. Vraag je installateur hoe de dakhaken onder de pannen komen en wat er gebeurt als er bij het leggen een pan breekt. Gaat de kabel onder een pan door naar binnen, vraag dan of daar een doorvoerpan kan komen. Zie <a href="/diensten/dakdoorvoer/">dakdoorvoer plaatsen</a>.`,
      ] },
      { kop: `Vogels onder de panelen`, tekst: [
        `Onder panelen is het droog en beschut, en duiven zoeken daar graag een plek. Wil je dat voorkomen, dan kan de rand rond de panelen na het leggen worden afgesloten met vogelwering. Lees <a href="/kennisbank/duiven-onder-zonnepanelen/">duiven onder je zonnepanelen</a>.`,
      ] },
      { kop: `Hoe ik het nakijk`, tekst: [
        `Met de <a href="/dak-apk/">Dak-APK</a> loop ik je hele dak na en krijg je een rapport met foto's, voor ${apkPrijs}. Dan weet je wat er voor de panelen moet gebeuren en wat kan blijven zoals het is. Weet je al wat er kapot is, stuur dan alleen een foto van je dak vanaf de straat, dan hoor je vooraf wat het kost. Plan het een paar weken voordat de installateur komt, dan is er tijd om het te herstellen.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Een paar kapotte pannen vervangen of een losse nokvorst vastzetten kost ${inclBtw("dakpan")}. De hele nok opnieuw aansmeren of nieuw lood is meer werk, en dan hoor je vooraf de vaste prijs. Richtprijzen staan op de <a href="/prijzen/">prijzenpagina</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: dakpannen vervangen`, href: `/diensten/dakpannen-vervangen/` },
    faq: [
      { v: `Moet mijn dak nagekeken worden voordat er zonnepanelen op komen?`, a: `Het hoeft niet, maar het is wel slim, zeker bij een dak dat al wat ouder is. Onder de panelen kom je jarenlang slecht bij de pannen. Een kapotte pan of losse nok die je nu laat maken, hoeft er later niet voor een paneel af.` },
      { v: `Mijn dak is oud. Eerst vernieuwen of eerst de panelen?`, a: `Is je dak bijna op, dan is eerst vernieuwen meestal slimmer, anders moeten de panelen er een paar jaar later weer af en weer op. Is het dak nog goed, dan is herstellen wat kapot is vaak genoeg. Stuur me een paar foto's van je dak vanaf de straat, dan zeg ik eerlijk wat ik denk.` },
      { v: `De installateur heeft bij het leggen een pan gebroken. Wat nu?`, a: `Meld het eerst bij de installateur, met een foto, want schade door het leggen hoort die in de regel zelf op te lossen. Ligt de pan aan de rand van de panelen, dan kan ik hem vaak vervangen zonder dat er een paneel los hoeft. Ligt hij eronder, dan moet de installateur het paneel eerst losmaken. Meer lees je in het artikel over lekkage bij zonnepanelen.` },
      { v: `Leg jij ook zonnepanelen?`, a: `Nee. Aan zonnepanelen zelf werk ik niet: leggen, losmaken en verplaatsen doet je installateur. Ik zorg dat het dak eronder in orde is.` },
    ],
  },
];

// Extra vragen bij bestaande artikelen. artikelen.ts is te groot om nog te laten groeien, daarom staan nieuwe vragen hier.
// kennisbank/[slug].astro zet ze onder de vragen die al in het artikel staan (ook in het FAQ-schema).
export const FAQ_ERBIJ: Record<string, Artikel["faq"]> = {
  "daklekkage-verzekering": [
    { v: `Mijn verzekeraar wil een eigen dakdekker sturen. Mag ik toch zelf iemand kiezen?`, a: `Vaak wel, maar kijk eerst in je polis of bel je verzekeraar. Sommige verzekeraars werken met een eigen herstelservice. Kies je zelf een vakman, dan vergoeden ze soms minder, of willen ze eerst de offerte of foto's zien voordat je de reparatie laat doen. Druppelt het nu, dan mag je de schade in de regel eerst beperken, bijvoorbeeld door een open plek tijdelijk te laten afdekken. Bewaar de rekening en de foto's. Kies je mij, dan krijg je foto's van wat ik aantref en van de reparatie, met een korte omschrijving, die je naar je verzekeraar kunt sturen.` },
    { v: `Is lekkage bij mijn dakkapel verzekerd?`, a: `Dat hangt af van je polis en van de oorzaak, net als bij de rest van je dak. Komt het water binnen doordat er bij een storm een stuk lood, een strook langs de zijkant of de bedekking van het dakje is losgewaaid, dan wordt de schade binnen vaak vergoed. Lekt het omdat de kit, het lood of de bedekking na jaren op is, dan zien verzekeraars dat meestal als onderhoud, en dan betalen ze de reparatie van de dakkapel zelf in de regel niet. Maak foto's van de natte plek binnen en van de dakkapel vanaf de straat voordat er iets wordt gerepareerd, en kijk in je polisvoorwaarden. Waar een dakkapel meestal lekt, lees je in het artikel over een lekkende dakkapel in de kennisbank.` },
    { v: `Er is lood van mijn dak gestolen. Betaalt mijn verzekering dat?`, a: `Dat hangt af van je polis. Bij veel opstalverzekeringen valt diefstal van onderdelen van je huis, zoals lood, eronder, en de schade binnen die door het lek ontstaat vaak ook. Doe aangifte bij de politie en maak foto's van de plek waar het lood ontbreekt voordat er iets wordt gerepareerd, want daar vraagt je verzekeraar vaak om. Lekt het al, laat de plek dan eerst dichtmaken. Ik maak foto's van wat ik aantref en van de reparatie, met een korte omschrijving, die je kunt meesturen. Meestal leg ik er loodvervanger terug, want dat is voor dieven niet interessant, en op wens echt lood. Meer lees je in het artikel over lood dat van je dak is gestolen.` },
    { v: `Mijn verzekeraar wijst de lekkage af. Kan ik daar nog iets tegen doen?`, a: `Soms wel. Vraag de afwijzing op papier, met de reden en het stuk uit je polisvoorwaarden. Kijk of alleen de reparatie van het dak is afgewezen of ook de schade binnen, want dat wordt vaak apart beoordeeld. Denk je dat het lek wel door een storm of iets plotselings kwam, reageer dan schriftelijk met foto's en een omschrijving van wat de dakdekker aantrof. Kom je er niet uit, dan kun je een klacht indienen, eerst bij de verzekeraar zelf en daarna bij het Kifid. Laat het lek ondertussen wel maken, want schade die erbij komt doordat je een bekend lek laat zitten, wordt meestal niet vergoed. Meer lees je in het artikel over een verzekering die de daklekkage niet betaalt.` },
  ],
  "dak-lekt-bij-sneeuw-of-vorst": [
    { v: `Mijn regenpijp is na de vorst gescheurd. Hoe kan dat?`, a: `Meestal stond er water in de pijp, omdat hij onderaan of in een bocht verstopt zat. Bevriest dat water, dan zet het uit en drukt het de pijp open. Je ziet dan een lange scheur, of een naad of bocht die is opengesprongen, vaak laag bij de grond. Bij dooi loopt het water er dan uit, langs de gevel. Ga er niet zelf met heet water of vanaf een ladder aan werken. Stuur een foto van de scheur en van de onderkant van de pijp via WhatsApp. Een gescheurd stuk vervang ik, en ik kijk meteen of de goot erboven nog goed afloopt. Je hoort vooraf wat het kost.` },
    { v: `Mijn dakgoot zit vol ijs. Kun je hem nu leegmaken?`, a: `Meestal niet meteen. Een bevroren goot leegmaken lukt pas als het ijs weg is, en op een glad dak of een ladder op ijzel is het niet veilig. IJs eruit hakken doe ik ook niet, want dan breekt er zo een naad of trekt de goot uit de beugels. Het leegmaken plan ik zodra het dooit en droog genoeg is, en dan kijk ik meteen of er een naad open is gegaan. Tot die tijd: houd mensen weg onder ijspegels boven de stoep of de voordeur, en zie je binnen een natte plek bovenin de muur, zet er iets onder en maak een foto. Stuur die via WhatsApp, dan zeg ik wat je nu kunt doen. Wil je dit voorkomen, laat de goot dan leegmaken voordat het gaat vriezen.` },
  ],
  "water-achter-dakgoot": [
    { v: `Is water achter de dakgoot spoed?`, a: `Loopt het alleen buiten langs de gevel, dan is het vervelend, maar meestal geen spoed. Laat het wel snel nakijken, want een muur die bij elke bui nat wordt, trekt het vocht op den duur naar binnen. Wordt het binnen nat, bovenin de muur of rond een kozijn, dan wel: bel of app me met een foto van de natte plek en van de goot buiten. Zit de natte plek bij een stopcontact of een lamp, zet dan eerst in de meterkast de groep van die kamer uit.` },
  ],
  "dak-lekt-bij-harde-wind": [
    { v: `Helpt het om mijn pannen te laten vastzetten tegen lekken bij harde wind?`, a: `Soms. Lekt het omdat de wind pannen optilt of laat klapperen, vooral langs de zijkant van het dak, de onderste rij boven de goot of vlak onder de nok, dan helpt vastzetten met stormhaken vaak. Waait de regen onder pannen door die gewoon vastliggen, of komt het water bij de nok of het lood binnen, dan lost vastzetten dat niet op. Dan kijk ik eerst waar het water echt binnenkomt. Stuur me een foto van je dak vanaf de straat en zeg erbij bij welke windrichting het lekt. Je hoort vooraf wat het kost.` },
  ],
  "lekkage-bij-zonnepanelen": [
    { v: `Mijn zonnepanelen gaan eraf of worden verplaatst. Moet er daarna iets aan mijn dak gebeuren?`, a: `Vaak wel een beetje. Onder de panelen zitten dakhaken die onder de pannen door aan het dak vastzitten, en om ruimte te maken voor zo'n haak is er bij het plaatsen vaak een stukje uit een pan geslepen. Gaan de haken eruit, dan blijven die pannen met een uitsparing achter, en daar loopt bij een flinke bui water onderdoor. Ook kan er bij het weghalen een pan breken. Het weghalen van de panelen en de haken doet je installateur. Daarna vervang ik de pannen die beschadigd zijn door pannen die passen, en kijk ik meteen naar de rest van dat dakvlak. Laat het me vooraf weten, dan stemmen we af wanneer ik kom, zodat je dak niet lang open ligt. Je hoort vooraf wat het kost.` },
    { v: `Er zitten duiven onder mijn zonnepanelen. Kan dat een lekkage geven?`, a: `Dat kan, al is het meestal niet de duif zelf. Nesten, takken en poep spoelen naar de goot en zetten de uitloop naar de regenpijp dicht, en dan loopt de goot bij een bui over. Duiven die over de pannen lopen of er een nest tegenaan bouwen, kunnen ook een pan net uit de sluiting duwen. Dan waait de regen er bij harde wind onder. Kijk of je goot vol troep zit en of er takjes onder de panelen uitsteken. De rand rond de panelen kan ik afsluiten met vogelwering, zodra er geen nest met jongen meer onder zit. Meer lees je in het artikel over duiven onder je zonnepanelen. Stuur me een foto van je dak vanaf de straat via WhatsApp.` },
  ],
  "dakraam-lekt": [
    { v: `Mijn dakraam lekt alleen als het open of op de ventilatiestand staat. Is het dak dan lek?`, a: `Meestal niet. Blijft het droog zolang het raam dicht is, dan komt het water vaak via het raam zelf binnen: langs de rubbers, door de ventilatieklep bovenin, of omdat het raam niet meer goed sluit. Zet het raam bij regen dicht en kijk of het dan droog blijft. Lekt het ook als het raam dicht is, dan zit het eerder in de aansluiting met het dak, en daar kijk ik naar. Stuur me een foto van het raam van binnen en, als het lukt, van buiten vanaf de straat.` },
    { v: `Mijn dakraam lekt sinds de storm. Wat kan er los zitten?`, a: `Vaak de aansluiting om het raam heen. Bij harde wind kan het gootstuk of het lood langs de zijkant omhoog gaan staan, of schuift er een pan naast of boven het raam een stukje op. Dan loopt de regen er bij de volgende bui onder door naar binnen. Kijk vanaf de straat met de zoom van je telefoon of de pannen rond het raam nog recht liggen en of er ergens een rand omhoog staat. Is het glas gebroken, bijvoorbeeld door een tak, ga er dan niet onder staan, haal binnen weg wat nat kan worden en stuur me een foto. Een open plek dek ik eerst af, en voor nieuw glas zeg ik eerlijk wie dat het beste kan doen. De aansluiting rond het raam zet ik weer vast of herstel ik. Je hoort vooraf wat het kost.` },
  ],
  "lekkage-bij-dakdoorvoer": [
    { v: `Mijn oude cv-ketel gaat eruit en de afvoer door het dak is niet meer nodig. Wat moet er met dat gat?`, a: `Dat moet goed dicht. Haalt de installateur de oude afvoerpijp weg, dan blijft de doorvoerpan met een open gat in je dak achter. Een stuk tape of een prop isolatie houdt dat maar kort droog. Ik haal de doorvoerpan weg en leg er een gewone pan in die past bij de pannen eromheen, zodat het dak daar weer dicht is. Zit de afvoer in een plat dak, dan maak ik de dakbedekking op die plek dicht. Laat het me weten als je de ketel laat vervangen, dan stemmen we af wanneer ik kom, zodat het dak niet lang open ligt. Je hoort vooraf wat het kost.` },
    { v: `Na de storm staat de pijp op mijn dak scheef of is de kap eraf. Is dat erg?`, a: `Laat het in elk geval nakijken. Staat de pijp scheef of is hij een stukje uit de doorvoerpan getrokken, dan sluit de kraag niet meer goed om de pijp, en bij een bui loopt het water langs de pijp naar binnen. Soms is de doorvoerpan zelf gebarsten of ligt hij niet meer goed tussen de pannen. Kijk op zolder of het rond de pijp nat wordt, en maak vanaf de straat een foto met de zoom van je telefoon. Gaat het om de afvoer van je cv-ketel, laat dan ook je installateur kijken, want die pijp moet goed vastzitten om de ketel veilig te laten werken. De doorvoerpan en de aansluiting op de pannen zet ik weer goed. Je hoort vooraf wat het kost.` },
  ],
  "dakpan-kapot-of-verschoven": [
    { v: `Er ligt een stuk dakpan in mijn tuin, maar vanaf de straat zie ik niets. Wat nu?`, a: `Kijk eerst naar de achterkant van je huis en naar het dak van een schuur of aanbouw, want daar kijk je vanaf de straat niet op. Kijk ook naar de vorm en de kleur van het stuk. Is het rond en zit er specie aan, dan komt het vaak van de nok. Lijkt het niet op je eigen pannen, dan kan het ook van het dak van de buren zijn gewaaid. Bewaar het stuk en maak er een foto van, en ook van elk dakvlak dat je kunt zien, eventueel vanuit een raam boven. Stuur die via WhatsApp, dan zie ik vaak al waar het vandaan komt. Ga zelf niet op het dak of op een ladder zoeken.` },
    { v: `Na de storm ligt er een pan scheef, maar binnen blijft het droog. Kan dat tot het voorjaar wachten?`, a: `Liever niet. Een pan die scheef ligt, zit niet meer goed vast tussen de pannen eromheen. Bij de volgende storm komt de wind er makkelijk onder en kan hij hem eraf halen, en dan zit er een open plek in je dak. In de winter waait er bij harde wind ook regen en stuifsneeuw onder zo'n pan door. Dan wordt het hout of de folie eronder nat, zonder dat je het binnen meteen ziet. Het hoeft meestal niet vandaag, maar laat hem binnen een paar weken rechtleggen of vervangen, en zeker voordat er weer een storm is voorspeld. Stuur me een foto van je dak vanaf de straat via WhatsApp, dan hoor je vooraf wat het kost.` },
  ],
  "schoorsteen-lekt-open-haard": [
    { v: `Er komt alleen water in mijn haard als het hard waait uit één richting. Wat zegt dat?`, a: `Dat zegt vaak waar het zit. Is het kanaal bovenin open, dan waait de regen er bij wind uit één richting schuin in, en bij weinig wind blijft het droog. Een kap of afdekplaat helpt dan meestal. Wordt vooral de kant van de schoorsteen nat waar de wind op staat, dan kan het water ook door het lood aan die kant of door de stenen en voegen trekken. Het lood herstel ik zelf. Zijn de stenen of voegen poreus, dan zeg ik dat eerlijk, want dat is werk voor een metselaar. Schrijf op bij welke wind het nat werd, en stuur me een foto van de schoorsteen vanaf de straat.` },
    { v: `Kan ik mijn open haard of kachel nog gebruiken als er water in komt?`, a: `Liever niet totdat je weet waar het water vandaan komt. Zet een bak in de haard en haal het hout eruit, zodat het droog blijft. Komt het water door het kanaal naar binnen, dan wordt het kanaal van binnen nat. Twijfel je, laat het kanaal dan eerst nakijken door een schoorsteenveger voordat je weer stookt. Zit het in het lood rond de schoorsteen, of ontbreekt er een kap bovenop, dan maak ik dat in orde. Stuur me een foto van de schoorsteen vanaf de straat en van de natte plek in de haard via WhatsApp. Je hoort vooraf wat het kost.` },
  ],
  "wat-kost-daklekkage-repareren": [
    { v: `Wat als je tijdens de reparatie ziet dat er meer kapot is?`, a: `Dan stop ik en laat ik het je eerst zien, met een foto als je zelf niet op het dak kunt kijken. Je hoort wat het extra werk is en wat het kost, en jij beslist of ik het meteen meeneem of dat het kan wachten. Extra werk doe ik pas als jij akkoord geeft. Is iets niet nodig om het lek dicht te krijgen, dan zeg ik dat er eerlijk bij.` },
  ],
  "daklekkage-opsporen": [
    { v: `Kun je een lek ook vinden als het op dat moment droog is?`, a: `Vaak wel. Water laat sporen na: een donkere kring of streep op het hout, een vlek op de folie, roest op een spijker of een vochtige plek in de isolatie. Die volg ik naar boven, en buiten kijk ik op die plek naar de pannen, het lood en de naden. Vertel me ook bij welk weer het nat werd, bijvoorbeeld alleen bij harde wind of bij een stortbui, want dat zegt veel over waar het zit. Zie ik op een droge dag niets, dan vraag ik je bij de volgende bui een foto te maken van de plek waar het druppelt.` },
    { v: `Mijn zolder is afgetimmerd met platen of schrootjes. Kun je het lek dan nog vinden?`, a: `Meestal wel, zonder de hele zolder open te maken. Ik begin buiten, bij de plek boven de natte vlek en een stuk hoger, want onder de pannen loopt het water vaak eerst een eind naar beneden. Ik kijk naar de pannen, de nok, het lood en de aansluiting rond een dakraam of pijp. Binnen zegt de vlek zelf ook veel: of hij langs een naad tussen twee platen loopt, onderaan bij het knieschot uitkomt of rond een lamp zit. Soms til ik buiten een paar pannen op om eronder te kijken. Een plaat of een paar schrootjes los halen doe ik alleen als het echt niet anders kan, en dat bespreek ik eerst met je. Stuur me een foto van de vlek binnen en van die kant van je dak vanaf de straat.` },
  ],
  "wat-kost-een-dakdekker": [
    { v: `Werk je met een uurtarief?`, a: `Nee. Bij mij hoor je vooraf één vaste prijs voor de hele klus, geen bedrag per uur. Dan weet je vooraf waar je aan toe bent. Een paar losse pannen vervangen kost bijvoorbeeld ${inclBtw("dakpan")}. Voor groter werk stuur je een foto of kom ik eerst kijken, en je hoort de prijs voordat ik begin.` },
    { v: `Wat kosten de meest voorkomende dakreparaties?`, a: `Een paar losse pannen vervangen of een nokvorst weer vastzetten: ${inclBtw("dakpan")}. De nokvorsten opnieuw aansmeren met dakmortel: ${inclBtw("nok_repareren")}. Een daklek opsporen en dichtmaken: ${inclBtw("daklekkage")}. Een lek in het platte dak van een aanbouw, garage of berging repareren: ${platPrijs}. Dat zijn vanaf-prijzen. Voor groter werk, zoals de hele nok vervangen, loodwerk of een dakrenovatie, stuur je een foto, en je hoort de vaste prijs voordat ik begin.` },
  ],
  "dak-keuren-bij-huis-kopen": [
    { v: `Ik verkoop mijn huis. Heeft het zin om het dak vooraf te laten keuren?`, a: `Dat kan. Met de Dak-APK weet je zelf hoe je dak erbij ligt voordat kopers en hun keurder komen kijken. Je krijgt een rapport met foto's dat je kunt laten zien. Zie ik iets wat gemaakt moet worden, zoals een losse pan of lood dat loslaat, dan hoor je vooraf wat het kost, en kies jij of je het voor de verkoop laat doen. Weet je van een lek of een ander gebrek aan je dak, vertel dat dan aan je makelaar, want een verkoper moet bekende gebreken in de regel melden. De Dak-APK kost ${apkPrijs}.` },
  ],
  "dakgoot-zelf-schoonmaken": [
    { v: `Kan ik mijn dakgoot schoonmaken vanuit het dakraam?`, a: `Liever niet. Vanuit een dakraam kom je bijna nooit goed bij de goot: hij zit een eind lager en verder naar voren dan je denkt, en je moet ver uit het raam hangen of op de pannen stappen. Juist dan gaat het mis. Met een lange steel met een grijper kom je soms bij het stuk recht onder het raam, maar de rest van de goot en de uitloop naar de regenpijp bereik je zo niet. Kun je er niet veilig met een ladder bij, laat het dan doen. Stuur me gerust een foto van je goot vanaf de straat.` },
    { v: `Ik wil kerstverlichting aan mijn dakgoot hangen. Waar let ik op?`, a: `Hang de lampjes op met clips die je over de rand van de goot klemt, en niet met schroeven of spijkers in de goot of de houten lijst erachter, want elk gaatje kan later gaan lekken of het hout laten rotten. Klem niets tussen of onder de pannen, want dan liggen ze niet meer goed in de sluiting en kan de regen eronder waaien. Hang niets zwaars aan een kunststof goot. Doe het op een droge dag zonder wind, met een ladder die stevig staat, en zet de ladder niet tegen de goot zelf. Zit de goot nog vol blad, laat hem dan eerst leegmaken, want de kabel en de clips houden het blad anders nog beter vast. Haal alles na de feestdagen weer weg.` },
  ],
  "dakinspectie": [
    { v: `Sommige dakdekkers doen een gratis dakinspectie. Waarom kost de Dak-APK geld?`, a: `Een gratis inspectie kan prima zijn. Vraag wel wat je krijgt: alleen een offerte voor werk, of ook een verslag van je hele dak. Bij de Dak-APK loop ik je hele dak na en krijg je een rapport met foto's, ook als er niets hoeft te gebeuren. Daarvoor betaal je ${apkPrijs}. Weet je al wat er mis is en wil je alleen weten wat het kost, stuur dan een foto via WhatsApp. Een prijs vragen kost niets.` },
  ],
  "stormschade-eerste-hulp": [
    { v: `Na de storm hangt er een dakgoot of een plank langs het dak los boven de stoep. Wat doe ik?`, a: `Blijf eronder weg en zorg dat er niemand onder loopt of parkeert. Trek er niet aan en zet geen ladder tegen de goot of de muur, want een losse goot of windveer kan dan verder losscheuren. Maak vanaf een veilige plek een foto en bel of app me meteen, want iets wat los boven de stoep of de oprit hangt, is spoed. Ik maak het eerst vast of haal het losse stuk weg, zodat het veilig is, en daarna kijk ik wat er nodig is om het netjes te herstellen. Je hoort vooraf wat het kost.` },
  ],
  "dakpannen-vastzetten-tegen-storm": [
    { v: `Ik woon in een rijtjeshuis. Moeten mijn pannen ook vast als de buren dat al hebben laten doen?`, a: `Niet altijd allemaal. De wind pakt vooral de randen van een dak: de zijkant bij de gevel, de onderste rij boven de goot en de rij vlak onder de nok. Woon je in een tussenwoning, dan heb je geen zijkant aan de gevel, en gaat het vooral om de onderste rij, de rij onder de nok en de pannen rond een dakraam. Woon je op de hoek, dan is juist de zijkant aan de gevel de plek waar het eerst misgaat. Kijk ook naar de grens met de buren: liggen hun pannen vast en de jouwe niet, dan zit het verschil precies op de overgang. Stuur me een foto van je dak vanaf de straat, dan zeg ik eerlijk welke pannen bij jou vast moeten. Je hoort vooraf wat het kost.` },
  ],
  "daktrim-lekt": [
    { v: `Wat is een waterkering op een plat dak?`, a: `Zo noemen veel mensen de opstaande rand langs de buitenkant van een plat dak, vaak een aluminium daktrim of een houten rand met de dakbedekking eroverheen. Die rand houdt het regenwater op het dak, zodat het naar de afvoer loopt en niet over de rand langs je gevel. Zit de trim los, staat er een naad open bij een hoek, of is de dakbedekking onder de trim gescheurd, dan loopt het water erachter. Binnen zie je dan een natte plek vlak onder de rand, of buiten een natte streep op de gevel. Stuur me een foto van de rand vanaf de grond of vanuit een raam boven, dan hoor je vooraf wat het kost.` },
  ],
  "dakgoot-lekt": [
    { v: `Mijn dakgoot lekt alleen bij een flinke bui. Bij gewone regen blijft het droog. Hoe kan dat?`, a: `Dan staat het water bij een stortbui hoger in de goot dan normaal. Vaak kan het niet snel genoeg weg, omdat de uitloop naar de regenpijp half dicht zit met blad, of omdat er voor een lange goot maar één regenpijp is. Komt het water dan tot boven een naad of een hoek die niet meer helemaal dicht is, dan lekt het daar, terwijl die plek bij gewone regen droog blijft. Ook kan het water dan over de achterkant van de goot langs je muur lopen. Kijk tijdens een bui vanaf de straat waar het druppelt en of er bijna niets uit de regenpijp komt, en stuur me daar een foto of filmpje van via WhatsApp. Je hoort vooraf wat het kost.` },
  ],
  "lekkage-muur-buren": [
    { v: `Moet je voor de reparatie ook op het dak van de buren?`, a: `Soms wel. Zit het lek precies op de grens, dan moet ik vaak een paar pannen aan hun kant optillen om de aansluiting goed te maken, of daar mijn ladder neerzetten. Laat het je buren vooraf weten en vraag of ze het goed vinden. Hun pannen leg ik daarna weer netjes terug. Zit het lek aan hun kant, dan zeg ik dat eerlijk, en dan is het slim om samen af te spreken wie wat betaalt. Stuur me een foto van het dak vanaf de straat, met de grens tussen jullie huizen erop, dan hoor je vooraf wat het kost.` },
  ],
  "lekkage-bij-schoorsteen": [
    { v: `Mijn schoorsteen lekt alleen als het lang achter elkaar regent, niet bij een korte bui. Waar zit het dan?`, a: `Dan trekt het water vaak langzaam naar binnen, en niet door een open kier. Bij een lange regenperiode raken de stenen en de voegen van de schoorsteen of de kop bovenop zo nat dat het water er na uren doorheen komt. Bij een korte bui gebeurt dat nog niet. Zit het lood rond de voet los, dan lekt het meestal al bij een flinke bui, zeker met wind. Kijk na een regenachtige dag vanaf de straat of de stenen van de schoorsteen lang donker blijven, en of er bovenop een kap of afdekplaat zit. Het lood en de afdekking van de kop herstel ik zelf. Zijn de stenen of voegen poreus, dan zeg ik dat eerlijk, want dat is werk voor een metselaar. Stuur me een foto van de schoorsteen en van de natte plek binnen via WhatsApp.` },
    { v: `Ik stook niet meer. Moet mijn schoorsteen dan dicht, of kan hij beter weg?`, a: `Dat hoeft niet meteen. Een schoorsteen die je niet meer gebruikt, kan gewoon blijven staan. Staat het kanaal bovenin open, dan valt de regen erin en trekt het vocht in de stenen. Binnen zie je dan bruine vlekken of een natte plek, terwijl het lood rond de voet nog goed is. Een kap of afdekplaat die het kanaal nog laat ademen, houdt de regen eruit, en die zet ik erop. Wil je de schoorsteen laten weghalen, laat het gat in het dak daarna dan goed dichtmaken met pannen die bij je dak passen, want juist op die plek begint later nogal eens een lek. Meer lees je in de artikelen over een schoorsteen afdekken en over lekkage op de plek waar vroeger een schoorsteen stond. Stuur me gerust een foto van je schoorsteen vanaf de straat via WhatsApp.` },
  ],
  "plat-dak-vervangen-of-repareren": [
    { v: `Kan een lekkend plat dak ook in de winter gerepareerd worden?`, a: `Vaak wel. Een lek op één plek, bij een naad, de rand of de afvoer, kan ook in de winter worden gemaakt, op een droge dag. Op een nat, bevroren of besneeuwd dak hecht een reparatie slecht, en dan wacht ik op beter weer. Druppelt het nu binnen, dan kijk ik eerst hoe het tot die tijd droog kan blijven. Moet de hele dakbedekking eraf, dan is het voorjaar vaak een beter moment, behalve als het echt niet kan wachten. Zet tot die tijd een bak onder de druppel en maak foto's van de natte plek. Stuur die via WhatsApp, dan zeg ik wat ik zie.` },
    { v: `Mijn platte dak geeft op één plek mee als ik erop sta. Kan het dan nog gerepareerd worden?`, a: `Vaak wel. Een plek die meegeeft, betekent meestal dat het hout onder de dakbedekking daar nat en zacht is geworden. Is het een plek van een paar planken of platen en is de rest van het dak nog stevig, dan vervang ik het rotte hout op die plek en maak ik de bedekking daar weer dicht. Geeft het dak op meer plekken mee, of is de bedekking zelf ook op, dan is een nieuw dak meestal de betere keus. Ga in elk geval niet meer op die plek staan. Hoe je het herkent en hoe het zover komt, lees je in het artikel over een zachte plek op je platte dak. Stuur me een foto vanuit een raam boven, dan hoor je vooraf wat het kost.` },
  ],
  "bakgoot-lekt": [
    { v: `Hoe zie ik vanaf de straat of ik een bakgoot heb of een gewone goot?`, a: `Kijk naar de onderkant van je dak. Hangt er een goot voor de onderste pannen langs, met beugels eronder, dan is het een gewone hangende goot. Zie je daar alleen een brede houten lijst of rand, en verdwijnen de pannen erachter, dan ligt de goot er meestal als een bak in: een bakgoot. Vaak komt de regenpijp dan onder uit die lijst of loopt hij er vlak achter weg. Twijfel je, maak dan vanaf de overkant van de straat een foto van de dakrand en stuur die via WhatsApp. Dan zeg ik wat je hebt en waar je bij een lek op moet letten.` },
  ],
  "tak-of-boom-op-dak": [
    { v: `Bel ik na de storm eerst mijn verzekering of eerst jou?`, a: `Maak eerst foto's, en doe daarna allebei. Ligt je dak open of komt er water binnen, dan mag je de schade in de regel eerst laten beperken, zoals een gat tijdelijk laten afdekken. Wacht daarmee niet op de verzekering, want elke bui maakt de schade binnen groter. Meld de schade daarna zo snel mogelijk bij je verzekeraar, en kijk in je polis of die eerst zelf iemand wil sturen. Van mij krijg je foto's van wat ik aantref en van wat ik heb gedaan, met een korte omschrijving, die je kunt meesturen. Een grote tak of boom laat je eerst weghalen door een boomverzorger.` },
  ],
  "druppelen-horen-plafond": [
    { v: `Ik hoor het vooral als het hard waait. Wat betekent dat?`, a: `Dan is het vaak geen leiding. Bij harde wind en regen kan de regen onder een pan door waaien die net niet goed in de sluiting ligt, of langs de nok of het lood bij de schoorsteen. Dat water druppelt op de folie, een balk of de isolatie, en dat hoor je voordat je een vlek ziet. Het kan ook iets zijn dat los zit en bij elke windstoot tikt, zoals een pan, een strook lood of een kap op een pijp. Let op aan welke kant van het huis je het hoort en bij welke windrichting, en kijk na de bui met een zaklamp op zolder. Stuur me een foto van die kant van je dak vanaf de straat, dan zeg ik wat ik denk dat het is.` },
  ],
  "dakpannen-klapperen-bij-wind": [
    { v: `Het klappert in een rij huizen. Kan het ook van het dak van de buren komen?`, a: `Dat kan. In een rij liggen de daken tegen elkaar, en geluid draagt over het dak en de zolder een flink eind. Wat je boven je slaapkamer hoort, kan een pan of een strook lood bij de buren zijn, vaak vlak bij de grens. Kijk de volgende dag vanaf de overkant van de straat naar alle daken in de rij, met de zoom van je telefoon. Zie je bij de buren een pan die scheef ligt of een strook die los staat, zeg het ze dan, want bij de volgende storm kan het bij hen of bij jou misgaan. Zit het op de grens, dan kijk ik aan beide kanten, en ieder hoort vooraf wat het kost. Stuur me een foto van de rij daken via WhatsApp.` },
  ],
  "zinken-dakgoot-lekt": [
    { v: `Hoe zie ik of mijn dakgoot van zink of van kunststof is?`, a: `Kijk vanaf de straat of vanuit een raam boven naar de goot. Zink is grijs en mat, wordt na jaren donkerder of krijgt witte vlekken, en de stukken zitten met soldeernaden aan elkaar. Kunststof is glad, vaak grijs, wit, bruin of zwart, en de stukken zitten met losse verbindingsstukken in elkaar. Zit de goot in de rand van het dak achter een houten lijst, dan is het meestal een bakgoot met zink erin. Twijfel je, stuur me dan een foto van de goot en van een naad of hoek. Dan zeg ik wat je hebt en wat bij jouw goot past.` },
  ],
  "regenpijp-in-de-muur-lekt": [
    { v: `Mijn regenpijp in de muur klokt of borrelt bij een flinke bui. Is dat erg?`, a: `Niet per se. Bij een flinke bui stroomt er veel water tegelijk door de pijp, en dan neemt het lucht mee. Dat geeft een klokkend of borrelend geluid, en dat is vaak gewoon. Hoor je het ook bij een gewone bui, of loopt de goot boven de uitloop over terwijl het klokt, dan kan het water niet goed weg. Vaak zit de uitloop of de pijp dan half dicht met blad of gruis. Kijk tijdens een bui buiten of er water over de rand van de goot komt bij de plek waar de pijp naar binnen gaat, en kijk binnen of de muur of de kast droog blijft. Stuur me een foto of een filmpje via WhatsApp, dan zeg ik eerlijk of het bij de goot zit of lager in de pijp.` },
  ],
  "veranda-of-overkapping-lekt": [
    { v: `Kun je het gootje van mijn overkapping meenemen als je mijn dakgoten leegmaakt?`, a: `Dat kan vaak in dezelfde keer. Zeg het als je belt of appt, dan neem ik het gootje aan de voorkant en de uitloop naar de regenpijp mee. Ik werk dan vanaf een ladder naast de overkapping en ga niet op de platen staan. Zit de regenpijp in de paal verderop dicht, dan zeg ik dat eerlijk. Je hoort vooraf wat het samen kost.` },
  ],
  "nat-achter-knieschot": [
    { v: `Het lek is gemaakt. Hoe krijg ik het achter het knieschot weer droog?`, a: `Haal alles weg wat achter het knieschot staat en zet het luikje een paar dagen open, zodat er lucht bij kan. Leg natte dozen of kleden niet terug voordat ze droog zijn. Is de isolatie of de vloer daar door en door nat, of gaat het muf ruiken, dan droogt het slecht en is vervangen vaak beter. Daarover lees je meer in het artikel over natte isolatie na een lekkage. Blijft het ook na een paar droge weken vochtig, terwijl het niet meer regent, dan is het vaak condens en geen lek. Kijk dan bij condens of lekkage op zolder, of stuur me een foto via WhatsApp.` },
  ],
  "schoorsteen-afdekken": [
    { v: `Hoe zie ik vanaf de straat of er al een kap of afdekplaat op mijn schoorsteen zit?`, a: `Kijk vanaf de overkant van de straat naar de bovenkant van de schoorsteen, met de zoom van je telefoon. Een kap zie je als een kapje of plaatje dat een stukje boven de schoorsteen uitsteekt, met een open ruimte eronder. Een afdekplaat ligt plat bovenop en is vaak iets breder dan de schoorsteen. Zie je bovenop alleen de stenen en een donker gat, dan staat het kanaal open en valt de regen erin. Stuur me die foto via WhatsApp, dan zeg ik wat ik zie en wat erop kan.` },
  ],
  "condens-of-lekkage-op-zolder": [
    { v: `Het ruikt muf op mijn zolder. Is dat een lek of condens?`, a: `Dat kan allebei, en waar het ruikt zegt vaak genoeg. Ruikt het overal een beetje muf, vooral in de winter, en zie je op het hout of de folie kleine zwarte puntjes of een grijze waas, dan is het meestal condens: vocht uit je huis dat tegen het koude dak neerslaat en niet weg kan. Vaker luchten en het zolderraam of de ventilatie open laten helpt dan vaak al. Ruikt het vooral op één plek, en zie je daar een donkere kring, een natte rand op het hout of iets wat na een bui erger wordt, dan is het eerder een lek. Kijk na de volgende flinke bui met een zaklamp op die plek en stuur me een foto via WhatsApp. Dan zeg ik eerlijk of het bij het dak hoort.` },
  ],
  "dak-lekt-bij-hevige-regen": [
    { v: `Het lekt alleen bij een stortbui. Kan het wachten tot na de winter?`, a: `Liever niet. Ook als het maar af en toe lekt, wordt het hout, de isolatie of de muur bij elke stortbui weer nat, en in de winter droogt dat slecht. Vaak zit er alleen een goot, kilgoot of afvoer vol blad. Leegmaken is dan een kleine klus, en die laat je beter voor de vorst doen, want water in een volle goot kan bevriezen en een naad openduwen. Druppelt het nu niet en is de plek binnen droog, dan hoeft het niet vandaag, maar plan het wel binnen een paar weken. Wanneer een lek echt meteen moet, lees je in het artikel over hoe lang je met een daklek kunt wachten. Stuur me gerust een foto van de natte plek en van je goot vanaf de straat via WhatsApp.` },
  ],
  "lekkage-gedeelde-schoorsteen": [
    { v: `Ik wil het lood aan mijn kant laten vernieuwen, maar de buren niet. Kan dat?`, a: `Dat kan. Het lood aan jouw kant van de schoorsteen kan los van dat van de buren worden vernieuwd. Op de grens, midden op de schoorsteen, laat ik het nieuwe lood goed aansluiten op het oude lood van de buren, zodat het water daar niet achter kan lopen. Zie ik dat het lood aan hun kant ook op is, dan zeg ik dat eerlijk en maak ik er een foto van, die je aan je buren kunt laten zien. Zit het lek bovenin, in de kop of de afdekplaat van de schoorsteen, dan helpt alleen jouw kant vernieuwen niet, en is het slim om dat samen te laten doen. Je hoort vooraf wat het kost.` },
  ],
  "hoe-vaak-dakgoot-reinigen": [
    { v: `De boom van de buren hangt boven mijn dak en het blad valt in mijn goot. Wat kan ik doen?`, a: `Praat eerst met je buren. Hangt er een tak over jouw dak, vraag dan of ze die laten terugsnoeien, want zo'n tak geeft niet alleen blad in je goot, maar kan bij een storm ook op je pannen slaan. Kom je er samen niet uit, dan kun je advies vragen bij het Juridisch Loket. Tot die tijd helpt het om je goot vaker te laten leegmaken: laat in het najaar, als de boom kaal is, en bij veel blad nog een keer in het voorjaar. Een bladvanger of gaas houdt grof blad tegen, maar lost het niet helemaal op. Stuur me een foto van je goot vanaf de straat via WhatsApp, dan hoor je vooraf wat het kost.` },
  ],
  "water-blijft-staan-op-plat-dak": [
    { v: `Sinds de storm blijft er water staan op een plek waar dat eerst niet zo was. Wat betekent dat?`, a: `Vaak ligt er dan iets in de weg: blad, takjes of grind dat bij de storm naar de afvoer of de rand is geblazen. Ligt er alleen wat blad of grind voor de afvoer, dan is leegmaken vaak genoeg. Blijft het water staan, of zie je een bolling of een plooi in de dakbedekking, dan kan de bedekking op die plek zijn losgekomen of opgetild. Dan loopt het water er bij de volgende bui makkelijk onder. Ga er niet zelf op lopen. Maak vanuit een raam boven een foto en stuur die via WhatsApp, dan zeg ik eerlijk wat ik zie. Meer lees je in het artikel over een losgewaaide dakbedekking na een storm.` },
  ],
  "dakgoot-lekt-bij-regenpijp": [
    { v: `Er zit een rooster of bolletje in de uitloop van mijn goot. Kan het daardoor lekken?`, a: `Dat kan. Zo'n bolrooster houdt blad uit de regenpijp, maar het blad blijft er dan zelf omheen liggen. Raakt het rooster dicht, dan kan het water niet meer weg en loopt de goot vlak bij de uitloop over, terwijl er niets lek is. Het lijkt dan op een lekkende uitloop. Kijk na een bui of er blad om het rooster ligt en of er nog water in de goot staat. Is dat zo, dan is leegmaken vaak genoeg. Druppelt het ook als de goot leeg is, op één vaste plek onder de uitloop, dan zit het in de verbinding, en die maak ik opnieuw. Stuur me een foto van de goot vanaf de straat via WhatsApp.` },
  ],
  "dakleer-repareren": [
    { v: `Kun je dakleer ook in de winter repareren?`, a: `Op een droge dag zonder vorst meestal wel. Op nat of bevroren dakleer hecht een reparatie slecht, en dan lekt het na een tijd weer. Lekt het nu en is het te nat of te koud, dan dek ik de plek eerst af, zodat het binnen droog blijft, en kom ik op een droge dag terug om het goed te maken. Laat het niet tot het voorjaar zitten, want water dat lang op het hout staat, maakt de reparatie later groter. Stuur me een foto van het dak en van de natte plek binnen via WhatsApp.` },
  ],
  "hoe-lang-gaat-een-dak-mee": [
    { v: `Mijn rijtjeshuis heeft nog het eerste dak, maar de buren willen nog niet vernieuwen. Moet ik op ze wachten?`, a: `Nee, meestal niet. Jouw kant van het dak kan los van die van de buren worden vernieuwd. Op de grens maak ik dan een nette overgang naar hun pannen, de nok en de goot, zodat het daar droog blijft, en de buren kunnen later gewoon aansluiten. Samen is wel slimmer als hun dak ook al lekt, of als jullie een schoorsteen of goot delen. Wat er op de grens gebeurt en wat je met je buren afspreekt, lees je in het artikel over je dak vernieuwen in een rijtjeshuis. Stuur me een foto van de rij huizen vanaf de straat, dan hoor je vooraf wat het kost.` },
  ],
  "lood-op-dak": [
    { v: `Er zitten witte strepen of een witte waas op mijn lood of op de pannen eronder. Is dat erg?`, a: `Meestal niet. Lood vormt buiten vanzelf een dun laagje op het oppervlak. Dat is eerst wit of lichtgrijs en wordt later donkergrijs. Bij nieuw lood spoelt de regen er de eerste tijd wat van af, en dat zie je als witte strepen op de pannen of de muur eronder. Dat is geen lek, en het valt na een tijd meestal minder op. Of het lood nog goed dicht zit, zie je er niet aan. Let daarvoor op een kier tussen het lood en de steen, scheurtjes in de hoeken en randen die omhoog staan. Zie je die, of wordt het binnen nat, stuur me dan een foto via WhatsApp.` },
  ],
};

// Kort antwoord bovenaan een artikel: één of twee zinnen met het directe antwoord, voor Google en AI. Bedragen alleen via inclBtw uit prijzen.ts, nooit met de hand.
export const KORT_ANTWOORD: Record<string, string> = {
  "lekkage-bij-schoorsteen": `Lekt het naast de schoorsteen, dan zit het meestal in het lood rond de voet van de schoorsteen, dat na jaren scheurt, omkrult of loslaat. Soms komt het water door de kop van de schoorsteen of door het kanaal zelf naar binnen. Een foto vanaf de straat laat vaak al zien waar het zit.`,
  "daklekkage-opsporen": `De natte plek binnen zit zelden recht onder het lek. Water loopt eerst over de panlatten, de folie of de isolatie naar beneden en komt pas op het laagste punt naar binnen. Een lek vind je daarom door de weg van het water van binnen en van buiten terug te volgen, zonder onnodig sloopwerk.`,
  "dakgoot-lekt": `Een dakgoot lekt meestal bij een naad, een hoek, het eindstuk of de uitloop naar de regenpijp. Vaak is repareren genoeg: een zinken naad solderen, een kunststof verbinding vernieuwen of de goot van binnen coaten. Pas als de goot op veel plekken lek of doorgeroest is, is een nieuwe goot de betere keus.`,
  "plat-dak-vervangen-of-repareren": `Een lekkend plat dak kan vaak gerepareerd worden, zeker als het lek op één plek zit, zoals bij een naad, de rand of de afvoer. Vervangen is meestal pas slimmer als de dakbedekking op veel plekken los, gescheurd of versleten is, of als er na elke reparatie ergens anders een nieuw lek opduikt.`,
  "hoe-vaak-dakgoot-reinigen": `Voor de meeste huizen is één keer per jaar genoeg, het liefst in het najaar als het blad gevallen is. Staan er bomen vlak bij je huis, of heb je een bakgoot of kilgoot, dan is twee keer per jaar vaak slimmer.`,
  "dakraam-lekt": `Lekt het bij een dakraam in een pannendak, dan zit het meestal in het gootstuk of het lood rond het raam, of in de aansluiting op de pannen erboven. Lekt het alleen als het raam open of op de ventilatiestand staat, dan zit het vaak in het raam zelf en niet in het dak.`,
  "dak-lekt-bij-harde-wind": `Lekt je dak alleen bij harde wind en regen, dan waait de regen schuin onder een pan door die net niet goed in de sluiting ligt, of langs de nok, het lood bij de schoorsteen of de randen van het dak. Bij gewone regen merk je daar niets van. Meestal is het een gerichte reparatie op die ene plek, vaak aan de kant waar de wind op staat.`,
  "water-achter-dakgoot": `Loopt het water achter de dakgoot langs de muur terwijl de voorkant droog blijft, dan zit het meestal niet in de goot zelf. Vaak hangt de goot te laag of scheef, of komt het water van onder de pannen niet in de goot terecht. De oplossing is dan meestal de goot weer goed ophangen of zorgen dat dat water weer in de goot loopt.`,
  "lekkage-bij-zonnepanelen": `Lekt het sinds er zonnepanelen op je dak liggen, dan zit het meestal niet in de panelen zelf, maar in een pan die bij het plaatsen is verschoven of gebroken, vaak bij een dakhaak. Ook een kabeldoorvoer die niet goed is afgewerkt, of blad dat onder de panelen blijft liggen, kan de oorzaak zijn. Zijn de panelen pas gelegd, meld het dan eerst bij je installateur.`,
  "schoorsteen-lekt-open-haard": `Komt er bij regen water in je open haard of kachel, dan komt het meestal van boven door de schoorsteen zelf: een open kanaal zonder kap, een kapotte afdekplaat op de kop, of stenen en voegen die water doorlaten. Wordt het vooral naast de schoorsteen nat, dan zit het vaker in het lood rond de voet.`,
  "vochtplek-plafond": `Een vochtplek in je plafond komt waarschijnlijk van het dak als hij op de bovenste verdieping zit, na regen groter wordt en weer opdroogt als het een paar dagen droog is. Blijft hij ook bij droog weer nat, of zit hij onder een badkamer, dan komt het water vaker van een leiding. Verspreide druppels na een koude nacht wijzen eerder op condens.`,
  "wat-kost-daklekkage-repareren": `Een daklek opsporen en dichtmaken kost bij mij ${inclBtw("daklekkage")}: ik zoek waar het water binnenkomt en maak het lek dicht. Is er meer nodig, zoals nieuw lood of een groter stuk dak, dan hoor je dat en de prijs voordat ik verder ga.`,
  "wat-kost-dakgoot-schoonmaken": `Een dakgoot schoonmaken kost bij mij ${inclBtw("goot_reinigen")} voor één goot, bijvoorbeeld alleen de voorgoot. Voor beide goten of een groter huis hoor je de prijs vooraf. Ik reken niet per meter: je hoort één prijs voor de hele klus.`,
  "wat-kost-een-dakdekker": `Een kleine reparatie, zoals een paar losse pannen vervangen of een nokvorst weer vastzetten, kost bij mij ${inclBtw("dakpan")}. Een daklek opsporen en dichtmaken kost ${inclBtw("daklekkage")}. Voor groter werk stuur je een foto, en je hoort de prijs voordat ik begin. Ik werk niet met een uurtarief.`,
  "daklekkage-verzekering": `Bij een daklek vergoedt de verzekering vaak de schade binnen, zoals aan een plafond, muur of vloer, maar niet altijd de reparatie van het dak zelf. Komt het lek door slijtage of achterstallig onderhoud, dan betaalt de verzekeraar die reparatie meestal niet. Wat jij vergoed krijgt, staat in je eigen polis. Maak foto's voordat er iets wordt opgeruimd of gerepareerd.`,
  "water-blijft-staan-op-plat-dak": `Een paar ondiepe plasjes die na een dag of twee droog weer weg zijn, zijn op een plat dak normaal. Staat er na een paar droge dagen nog steeds een plas, wordt hij steeds groter of staat hij bij een naad, de rand of de afvoer, dan loopt het water niet goed weg. Vaak zit de afvoer dan vol blad of grind, of is het dak op die plek wat gezakt.`,
  "vogels-onder-dakpannen": `Hoor je gekrabbel of getjilp onder je dakpannen, dan zitten er meestal mussen, spreeuwen of duiven onder de onderste rij pannen of onder je zonnepanelen. Dat is niet meteen erg, maar nesten kunnen pannen omhoog duwen en de goot vervuilen. Als de jongen uitgevlogen zijn, kan de opening dicht met kunststof vogelwering.`,
  "wat-kost-een-dakinspectie": `Een dakinspectie kost bij mij ${apkPrijs}: dat is de Dak-APK. Ik loop dan je hele dak na, van de pannen en de nokvorsten tot de goten, het lood en sporen van vocht, en je krijgt een rapport met foto's. Weet je al wat er kapot is en wil je alleen de prijs van de reparatie weten, stuur dan een foto via WhatsApp. Dat kost niets.`,
  "dakleer-repareren": `Dakleer op een schuur, garage of aanbouw lekt meestal eerst op één plek: bij een scheur, een blaas, een naad die loslaat of de rand langs de daktrim. Dan is een gerichte reparatie vaak genoeg. Is het dakleer overal bros, lekt het op meer plekken of is het hout eronder zacht geworden, dan is een nieuwe laag slimmer, en rot hout vervang ik dan mee als het nodig is.`,
  "dak-lekt-bij-hevige-regen": `Lekt je dak alleen bij een stortbui en blijft het bij gewone regen droog, dan zit er meestal geen gat in je dak. Er valt dan in korte tijd zoveel water dat het ergens niet snel genoeg weg kan, vaak in een goot of kilgoot met blad erin, in een bakgoot of bij de afvoer van een plat dak. Het water komt dan hoger te staan dan dat stuk dak aankan en zoekt een weg naar binnen.`,
  "lekkage-gedeelde-schoorsteen": `Lekt het naast een schoorsteen die op de muur tussen jou en de buren staat, dan kan het lek net zo goed aan de kant van de buren zitten, want onder de pannen loopt het water vaak opzij. Meestal zit het in het lood rond de voet van de schoorsteen of in de kop bovenop. Laat beide kanten nakijken en spreek met je buren vooraf af wie wat betaalt.`,
  "kilgoot-lekt": `Lekt het in een hoek van je zolder of plafond, onder de plek waar twee dakvlakken samenkomen, dan zit het meestal in de kilgoot. Vaak ligt er blad of mos in, waardoor het water bij een flinke bui over de rand onder de pannen door loopt. Dan is leegmaken vaak genoeg. Zit er een scheur of gaatje in het lood of zink van de kil, dan moet die plek hersteld worden.`,
  "daklek-hoe-lang-wachten": `Druppelt het binnen, bolt het plafond op, komt het water bij een lamp of stopcontact of ligt je dak na een storm open, dan moet het meteen gebeuren. Een oude, droge kring of een scheve pan terwijl het binnen droog blijft, kan meestal een paar dagen wachten tot een droge werkdag. Wacht geen weken, want elke bui maakt het hout en de isolatie eronder natter.`,
  "lekkage-bij-dakdoorvoer": `Druppelt het langs een pijp die door je dak gaat, dan zit het meestal in de kraag of de doorvoerpan rond die pijp: het rubber is uitgedroogd of gescheurd, de pan is gebarsten of oude kit laat los. Wordt het ook nat op droge, koude dagen, verspreid over de pijp, dan is het vaak condens in de pijp en geen lek.`,
  "lekkage-bij-aanbouw": `Lekt je aanbouw vlak langs de muur van het huis, dan zit het meestal in de aansluiting van het platte dak op de gevel: de strook lood of zink is losgekomen uit de muur, of de dakbedekking eronder is gescheurd. Lekt het vooral als de regen tegen die gevel slaat, dan kan het water ook door de muur erboven komen.`,
  "nokvorsten-los": `Zie je brokjes specie in de goot of op de stoep, of ligt er een nokvorst scheef, dan zit de nok los. Een losse vorst houdt het soms nog een tijd, maar bij een flinke storm kan hij eraf waaien, en dan ligt het hoogste punt van je dak open. Losse vorsten zet ik weer vast. Is de specie over de hele nok op, dan is de hele nok opnieuw doen vaak slimmer.`,
  "dakpan-kapot-of-verschoven": `Een kapotte of verschoven dakpan zie je vaak vanaf de overkant van de straat: een pan die scheef ligt of uitsteekt, een donkere streep in de rij of een stuk pan in de goot. Eén pan is al genoeg voor een lek, want het water loopt eronder over de panlatten en komt vaak verderop binnen. Vervangen of terugleggen is meestal een kleine reparatie.`,
  "dakinspectie": `Bij een dakinspectie loop ik je hele dak na: de pannen, de nok, het lood rond de schoorsteen en het dakraam, de goten en sporen van vocht op zolder. Bij mij heet dat de Dak-APK, en die kost ${apkPrijs}. Je krijgt een rapport met foto's, ook als er niets hoeft te gebeuren. Handig na een storm, voor de winter of als je een huis wilt kopen.`,
  "condens-of-lekkage-op-zolder": `Zie je druppels of een natte waas verspreid over het hout of de folie op zolder, vooral na een koude nacht en ook op droge dagen, dan is het meestal condens: vocht uit je eigen huis dat tegen het koude dak neerslaat. Zit de natte plek op één plek en komt hij na regen of bij wind uit één richting, dan is het eerder een lek.`,
  "dakgoot-hangt-door": `Blijft er na een bui water in het midden van je goot staan, of zie je vanaf de straat dat hij ergens lager hangt, dan is er meestal een beugel losgeraakt, verbogen of afgebroken, of geeft het hout erachter mee. Vaak is het genoeg om de goot weer op afschot naar de regenpijp te hangen. Laat het niet te lang zitten, want waar water blijft staan, gaat een goot op den duur lekken.`,
  "wat-kost-plat-dak-repareren": `Een klein plat dak repareren, zoals een lek in het dak van een aanbouw, garage of berging, kost bij mij ${platPrijs}. Moet de hele dakbedekking eraf of is het hout eronder rot, dan is het meer werk, en de prijs daarvan hoor je nadat ik heb gekeken. Zit het lek op één plek en is de rest nog goed, dan is repareren meestal genoeg.`,
  "lekkage-weggehaalde-schoorsteen": `Lekt het op de plek waar vroeger een schoorsteen stond, dan zit het meestal in de pannen waarmee het gat is gedicht: een model dat net niet past, panlatten die niet goed aansluiten of oud lood dat is blijven liggen. Is alleen de bovenkant weggehaald, dan zit het vaak bij de plaat of kap op de stomp. Soms trekt het water door de muur van het oude kanaal en niet via het dak.`,
  "gedeelde-dakgoot-lekt": `Lekt de dakgoot op de grens met de buren, dan zit het meestal in de naad of het koppelstuk waar jouw stuk goot en dat van de buren samenkomen, of bij een regenpijp die jullie samen gebruiken. Vaak is opnieuw solderen of een nieuw koppelstuk genoeg. Spreek met je buren vooraf af wie wat laat doen en hoe jullie de kosten verdelen.`,
  "gevelpannen-los": `Gevelpannen zijn de pannen met een omgezette rand langs de zijkant van je dak, boven de kopgevel. Bij een storm trekt de wind daar het hardst aan, en zit een gevelpan niet goed vast, dan gaat hij schuiven of waait hij eraf. Losse gevelpannen leg ik terug en zet ik weer vast. Is de windveer eronder zacht, dan moet die eerst gemaakt worden.`,
  "zinken-dakgoot-lekt": `Een zinken dakgoot lekt meestal bij een naad, een hoek of op een plek waar het zink dun is geworden. Vaak hoeft hij er dan niet uit: een losse naad kan opnieuw gesoldeerd worden, en een goot die nog stevig is maar op meer plekken lekt, kan van binnen gecoat worden. Is het zink over een groot stuk op of hangt de goot niet meer goed, dan is vervangen slimmer.`,
  "hoe-lang-gaat-een-dakgoot-mee": `Een vaste leeftijd is er niet. Een zinken goot die goed op afschot hangt en niet steeds vol blad ligt, gaat vaak tientallen jaren mee. Kunststof gaat in de regel minder lang mee, omdat het door zon en vorst na veel jaren hard en bros wordt. Lekt de goot op één plek en is de rest nog goed, dan is repareren meestal slimmer dan vervangen.`,
  "dakgoot-lekt-bij-regenpijp": `Druppelt je goot precies waar de regenpijp begint, dan zit het meestal in de uitloop: de lijm, het rubber of de soldeernaad laat los. Spuit het tijdens een bui langs de pijp naar buiten, dan is de pijp vaak een stukje gezakt. En staat er water in de bocht onder de goot, dan zit die vol blad. Kijk tijdens een bui waar het water precies naar buiten komt.`,
  "veranda-of-overkapping-lekt": `Lekt je veranda of overkapping, dan zit het meestal op een van drie plekken: waar de overkapping tegen de muur van je huis zit, bij een naad tussen de platen, of in het smalle gootje aan de voorkant. Druppelt het vlak langs de gevel, dan zit het vaak in de aansluiting op de muur. Loopt het water bij een bui over de voorkant, dan zit het gootje vaak vol.`,
  "windveer-los-of-rot": `Hangt je windveer na een storm los, staat hij van de muur af of zit er een zacht of zwart stuk in, dan kan de wind onder de rand van je dak komen. Een losse windveer zet ik weer vast, en een rotte vervang ik. Ga er niet zelf met een ladder bij als het hard waait, en blijf uit de buurt van die kant van het huis.`,
  "dak-lekt-bij-sneeuw-of-vorst": `Lekt het bij sneeuw of dooi, dan is het vaak stuifsneeuw die bij harde wind tussen de pannen door op zolder waait en later smelt. Of het smeltwater kan niet weg, omdat de goot of de kilgoot vol ijs zit en het water onder de pannen terugloopt. Blijft het bij gewone regen droog, dan zit er meestal geen gat in je dak.`,
  "stormschade-eerste-hulp": `Na stormschade aan je dak ga je niet zelf het dak op en blijf je uit de buurt van losse pannen. Vang binnen het water op, maak foto's van de schade voor je verzekering en stuur ze via WhatsApp. Ligt je dak open of komt er water binnen, dan dek ik het eerst af. De nette reparatie volgt als het droog is.`,
  "bladvanger-dakgoot": `Een gaas, borstel of bolletje in je dakgoot houdt grof blad tegen, en daardoor hoeft de goot vaak minder vaak leeg. Het lost niet alles op: dennennaalden, mos en zand komen er toch onder, en een bolletje in de uitloop kan zelf verstopt raken, zodat de goot overloopt. Bij een lage goot onder een boom met groot blad helpt het vaak, bij veel dennen of mos meestal weinig.`,
  "schoorsteen-na-storm": `Na een storm zie je bij een schoorsteen meestal een van drie dingen: een kap of afdekplaat die scheef staat, lood aan de voet dat omhoog staat of is losgescheurd, of stenen en voegen bovenin die zijn losgeraakt. Dreigen er stenen te vallen boven de stoep of de weg, bel dan 112. Het lood en de kap herstel ik zelf, voor losse stenen heb je een metselaar nodig.`,
  "huis-gekocht-dak-lekt": `Lekt het dak van je net gekochte huis, beperk dan eerst de schade en maak foto's van de natte plek en van het dak voordat er iets wordt gerepareerd. Meld het zo snel mogelijk bij de verkoper. Of die moet meebetalen, hangt af van je koopcontract en van wat hij wist. Laat het lek wel snel dichtmaken, want elke bui maakt de schade groter.`,
  "dakgoot-zink-of-kunststof": `Zink gaat meestal langer mee, wordt gesoldeerd en past goed bij oudere huizen en monumenten. Kunststof is lichter, hoeft niet geschilderd te worden en is meestal voordeliger. Welke beter is, hangt af van je huis, van wat de buren hebben en of er regels gelden, zoals in een beschermd stadsgezicht. Lekt je goot maar op één plek, dan is repareren vaak genoeg.`,
  "plafond-bolt-op-door-lekkage": `Bolt je plafond op of hangt het door na een lek, ga er dan niet onder staan en haal mensen en spullen eronder weg. Zit er een lamp of rookmelder in de buurt, zet dan in de meterkast de groep van die kamer uit. Zet een emmer onder de plek en maak foto's. Hangt het plafond ver door, kraakt het of zie je scheuren, blijf er dan weg. Zit de bolling op de bovenste verdieping en kwam hij na regen, dan komt het water meestal van het dak.`,
  "daklek-tijdelijk-dichten": `Tot het lek gemaakt is, doe je het meeste binnen en op zolder, niet op het dak. Zet een emmer of bak onder de druppel, leg plastic zo neer dat het water in die bak loopt en niet in de isolatie, en haal natte spullen weg. Druppelt het bij een lamp of stopcontact, bolt het plafond op of ligt je dak na een storm open, wacht dan niet en bel of app meteen.`,
  "water-uit-lamp-plafond": `Komt er water uit een lamp of spotje in je plafond, raak dan niets aan en zet in de meterkast de groep van die lamp uit, of de hoofdschakelaar als je niet weet welke groep het is. Zet een emmer onder de druppels. Zit de lamp op de bovenste verdieping en druppelt het alleen bij regen, dan komt het water meestal van het dak. Druppelt het ook als het droog is, dan is het vaker een leiding. Laat een installateur de lamp nakijken voordat de stroom weer aangaat.`,
  "isolatie-nat-na-lekkage": `Natte isolatie drogen heeft pas zin als het lek dicht is. Is een klein stuk glaswol of steenwol maar kort nat geweest, dan droogt het vaak weer als er lucht bij kan. Is het door en door nat, ingezakt of ruikt het muf, dan is vervangen meestal beter. Bij harde isolatieplaten blijft het water vaak achter de plaat staan, dus daar kijk je vooral naar het hout erachter.`,
  "nat-achter-knieschot": `Nat achter het knieschot komt meestal van de onderkant van het dak. Water dat hoger onder de pannen komt, loopt over de folie naar beneden en komt helemaal onderaan binnen. Vaak zit het in de onderste rij pannen, in folie die onderaan niet tot in de goot loopt of in een goot die vol zit. Is het hout daar ook op droge dagen vochtig, verspreid over een groter stuk, dan is het vaker condens.`,
  "lekkage-muur-buren": `Is het op zolder nat langs de muur met de buren, dan zit het lek vaak precies op de grens: bij de overgang tussen twee soorten pannen, waar de nokvorsten op elkaar aansluiten, bij de naad in de goot of bij het lood langs een muur die boven het dak uitsteekt. Het water kan ook aan de kant van de buren binnenkomen en naar jouw kant lopen. Laat daarom beide kanten nakijken en spreek met je buren af wie wat laat maken.`,
  "lood-op-dak": `Lood ligt op je dak overal waar de pannen ophouden: rond de schoorsteen, onder een dakraam, langs een muur en soms in de kilgoot. Het gaat vaak tientallen jaren mee. Dat het op is, zie je aan scheurtjes in de vouwen, een kier tussen het lood en de steen of lood dat omhoog krult. Vaak hoeft alleen dat stuk vastgezet of vervangen te worden. Meestal werk ik met loodvervanger, en met echt lood als je dat liever hebt.`,
  "lekkage-na-dakwerk-buren": `Lekt het bij jou sinds er aan het dak van de buren is gewerkt, dan zit het lek meestal op de grens: bij de overgang tussen hun nieuwe en jouw oude pannen, bij de nok, in de verbinding van de goot of bij een pan waar iemand op heeft gestaan. Maak foto's met de datum, praat eerst met je buren en vraag of hun dakdekker terugkomt. Lekt het nu, laat het dan eerst waterdicht maken.`,
  "dakgoot-schoonmaken-in-de-winter": `Een dakgoot schoonmaken kan ook in de winter, op een droge dag zonder ijs in de goot of sneeuw op het dak. Ligt er ijs, wacht dan tot het dooit en hak het er niet uit. Wacht niet tot het voorjaar, want water in een volle goot bevriest en kan naden en hoeken openduwen.`,
  "dakgoot-schoonmaken-huurder-of-verhuurder": `In de regel maakt de huurder kleine dingen schoon waar hij makkelijk en veilig bij kan, zoals het gootje van een lage berging of overkapping. Een dakgoot op hoogte, waar een lange ladder of steiger voor nodig is, hoort meestal bij de verhuurder, net als een goot die lekt of los hangt. Wat er bij jou geldt, staat in je huurcontract.`,
  "regenpijp-in-de-muur-lekt": `Loopt je regenpijp binnen door de muur, een koker of een kast en is het daar nat, dan zit het meestal bovenin bij de uitloop, waar de goot overgaat in de pijp. Vaak zit die uitloop vol blad of mos, of laat de aansluiting los. Zit de natte plek halverwege de muur, dan zit het eerder bij een verbinding lager in de pijp. Is de pijp in de winter over de hele lengte vochtig, dan is het vaak condens.`,
  "dakpannen-vastzetten-tegen-storm": `Bij een storm komen de pannen het eerst los langs de zijkant van het dak, in de onderste rij boven de goot, vlak onder de nok en rond een dakraam, schoorsteen of zonnepanelen. Op veel oudere daken liggen de pannen nog los op de latten. Een stormhaak zet een pan aan de panlat vast, zodat hij bij een windstoot niet omhoog kan wippen. Daarvoor hoeft meestal niet het hele dak opnieuw gelegd te worden.`,
  "hoe-herken-je-een-betrouwbare-dakdekker": `Een betrouwbare dakdekker herken je aan een KvK-nummer dat je zelf kunt opzoeken, een vast adres en telefoonnummer, en een prijs op papier of in een appje voordat het werk begint. Vraag ook of hij verzekerd is als er bij het werk iets kapotgaat. Pas op als iemand onaangekondigd aanbelt of je onder druk zet om direct te beslissen. Extra werk hoort pas te beginnen nadat jij de prijs ervan hebt goedgekeurd.`,
  "plat-dak-lekt-bij-afvoer": `Lekt een plat dak bij de afvoer, dan zit het meestal in de aansluiting van de dakbedekking op de uitloop, die na jaren loslaat of scheurt. Vaak zit de afvoer ook half dicht met blad of grind, zodat het water rond de uitloop blijft staan en een kier vindt. Eerst de afvoer vrijmaken, dan de aansluiting goed dichtmaken.`,
  "verzekering-betaalt-daklekkage-niet": `Een verzekeraar wijst een daklek vaak af als het om slijtage of achterstallig onderhoud gaat, of als het lek langzaam is ontstaan. De reparatie van het dak en de waterschade binnen worden soms apart beoordeeld. Ben je het er niet mee eens, reageer dan schriftelijk met foto's, en laat het lek ondertussen wel maken.`,
  "natte-plek-bovenin-muur": `Wordt de muur bovenin alleen nat tijdens of vlak na een flinke bui, kijk dan eerst naar de goot erboven: loopt die over of hangt hij scheef, dan komt het water achter de goot langs de muur naar binnen. Zit de plek precies in de hoek onder het dak, dan begint het vaker bij de onderste rij pannen. Wordt de muur ook nat bij regen zonder veel wind, terwijl de goot goed afloopt, dan kan het water door de gevel zelf trekken.`,
  "lichtkoepel-lekt": `Waar de druppels vallen, zegt veel. Lopen ze langs de binnenkant van de opstand naar beneden, dan zit het vaak in de dakbedekking rondom de koepel, en dat is meestal een gerichte reparatie. Komen ze uit het midden van de koepel, dan kan de koepel zelf gescheurd zijn. Zie je alleen op koude ochtenden een waas of druppels, ook als het droog is, dan is het meestal condens.`,
  "lekkage-badkamer-plafond": `Let een paar dagen op wanneer het plafond nat wordt. Vooral na het douchen, ook bij droog weer: dan is het meestal condens, of vocht dat in de pijp van de afzuiging neerslaat en terugloopt. Alleen bij regen of harde wind: dan komt het eerder van het dak, van de plek waar die pijp door het dak gaat of van een dakraam.`,
  "epdm-dak-lekt": `Een EPDM-dak lekt zelden midden in de baan, maar op de plekken waar het rubber is verlijmd of aangesloten: de rand langs de daktrim, de strook tegen de muur, de hoeken en de manchet rond een afvoer of pijp. Zit het lek op één plek, dan is een gerichte reparatie met een nieuw stuk EPDM meestal genoeg en hoeft het dak er niet af.`,
  "zachte-plek-plat-dak": `Geeft je platte dak op één plek mee, dan is het hout onder de dakbedekking daar meestal nat en zacht geworden door een lek, een plas die bleef staan of vocht van binnen. Ga er niet meer op staan. Het rotte hout moet eruit en de bedekking moet op die plek opnieuw dicht, anders wordt de plek steeds groter.`,
  "duiven-onder-zonnepanelen": `Duiven onder zonnepanelen laten poep en nestmateriaal achter dat je goot verstopt, en ze kunnen pannen uit de sluiting duwen. De oplossing is de hele rand rond de panelen afsluiten met vogelwering, zodra er geen nest met jongen meer onder zit. De panelen hoeven daar meestal niet voor los.`,
  "dak-vernieuwen-rijtjeshuis": `Ja, meestal kun je het dak van je rijtjeshuis alleen laten vernieuwen. Op de grens met de buren komt dan een nette overgang naar hun pannen, hun nok en hun goot. Samen is slimmer als hun dak ook op is, of als jullie een schoorsteen, goot of kilgoot delen.`,
  "dak-lekt-na-schoonmaken": `Werd het alleen nat op de dag van het schoonspuiten, dan is er meestal spuitwater onder de pannen gekomen, en dat droogt vanzelf op. Lekt het bij elke bui, dan is er bij het schoonmaken waarschijnlijk een pan gebroken of verschoven, specie uit de nok gespoten of lood opgetild, en dat moet gemaakt worden.`,
  "dak-nakijken-voor-zonnepanelen": `Ja, laat je dak nakijken voordat de zonnepanelen erop komen, want onder de panelen kom je jarenlang slecht bij de pannen. Laat vooraf kapotte of verschoven pannen vervangen, een losse nok vastzetten en het lood bij de schoorsteen nakijken. Is je dak bijna op, vernieuw het dan eerst.`,
  "bakgoot-lekt": `Is de muur binnen nat vlak onder het plafond en ligt je goot verzonken in de dakrand, dan zit het lek meestal in een soldeernaad, een hoek of de uitloop naar de regenpijp, of ligt de bak vol blad. Een open naad soldeer ik meestal weer dicht. Is het zink op meer plekken dun, dan is de dakgoot van binnen coaten of opnieuw bekleden slimmer. Wacht er niet lang mee, want onder het zink zit hout.`,
  "daktrim-lekt": `Lekt je platte dak langs de buitenrand, dan zit het meestal in een naad of hoek van de aluminium trim die is opengegaan, in dakbedekking die van de trim is losgetrokken, of in een trim die na een storm omhoog staat. Kit helpt daar maar kort. Een losse trim zet ik weer vast, een open naad of aansluiting maak ik dicht, en is de bedekking langs de rand op, dan hoor je eerlijk dat vervangen beter is.`,
  "lekkende-dakgoot-tijdelijk-oplossen": `Tot de goot gemaakt is: zet een bak onder de druppel, schuif binnen spullen van de natte muur en maak foto's, maar ga niet met een ladder kitten of tapen, want dat houdt op een natte goot zelden. Valt de druppel buiten, dan kan het meestal een paar dagen wachten. Komt het water binnen of hangt de goot los boven de stoep, app of bel dan meteen.`,
  "ijspegels-aan-dakgoot": `Waar de pegels hangen, vertelt wat er mis is: over de hele lengte meestal een volle goot of een dichte uitloop, steeds op één plek een goot die doorhangt of een lekke naad, en rond de regenpijp een bevroren afvoer. Houd mensen weg onder grote pegels, sla ze niet vanaf een ladder weg en laat de goot na de vorst nakijken.`,
  "dakpannen-klapperen-bij-wind": `Getik of geklapper bij wind komt meestal van iets dat los zit: een pan die niet meer in de sluiting ligt, een nokvorst op oude specie, een strook lood die van de steen af staat, een oude antenne of een losse windveer. Ga er bij wind niet zelf op af, maar luister op zolder waar het zit en kijk de dag erna vanaf de straat. Vastzetten is meestal een kleine klus.`,
  "tak-of-boom-op-dak": `Blijf weg uit de kamer onder de plek waar de tak ligt, trek er niet aan en maak eerst foto's voor je verzekering. Een grote tak of boom laat je weghalen door een boomverzorger, en ligt hij op een stroomkabel of op de weg, bel dan 112. Daarna dek ik een open plek af en herstel ik de pannen, de nok en de goot.`,
  "storm-op-komst-dak": `Kijk een dag voor de storm vanaf de straat met de zoom van je telefoon naar losse pannen, de nok, het lood en de windveer, en stuur een foto als je iets ziet. Maak foto's van je dak voor je verzekeraar, zet losse spullen in de tuin vast en ga tijdens de storm niet naar buiten of het dak op.`,
};

// Nieuwe artikelen sinds 10-11-2026 staan in artikelen-extra-2.ts (dit bestand is te groot geworden).
ARTIKELEN_EXTRA.push(...ARTIKELEN_EXTRA_2.filter((x) => !ARTIKELEN_EXTRA.some((a) => a.slug === x.slug)));
Object.assign(KORT_ANTWOORD, KORT_ANTWOORD_2);
