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
};
