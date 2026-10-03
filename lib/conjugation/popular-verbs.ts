import { stripDiacritics } from '../text';

interface PopularVerb {
  /** Cu „a” în față: „a așeza”. */
  verb: string;
  /** Adresa paginii, fără diacritice: „aseza”. */
  slug: string;
}

/** Verbele care au pagină proprie, în ordinea afișării: întâi cele cu capcane, apoi cele uzuale. */
const INFINITIVES = `
fi avea vrea așeza apropia crea copia continua plăcea înșela ști veni face da sta lua mânca
putea vedea cădea tăcea bea zice duce merge scrie pune spune rămâne trimite deschide închide
cere pierde crede vinde râde plânge atinge stinge prinde rupe scoate coace fierbe frige coase
răspunde alege culege înțelege trage muri naște coborî hotărî urî

cânta lucra citi dormi vorbi iubi privi dori gândi fugi simți auzi învăța întreba asculta
aștepta arăta căuta găsi schimba încerca spera juca pleca spăla zbura visa dansa studia desena
picta bate trece adăuga agrea apărea dispărea plăti primi trăi construi călători opri porni
reuși sfârși suferi urmări
`;

export const POPULAR_VERBS: PopularVerb[] = INFINITIVES.trim().split(/\s+/).map((infinitive) => ({
  verb: `a ${infinitive}`,
  slug: stripDiacritics(infinitive),
}));

export const POPULAR_VERBS_BY_SLUG = new Map(POPULAR_VERBS.map((item) => [item.slug, item]));
