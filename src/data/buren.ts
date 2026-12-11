/**
 * Buurplaatsen per plaatspagina (11-12-2026 ronde 3): plaatsen met een eigen pagina die echt in de buurt liggen, dichtstbij eerst.
 * Gebruikt voor 'Ook dakdekker in de buurt' op de plaatspagina's en '<klus> in de buurt' op de pagina's per plaats en klus.
 * Alleen slugs uit plaatsen.ts. Een slug die niet bestaat, valt in de sjablonen vanzelf weg.
 */
export const BUREN: Record<string, string[]> = {
  "den-bosch": ["rosmalen", "vught", "vlijmen", "berlicum", "sint-michielsgestel", "drunen"],
  rosmalen: ["den-bosch", "berlicum", "vught", "sint-michielsgestel", "oss"],
  vught: ["den-bosch", "sint-michielsgestel", "vlijmen", "rosmalen", "boxtel", "oisterwijk"],
  vlijmen: ["den-bosch", "drunen", "heusden", "vught", "waalwijk"],
  drunen: ["vlijmen", "heusden", "waalwijk", "den-bosch"],
  heusden: ["drunen", "vlijmen", "waalwijk", "den-bosch"],
  berlicum: ["rosmalen", "sint-michielsgestel", "den-bosch", "schijndel", "veghel"],
  "sint-michielsgestel": ["berlicum", "vught", "den-bosch", "schijndel", "boxtel"],
  schijndel: ["sint-michielsgestel", "berlicum", "veghel", "boxtel"],
  boxtel: ["sint-michielsgestel", "schijndel", "vught", "oisterwijk", "eindhoven"],
  oisterwijk: ["boxtel", "vught", "tilburg"],
  oss: ["rosmalen", "uden", "den-bosch", "veghel", "wijchen"],
  uden: ["veghel", "oss", "wijchen"],
  veghel: ["uden", "schijndel", "berlicum", "helmond"],
  wijchen: ["oss", "uden"],
  waalwijk: ["drunen", "heusden", "vlijmen", "tilburg"],
  tilburg: ["oisterwijk", "waalwijk", "breda", "boxtel"],
  breda: ["tilburg", "waalwijk"],
  helmond: ["eindhoven", "veghel", "uden"],
  eindhoven: ["helmond", "boxtel", "veghel"],
};
