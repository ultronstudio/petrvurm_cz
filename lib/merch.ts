// Merch na petrvurm.t-shock.eu. Krátké odkazy /m/<alias> přesměrují na detail produktu.
// Soubor nesmí importovat jiné lokální moduly, aby ho šlo načíst z testů (tests/merch.test.mjs).

export const MERCH_SHOP_URL = 'https://petrvurm.t-shock.eu/cs/';
export const MERCH_PRODUCTS_BASE = 'https://petrvurm.t-shock.eu/cs/tricko-s-potiskem/';

export const MERCH_PRODUCTS = [
  {
    target: 'kdyz-te-pochciju-zkorodujes-tricko-cerna',
    aliases: ['zkorodujes', '2WOwqCFT'],
  },
  {
    target: 'pozor-ajtak-tricko-cerna',
    aliases: ['pozor-ajtak', 'XeegfXG2'],
  },
  {
    target: 'bacha-jede-turek-tricko-cerna',
    aliases: ['bacha-jede-turek', 'utSzu5bJ'],
  },
  {
    target: 'rest-in-peace-tricko-cerna',
    aliases: ['rip', 'rest', 'BrorML4V'],
  },
  {
    target: 'mam-paletu-problemu-tricko-cerna',
    aliases: ['mam-paletu-problemu', '5tMFtxnC'],
  },
  {
    target: 'mam-pole-pusobnosti-tricko-cerna',
    aliases: ['mam-pole-pusobnosti', 'KHfZYZn2'],
  },
  {
    target: 'kdo-nepije-ridi-domu-tricko-cerna',
    aliases: ['kdo-nepije-ridi-domu', 'PqEG2qpy'],
  },
  {
    target: 'je-to-rebel-tricko-cerna',
    aliases: ['je-to-rebel', 'KuE82pak'],
  },
  {
    // světlý potisk = černé tričko
    target: 'jsem-buzna-a-jsem-na-to-hrdej-tricko-cerna',
    aliases: ['jsem-buzna', 'jsem-buzna-svetly', 'deuTeZSx'],
  },
  {
    // tmavý potisk = bílé tričko
    target: 'jsem-buzna-a-jsem-na-to-hrdej-tricko-bile',
    aliases: ['jsem-buzna-tmavy', 'bJmFmywq'],
  },
] as const;

export const MERCH_LINKS: ReadonlyMap<string, string> = new Map(
  MERCH_PRODUCTS.flatMap(({ target, aliases }) =>
    aliases.map((alias) => [alias.toLowerCase(), new URL(target, MERCH_PRODUCTS_BASE).toString()] as const),
  ),
);
