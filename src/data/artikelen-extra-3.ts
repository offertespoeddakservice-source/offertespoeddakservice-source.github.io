/**
 * Nieuwe kennisartikelen en korte antwoorden sinds 12-11-2026. artikelen-extra-2.ts wordt te groot voor de automatische controle,
 * daarom staan ze hier. artikelen-extra-2.ts zet ze achter ARTIKELEN_EXTRA_2 en in KORT_ANTWOORD_2.
 */
import type { Artikel } from "./artikelen";
import { inclBtw } from "./prijzen";
import { ARTIKELEN_EXTRA_4, KORT_ANTWOORD_4 } from "./artikelen-extra-4";

export const ARTIKELEN_EXTRA_3: Artikel[] = [
  {
    slug: `hoekkeper-lekt`,
    datum: `2026-11-12`,
    titel: `Lekt het bij de hoekkeper?`,
    h1: `Lekkage bij de hoekkeper van je schilddak: waar het zit en wat je doet`,
    metaTitle: `Hoekkeper lekt bij je schilddak | Spoed Dak Service`,
    metaDescription: `Nat op zolder langs de schuine nok van je schilddak? Vaak zit het in een losse vorst, oude specie of een gezaagde pan ernaast. Zo zie je het en dit doe je.`,
    intro: `Een schilddak heeft niet alleen een nok bovenop, maar ook schuine noklijnen die van de nok naar de hoeken van het huis lopen. Zo'n schuine lijn heet de hoekkeper. Er liggen vorsten op, net als op de nok, en de pannen ernaast zijn schuin op maat gezaagd. Lekt het bij jou op zolder in een hoek, langs zo'n schuine lijn, dan zit het daar vaak. Hieronder lees je hoe dat komt, hoe je het vanaf de straat ziet en wat eraan te doen is.`,
    secties: [
      { kop: `Lekt het nu? Eerst dit`, tekst: [
        `Zet een emmer onder de druppel en haal spullen weg. Ga niet zelf het dak op: een hoekkeper ligt hoog en schuin, en de vorsten zijn bij nat weer glad. Maak een foto van de natte plek op zolder en van het dak vanaf de straat. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Waarom het juist daar lekt`, tekst: [
        `Op de hoekkeper komen twee dakvlakken samen in een schuine rug. De vorsten liggen schuin, dus water dat eronder komt, loopt langs de lijn naar beneden in plaats van over de pannen weg. De pannen naast de hoekkeper zijn op maat gezaagd, en zo'n gezaagde pan ligt minder vast dan een hele. En op een schuine lijn vangt de wind de vorsten van opzij, zeker op de hoek die naar het zuidwesten wijst.`,
      ] },
      { kop: `Waar het meestal zit`, tekst: [
        `Oude specie. Op veel oudere daken liggen de vorsten op de hoekkeper in specie. Na jaren wordt die bros en brokkelt hij af. Dan ligt een vorst los en waait de regen eronder door. Brokjes specie in de goot onder een hoek van het dak zijn vaak het eerste teken.`,
        `Een losse of gebroken vorst. Een vorst die scheef ligt of waar een stuk af is, laat bij elke bui water door. Onderaan de hoekkeper, vlak boven de goot, zit vaak een eindstuk dat bij storm los kan raken.`,
        `Een gezaagde pan die is gaan schuiven. Ligt een van de schuin gezaagde pannen naast de lijn niet meer goed, dan loopt het water onder de vorst langs naar binnen.`,
        `Een gescheurde strook onder een droge hoekkeper. Op nieuwere daken liggen de vorsten soms zonder specie op een strook, net als bij een droge nok. Is die strook gescheurd of losgeraakt, dan kan het daar binnenkomen.`,
      ] },
      { kop: `Zo zie je het vanaf de straat`, tekst: [
        `Ga schuin tegenover de hoek van je huis staan, zodat je de schuine lijn goed ziet, en zoom in met je telefoon. Kijk of de vorsten in een rechte lijn liggen, of er een open naad tussen twee vorsten zit, of de specie eronder nog heel is en of er een pan naast de lijn anders ligt dan de rest. Kijk ook in de goot onder de hoek: liggen daar brokjes specie of stukjes pan, dan zit er boven iets los.`,
      ] },
      { kop: `Waar zie je het binnen?`, tekst: [
        `Water dat onder een vorst op de hoekkeper komt, loopt vaak eerst een stuk langs de schuine balk naar beneden. Daardoor zie je de natte plek op zolder vaak lager dan het lek, in de hoek van de zolder of op de muur eronder. In een zolderkamer met een schuine wand zie je het als een vlek in de hoek van die wand. Lees ook <a href="/kennisbank/natte-plek-schuine-wand-zolder/">natte plek op de schuine wand van je zolderkamer</a>.`,
      ] },
      { kop: `Wat je zelf beter niet doet`, tekst: [
        `Klim niet op het dak om een vorst terug te leggen, en smeer geen kit in de naad tussen twee vorsten. Kit laat op een schuine lijn snel los, en vaak loopt het water dan nog steeds onder de vorst door.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ik kijk eerst binnen waar het nat is en daarna buiten langs de hele hoekkeper. Een losse vorst zet ik weer vast. Is de specie onder de vorsten op, dan zet ik ze opnieuw vast met dakmortel. Een gebroken vorst of een gezaagde pan die niet meer goed ligt, vervang ik. Liggen de nok en de andere hoekkepers in dezelfde oude specie, dan zeg ik je dat eerlijk, zodat je zelf kunt kiezen of je dat meteen laat doen. Zie <a href="/diensten/nokvorsten-vervangen/">nokvorsten repareren of vervangen</a> en <a href="/kennisbank/nokvorsten-los/">losse nokvorsten</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Eén losse vorst weer vastzetten of een paar pannen vervangen kost bij mij ${inclBtw("dakpan")}. Moeten de vorsten over een flink stuk opnieuw worden aangesmeerd met dakmortel, dan kost dat ${inclBtw("nok_repareren")}. Moeten er vorsten vervangen worden, dan hoor je de prijs als je een foto hebt gestuurd. Zie ook <a href="/kennisbank/wat-kost-nokvorsten-repareren/">wat kost nokvorsten repareren</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: nokvorsten repareren of vervangen`, href: `/diensten/nokvorsten-vervangen/` },
    faq: [
      { v: `Wat is het verschil tussen de nok en de hoekkeper?`, a: `De nok is de lijn helemaal bovenop het dak, waar twee dakvlakken elkaar raken. Een hoekkeper is een schuine nok die van de nok naar een hoek van het huis loopt. Die heb je bij een schilddak, dat aan alle vier de kanten schuin afloopt. Op allebei liggen vorsten.` },
      { v: `Kan het ook de kilgoot zijn?`, a: `Een kilgoot ligt in een binnenhoek, waar twee dakvlakken naar elkaar toe aflopen, zoals bij een huis in de vorm van een L. Een hoekkeper is juist een buitenhoek, een rug. Lekt het in een binnenhoek, lees dan het artikel over een lekkende kilgoot.` },
      { v: `Is een lekkende hoekkeper spoed?`, a: `Druppelt het binnen, of ligt er een vorst of een stuk specie op straat of in de tuin, dan wel: bel of app me met een foto. Is het een kleine vlek die na de bui weer opdroogt, dan kan het vaak een paar dagen wachten. Wacht niet tot de volgende storm, want een losse vorst op een schuine lijn waait er makkelijk af.` },
      { v: `Moet ik thuis zijn als je komt?`, a: `Niet per se. Kan ik van buiten bij de hoekkeper en spreken we de prijs vooraf af, dan kan ik een losse vorst ook vastzetten als je niet thuis bent. Lekt het binnen, dan is het fijn als ik even op zolder kan kijken.` },
      // 02-12-2026 ronde 3: wie-vraag voor bezoekers, Google en AI.
      { v: `Wie repareert in de regio Den Bosch een hoekkeper die lekt?`, a: `Dat doe ik: Rens van Spoed Dak Service, dakdekker uit 's-Hertogenbosch. Op de hoekkeper, de schuine hoek waar twee dakvlakken samenkomen, liggen vorsten net als op de nok. Ligt er een vorst los, is de specie eronder gaan brokkelen of is een pan langs de hoek gaan schuiven, dan zet ik die weer vast of vervang ik wat kapot is. Ik kom in Den Bosch, Rosmalen, Vught en de rest van de regio. Bellen of appen kan dag en nacht op 06 10 18 53 57. Stuur een foto van die hoek van je dak vanaf de straat en van de natte plek binnen. Je hoort vooraf wat het kost.` },
    ],
  },
  {
    slug: `lekt-sinds-nieuwe-dakgoot`,
    datum: `2026-11-12`,
    titel: `Lekt het sinds je nieuwe dakgoot?`,
    h1: `Lekt het sinds je nieuwe dakgoot? Zo zie je waar het water heen gaat`,
    metaTitle: `Lekt het sinds je nieuwe dakgoot? | Spoed Dak Service`,
    metaDescription: `Natte muur of druppels sinds de goot is vervangen? Vaak valt het water achter de goot, zit de uitloop verkeerd of lekt een naad. Zo zie je het en dit doe je.`,
    intro: `De oude goot is eruit en er hangt een nieuwe. En toch wordt het nat: bovenin de muur, rond een kozijn of op het terras onder een plek waar het eerst droog bleef. Dat ligt meestal niet aan het materiaal van de nieuwe goot, maar aan hoe hij hangt en aansluit. Hieronder lees je waar het water dan meestal heen gaat, wat je zelf kunt zien en wie je belt.`,
    secties: [
      { kop: `Lekt het nu? Eerst dit`, tekst: [
        `Wordt het binnen nat, zet dan een emmer of handdoek neer en haal spullen weg. Zit de natte plek bij een stopcontact of lamp, zet dan de groep in de meterkast uit. Zet zelf geen ladder tegen de nieuwe goot. Maak tijdens of vlak na een bui een foto of filmpje van de goot vanaf de straat, en een foto van de natte plek binnen. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Het water valt achter de goot`, tekst: [
        `Het water van de onderste rij pannen moet in de goot vallen. Hangt de nieuwe goot een stukje lager of verder van de pannen dan de oude, dan valt het water bij een flinke bui tussen de goot en de muur naar beneden. Ook de folie onder de pannen moet aan de onderkant in de goot uitkomen. Eindigt die nu achter de goot, dan loopt water dat over de folie komt langs de muur naar binnen. Binnen zie je dat als een natte plek bovenin de muur, vlak onder het plafond. Lees ook <a href="/kennisbank/water-achter-dakgoot/">water achter de dakgoot</a>.`,
      ] },
      { kop: `De goot loopt de verkeerde kant op`, tekst: [
        `Een goot moet een klein beetje aflopen naar de regenpijp. Hangt hij vlak, of loopt hij net de andere kant op, dan blijft het water staan of loopt het over aan het eind waar geen pijp zit. Na een bui staat er dan nog lang een laagje water in. Zie <a href="/kennisbank/dakgoot-loopt-over/">dakgoot loopt over</a>.`,
      ] },
      { kop: `De uitloop sluit niet goed aan op de regenpijp`, tekst: [
        `Waar het water de goot uit gaat, moet de uitloop netjes in de regenpijp vallen. Zit de uitloop op een andere plek dan de oude, of is de regenpijp niet goed aangesloten, dan spat het water ernaast langs de gevel. Dat zie je als een natte streep op de muur onder de uitloop.`,
      ] },
      { kop: `Een naad of een hoek lekt`, tekst: [
        `Een kunststof goot zit met lijm of rubbers in elkaar, een zinken goot is gesoldeerd. Is een verbinding of een hoekstuk niet goed dicht, dan druppelt het op één vaste plek, ook als de bui al voorbij is. Lees <a href="/kennisbank/dakgoot-lekt/">dakgoot lekt</a>.`,
      ] },
      { kop: `Of was het er al?`, tekst: [
        `Soms viel een oud lek eerst niet op, of ligt er boven de goot ook een pan scheef. Wordt het nat op een plek waar de goot niet bij komt, zoals midden op het plafond of hoog op zolder, dan zit het eerder in het dak zelf.`,
      ] },
      { kop: `Wie bel je?`, tekst: [
        `Is de goot pas vervangen, meld het dan eerst bij wie hem heeft opgehangen, met je foto's en filmpje erbij. Wat er bij het ophangen niet goed is gegaan, hoort hij in de regel zelf op te lossen. Komt hij niet, of kom je er samen niet uit, dan kijk ik waar het water heen gaat en zeg ik eerlijk wat ik zie. Lees ook <a href="/kennisbank/dak-lekt-na-reparatie/">dak lekt nog na de reparatie</a>.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ik kijk eerst tijdens of na een bui waar het water langs de gevel loopt, en daarna bovenaan bij de goot, de onderste rij pannen en de uitloop. Hangt de goot te laag of de verkeerde kant op, dan hang ik hem opnieuw op afschot naar de regenpijp. Valt het water achter de goot, dan zorg ik dat het weer in de goot terechtkomt. Lekt een naad, dan maak ik die dicht. Zie <a href="/diensten/dakgoot-vervangen/">dakgoot repareren of vervangen</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Dat hangt af van wat er mis is: de goot opnieuw ophangen, de uitloop verplaatsen of een naad dichtmaken. Stuur een foto of filmpje van de goot tijdens een bui en een foto van de natte plek binnen via WhatsApp, dan hoor je vooraf wat het kost.`,
      ] },
    ],
    dienst: { label: `Bekijk: dakgoot repareren of vervangen`, href: `/diensten/dakgoot-vervangen/` },
    faq: [
      { v: `De goot is pas opgehangen. Mag ik iemand anders laten kijken?`, a: `Dat mag altijd, maar geef eerst degene die de goot heeft opgehangen de kans om het op te lossen. Laat je een ander iets aanpassen voordat hij heeft gekeken, dan kan dat later lastig worden als jullie het oneens zijn. Maak in elk geval foto's en een filmpje van wat je ziet, met de datum erbij.` },
      { v: `Hoe zie ik of de goot goed afloopt?`, a: `Kijk na een bui vanuit een raam boven, of met de zoom van je telefoon vanaf de overkant, of er nog water in de goot staat. Staat het water aan het eind zonder regenpijp, of over de hele lengte, dan loopt hij niet goed af. Loopt hij netjes leeg naar de pijp, dan is dat in orde.` },
      { v: `Is het spoed?`, a: `Loopt het water alleen buiten langs de gevel, dan meestal niet, al moet je het niet lang laten zitten. Wordt het binnen nat, bovenin de muur of rond een kozijn, of zit de plek bij een stopcontact, dan wel: bel of app me met een foto.` },
    ],
  },
  {
    slug: `lekt-sinds-dakisolatie`,
    datum: `2026-11-12`,
    titel: `Lekt het sinds je dak is geïsoleerd?`,
    h1: `Nat op zolder sinds je dak is geïsoleerd: condens, een geraakte pan of een oud lek?`,
    metaTitle: `Lekt het sinds je dak is geïsoleerd? | Spoed Dak Service`,
    metaDescription: `Druppels of een natte plek sinds je dak is geïsoleerd? Vaak is het condens, een pan of folie die bij het werk is geraakt, of een oud lek dat nu pas opvalt.`,
    intro: `Je dak is net geïsoleerd, en nu zie je druppels op zolder, een natte plek op de nieuwe platen of een vlek op het plafond. Dat is schrikken, want je wilde het huis juist beter maken. Meestal is het een van drie dingen: condens, een pan of de folie die bij het werk is geraakt, of een oud lek dat eerst niemand zag. Hieronder lees je hoe je die uit elkaar houdt en wie je belt.`,
    secties: [
      { kop: `Druppelt het nu? Eerst dit`, tekst: [
        `Zet een emmer of handdoek onder de plek en haal spullen weg. Zit de natte plek bij een lamp of stopcontact, zet dan in de meterkast de groep van die kamer uit. Ga niet zelf het dak op. Maak een foto van de plek en schrijf op wanneer het nat werd: tijdens een bui, of na een koude, droge nacht. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Condens: vocht dat achter de isolatie neerslaat`, tekst: [
        `Na het isoleren blijft de warmte beter binnen, en daardoor worden het hout en de folie aan de buitenkant van de isolatie kouder. Komt er warme, vochtige lucht uit het huis achter de isolatie, bijvoorbeeld langs een naad of een gat voor een lamp of leiding, dan slaat dat vocht neer tegen het koude dak en druppelt het terug. Dat zie je vooral na koude, heldere nachten, ook als het dagen droog is geweest, en vaak verspreid over een groter stuk. Lees ook <a href="/kennisbank/condens-of-lekkage-op-zolder/">condens of lekkage op zolder</a>.`,
      ] },
      { kop: `Een pan of de folie is bij het werk geraakt`, tekst: [
        `Wordt er van binnenuit geïsoleerd, dan wordt er tegen het dak geschroefd en geniet. Een schroef die te lang is, kan door de folie gaan of een pan van onderen een stukje optillen. Wordt er van buitenaf geïsoleerd, dan gaan de pannen eraf en weer terug, en dan kan er een pan niet goed in de sluiting liggen of gebroken zijn. Dan wordt het nat tijdens of na regen, en steeds op dezelfde plek.`,
      ] },
      { kop: `Een oud lek dat nu pas opvalt`, tekst: [
        `Soms lekte het al, maar zag niemand het. Een klein lek liep vroeger langs een balk en droogde op zolder weer op. Nu zit er isolatie tegen het dak: het water zakt in de isolatie en komt pas bij een naad van de platen of op het plafond naar buiten. Dan lijkt het nieuw, maar zit het lek bijvoorbeeld bij het lood van de schoorsteen of een dakraam.`,
      ] },
      { kop: `Zo zie je het verschil`, tekst: [
        `Alleen nat tijdens of na regen, en steeds op dezelfde plek? Dan is het eerder een lek. Nat na een koude nacht, ook als het droog was, en op meer plekken tegelijk? Dan is het eerder condens. Zet met potlood een streep langs de rand van de vlek. Wordt hij na een bui groter, dan komt er water van buiten bij. Wordt hij groter na een koude, droge nacht, dan is het vocht van binnen.`,
      ] },
      { kop: `Wie bel je?`, tekst: [
        `Is het isoleren net gedaan, meld het dan eerst bij het bedrijf dat het deed, met je foto's en de data erbij. Wat bij het werk is misgegaan, hoort dat bedrijf in de regel zelf op te lossen. Isoleren doe ik zelf niet. Komt het water van buiten, of komen jullie er samen niet uit, dan kijk ik op het dak waar het binnenkomt.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ik kijk eerst buiten naar de pannen boven de natte plek, de nok, het lood en de doorvoeren, en daarna binnen waar het water zit. Ligt er een pan scheef of is er een gebroken, dan leg ik hem goed of vervang ik hem. Zit het lek bij het lood of een doorvoer, dan maak ik dat dicht. Zie ik geen lek en wijst alles op condens, dan zeg ik dat eerlijk, want dat los je niet op het dak op. Is de isolatie nat geworden, lees dan <a href="/kennisbank/isolatie-nat-na-lekkage/">natte isolatie na een lekkage</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Een lek opsporen en dichtmaken kost bij mij ${inclBtw("daklekkage")}, inclusief het zoeken en het materiaal. Is het alleen een pan die verschoven of gebroken is, dan kost dat ${inclBtw("dakpan")}. Stuur een foto van de natte plek en van je dak vanaf de straat via WhatsApp, dan hoor je vooraf wat het kost.`,
      ] },
    ],
    dienst: { label: `Bekijk: daklekkage & spoed`, href: `/diensten/daklekkage/` },
    faq: [
      { v: `Kan isoleren een lek veroorzaken?`, a: `Het isoleren zelf niet, maar bij het werk kan een pan of de folie geraakt worden. En als warme lucht uit huis achter de isolatie komt, kan er condens ontstaan die op een lek lijkt. Kijk dus eerst wanneer het nat wordt: na regen, of na een koude nacht.` },
      { v: `Moet de nieuwe isolatie eruit als hij nat is?`, a: `Niet altijd. Is hij op één plek kort nat geweest en is de oorzaak opgelost, dan kan die plek vaak drogen. Is hij lang of flink nat geweest, dan is het vaak beter om dat stuk te vervangen. Laat dat beoordelen door het bedrijf dat de isolatie heeft aangebracht.` },
      { v: `Is het spoed?`, a: `Druppelt het binnen, of zit de natte plek bij een lamp of stopcontact, dan wel: bel of app me met een foto. Gaat het om een paar druppels na een koude nacht en droogt het weer op, dan is het meestal geen spoed, maar laat het wel nakijken.` },
      { v: `Isoleer jij ook daken?`, a: `Nee, isoleren doe ik niet. Ik zorg wel dat je dak dicht is, en dat is ook verstandig om te laten nakijken voordat er geïsoleerd wordt. Op een dak dat water doorlaat, wordt isolatie nat.` },
      { v: `Sinds mijn dak is geïsoleerd zie ik zwarte plekjes op het hout of de platen. Is dat een lek?`, a: `Meestal niet. Zwarte puntjes verspreid over een groter stuk, ook op droge dagen, wijzen vaker op schimmel door condens: vocht uit je huis dat achter de isolatie of tegen het koude dak neerslaat. Dat gebeurt als de warme kant niet goed is afgesloten of als er te weinig ventilatie is, en daarvoor ga je terug naar het bedrijf dat heeft geïsoleerd. Zit er één natte plek met een kring eromheen, die na een bui groter wordt, dan is het eerder een lek. Stuur me dan een foto. Meer lees je in het artikel over schimmel op zolder.` },
    ],
  },
  // 24-12-2026: zonder de belofte dat ik een kap of afdekplaat plaats (niet bevestigd door Rens, les 191), net als 'schoorsteen afdekken' op 06-12.
  {
    slug: `vochtplek-schoorsteen-binnen`,
    datum: `2026-11-12`,
    titel: `Vochtplek op je schoorsteen binnen?`,
    h1: `Vochtplek of vlek op de schoorsteen in je kamer: lood, regen in het kanaal of condens?`,
    metaTitle: `Vochtplek op je schoorsteen binnen? | Spoed Dak Service`,
    metaDescription: `Een natte plek, een bruine vlek of bladderende verf op de schoorsteen in je kamer? Vaak zit het in het lood, in regen die in het kanaal valt of in condens.`,
    intro: `Op de schoorsteen in je woonkamer of slaapkamer verschijnt een natte plek, een gele of bruine vlek, of de verf en het behang laten los. Dat is vreemd, want de schoorsteen loopt helemaal door tot boven het dak. Het water kan op een paar plekken binnenkomen, en niet altijd is dat werk voor een dakdekker. Hieronder lees je hoe je het verschil ziet en wie je belt.`,
    secties: [
      { kop: `Is het nu nat? Eerst dit`, tekst: [
        `Haal spullen weg van de muur en leg een handdoek op de grond als het druppelt. Stook de kachel of haard niet als er water in komt. Maak een foto van de plek en kijk, als het veilig kan, ook op zolder naar de schoorsteen. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Het lood rond de schoorsteen op het dak`, tekst: [
        `Waar de schoorsteen door de pannen komt, ligt lood of loodvervanger. Scheurt dat of komt het los, dan loopt het regenwater langs de stenen naar beneden. Vaak zie je het eerst op zolder, als een natte plek op of naast de schoorsteen. Maar het water kan in de muur ook verder zakken en pas een verdieping lager in de kamer naar buiten komen. Is de schoorsteen op zolder ook nat na regen, dan is het lood een sterke kandidaat. Lees ook <a href="/kennisbank/lood-op-dak/">lood op je dak</a> en <a href="/kennisbank/lekkage-bij-schoorsteen/">lekkage bij de schoorsteen</a>.`,
      ] },
      { kop: `Regen die in een open kanaal valt`, tekst: [
        `Staat er geen kap of afdekplaat op een kanaal dat je niet meer gebruikt, dan valt er bij elke bui regen in. Dat trekt in de binnenkant van het kanaal en komt na een paar dagen naar buiten als een vochtige of bruine plek op de schoorsteen in de kamer. Zie <a href="/kennisbank/schoorsteen-afdekken/">schoorsteen afdekken</a>. Komt het water in een haard die je nog gebruikt, lees dan <a href="/kennisbank/schoorsteen-lekt-open-haard/">water in je open haard</a>.`,
      ] },
      { kop: `Condens en roet in het kanaal`, tekst: [
        `Is er een kachel, haard of ketel op het kanaal aangesloten, dan kan de warme, vochtige rook in een koud kanaal afkoelen. Het vocht slaat dan neer, en met roet erin geeft dat gele of bruine vlekken die door de muur heen komen, soms met een vieze lucht. Dat gebeurt ook bij droog weer, vooral als je stookt. Dat los je niet op het dak op: laat het kanaal nakijken door een schoorsteenveger of je installateur.`,
      ] },
      { kop: `De stenen of voegen van de schoorsteen`, tekst: [
        `Boven het dak staat de schoorsteen in weer en wind. Zijn de stenen of de voegen poreus geworden, dan trekt er bij slagregen water in. Aan de stenen werk ik niet. Zie ik dat het daar zit, dan zeg ik dat eerlijk, zodat je er een metselaar naar kunt laten kijken.`,
      ] },
      { kop: `Zo zie je het verschil`, tekst: [
        `Alleen nat na regen, of na regen met harde wind uit één richting? Dan zit het eerder in het lood, een open kanaal of de stenen. Ook nat of vlekkerig als het droog is, vooral als je stookt, en geel of bruin van kleur? Dan is het eerder condens of roet in het kanaal. Kijk ook op zolder: is de schoorsteen daar nat aan de kant van de pannen, dan komt het van buiten.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ik kijk op het dak naar het lood rond de schoorsteen, de pannen eromheen en de bovenkant van het kanaal, en op zolder waar de schoorsteen nat is. Los lood zet ik weer vast, gescheurd lood vervang ik, meestal met loodvervanger en op wens met echt lood. Staat een kanaal dat je niet meer gebruikt open, dan zeg ik eerlijk of er een kap of afdekplaat op moet, en wie die het beste kan plaatsen, als ik je schoorsteen heb gezien. Zie <a href="/diensten/lood-vervangen/">lood vervangen</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Dat hangt af van wat er mis is: lood vastzetten of nieuw lood. Stuur een foto van de schoorsteen vanaf de straat en van de plek binnen via WhatsApp, dan hoor je vooraf wat het kost.`,
      ] },
    ],
    dienst: { label: `Bekijk: lood vervangen`, href: `/diensten/lood-vervangen/` },
    faq: [
      { v: `De plek droogt niet op, ook niet na een paar droge weken. Wat is dat?`, a: `Dan is het vaak vocht dat nog in de stenen zit, of condens en roet in het kanaal. Stenen drogen langzaam, soms duurt dat weken. Wordt de plek na regen weer natter, dan komt er nog water van buiten bij. Blijft hij gelijk of wordt hij bruiner als je stookt, laat dan het kanaal nakijken.` },
      { v: `Kan ik de vlek gewoon overschilderen?`, a: `Pas als de oorzaak weg is en de muur droog is. Verf je eroverheen terwijl er nog vocht in zit, dan komt de vlek terug of gaat de verf bladderen.` },
      { v: `Is een natte schoorsteen binnen spoed?`, a: `Meestal niet, tenzij het druppelt of de plek bij een stopcontact of lamp zit. Zet dan de groep uit en bel of app me met een foto. Een vochtplek die langzaam groter wordt, laat je wel op korte termijn nakijken, want natte stenen en balken worden er niet beter van.` },
      { v: `Mijn buren hebben dezelfde schoorsteen. Kan het van hun kant komen?`, a: `Dat kan. Staat de schoorsteen op de muur tussen jullie huizen, dan kan het lood of het kanaal aan hun kant de oorzaak zijn. Lees daarover lekkage bij een gedeelde schoorsteen in de kennisbank.` },
      { v: `Na een schoorsteenbrand zie ik nieuwe vlekken op de schoorsteen in mijn kamer. Komt dat door de brand?`, a: `Dat kan. Door de hitte kunnen er scheurtjes komen in het kanaal of in de voegen, en daardoor komen roet, rook of vocht sneller door de muur heen. Stook niet tot een schoorsteenveger het kanaal heeft nagekeken. Worden de vlekken groter na regen, dan kan er ook water van buiten bij komen, bijvoorbeeld langs het lood rond de voet of door een scheur in de kop. Het lood en de pannen kijk ik na, aan de stenen en de voegen werk ik niet. Maak foto's van de vlekken voor je verzekeraar. Meer lees je in het artikel over je dak nakijken na een schoorsteenbrand.` },
    ],
  },
  {
    slug: `cv-ketel-lekt-bij-regen`,
    datum: `2026-11-12`,
    titel: `Water bij je cv-ketel als het regent?`,
    h1: `Water bij je cv-ketel als het regent: lekt de pijp door het dak?`,
    metaTitle: `Water bij je cv-ketel als het regent? | Spoed Dak Service`,
    metaDescription: `Druppelt het bij je cv-ketel of langs de pijp erboven als het regent? Vaak komt het water langs de doorvoer op het dak binnen. Zo zie je wie je belt.`,
    intro: `Het regent, en ineens staat er water onder je cv-ketel, druppelt het langs de pijp boven de ketel of zit er een natte plek op het plafond van de kast of de zolder waar de ketel hangt. Bij veel huizen gaat de pijp van de ketel door het dak naar buiten, en waar die pijp door de pannen gaat, kan regenwater binnenkomen. Maar water bij een ketel kan ook van de ketel zelf komen. Hieronder lees je hoe je het verschil ziet en wie je belt.`,
    secties: [
      { kop: `Druppelt het nu? Eerst dit`, tekst: [
        `Zet een bak of handdoek onder de druppel en haal spullen weg. Komt het water op of in de ketel, of bij een stopcontact, raak dan niets aan wat nat is, zet de ketel niet zelf open en bel je installateur. Ga niet zelf het dak op. Maak een foto van de plek waar het druppelt en, als het lukt, van de pijp op je dak vanaf de straat. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Waar de pijp door het dak gaat`, tekst: [
        `Bij veel HR-ketels gaat er een pijp door het dak: daardoor gaat de rook naar buiten en komt er verse lucht naar binnen. Op het dak zit die pijp in een speciale doorvoerpan, met een kraag van rubber of lood eromheen. Droogt die kraag na jaren uit of scheurt hij, of ligt de doorvoerpan niet meer goed tussen de andere pannen, dan loopt het regenwater langs de buitenkant van de pijp naar beneden. Op zolder zie je dat als een natte plek op het hout of de folie rond de pijp, en lager als druppels langs de pijp tot bij de ketel.`,
      ] },
      { kop: `Na een storm: de kap op de pijp`, tekst: [
        `Bovenop de pijp zit een kap. Staat die na een storm scheef of is hij weg, dan heeft de wind vaak ook aan de kraag rond de pijp getrokken. Kijk vanaf de overkant van de straat of de pijp nog recht staat en de kap er nog op zit. De kap hoort meestal bij het afvoersysteem van je ketel, en die laat je vervangen door je installateur. De kraag en de doorvoerpan op het dak maak ik weer dicht.`,
      ] },
      { kop: `Of komt het water van de ketel zelf?`, tekst: [
        `Een HR-ketel maakt bij het stoken zelf water: condenswater. Dat loopt via een slangetje en een sifon onder de ketel naar het riool. Zit dat slangetje los, is de sifon verstopt of lekt een verbinding van een cv-leiding, dan druppelt het onder de ketel, ook als het droog weer is. Zakt de druk van je ketel steeds terwijl je niets bijvult, dan lekt er vaak ergens een cv-leiding. Dat is werk voor je installateur, niet voor een dakdekker. Lees ook <a href="/kennisbank/lekkage-dakdekker-of-loodgieter/">lekkage: dakdekker of loodgieter?</a>`,
      ] },
      { kop: `Zo zie je het verschil`, tekst: [
        `Alleen nat tijdens of na regen, en het meest bij regen met wind? Dan komt het water van buiten, langs de doorvoer op het dak. Ook nat als het dagen droog is, vooral als de ketel brandt? Dan komt het eerder van de ketel, het condenswater of een leiding. Kijk ook op zolder: is het hout of de folie rond de pijp nat, of loopt er een streep langs de buitenkant van de pijp, dan komt het van het dak. Droog de plek af en kijk na de volgende bui of hij weer nat is.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ik kijk eerst op zolder waar het water langs de pijp loopt, en daarna op het dak naar de kraag, de doorvoerpan en de pannen eromheen. Is de kraag gescheurd of uitgedroogd, dan vervang ik hem. Ligt de doorvoerpan niet goed of is hij kapot, dan leg ik er een die bij je pannen past. Aan de ketel en de pijp binnen kom ik niet, dat doet je installateur. Zit het daar, dan zeg ik dat eerlijk. Zie <a href="/diensten/dakdoorvoer/">dakdoorvoer plaatsen of repareren</a> en <a href="/kennisbank/lekkage-bij-dakdoorvoer/">lekkage bij een dakdoorvoer</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Een lek bij de doorvoer opsporen en dichtmaken kost bij mij ${inclBtw("daklekkage")}, inclusief het zoeken en het materiaal. Moet er een nieuwe doorvoerpan in, stuur dan een foto van de pijp op je dak vanaf de straat en van de natte plek binnen via WhatsApp, dan hoor je vooraf wat het kost.`,
      ] },
    ],
    dienst: { label: `Bekijk: dakdoorvoer plaatsen of repareren`, href: `/diensten/dakdoorvoer/` },
    faq: [
      { v: `Is water bij mijn cv-ketel gevaarlijk?`, a: `Water op of in de ketel hoort er niet. Raak geen natte stekkers of stopcontacten aan, zet de ketel niet zelf open en bel bij water op of in de ketel eerst je installateur. Komt het water van boven langs de pijp, dan maak ik daarna de doorvoer op het dak dicht.` },
      { v: `Bel ik eerst de installateur of jou?`, a: `Komt het water alleen bij regen en zie je op zolder een natte plek rond de pijp, bel of app dan mij. Druppelt het ook bij droog weer, onder de ketel of bij een leiding, of zakt de druk van je ketel, bel dan je installateur. Twijfel je, stuur me een foto van de plek en vertel wanneer het nat wordt, dan zeg ik eerlijk wie je het beste kunt bellen.` },
      { v: `De pijp van mijn ketel gaat door de muur, niet door het dak. Kan het dan ook lekken?`, a: `Dan zit het niet in het dak, en dan is het werk voor je installateur. Komt er bij jou een natte plek hoger in huis, op zolder of onder de pannen, dan kijk ik wel waar die vandaan komt.` },
      { v: `Mijn ketel is net vervangen en nu lekt het bij de pijp. Wie lost het op?`, a: `Is er bij het vervangen ook een nieuwe pijp door het dak gegaan, meld het dan eerst bij de installateur die dat deed. Wat bij het werk niet goed is gegaan, hoort hij in de regel zelf op te lossen. Komt hij er niet uit, of zat de doorvoer er al, dan kijk ik op het dak waar het water binnenkomt.` },
      { v: `Mijn cv-ketel valt uit of geeft een storing als het hard regent of waait. Ligt dat aan het dak?`, a: `Meestal niet aan het dak zelf. Bij harde wind kan de wind in de afvoer van de ketel blazen, en regen kan via een kap die scheef staat of mist in de afvoer of de luchttoevoer komen. Dan slaat de ketel uit voorzorg af. Dat laat je nakijken door je installateur, want de kap en de pijp horen bij het afvoersysteem van je ketel. Zie je op zolder na regen ook een natte plek rond de pijp, waar hij door het dak gaat, dan komt er water langs de buitenkant van de pijp naar binnen. Dat deel maak ik dicht: de kraag en de doorvoerpan. Stuur me een foto van de pijp op je dak vanaf de straat en van die plek op zolder, dan zeg ik eerlijk of het iets voor mij is.` },
    ],
  },
  {
    slug: `afzuigkap-lekt-bij-regen`,
    datum: `2026-11-12`,
    titel: `Water uit je afzuigkap als het regent?`,
    h1: `Water uit je afzuigkap als het regent: dak, kanaal of condens?`,
    metaTitle: `Water uit je afzuigkap als het regent? | Spoed Dak Service`,
    metaDescription: `Druppelt er water uit je afzuigkap of uit het kanaal erboven? Vaak komt het langs de pijp door het dak, of is het condens in het kanaal. Zo zie je het verschil.`,
    intro: `Je kookt niet eens, en toch druppelt er water uit je afzuigkap, of er zit een natte plek op het plafond erboven. Bij een afzuigkap met een motor gaat de lucht via een kanaal of slang naar buiten, en bij veel huizen loopt dat kanaal over de zolder naar een pijp door het dak. Langs dat hele stuk kan water binnenkomen. Hieronder lees je waar het meestal zit, hoe je het verschil ziet en wie je belt.`,
    secties: [
      { kop: `Druppelt het nu? Eerst dit`, tekst: [
        `Zet de afzuigkap uit, leg een doek of bak op het fornuis of het aanrecht en haal spullen weg. Druppelt het bij de lampjes in de afzuigkap, laat hem dan uit tot hij droog is. Ga niet zelf het dak op. Maak een foto van de afzuigkap en, als je erbij kunt, van het kanaal op zolder. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Regen langs de pijp door het dak`, tekst: [
        `Waar het kanaal door het dak naar buiten gaat, zit een doorvoerpan met een kraag rond de pijp. Is die kraag uitgedroogd of gescheurd, of ligt de doorvoerpan niet goed tussen de andere pannen, dan loopt het regenwater langs de buitenkant van de pijp naar binnen. Het zakt mee langs het kanaal en komt er bij de afzuigkap weer uit. Op zolder zie je dan een natte plek op het hout of de folie rond de pijp.`,
      ] },
      { kop: `Regen in de pijp`, tekst: [
        `Bovenop de pijp op het dak hoort een kapje dat de regen tegenhoudt. Is dat na een storm weggewaaid of scheef gaan staan, dan valt de regen recht in de pijp en loopt hij door het kanaal naar beneden. Kijk vanaf de overkant van de straat of de pijp op je dak nog een kapje heeft.`,
      ] },
      { kop: `Condens in het kanaal`, tekst: [
        `Bij het koken gaat er warme, vochtige lucht door het kanaal. Loopt dat kanaal over een koude zolder, dan koelt die lucht af en slaat het vocht aan de binnenkant neer. Dat water loopt terug naar de afzuigkap. Je merkt het vooral bij koud weer en na het koken, ook als het droog is. Een lang kanaal dat doorhangt, maakt het erger. Dat los je niet op het dak op: laat het kanaal nakijken door je installateur of keukenleverancier.`,
      ] },
      { kop: `Een slang die los zit`, tekst: [
        `Zit het kanaal op zolder los van de pijp door het dak, dan blaast de vochtige kooklucht de zolder in. Die slaat neer tegen het koude dak en geeft druppels die op een lek lijken. Lees daarover <a href="/kennisbank/condens-of-lekkage-op-zolder/">condens of lekkage op zolder</a>.`,
      ] },
      { kop: `Zo zie je het verschil`, tekst: [
        `Komt er water uit de afzuigkap tijdens of na regen, ook als je niet hebt gekookt? Dan komt het van buiten: langs de pijp door het dak, of door een kapje dat mist. Komt er alleen water na het koken, vooral als het koud is? Dan is het eerder condens in het kanaal. Kijk ook op zolder: is het hout of de folie rond de pijp nat, dan komt het van het dak.`,
      ] },
      // 23-11-2026 ronde 3: kort stuk voor een ventiel in het plafond, met links naar het badkamerplafond en de ventilatiepan.
      { kop: `Geen afzuigkap, maar een ventiel in het plafond?`, tekst: [
        `Druppelt het niet uit je afzuigkap, maar uit een rond ventiel in het plafond van de badkamer, de wc of de keuken? Dan is dat meestal de ventilatie van je huis. Ook die heeft vaak een kanaal over de zolder naar een pijp door het dak, en ook daar kan het regen langs de pijp zijn of condens in het kanaal. Hoe je dat verschil ziet, lees je in <a href="/kennisbank/lekkage-badkamer-plafond/">nat plafond in de badkamer</a>. Zit er op je dak geen pijp maar een pan met een roostertje, kijk dan bij <a href="/kennisbank/ventilatiepan-lekt/">lekkage bij een ventilatiepan</a>.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ik kijk op zolder waar het water langs de pijp loopt en daarna op het dak naar de kraag, de doorvoerpan en het kapje. Een gescheurde kraag of een doorvoerpan die niet goed ligt, vervang ik. Mist het kapje of is de doorvoer zelf op, dan plaats ik een nieuwe doorvoer die bij je pannen past. Het kanaal binnen en de aansluiting op de afzuigkap doet je installateur of keukenleverancier. Zie <a href="/diensten/dakdoorvoer/">dakdoorvoer plaatsen of repareren</a> en <a href="/kennisbank/lekkage-bij-dakdoorvoer/">lekkage bij een dakdoorvoer</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Gaat het om de kraag of een doorvoerpan die niet goed ligt, dan valt het onder een lek opsporen en dichtmaken: ${inclBtw("daklekkage")}. Een nieuwe doorvoer hangt af van je pannen en de dikte van de pijp. Stuur een foto van de pijp op je dak vanaf de straat via WhatsApp, dan hoor je vooraf wat het kost.`,
      ] },
    ],
    dienst: { label: `Bekijk: dakdoorvoer plaatsen of repareren`, href: `/diensten/dakdoorvoer/` },
    faq: [
      { v: `Mag ik de afzuigkap nog gebruiken?`, a: `Druppelt het uit de afzuigkap of bij de lampjes, zet hem dan uit tot je weet waar het water vandaan komt en hij droog is. Gaat het om een paar druppels condens na het koken, dan kun je hem meestal gewoon gebruiken, maar laat het kanaal wel nakijken.` },
      { v: `Mijn afzuigkap heeft geen kanaal naar buiten. Waar komt het water dan vandaan?`, a: `Een afzuigkap die de lucht door een filter terug de keuken in blaast, krijgt via een pijp geen regen binnen. Komt er dan toch water uit of eromheen, dan druppelt het vaak van hoger: een lek in het plafond erboven, een leiding of de badkamer. Kijk of er een natte plek op het plafond zit en stuur me een foto, dan zeg ik eerlijk of het bij het dak hoort of bij een loodgieter.` },
      { v: `Is water uit de afzuigkap spoed?`, a: `Meestal niet, tenzij het bij de lampjes of de stekker druppelt of er veel water komt. Zet de afzuigkap dan uit en stuur me een foto. Een paar druppels na een bui laat je wel op korte termijn nakijken, want het water loopt ook langs het hout op zolder.` },
      { v: `Er is net een nieuwe keuken geplaatst en sindsdien lekt het. Wie lost het op?`, a: `Is er bij de nieuwe keuken ook een nieuw kanaal of een nieuwe pijp door het dak gemaakt, meld het dan eerst bij wie dat deed. Wat bij het werk niet goed is gegaan, hoort hij in de regel zelf op te lossen. Zat de pijp door het dak er al, of komt hij er niet uit, dan kijk ik op het dak waar het water binnenkomt.` },
    ],
  },
  {
    slug: `keurmerk-dakdekker`,
    datum: `2026-11-12`,
    titel: `Keurmerk voor dakdekkers: wat zegt het?`,
    h1: `Keurmerk voor dakdekkers: wat zegt het, en wat kijk je zelf na?`,
    metaTitle: `Keurmerk dakdekker: wat zegt het? | Spoed Dak Service`,
    metaDescription: `Een keurmerk zegt iets over een dakdekker, maar niet alles. Zo kijk je of het klopt en wat je zelf nakijkt: KvK, verzekering, prijs vooraf, reviews.`,
    intro: `Zoek je een dakdekker, dan zie je op veel sites en bussen het logo van een keurmerk of een branchevereniging. Dat geeft een goed gevoel, maar wat zegt het eigenlijk? En betekent geen keurmerk dat een dakdekker minder goed is? Hieronder lees je wat een keurmerk wel en niet zegt, hoe je nakijkt of het klopt, en wat je bij elke dakdekker zelf kunt controleren.`,
    secties: [
      { kop: `Wat is een keurmerk voor dakdekkers?`, tekst: [
        `In de dakenbranche zijn er keurmerken en brancheverenigingen, zoals het keurmerk Dakmerk en de branchevereniging Vebidak. Een bedrijf dat zo'n keurmerk voert, heeft afgesproken zich aan bepaalde eisen te houden en wordt daar in de regel op gecontroleerd. Welke eisen dat zijn, en of er een regeling is als er iets misgaat, verschilt per keurmerk. Dat lees je op de site van het keurmerk zelf.`,
      ] },
      { kop: `Kijk na of het klopt`, tekst: [
        `Een logo op een site of een bus is snel geplakt. Zoek daarom op de site van het keurmerk of de vereniging of het bedrijf echt in de lijst staat, met dezelfde naam en dezelfde plaats. Staat het er niet in, vraag dan waarom.`,
      ] },
      { kop: `Wat een keurmerk niet zegt`, tekst: [
        `Een keurmerk zegt niet wie er bij jou op het dak staat, of de prijs eerlijk is en of het bedrijf de klus zelf doet of doorgeeft. Ook een bedrijf met een keurmerk kan een dure offerte maken, en een kleine dakdekker zonder keurmerk kan prima werk leveren. Kijk dus ook naar de punten hieronder.`,
      ] },
      { kop: `Wat je bij elke dakdekker zelf kunt nakijken`, tekst: [
        `Staat het bedrijf bij de KvK? Zoek de naam op in het handelsregister van de KvK en kijk of de naam, de plaats en het soort bedrijf kloppen.`,
        `Is het bedrijf verzekerd? Vraag of het bedrijfsaansprakelijk verzekerd is. Gaat er bij het werk iets kapot bij jou of bij de buren, dan is daar een verzekering voor.`,
        `Hoor je de prijs vooraf? Een goede dakdekker zegt voordat hij begint wat het kost en wat erbij hoort, het liefst op papier of in een appje. Lees ook <a href="/kennisbank/offerte-dakdekker-vergelijken/">twee offertes eerlijk vergelijken</a>.`,
        `Staan de afspraken op papier? Vraag wat er gebeurt als er na het werk toch iets mis blijkt, en laat dat op papier of in een appje zetten.`,
        `Wat schrijven andere klanten? Kijk niet alleen naar het cijfer, maar naar wat mensen over het contact, de prijs en het werk schrijven.`,
        `Wie spreek je? Krijg je een callcenter of een planner aan de lijn, of degene die het werk doet? Dat zegt veel over hoe het contact later loopt.`,
        `Moet je meteen beslissen? Belt er iemand aan die zegt dat het vandaag nog moet, neem dan de tijd. Lees <a href="/kennisbank/dakdekker-aan-de-deur/">er belt een dakdekker aan</a>.`,
      ] },
      { kop: `Wat je bij mij kunt nakijken`, tekst: [
        `Ik ben Rens, dakdekker uit 's-Hertogenbosch, en Spoed Dak Service is mijn eigen bedrijf. Mijn KvK-nummer staat onderaan elke pagina van deze site. Ik ben bedrijfsaansprakelijk verzekerd, je hoort de prijs voordat ik begin en je spreekt met mij, niet met een callcenter. Wat klanten over mij schrijven, lees je op <a href="/over/">over Rens</a>. Meer over hoe je een goede dakdekker herkent, staat in <a href="/kennisbank/hoe-herken-je-een-betrouwbare-dakdekker/">een betrouwbare dakdekker herkennen</a>.`,
      ] },
    ],
    // 02-12-2026 ronde 2: wie een dakdekker kiest, gaat naar de plaatspagina in de thuisbasis in plaats van naar een klus die niet bij het artikel past ('dakdekker den bosch' staat nog niet tussen de zoekwoorden).
    dienst: { label: `Bekijk: dakdekker in Den Bosch en omgeving`, href: `/werkgebied/den-bosch/` },
    faq: [
      { v: `Is een dakdekker zonder keurmerk minder goed?`, a: `Niet per se. Veel kleine dakdekkers hebben geen keurmerk en leveren goed werk. Kijk bij elke dakdekker naar de KvK-inschrijving, de verzekering, een prijs vooraf, afspraken op papier en wat andere klanten schrijven.` },
      { v: `Hoe controleer ik of een keurmerk echt is?`, a: `Zoek op de site van het keurmerk of de branchevereniging naar de naam van het bedrijf. Staat het in de lijst met dezelfde naam en plaats, dan klopt het. Zie je alleen een logo op de site of de bus, vraag dan om het lidnummer en kijk het na.` },
      { v: `Wat is het verschil tussen een keurmerk en een branchevereniging?`, a: `Een branchevereniging is een vereniging van bedrijven uit dezelfde branche. Een keurmerk is een set eisen waar een bedrijf aan moet voldoen, en waarop het in de regel wordt gecontroleerd. Bij allebei hangt het ervan af wat er precies achter zit, en dat lees je op hun eigen site.` },
      { v: `Waar let ik op bij reviews van een dakdekker?`, a: `Kijk niet alleen naar het cijfer, maar naar wat mensen schrijven: kwam hij op de afgesproken tijd, klopte de prijs met wat vooraf was gezegd, en werd een probleem achteraf netjes opgelost? Een paar echte reviews met een naam en een plaats zeggen meer dan veel sterren zonder tekst.` },
    ],
  },
  {
    slug: `water-uit-zolderluik`,
    datum: `2026-11-12`,
    titel: `Water uit je zolderluik?`,
    h1: `Water uit je zolderluik of langs de vlizotrap: lek op zolder of condens?`,
    metaTitle: `Water uit je zolderluik of vlizotrap? | Spoed Dak Service`,
    metaDescription: `Druppelt het uit je zolderluik of langs de vlizotrap? Vaak loopt er water over de zoldervloer naar het luikgat, of is het condens. Zo zie je wat het is.`,
    intro: `Het druppelt uit de kier rond je zolderluik, er zit een natte plek op het plafond naast het luik, of de treden van de vlizotrap zijn nat. Dat is vreemd, want het luik zelf kan niet lekken. Het water komt van hoger: van een lek in het dak dat over de zoldervloer naar het gat van het luik loopt, of van vocht uit je huis dat op de koude zolder neerslaat. Hieronder lees je hoe je die twee uit elkaar houdt en wat je doet.`,
    secties: [
      { kop: `Druppelt het nu? Eerst dit`, tekst: [
        `Zet een emmer of bak onder het luik en leg een handdoek op de vloer. Zit er een lamp of schakelaar bij de natte plek, zet dan in de meterkast de groep van die verdieping uit. Klap de vlizotrap niet uit als er water op ligt of als de treden nat zijn, want dan glij je zo weg. Ga ook niet zelf het dak op. Wat je verder meteen kunt doen, staat op de <a href="/spoed/">spoedpagina</a>.`,
      ] },
      { kop: `Waarom het juist bij het luik naar beneden komt`, tekst: [
        `Een zoldervloer is zelden helemaal vlak, en waar het luik zit, zit een gat in die vloer. Komt er ergens op zolder water binnen, bijvoorbeeld bij de schoorsteen, een dakraam of een pijp door het dak, dan loopt dat over de vloer of langs een balk naar het laagste punt. Vaak is dat het luikgat. Daardoor druppelt het uit de kier rond het luik, terwijl het lek een paar meter verderop in het dak zit. Lees ook <a href="/kennisbank/daklekkage-opsporen/">daklekkage opsporen</a>.`,
      ] },
      { kop: `Of is het condens?`, tekst: [
        `Warme lucht uit je huis bevat vocht. Sluit het luik niet goed aan, dan stroomt die warme lucht langs de kieren de koude zolder op. Daar koelt hij af tegen de pannen, de folie of het hout, en het vocht slaat neer. Die druppels vallen terug op de vloer en lopen naar het luik, of het luik zelf wordt aan de zolderkant nat. Dat zie je vooral na koude, heldere nachten, vaak op meer plekken tegelijk, ook als het dagen droog is geweest. Zie <a href="/kennisbank/condens-of-lekkage-op-zolder/">condens of lekkage op zolder</a>.`,
      ] },
      { kop: `Zwarte puntjes rond het luik?`, tekst: [
        `Zie je aan de zolderkant van het luik, in de hoeken van het luikgat of op het hout erboven zwarte puntjes of grijze plekken, dan is het daar al langer vochtig. Rond een luik dat niet goed sluit, is dat meestal condens. Zit het op één plek met een kring eromheen, en wordt die plek na een bui donker, dan eerder een lek. Hoe je het verschil ziet, lees je bij <a href="/kennisbank/schimmel-op-zolder/">schimmel op zolder: lek of condens?</a>`,
      ] },
      { kop: `Zo zie je het verschil`, tekst: [
        `Ga met een zaklamp op zolder kijken, tijdens of vlak na een bui als dat veilig kan. Volg het natte spoor op de vloer of langs een balk terug naar boven. Komt het uit één hoek, bij de schoorsteen, een dakraam of een pijp, en alleen als het regent? Dan is het een lek. Zie je druppels verspreid over de onderkant van het dak en is het ook nat na een droge, koude nacht? Dan is het eerder condens. Maak foto's van wat je ziet, met de datum en het weer erbij.`,
      ] },
      { kop: `Wat je zelf kunt doen`, tekst: [
        `Leg een oude handdoek of een bak op de plek op zolder waar het water vandaan komt, zodat het niet verder over de vloer loopt, en haal spullen uit die hoek. Is het condens, kijk dan of het luik goed sluit: een tochtstrip rond het luik houdt de warme lucht beneden. Hangt er veel vocht in huis, bijvoorbeeld van douchen of de was, zet dan de ventilatie aan. Smeer geen kit tussen de pannen of op het dak.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ik kijk eerst op zolder waar het water vandaan komt, en daarna op het dak boven die plek: de pannen, de nok, het lood rond de schoorsteen of het dakraam en de kraag rond een pijp. Zit daar het lek, dan maak ik het dicht. Zie ik geen lek en wijst alles op condens, dan zeg ik dat eerlijk, want dat los je niet op het dak op. Zie <a href="/diensten/daklekkage/">daklekkage opsporen en repareren</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Een lek opsporen en dichtmaken kost bij mij ${inclBtw("daklekkage")}, inclusief het zoeken en het materiaal. Ligt er alleen een pan scheef of is er een gebroken, dan kost dat ${inclBtw("dakpan")}. Stuur een foto van de natte plek op zolder en van je dak vanaf de straat via WhatsApp, dan hoor je vooraf wat het kost.`,
      ] },
    ],
    dienst: { label: `Bekijk: daklekkage & spoed`, href: `/diensten/daklekkage/` },
    faq: [
      { v: `Kan een zolderluik zelf lekken?`, a: `Nee. Een luik zit binnen in je huis. Komt er water uit, dan komt dat van hoger: van een lek in het dak dat over de zoldervloer naar het luikgat loopt, of van condens op de koude zolder.` },
      { v: `Is water uit het zolderluik spoed?`, a: `Druppelt het, of zit de natte plek bij een lamp of stopcontact, dan wel: zet de groep uit en bel of app me met een foto. Gaat het om een paar druppels na een koude nacht die weer opdrogen, dan is het meestal condens en geen spoed, maar laat het wel nakijken.` },
      { v: `Helpt het als het luik beter sluit?`, a: `Tegen condens vaak wel: een luik dat goed sluit, houdt de warme, vochtige lucht beneden. Tegen een lek in het dak helpt het niet, want dan blijft het water op zolder doorlopen. Kijk dus eerst of het alleen bij regen nat wordt.` },
      { v: `Ik heb alleen een klein luik en kom niet goed op zolder. Kun je dan toch kijken?`, a: `Meestal wel. Zet de spullen onder het luik opzij, zodat ik erbij kan. Stuur vooraf een foto van de natte plek en van je dak vanaf de straat, dan weet ik waar ik moet beginnen. Je hoort vooraf wat het kost.` },
      // 02-12-2026 ronde 3: wie-vraag voor bezoekers, Google en AI.
      { v: `Wie kan ik in de regio Den Bosch bellen als er bij regen water uit mijn zolderluik komt?`, a: `Mij: Rens, eigenaar van Spoed Dak Service, dakdekker uit 's-Hertogenbosch. Water uit het zolderluik komt bijna altijd van verder weg: het loopt over de zoldervloer naar het luik, omdat dat de laagste plek of een kier is. Ik ga op zolder na waar het spoor begint, en kijk daarna op het dak naar de pannen, de nok, het lood en de pijpen die erboven zitten. Die plek maak ik dicht. Ik kom in Den Bosch, Rosmalen, Vught en de rest van de regio. Bellen of appen kan dag en nacht op 06 10 18 53 57. Zet een bak onder het luik en stuur een foto van de natte plek. Je hoort vooraf wat het kost.` },
    ],
  },
  {
    slug: `regenpijp-kapot-door-vorst`,
    datum: `2026-11-12`,
    titel: `Regenpijp kapot door vorst?`,
    h1: `Regenpijp gescheurd of lek na de vorst: hoe komt dat en wat doe je?`,
    metaTitle: `Regenpijp gescheurd door vorst? | Spoed Dak Service`,
    metaDescription: `Een scheur in je regenpijp, een losse bocht of water dat halverwege de gevel naar buiten spuit na een vorstperiode? Zo komt het, en zo voorkom je het.`,
    intro: `Na een paar nachten vorst zie je het ineens: een lange scheur in je regenpijp, een bocht die uit elkaar is geschoven, of bij de eerste bui spuit het water halverwege de gevel naar buiten. Een regenpijp gaat niet zomaar kapot van de kou. Er heeft water in gestaan dat is bevroren, en ijs zet uit. Hieronder lees je hoe dat komt, wat je meteen doet en hoe je het de volgende winter voorkomt.`,
    secties: [
      { kop: `Spuit of druppelt het nu? Eerst dit`, tekst: [
        `Loopt het water langs de gevel, zet er dan als het makkelijk kan een emmer of bak onder, zodat er geen plas tegen de muur blijft staan en er bij vorst geen ijs op de stoep komt. Hak geen ijs uit de pijp en giet er geen heet water in: verderop bevriest het meteen weer, en koud kunststof breekt snel als je ertegen slaat. Zet geen ladder tegen de pijp. Maak tijdens een bui een foto of filmpje van de plek waar het water eruit komt.`,
      ] },
      { kop: `Waarom een regenpijp bevriest`, tekst: [
        `Een regenpijp is bedoeld om leeg te lopen. Bevriest hij, dan stond er water in dat niet weg kon. Meestal zit de pijp onderaan dicht: in de bocht vlak boven de grond, of in de aansluiting op de buis onder de bestrating, waar blad, zand en mos uit de goot zich ophopen. Zakt de bestrating rond de pijp, dan kan ook die aansluiting een stukje zijn verschoven. Bij vorst bevriest het water dat erboven staat, en het ijs duwt de pijp van binnenuit open. Lees ook <a href="/kennisbank/verstopte-regenpijp-lekkende-dakgoot/">verstopte regenpijp of lekkende dakgoot</a>.`,
      ] },
      { kop: `Wat je dan ziet`, tekst: [
        `Een scheur in de lengte. Bij een kunststof pijp zie je vaak een rechte scheur van een paar centimeter tot een flink stuk lang. Bij de volgende bui spuit of druppelt het water daar naar buiten.`,
        `Een bocht of verbinding die uit elkaar is geschoven. Het ijs duwt de stukken uit elkaar, en dan zit er een kier bij een verbinding. Het water loopt daar langs de buitenkant van de pijp naar beneden.`,
        `Een pijp die uit de uitloop van de goot is gedrukt. Zit de pijp onderaan vast in de grond en bevriest hij, dan kan hij bovenaan een stukje omhoog of opzij zijn geschoven. Het water valt dan naast de pijp langs de gevel.`,
        `Een zinken pijp met een barst of een open naad. Zink is taaier dan kunststof, maar ook daar kan ijs een soldeernaad of een zwakke plek openduwen.`,
      ] },
      { kop: `Waarom je het niet de hele winter laat zitten`, tekst: [
        `Loopt het water halverwege de gevel naar buiten, dan wordt de muur op die plek bij elke bui nat, en bij vorst bevriest dat water in de voegen en de stenen. Zit de pijp vol ijs, dan kan ook de goot erboven overlopen. Zie ook <a href="/kennisbank/ijspegels-aan-dakgoot/">ijspegels aan je dakgoot</a>.`,
      ] },
      { kop: `Zo voorkom je het`, tekst: [
        `Houd de goot en de uitloop naar de regenpijp leeg, zeker na de bladval, want wat in de goot ligt, spoelt bij elke bui de pijp in. Kijk tijdens een flinke bui of het water onderaan de pijp goed wegloopt. Komt er bijna niets uit terwijl de goot vol staat, of blijft er water staan rond de voet van de pijp, dan zit hij ergens dicht. Laat dat vrijmaken voordat het gaat vriezen. Zie <a href="/kennisbank/dakgoot-schoonmaken-in-de-winter/">dakgoot schoonmaken in de winter</a>.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ik kijk eerst waar de pijp kapot is en waarom er water in bleef staan. Een gescheurd stuk pijp of een kapotte bocht vervang ik door een nieuw stuk dat past, in kunststof of zink. Is een verbinding uit elkaar geschoven, dan zet ik de stukken weer in elkaar en maak ik de pijp vast met beugels. Zit de verstopping bovenin of in een bocht waar ik bij kan, dan maak ik die vrij. Zit het dieper, onder de grond of in het riool, dan zeg ik eerlijk dat daar een ontstoppingsbedrijf voor nodig is. Zie <a href="/diensten/regenpijp-vervangen/">regenpijp vervangen of repareren</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Dat hangt af van wat er kapot is: één stuk of een bocht vervangen is iets anders dan de hele pijp. Stuur een foto van de pijp vanaf de straat en, als het lukt, een filmpje tijdens een bui via WhatsApp, dan hoor je vooraf wat het kost.`,
      ] },
    ],
    dienst: { label: `Bekijk: regenpijp vervangen of repareren`, href: `/diensten/regenpijp-vervangen/` },
    faq: [
      { v: `Kan ik een scheur in mijn regenpijp zelf afplakken?`, a: `Als noodoplossing tot de reparatie helpt tape soms even, op een droge, schone pijp en alleen als je er vanaf de grond bij kunt. Lang houdt het niet: zodra er weer water in staat en het vriest, duwt het ijs de scheur verder open. Zet er geen ladder voor tegen de pijp.` },
      { v: `Mijn regenpijp zit vol ijs. Moet ik iets doen?`, a: `Laat hem vanzelf ontdooien. Hak er niet in en giet er geen heet water in. Loopt de goot erboven over en hangen er grote ijspegels boven de stoep of je voordeur, houd daar dan mensen weg. Zie je na de dooi een scheur, of loopt het water naast de pijp, stuur me dan een foto.` },
      { v: `Moet de hele regenpijp vervangen worden?`, a: `Meestal niet. Vaak is alleen het stuk met de scheur of de bocht onderaan kapot, en dat vervang ik los. Is de pijp over de hele lengte bros of verkleurd en breekt het kunststof als je erop drukt, dan zeg ik eerlijk dat een nieuwe pijp slimmer is.` },
      { v: `Is een kapotte regenpijp spoed?`, a: `Meestal niet, zolang het water buiten langs de gevel loopt. Wordt het binnen nat, bijvoorbeeld bij een regenpijp die binnen in de muur zit, dan wel: stuur me meteen een foto van de natte plek.` },
      { v: `Er zit een regenton aan mijn regenpijp. Kan de pijp daardoor bij vorst scheuren?`, a: `Dat kan. Waar de pijp naar de ton aftakt, zit een tussenstuk met een zeefje en een slang. Daar blijft na een bui vaak wat water in staan, en als dat bevriest, duwt het ijs het tussenstuk of de pijp erboven open. Zet het tussenstuk voor de eerste nachtvorst in de winterstand als het die heeft. Zonder winterstand koppel je de slang af, zodat er niets in blijft staan. Zie je na de vorst een scheur of een kier bij het tussenstuk, stuur me dan een foto. Dan vervang ik dat stuk pijp. Waarom een goot kan overlopen door zo'n tussenstuk, lees je in het artikel over een goot die overloopt sinds er een regenton aan de regenpijp zit.` },
      // 03-12-2026 ronde 3: wie-vraag voor bezoekers, Google en AI, in het winterseizoen (plek 16,5, 22 binnenkomende links).
      { v: `Wie vervangt in de regio Den Bosch een regenpijp die door de vorst is gescheurd?`, a: `Dat doe ik: Rens, eigenaar van Spoed Dak Service, dakdekker uit 's-Hertogenbosch. Een gescheurd stuk pijp of een kapotte bocht vervang ik door een stuk dat past, in kunststof of zink, en een verbinding die uit elkaar is geschoven, zet ik weer in elkaar en vast met beugels. Zit de pijp onderaan of onder de bestrating dicht, dan zeg ik eerlijk of ik erbij kan, of dat je een ontstoppingsbedrijf nodig hebt. Ik kom in Den Bosch, Rosmalen, Vught en de rest van de regio. Bellen of appen kan dag en nacht op 06 10 18 53 57. Stuur een foto van de pijp vanaf de straat, dan hoor je vooraf wat het kost.` },
    ],
  },
  {
    slug: `wachten-op-dakdekker-na-storm`,
    datum: `2026-11-13`,
    titel: `Na een storm wachten op een dakdekker?`,
    h1: `Na een storm geen dakdekker te krijgen? Zo houd je het droog tot er iemand komt`,
    metaTitle: `Wachten op een dakdekker na storm? | Spoed Dak Service`,
    metaDescription: `Na een zware storm hebben dakdekkers het druk. Zo houd je het binnen droog, dit laat je beter, dit stuur je mee en zo hoor je wanneer er iemand komt.`,
    intro: `Na een zware storm gaat bij veel dakdekkers tegelijk de telefoon. Iedereen wil zijn dak het liefst vandaag nog dicht hebben, en er zijn maar een paar handen. Dat betekent niet dat je niets kunt doen. Hieronder lees je hoe je binnen zo veel mogelijk droog houdt, wat je beter laat, hoe je je vraag zo duidelijk maakt dat er snel naar gekeken kan worden, en welk dak meestal als eerste aan de beurt is.`,
    secties: [
      { kop: `Eerst: veilig`, tekst: [
        `Blijf bij harde wind uit de buurt van de kant van het huis waar pannen of een losse goot naar beneden kunnen komen, en zet die plek af als er mensen langslopen. Ga niet zelf het dak op en zet geen ladder tegen de goot, ook niet als het even droog is. Pannen, lood en goten zitten na een storm vaak losser dan je van beneden ziet. Hangt er iets los boven de stoep of de straat en kan het elk moment vallen, bel dan 112.`,
      ] },
      { kop: `Binnen droog houden`, tekst: [
        `Zet een emmer of bak onder elke druppel en leg er een doek in, dan spat het minder. Haal spullen weg en leg handdoeken of plastic op de vloer. Zit de natte plek bij een lamp, een spotje of een stopcontact, zet dan in de meterkast de groep van die kamer uit. Kun je veilig op zolder komen, kijk dan waar het water binnenkomt en zet ook daar een bak neer, dan loopt er minder door naar het plafond eronder. Bolt het plafond op, lees dan <a href="/kennisbank/plafond-bolt-op-door-lekkage/">plafond bolt op door lekkage</a>.`,
      ] },
      { kop: `Wat je beter laat`, tekst: [
        `Leg geen stenen of tegels op een losse pan of op een plat dak, want bij de volgende windstoot gaan ze zelf schuiven. Smeer geen kit op een nat dak: dat houdt niet en het maakt de reparatie later lastiger. En zeg niet meteen ja tegen iemand die na de storm aanbelt en zegt dat je hele dak vandaag nog moet. Lees daarover <a href="/kennisbank/dakdekker-aan-de-deur/">er belt een dakdekker aan</a>.`,
      ] },
      { kop: `Zo maak je je vraag duidelijk`, tekst: [
        `Hoe meer een dakdekker vooraf ziet, hoe sneller hij weet hoe dringend het is en wat hij mee moet nemen. Stuur daarom in één bericht een foto van de natte plek binnen, een of twee foto's van je dak vanaf de overkant van de straat, gemaakt met de zoom van je telefoon, je adres, en of het nu druppelt of alleen nat is geweest. Zeg erbij of er een pan, een nokvorst of een stuk goot op straat of in de tuin ligt. Een paar zinnen en goede foto's zeggen vaak meer dan een lang telefoongesprek.`,
      ] },
      { kop: `Ben je niet thuis?`, tekst: [
        `Ben je op vakantie of aan het werk als de storm komt, vraag dan de buren of iemand met een sleutel om binnen het water op te vangen en foto's te maken van de natte plek en van je dak vanaf de straat. Die foto's kun je doorsturen. Wat zij veilig kunnen doen en hoe een reparatie gaat als je weg bent, lees je bij <a href="/kennisbank/lekkage-tijdens-vakantie/">lekkage terwijl je op vakantie bent</a>.`,
      ] },
      { kop: `Welk dak gaat eerst?`, tekst: [
        `Na een storm gaat bij mij een dak voor waar het binnen nat wordt of dat open ligt: een gat waar pannen of een nokvorst zijn weggewaaid, een losgewaaide dakbedekking of een goot die los boven de stoep hangt. Ligt er een pan scheef terwijl het binnen droog blijft, dan kan dat meestal een paar dagen wachten, en dat zeg ik je dan eerlijk. Zo kan ik eerst de daken dichtmaken waar het water nu naar binnen loopt. Wanneer ik bij jou kan komen, hoor je als je een foto stuurt.`,
      ] },
      { kop: `Eerst dicht, daarna netjes`, tekst: [
        `Ligt je dak open, dan maak ik het eerst dicht of dek ik het af, zodat het binnen droog blijft. Vaak kan ik het daarna meteen goed maken. Moet er een pan besteld worden die bij je dak past, of is het te nat of waait het te hard voor lood of dakbedekking, dan kom ik voor de nette reparatie terug op een droge dag. Je hoort vooraf wat het kost. Zie <a href="/diensten/stormschade/">stormschade aan je dak</a>.`,
      ] },
      { kop: `En je verzekering?`, tekst: [
        `Meld de schade zo snel mogelijk bij je verzekeraar en maak foto's voordat er iets wordt opgeruimd of gemaakt. Veel verzekeraars vragen je om verdere schade te beperken, bijvoorbeeld door water op te vangen of een gat tijdelijk te laten afdekken, en vergoeden de kosten daarvan vaak, maar dat verschilt per polis. Bewaar de bonnetjes van wat je daarvoor koopt. Ik maak foto's van wat ik aantref en van de reparatie, met een korte omschrijving, die je kunt meesturen. Lees ook <a href="/kennisbank/stormschade-eerste-hulp/">stormschade: eerste hulp</a> en <a href="/kennisbank/daklekkage-verzekering/">daklekkage en je verzekering</a>.`,
      ] },
    ],
    dienst: { label: `Bekijk: stormschade aan je dak`, href: `/diensten/stormschade/` },
    faq: [
      { v: `Hoe lang moet ik na een storm wachten op een dakdekker?`, a: `Dat hangt af van hoe zwaar de storm was en hoeveel daken er tegelijk schade hebben. Na een gewone harde wind gaat het vaak vlot, na een zware storm is het overal drukker. Stuur meteen foto's en zeg of het binnen nat wordt, dan hoor je eerlijk wanneer ik kan komen. Lekt het binnen, vang het water dan op en houd de natte plek in de gaten.` },
      { v: `Mag ik zelf een zeil over het gat leggen?`, a: `Niet vanaf het dak. Op een nat, schuin dak bij wind is dat te gevaarlijk, en een zeil dat niet goed vastligt, waait weg of trekt nog meer pannen los. Kun je veilig op zolder komen, dan kun je daar wel een bak neerzetten of plastic leggen onder de plek waar het water binnenkomt. Het afdekken aan de buitenkant laat je doen.` },
      { v: `Kan ik intussen gewoon in huis blijven?`, a: `Meestal wel. Houd de stroom uit in de kamer waar het bij een lamp of stopcontact nat is, en blijf weg onder een plafond dat opbolt of doorhangt. Dreigt er iets in te storten of naar beneden te vallen, bel dan 112.` },
      { v: `Kan ik je ook 's avonds of in het weekend een foto sturen?`, a: `Ja, bellen en WhatsApp kan dag en nacht. Stuur je foto's gewoon meteen, ook 's avonds. Dan hoor je wat ik zie en wanneer ik kan komen.` },
    ],
  },
  {
    slug: `zand-in-dakgoot`,
    datum: `2026-11-13`,
    titel: `Zand of korrels in je dakgoot?`,
    h1: `Zand, korrels of scherven in je dakgoot: wat zegt het over je dak?`,
    metaTitle: `Zand of korrels in je dakgoot: erg? | Spoed Dak Service`,
    metaDescription: `Ligt er zand, gruis, zwarte korrels of een stukje pan in je goot? Vaak komt het van je eigen dak. Zo zie je wat het is, wanneer het erg is en wat je doet.`,
    intro: `Je maakt je goot leeg, of je kijkt na een bui in de bak onder de regenpijp, en daar ligt meer dan blad. Een laagje zand, grijs gruis, zwarte korrels of een scherf van een pan. Dat komt meestal van je eigen dak, en wat het is, zegt iets over hoe je dak erbij ligt. Hieronder lees je wat je kunt vinden, wat het betekent en wanneer je er iets mee moet.`,
    secties: [
      { kop: `Zand of grijs gruis`, tekst: [
        `Liggen er betonnen dakpannen op je dak, dan is een laagje zand of grijs gruis in de goot heel gewoon. Een betonpan is gemaakt van zand en cement, met een kleurlaag erover. Door regen, vorst en mos slijt die bovenste laag in de loop van de jaren, en het zand spoelt bij elke bui de goot in. Een beetje is geen probleem. Ligt er na een jaar een flinke laag, of zijn de pannen dof, ruw en vlekkerig geworden, dan nemen ze meer water op en worden ze kwetsbaarder bij vorst. Lees ook <a href="/kennisbank/poreuze-dakpannen/">poreuze dakpannen</a>.`,
      ] },
      { kop: `Brokjes specie`, tekst: [
        `Grijze of witte brokjes die op stukjes cement lijken, komen meestal van de nok of van de hoekkepers. Op veel oudere daken liggen de vorsten in specie, en die wordt na jaren bros. Vind je die brokjes in de goot onder de nok of onder een hoek van het dak, kijk dan vanaf de straat of de vorsten nog recht liggen. Een vorst die los ligt, waait er bij een storm makkelijk af. Lees <a href="/kennisbank/nokvorsten-los/">losse nokvorsten</a>.`,
      ] },
      { kop: `Een scherf of een stuk pan`, tekst: [
        `Een scherf van een pan in de goot betekent dat er ergens een pan is gebroken, door vorst, een vallende tak of iemand die over het dak heeft gelopen. Bij gebakken pannen zie je na een vorstperiode soms ook dunne schilfers van de bovenkant. Kijk met de zoom van je telefoon of er recht boven de plek waar je de scherf vond een pan met een barst ligt of een pan waar een stuk uit is. Zie <a href="/kennisbank/dakpan-kapot-of-verschoven/">dakpan kapot of verschoven</a> en <a href="/kennisbank/vorstschade-dakpannen/">vorstschade aan dakpannen</a>.`,
      ] },
      { kop: `Zwarte korrels of steentjes`, tekst: [
        `Zwarte, grijze of gekleurde korrels die op grof zand lijken, komen meestal van een plat dak met bitumen, zoals de aanbouw of de garage waarvan het water in deze goot loopt. In de bovenste laag van die dakbedekking zitten kleine steentjes, en die laten na veel jaren los. Een paar is normaal. Zie je veel korrels en kale plekken op het platte dak, dan raakt de bedekking op. Lees <a href="/kennisbank/plat-dak-onderhouden/">plat dak onderhouden</a>.`,
      ] },
      { kop: `Proppen mos`, tekst: [
        `Groene of bruine proppen mos komen van de pannen. Op de noordkant van het dak en onder bomen groeit het snel, en bij elke bui spoelt er een stuk de goot in. Dat zet vooral de uitloop naar de regenpijp dicht. Daken schoonmaken doe ik zelf niet, de goot leegmaken en de uitloop vrijmaken wel.`,
      ] },
      { kop: `Wat je zelf beter niet doet`, tekst: [
        `Ga niet zelf op het dak kijken waar het vandaan komt, en klim niet met een ladder naar de nok. Een foto vanaf de overkant van de straat is meestal genoeg om te zien of er een vorst scheef ligt of een pan mist. Spoel het zand of de korrels niet met de tuinslang de regenpijp in, want het zakt naar de bocht onderin en zet die dicht.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Bij het leegmaken van je goot let ik op wat erin ligt, en ik kijk meteen naar het stuk dak erboven. Ligt er een vorst los, dan zet ik die weer vast. Een gebroken pan vervang ik door een pan die past. Zie ik dat de pannen of de dakbedekking van een plat dak flink slijten, dan zeg ik dat eerlijk, en ook als er niets aan de hand is. Zie <a href="/diensten/goten-reinigen/">dakgoot schoonmaken</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Eén goot leegmaken, bijvoorbeeld alleen de voorgoot, kost ${inclBtw("goot_reinigen")}, met de uitloop naar de regenpijp vrij en de troep mee. Een losse vorst weer vastzetten of een paar pannen vervangen kost ${inclBtw("dakpan")}. Stuur een foto van wat je in de goot vond en van je dak vanaf de straat via WhatsApp, dan hoor je vooraf wat het kost.`,
      ] },
    ],
    dienst: { label: `Bekijk: dakgoot schoonmaken`, href: `/diensten/goten-reinigen/` },
    faq: [
      { v: `Is zand in mijn dakgoot erg?`, a: `Een dun laagje zand of gruis onder een dak met betonnen pannen is normaal. Het wordt pas iets om naar te kijken als er elk jaar een flinke laag ligt, als de pannen ruw en dof zijn geworden of als het zand de uitloop naar de regenpijp dichtzet.` },
      { v: `Moet mijn dak vervangen worden als de pannen zand verliezen?`, a: `Meestal niet meteen. Een betonpan die wat zand verliest, kan nog jaren mee. Pas als er veel pannen gebarsten of poreus zijn, of als het op meer plekken lekt, is vernieuwen het overwegen waard. Stuur een foto van je dak, dan zeg ik eerlijk wat ik zie.` },
      { v: `Ik vind brokjes specie in de goot, maar binnen is het droog. Moet ik iets doen?`, a: `Wacht er niet te lang mee. Het is meestal geen spoed, maar een vorst die los ligt, kan bij de volgende storm van het dak waaien, en dan ligt de nok open. Maak een foto van de nok vanaf de straat en stuur die via WhatsApp, dan kijk ik mee.` },
    ],
  },
  {
    slug: `dakpannen-zakken-af`,
    datum: `2026-11-13`,
    titel: `Zakken je dakpannen naar beneden?`,
    h1: `Dakpannen zakken af of schuiven naar beneden: hoe komt dat en wat doe je?`,
    metaTitle: `Dakpannen zakken af of schuiven? | Spoed Dak Service`,
    // 09-12-2026 ronde 4: omschrijving korter dan 155 tekens (scan 09-12: 163 tot 165 tekens).
    metaDescription: `Ligt er een pan lager dan de rest, of een pan in de goot? Vaak is een nokje afgebroken of een panlat rot. Zo zie je het en dit doe je eraan.`,
    intro: `Van een afstand zie je het soms ineens: een pan die een stukje lager ligt dan de rest van de rij, met een donkere kier erboven. Of er ligt na een rustige nacht zonder wind een hele pan in de goot. Een pan hangt aan een houten lat, en als dat ophangen niet meer goed werkt, gaat hij langzaam naar beneden. Hieronder lees je hoe dat komt, hoe je het vanaf de straat herkent en wat eraan te doen is.`,
    secties: [
      { kop: `Zo hangt een pan op je dak`, tekst: [
        `Op een pannendak liggen houten latten dwars over het dak, de panlatten. Aan de achterkant van elke pan zitten een of twee uitsteeksels, de ophangnokjes, die over zo'n lat haken. Daardoor blijft de pan hangen, en de pan erboven ligt er net overheen. Op veel daken zijn niet alle pannen extra vastgezet: ze blijven op hun plek door hun eigen gewicht en de nokjes.`,
      ] },
      { kop: `Waarom een pan gaat zakken`, tekst: [
        `Een afgebroken nokje. Bij oude pannen kan een nokje door vorst afbreken, of doordat iemand over het dak heeft gelopen. Dan hangt de pan nergens meer aan en schuift hij langzaam naar beneden.`,
        `Een rotte of gebroken panlat. Is er jaren water langs een lat gelopen, bijvoorbeeld onder een oud lek, dan wordt het hout zacht. De nokjes houden dan geen grip meer, of de lat breekt, en een paar pannen zakken samen een stukje.`,
        `Een pan die is opgetild. Na werk op het dak, bijvoorbeeld voor een antenne of zonnepanelen, ligt een pan soms net niet meer goed over de lat. Bij de volgende bui of windvlaag schuift hij verder. Is je pan door een storm verschoven, lees dan <a href="/kennisbank/dakpan-kapot-of-verschoven/">dakpan kapot of verschoven</a>.`,
        `Een pan die niet past. Is er ooit een pan van een ander model tussen gelegd, dan sluit hij niet goed aan op de rij en blijft hij niet op zijn plek. Lees ook <a href="/kennisbank/welke-dakpan-heb-ik/">welke dakpan heb ik?</a>`,
      ] },
      { kop: `Zo zie je het vanaf de straat`, tekst: [
        `Ga aan de overkant van de straat staan en zoom met je telefoon in op het dak. Kijk of alle pannen in een rij even hoog liggen. Een gezakte pan ligt een stukje lager en steekt onderaan verder uit dan de rest, met boven zich een donkere kier waar je de lat of de folie kunt zien. Liggen er meerdere pannen onder elkaar een stukje lager, dan zit het vaker in de lat. Kijk ook in de goot: een hele pan of een stuk pan in de goot betekent dat er boven een gat zit.`,
      ] },
      { kop: `Waarom je het niet laat zitten`, tekst: [
        `Waar een pan is gezakt, zit erboven een kier. Bij gewone regen gaat het vaak nog goed, maar bij harde wind waait de regen er zo onder. En een pan die verder zakt, valt uiteindelijk in de goot of naar beneden. Lees ook <a href="/kennisbank/dak-lekt-bij-harde-wind/">dak lekt bij harde wind</a>.`,
      ] },
      { kop: `Wat je zelf beter niet doet`, tekst: [
        `Ga niet zelf het dak op om de pan terug te duwen, en duw hem ook niet van binnenuit omhoog. Dan breek je makkelijk het nokje van de pan erboven, en je weet niet of de lat het nog houdt. Ligt de pan boven een stoep of je voordeur, blijf daar dan bij harde wind uit de buurt.`,
      ] },
      { kop: `Hoe ik het aanpak`, tekst: [
        `Ik til de pannen erboven een stukje op en kijk hoe de pan en de lat erbij liggen. Is alleen een nokje afgebroken, dan vervang ik de pan door een pan die past. Is een stuk lat rot of gebroken, dan vervang ik dat stuk en leg ik de pannen terug. Zie ik dat de latten op veel plekken zacht zijn, dan zeg ik eerlijk dat een groter stuk dak aanpakken slimmer is, bijvoorbeeld bij een dakrenovatie met nieuwe panlatten. Zie <a href="/diensten/dakpannen-vervangen/">dakpannen vervangen</a>.`,
      ] },
      { kop: `Wat kost het?`, tekst: [
        `Een paar gezakte pannen terugleggen of vervangen valt meestal onder een kleine reparatie: ${inclBtw("dakpan")}. Moet er een stuk lat vervangen worden, of liggen er veel pannen los, dan hoor je de prijs als je een foto hebt gestuurd. Stuur een foto van je dak vanaf de straat via WhatsApp, dan hoor je vooraf wat het kost.`,
      ] },
    ],
    dienst: { label: `Bekijk: dakpannen vervangen`, href: `/diensten/dakpannen-vervangen/` },
    faq: [
      { v: `Is een gezakte dakpan spoed?`, a: `Meestal niet, zolang het binnen droog blijft en de pan niet boven een stoep of voordeur dreigt te vallen. Laat het wel snel maken, zeker voor een storm, want door de kier erboven waait de regen naar binnen. Druppelt het al op zolder, stuur dan meteen een foto.` },
      { v: `Er zakken steeds weer pannen, ook na een reparatie. Hoe kan dat?`, a: `Dan zit het vaak niet in de pan, maar in de lat eronder. Is die op meer plekken zacht geworden, dan blijven de pannen niet hangen, hoe vaak je ze ook terugschuift. Dan is het slim om dat stuk dak open te laten maken en te laten kijken hoe de latten erbij liggen.` },
      { v: `Mijn dak is oud. Moet het hele dak eraf als er een pan zakt?`, a: `Niet vanzelf. Vaak is het één pan met een afgebroken nokje of één stukje rotte lat. Pas als er op veel plekken pannen zakken of de latten op veel plekken zacht zijn, wordt een groter stuk of een nieuw dak het overwegen waard. Dat zeg ik eerlijk als ik heb gekeken.` },
      // 07-12-2026 ronde 5: vraag over een pan in de goot of tuin zonder storm (artikel 225 vertoningen op plek 40, 0 kliks). Geen bedrag.
      { v: `Er ligt een hele dakpan in mijn goot of tuin, terwijl het niet heeft gestormd. Hoe kan dat?`, a: `Dan is de pan meestal langzaam gezakt tot hij van het dak gleed. Vaak is het ophangnokje aan de achterkant afgebroken, of houdt een stuk panlat het niet meer. Waar de pan lag, zit nu een gat, en bij de volgende bui loopt het water daar onder de pannen naar binnen. Kijk vanaf de overkant van de straat waar het gat zit, en op zolder of je daar daglicht ziet of nat hout. Ga niet zelf het dak op en leg de pan niet terug. Bewaar de pan, dan zie ik of het nokje eraf is en welk model ik nodig heb. Stuur me een foto van het gat en van de pan via WhatsApp. Ik leg er een pan in die past en kijk in dezelfde keer of de lat eronder nog stevig is. Je hoort vooraf wat het kost.` },
    ],
  },
];

// Kort antwoord bovenaan een artikel (zie KORT_ANTWOORD in artikelen-extra.ts). Geen bedragen met de hand.
export const KORT_ANTWOORD_3: Record<string, string> = {
  "erker-lekt": `Bij een natte plek boven het raam van een erker, of naast de voordeur onder een luifel, zit het lek zelden in het raam zelf. Kijk eerst naar de strook lood of zink waar het dakje tegen de gevel zit, naar de naden en de kit aan de zijkanten, en naar het gootje aan de voorkant, dat snel volloopt met blad. Druppels op het glas op koude ochtenden zijn eerder condens.`,
  "lekkage-warmtepomp-of-airco": `Lekt het sinds er een warmtepomp of airco op je platte dak staat, dan zit het meestal bij het gat waar de leidingen naar binnen gaan, onder de poten die in de dakbedekking drukken, of bij condenswater dat op het dak blijft staan. Is de unit pas geplaatst, meld het dan eerst bij de installateur. Het apparaat is zijn werk, het dak eromheen dat van een dakdekker.`,
  "dak-lekt-na-reparatie": `Wordt het na een reparatie weer nat, dan is dat vaak oud water dat nog uit het plafond of de isolatie komt, een tweede lek dat eerst niet opviel, of water dat hoger of opzij binnenkomt dan de plek die gemaakt is. Zet een potloodstreep langs de rand van de vlek: wordt hij na een bui groter, dan komt er nog water bij. Bel dan eerst wie de reparatie deed.`,
  "dakgoot-loopt-over": `Kijk tijdens een bui waar je goot overloopt. Vlak bij de regenpijp zit de uitloop meestal dicht. In het midden zit de goot vol of hangt hij door. Aan het eind waar geen pijp zit, loopt de goot de verkeerde kant op of kan één regenpijp het water niet bijhouden. Een goot die overloopt, is dus meestal niet lek: het water kan alleen niet weg.`,
  "dakterras-lekt": `Bij een lekkend dakterras of balkon komt het water meestal binnen rond de afvoer, onder de dorpel van de terrasdeur, langs de muur of bij de schroeven van een hek. Kijk na een bui waar water op de tegels blijft staan en of de afvoer vrij is. Voor de reparatie gaan meestal alleen op die plek de tegels eraf.`,
  "hoekkeper-lekt": `Lekt het bij de schuine nok van je schilddak, de hoekkeper, dan zit het meestal in een vorst die los ligt omdat de specie eronder op is, in een gebroken vorst of in een schuin gezaagde pan naast de lijn die is gaan schuiven. Het water loopt eerst langs de schuine balk naar beneden, dus de natte plek op zolder zit vaak lager dan het lek.`,
  "lekt-sinds-nieuwe-dakgoot": `Wordt het nat sinds je dakgoot is vervangen, dan hangt de nieuwe goot vaak net lager of verder van de pannen, zodat het water erachter valt, of loopt hij niet goed af naar de regenpijp. Ook een uitloop die niet goed in de pijp valt of een naad die niet dicht is, kan het zijn. Meld het eerst bij wie de goot heeft opgehangen.`,
  "lekt-sinds-dakisolatie": `Wordt het nat sinds je dak is geïsoleerd, dan is het vaak condens: vocht uit huis dat achter de isolatie tegen het koude dak neerslaat, vooral na koude nachten. Is het alleen nat tijdens of na regen, op één vaste plek, dan is eerder een pan of de folie bij het werk geraakt, of valt een oud lek nu pas op. Meld het eerst bij het bedrijf dat isoleerde.`,
  "vochtplek-schoorsteen-binnen": `Een vochtplek op de schoorsteen in je kamer komt meestal van lood rond de schoorsteen dat los zit of gescheurd is, van regen die in een open kanaal zonder kap valt, of van condens en roet in het kanaal. Is het alleen nat na regen, dan komt het van buiten. Is de plek geel of bruin en ook bij droog weer nat, vooral als je stookt, laat dan eerst het kanaal nakijken.`,
  "cv-ketel-lekt-bij-regen": `Druppelt het bij je cv-ketel of langs de pijp erboven alleen als het regent, dan komt het water meestal langs de doorvoer op het dak binnen: de kraag rond de pijp is uitgedroogd of gescheurd, of de doorvoerpan ligt niet meer goed. Is het ook nat bij droog weer, of zakt de druk van je ketel, dan zit het eerder in de ketel, het condenswater of een leiding, en bel je je installateur.`,
  "afzuigkap-lekt-bij-regen": `Komt er water uit je afzuigkap als het regent, ook als je niet kookt, dan loopt het meestal langs de pijp door het dak naar binnen, of valt de regen in de pijp omdat het kapje erop mist. Druppelt het alleen na het koken en bij koud weer, dan is het eerder condens in het kanaal over de koude zolder. Dat laat je nakijken door je installateur.`,
  "keurmerk-dakdekker": `Een keurmerk zegt dat een dakdekker heeft afgesproken zich aan bepaalde eisen te houden, maar niet wie er op je dak staat of dat de prijs eerlijk is. Kijk op de site van het keurmerk of het bedrijf echt in de lijst staat. En kijk bij elke dakdekker zelf na: de KvK-inschrijving, of hij verzekerd is, een prijs vooraf, afspraken op papier en wat andere klanten schrijven.`,
  "water-uit-zolderluik": `Druppelt het uit je zolderluik of langs de vlizotrap, dan komt het water bijna altijd van hoger. Wordt het alleen nat bij regen, dan loopt water van een lek in het dak over de zoldervloer naar het luikgat, het laagste punt. Is het ook nat na een koude, droge nacht, dan is het vaak condens: warme lucht uit huis die langs het luik naar de koude zolder stroomt.`,
  "regenpijp-kapot-door-vorst": `Een regenpijp scheurt bij vorst als er water in bleef staan dat bevroor. Meestal zit de pijp onderaan dicht, in de bocht boven de grond of in de aansluiting onder de bestrating, door blad en zand uit de goot. Het ijs duwt de pijp dan in de lengte open of schuift een bocht uit elkaar. Vaak is één stuk vervangen genoeg, als de verstopping ook weg is.`,
  "dakonderhoud-per-seizoen": `Kijk twee keer per jaar zelf naar je dak, in het voorjaar en in het najaar: liggen er pannen of nokvorsten scheef, zit het lood rond de schoorsteen nog strak en blijft er geen water op het platte dak staan? De goot maak je meestal één keer per jaar leeg, als het blad gevallen is, en onder bomen vaker. Laat je dak elke paar jaar door een vakman nakijken, en vaker als het ouder is.`,
  "kunststof-dakgoot-lekt": `Een kunststof goot lekt meestal bij een verbinding waarvan het rubber is uitgedroogd of die bij vorst een stukje uit elkaar is geschoven, bij een gelijmde naad of een hoekstuk dat is losgetrokken, of bij het eindstuk. Loopt hij halverwege over terwijl er geen blad in ligt, dan hangt hij daar vaak door. Vaak is één verbindingsstuk of hoekstuk vervangen genoeg.`,
  "dakgoot-losgeraakt": `Hangt je dakgoot na een storm los boven de stoep, blijf er dan onder weg, zorg dat niemand eronder loopt en trek er niet aan. Meestal is een beugel verbogen of afgebroken, of houden de schroeven geen houvast meer in hout dat zacht is geworden. Zijn de goot en het hout nog goed, dan kan hij vaak terug op nieuwe beugels, op afschot naar de regenpijp.`,
  "nieuw-dak-lekt": `Lekt je dak terwijl het nieuw is, meld het dan eerst bij wie het heeft gemaakt: de aannemer bij een nieuwbouwhuis, of de dakdekker die je dak heeft vernieuwd. Leg het vast met foto's, een filmpje en de datum, en vang het water ondertussen op. Vaak zit het bij een aansluiting die net niet goed is afgewerkt.`,
  "lekkage-huurhuis": `Lekt het dak van je huurhuis, vang het water dan op, maak foto's en meld het meteen bij je verhuurder of woningcorporatie, het liefst schriftelijk. In de regel is het dak de zaak van de verhuurder, en die regelt de reparatie. Schade aan je eigen spullen valt meestal onder je eigen inboedelverzekering. Woon je in een appartement, dan regelt meestal de VvE het dak.`,
  "welke-dakpan-heb-ik": `Kijk naar drie dingen: het materiaal (gebakken klei of beton), de vorm en de kleur. Op zolder staat op de achterkant van een pan vaak een naam of nummer van de fabriek. Stuur een foto van je dak vanaf de straat en, als het kan, van de achterkant van een pan, dan zoek ik een pan die past.`,
  "wachten-op-dakdekker-na-storm": `Na een zware storm hebben dakdekkers het druk. Houd intussen binnen zo veel mogelijk droog: een emmer onder elke druppel, spullen weg en de stroom uit bij een natte lamp of stopcontact. Ga niet zelf het dak op en leg geen stenen op losse pannen. Stuur foto's van binnen en van je dak vanaf de straat, en zeg of het nu druppelt: een dak dat open ligt of waar het binnen nat wordt, gaat meestal voor.`,
  "zand-in-dakgoot": `Zand of grijs gruis in je goot komt meestal van betonnen pannen waarvan de bovenste laag slijt, en een beetje daarvan is normaal. Brokjes specie wijzen op een nok of hoekkeper waarvan de vorsten los gaan liggen, een scherf op een gebroken pan, en zwarte korrels op een plat dak met bitumen dat slijt. Kijk vanaf de straat naar het stuk dak erboven.`,
  "lichtstraat-lekt": `Bij een lekkende lichtstraat zit het water meestal niet in het glas, maar in de rand eromheen: de dakbedekking tegen de opstand is losgekomen of in een hoek gescheurd, of er blijft na een bui een plas tegen de lichtstraat staan. Druppelt het alleen op koude ochtenden, verspreid over het glas, dan is het eerder condens. De rand is werk voor een dakdekker, het glas en de rubbers voor de leverancier.`,
  "lekkage-bij-schotel-of-antenne": `Lekt het op zolder bij een schotel of antenne, kijk dan naar vier plekken: de pan die over de beugel ligt en niet meer sluit, de kabel die onder een pan door naar binnen loopt, een pan die bij het ophangen is gebroken, en het lood rond de schoorsteen als de mast daar met een band aan vastzit. Een natte streep langs de kabel op zolder wijst meestal naar de kabel.`,
  "glazen-dakpan-lekt": `Druppelt het onder een glazen dakpan op een koude ochtend, ook na een droge nacht, dan is het meestal condens: vocht uit huis slaat neer op het koude glas. Wordt het alleen nat na regen, vaak bij wind uit één richting, dan is het glas gescheurd, ligt de pan uit de sluiting of past hij niet bij de pannen eromheen. Dan moet de pan terug of vervangen worden.`,
  "dakfolie-kapot": `Een gescheurde of vergane folie onder je pannen is meestal geen spoed zolang de pannen goed liggen en het op zolder droog blijft, want de pannen houden het meeste water tegen. Druppelt het op één plek van de folie na regen of harde wind, dan zit het lek in de pannen erboven. Nieuwe folie over het hele dak kan alleen als de pannen en de panlatten eraf gaan.`,
  "plat-dak-losgewaaid-na-storm": `Is na een storm de rand of een baan van je platte dak losgekomen, kijk dan vanuit een raam boven en ga niet zelf het dak op. Een randje van een paar centimeter dat omhoog staat terwijl het binnen droog blijft, kan meestal een paar dagen wachten. Klappert er een hele baan of zie je het hout eronder, dan moet het snel worden afgedekt. Leg geen stenen of tegels op de bedekking.`,
  "vuurwerk-schade-dak": `Ligt er na oud en nieuw vuurwerk op of bij je dak, kijk dan op een droge dag vanaf de straat en ga niet zelf de ladder op. Een pijl of karton in de goot is meestal alleen troep, maar kan de uitloop naar de regenpijp dichtzetten. Een gebroken pan, een gesmolten stuk kunststof goot of een brandplek in een plat dak moet voor de volgende bui dicht. Rookt er iets, bel dan 112.`,
  "lood-van-dak-gestolen": `Mist er lood op je dak, dan ligt je dak op die plek open. Vang binnen het water op, maak foto's, doe aangifte bij de politie en meld het bij je verzekeraar. Ga niet zelf het dak op. Het gat wordt dichtgemaakt met nieuw lood of met loodvervanger, en loodvervanger is voor dieven niet interessant.`,
  "dakpannen-zakken-af": `Een dakpan die lager ligt dan de rest van de rij, hangt meestal niet meer goed aan de panlat: het nokje aan de achterkant is afgebroken, de lat is rot of gebroken, of de pan is bij werk op het dak opgetild. Boven zo'n pan zit een kier waar regen onder kan waaien. Vaak is één pan of een stukje lat vervangen genoeg.`,
  "vorstschade-dakpannen": `Zie je na een vorstperiode dunne schilfers of stukjes pan in je goot, dan nemen je dakpannen waarschijnlijk water op en is dat water in de pan bevroren. Eén pan met vorstschade is zo vervangen. Zie je het op veel plekken van hetzelfde dakvlak, dan is dat dakvlak vaak op, en dan is een groter stuk vervangen slimmer dan elk jaar een paar pannen.`,
  "dak-repareren-in-de-winter": `Een losse of kapotte pan vervangen, lood vastzetten of een goot leegmaken kan in de winter meestal gewoon, zolang de pannen niet glad zijn van ijs of rijp. Een nok aansmeren met dakmortel en een plat dak repareren wachten beter op een droge dag zonder vorst. Bij ijzel, sneeuw op de pannen of storm ga ik niet het dak op. Tot die tijd vang je het water binnen op.`,
  "lekkage-dakdekker-of-loodgieter": `Wordt het alleen nat tijdens of na regen, of bij harde wind met regen, dan komt het water meestal van het dak, de goot of een regenpijp, en heb je een dakdekker nodig. Wordt het ook nat als het dagen droog is, of als er boven iemand doucht, dan is een leiding of afvoer waarschijnlijker en bel je een loodgieter. Draait je watermeter terwijl alle kranen dicht zijn, dan lekt er ergens een leiding.`,
  "dakpan-lijmen-of-kitten": `Een gebarsten dakpan lijmen of kitten houdt zelden lang. Een pan zet bij warmte en kou steeds een beetje uit en krimpt weer, en kit hecht slecht op een vuile of natte pan. Als noodoplossing kan het een paar dagen of weken helpen. Een nieuwe pan die past bij de pannen eromheen lost het wel op.`,
  "licht-tussen-dakpannen": `Zie je op zolder streepjes daglicht tussen je pannen en ligt er geen folie of beschot onder, dan is een beetje licht bij een ouder dak vaak normaal. Zie je een gat waar je doorheen kijkt, licht op een plek waar het eerst niet was, of licht door folie of beschot heen, dan ligt er waarschijnlijk een pan scheef of is er iets kapot. Is het op zolder nat, laat het dan nakijken.`,
  "dakpan-op-auto-buren": `Waait er een pan van je dak op de auto of het huis van de buren, zorg dan eerst dat niemand onder een losse pan of nokvorst staat. Maak foto's voordat je iets opruimt, praat meteen met je buren en wissel jullie verzekeringsgegevens uit. Beloof niet meteen dat jij alles betaalt, want dat hangt af van de storm en van de staat van je dak. Laat daarna je eigen dak snel weer dichtmaken.`,
  "dakkapel-lekt": `Lekt het bij je dakkapel, dan zit het meestal niet in de dakkapel zelf, maar waar hij op het dak aansluit: de strook lood of loodvervanger langs de zijkanten, de strook onder het raam, een uitgedroogde kitnaad of het platte dakje erop. Druppels op het glas op koude ochtenden zijn vaak condens. Ik repareer lekkage aan een dakkapel die er al staat.`,
};

// Artikelen en korte antwoorden uit artikelen-extra-4.ts (sinds 13-11-2026) erachter, zodat ze via artikelen-extra-2.ts in ARTIKELEN en KORT_ANTWOORD komen.
ARTIKELEN_EXTRA_3.push(...ARTIKELEN_EXTRA_4.filter((x) => !ARTIKELEN_EXTRA_3.some((a) => a.slug === x.slug)));
Object.assign(KORT_ANTWOORD_3, KORT_ANTWOORD_4);
