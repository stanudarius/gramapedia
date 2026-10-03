import type { DoomNote } from './types';

/** Capcane de scriere afișate sub conjugare, după infinitivul verbului. */
export const DOOM_NOTES: Record<string, DoomNote[]> = {
  fi: [
    {
      rule: 'Ortografia lui „fi” la imperativ și conjunctiv',
      correct: 'fii (afirmativ) / nu fi (negativ)',
      incorrect: 'nu fii (la imperativ negativ)',
      explanation:
        'La imperativ negativ, regula limbii române este „nu + infinitiv”: corect este „nu fi!” (un singur „i”). La afirmativ este „fii!” (doi „i”). La conjunctiv: „să fii” (afirmativ și negativ: „să nu fii”).',
    },
  ],

  avea: [
    {
      rule: 'Forma de conjunctiv persoana a III-a',
      correct: 'să aibă',
      incorrect: 'să aibe',
      explanation: 'Norma literară DOOM3 impune exclusiv forma „să aibă” (cu „ă”), forma „să aibe” fiind neliterară.',
    },
  ],

  vrea: [
    {
      rule: 'Imperfectul lui „a vrea”: „voiam” vs „vroiam”',
      correct: 'voiam / vream',
      incorrect: 'vroiam / vroia',
      explanation:
        'Forma „vroiam” este un hibrid incorect provenit din contaminarea verbelor „a vrea” și „a voi”. Se acceptă literar „voiam” (de la „a voi”) sau „vream” (de la „a vrea”).',
    },
  ],

  ști: [
    {
      rule: 'Ortografia persoanei a II-a și imperativului',
      correct: 'tu știi / să știi / nu ști',
      incorrect: 'tu ști / nu știi',
      explanation: 'La prezent persoana a II-a singular este „tu știi” (doi „i”). La imperativ negativ: „nu ști!” (un singur „i”, format din nu + infinitiv).',
    },
  ],

  veni: [
    {
      rule: 'Imperativul verbului „a veni”',
      correct: 'vino! / nu veni!',
      incorrect: 'vine! / nu vii!',
      explanation: 'Imperativul afirmativ neregulat este „vino!”, iar cel negativ este „nu veni!” (nu + infinitiv). La prezent 2sg: „tu vii” (doi „i”).',
    },
  ],

  face: [
    {
      rule: 'Imperativul scurt',
      correct: 'fă!',
      incorrect: 'face!',
      explanation: 'Verbul „a face” are imperativ afirmativ scurt neregulat: „fă!” (iar negativul este „nu face!”).',
    },
  ],

  zice: [
    {
      rule: 'Imperativul scurt',
      correct: 'zi!',
      incorrect: 'zice!',
      explanation: 'Imperativul afirmativ este forma scurtă „zi!”, iar forma negativă este „nu zice!”.',
    },
  ],

  duce: [
    {
      rule: 'Imperativul scurt',
      correct: 'du!',
      incorrect: 'duce!',
      explanation: 'Imperativul afirmativ neregulat este forma scurtă monosilabică: „du!” (ex: „Du gunoiul!”). Negativul: „nu duce!”.',
    },
  ],

  vedea: [
    {
      rule: 'Condiționalul prezent cu verbe de grupa a II-a',
      correct: 'ar vedea',
      incorrect: 'ar vede',
      explanation: 'Verbele de grupa a II-a își păstrează terminația „-ea” la condițional prezent: „ar vedea”, nu „ar vede”.',
    },
  ],

  cădea: [
    {
      rule: 'Condiționalul prezent: „ar cădea” vs „ar cade”',
      correct: 'ar cădea',
      incorrect: 'ar cade',
      explanation: 'Condiționalul se formează cu infinitivul complet: „ar cădea”, nu cu forma trunchiată „ar cade”.',
    },
  ],

  plăcea: [
    {
      rule: 'Condiționalul prezent: „ar plăcea” vs „ar place”',
      correct: 'mi-ar plăcea',
      incorrect: 'mi-ar place',
      explanation:
        'Una dintre cele mai frecvente greșeli: condiționalul prezent se formează cu infinitivul „plăcea”, așadar forma corectă este „mi-ar plăcea” (NU „mi-ar place”).',
    },
  ],

  tăcea: [
    {
      rule: 'Condiționalul prezent: „ar tăcea” vs „ar tace”',
      correct: 'ar tăcea',
      incorrect: 'ar tace',
      explanation: 'Corect este „ar tăcea”, utilizând forma completă de infinitiv a grupei a II-a.',
    },
  ],

  rămâne: [
    {
      rule: 'Persoana a II-a și imperativul',
      correct: 'tu rămâi / rămâi!',
      incorrect: 'tu rămâne / rămâne!',
      explanation: 'Atât la indicativ prezent 2sg, cât și la imperativ afirmativ, forma este „rămâi”.',
    },
  ],

  spune: [
    {
      rule: 'Imperativul afirmativ colocvial vs literar',
      correct: 'spune! (literar) / spui (prezent)',
      incorrect: 'spu!',
      explanation: 'Forma literară standard de imperativ este „spune!”, deși în vorbirea colocvială se întâlnește uneori „zi!”.',
    },
  ],

  scrie: [
    {
      rule: 'Persoana a II-a singular',
      correct: 'tu scrii / să scrii',
      incorrect: 'tu scrie / să scrie (la pers. a II-a)',
      explanation: 'La persoana a II-a singular, verbul primește al doilea „i”: „tu scrii”, „să scrii”.',
    },
  ],

  trimite: [
    {
      rule: 'Participiul verbului „a trimite”',
      correct: 'trimis',
      incorrect: 'trimes',
      explanation: 'Participiul corect conform DOOM3 este „trimis”, forma arhaică sau regională „trimes” fiind nerecomandată.',
    },
  ],

  așeza: [
    {
      rule: 'Alternanța „așază” vs „așează”',
      correct: 'el/ei așază',
      incorrect: 'el/ei așează',
      explanation:
        'DOOM3 confirmă: după consoana șuierătoare „ș”, vocala se deschide în „a” la indicativ prezent pers. a III-a: „el așază”, „ei așază”. La conjunctiv este „să așeze”.',
    },
  ],

  crea: [
    {
      rule: 'Dublul „e” la verbul „a crea”',
      correct: 'eu creez / el creează / să creeze',
      incorrect: 'eu creiez / el crează / să creieze',
      explanation:
        'Rădăcina este „cre-”, iar sufixul este „-ez / -ează”. Prin alăturare rezultă dublul „e”: „creez”, „creezi”, „creează”.',
    },
  ],

  apropia: [
    {
      rule: 'Persoanele I și a II-a singular se scriu cu doi de „i”',
      correct: 'eu mă apropii / tu te apropii / să mă apropii',
      incorrect: 'eu mă apropi / eu mă apropiu',
      explanation:
        'Radicalul verbului este „apropi-” (se termină deja în „i”), iar desinența de persoană este „-i”. Prin urmare, apropi- + -i = apropii. Forma populară „apropiu” este greșită conform DOOM3.',
    },
  ],

  copia: [
    {
      rule: 'Sufixul la persoana a III-a',
      correct: 'el copiază / ei copiază',
      incorrect: 'el copiează',
      explanation: 'La indicativ prezent, verbele în „-ia” formează persoana a III-a cu „-iază”: „copiază”, nu „copiează”.',
    },
  ],

  continua: [
    {
      rule: 'Indicativ vs Conjunctiv la persoana a III-a',
      correct: 'el continuă (indicativ) / să continue (conjunctiv)',
      incorrect: 'el continue (la indicativ)',
      explanation:
        'La indicativ prezent persoana a III-a este „el continuă” (cu „ă”), iar la conjunctiv este „el să continue” (cu „e”). La 1sg și 2sg: „eu/tu continui”.',
    },
  ],

  înșela: [
    {
      rule: 'Forma persoanei a III-a: „înșală” vs „înșeală”',
      correct: 'el înșală / ei înșală',
      incorrect: 'el înșeală',
      explanation: 'Conform DOOM3, după „ș” diftongul „ea” se reduce la „a”: forma literară corectă este „înșală”.',
    },
  ],

  aduce: [
    {
      rule: 'Imperativul scurt',
      correct: 'adu!',
      incorrect: 'aduce!',
      explanation: 'Compus de la „a duce”, verbul păstrează forma scurtă de imperativ afirmativ: „adu!” (negativ: „nu aduce!”).',
    },
  ],

  ține: [
    {
      rule: 'Persoana a II-a singular',
      correct: 'tu ții',
      incorrect: 'tu țini',
      explanation: 'Forma literară corectă la indicativ prezent, persoana a II-a singular este „tu ții” (cu doi „i”), forma „țini” fiind neliterară.',
    },
  ],

  dormi: [
    {
      rule: 'Alternanța vocalică o / oa',
      correct: 'el/ea doarme • să doarmă • dormi!',
      incorrect: 'el dorme • să dormă • dorme!',
      explanation: 'La persoana a III-a singular, vocala „o” din rădăcină diftonghează în „oa” sub accent: „doarme”, „să doarmă”. Imperativul afirmativ este „dormi!”.',
    },
  ],
};

/** Verbe cu două sensuri conjugate diferit: arătăm sensul uzual și îl menționăm pe celălalt. */
export const HOMONYM_NOTES: Record<string, string> = {
  acorda: 'Cu sensul „a da” sau „a face acordul gramatical”: „acord, acorzi, acordă”. Cu sensul „a regla un instrument”: „acordez, acordezi, acordează”.',
  concura: 'Cu sensul „a participa la un concurs”: „concurez, concurează”. Cu sensul „a converge”: „concură”.',
  investi: 'Cu sensul „a plasa capital” se scrie numai cu „i”: „investesc”. Cu sensul „a conferi o demnitate”, DOOM3 admite „învestesc” și „investesc”.',
  învesti: 'Înseamnă „a conferi o demnitate”; DOOM3 admite și „a investi”. Cu sensul „a plasa capital” se scrie numai „a investi”.',
  reda: 'Cu sensul „a descrie”: „redam, redasem”. Cu sensul „a da din nou”: „redădeam, redădusem”.',
};
