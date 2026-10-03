export type WordNote = { explanation: string; example: string; pitfall: string };

/** Our own notes for the dictionary pages, by slug. Kept apart from the word list, which is also sent to the browser. */
export const WORD_NOTES: Record<string, WordNote> = {
  "paradigma": {
    explanation: "Paradigma unui cuvânt cuprinde toate formele pe care le ia prin declinare sau conjugare. Plural: paradigme.",
    example: "Din paradigma substantivului „carte” fac parte „cărți”, „cărții” și „cărților”.",
    pitfall: "Prepozițiile și conjuncțiile sunt neflexibile, deci nu au paradigmă.",
  },
  "sinestezie": {
    explanation: "Sinestezia unește în aceeași imagine senzații care țin de simțuri diferite. Plural: sinestezii.",
    example: "În „un sunet catifelat”, auzul se unește cu pipăitul.",
    pitfall: "O simplă enumerare de imagini vizuale și auditive nu este sinestezie. Senzațiile trebuie contopite în aceeași expresie.",
  },
  "epistola": {
    explanation: "Epistola este o specie literară în versuri, scrisă sub forma unei scrisori, care tratează o temă morală, filozofică sau artistică. Plural: epistole.",
    example: "Grigore Alexandrescu a scris „Epistolă către Voltaire”.",
    pitfall: "Accentul cade pe a doua silabă: epístolă. Cu sensul de „scrisoare obișnuită”, cuvântul este rar.",
  },
  "efemer": {
    explanation: "Este efemer ceea ce durează foarte puțin. Forme: efemer, efemeră, efemeri, efemere.",
    example: "„Gloria lui a fost efemeră.”",
    pitfall: "„Efemer și trecător” repetă aceeași idee. Este de ajuns unul dintre cuvinte.",
  },
  "pleonasm": {
    explanation: "Pleonasmul este greșeala de a alătura cuvinte care repetă inutil aceeași idee. Plural: pleonasme.",
    example: "„A coborî jos” este pleonasm, fiindcă „a coborî” înseamnă deja „a merge în jos”.",
    pitfall: "Pleonasmele cu neologisme se observă mai greu: în „a reveni din nou”, prefixul „re-” arată deja repetarea.",
  },
  "ortoepie": {
    explanation: "Ortoepia cuprinde regulile de pronunțare corectă a cuvintelor. Accentul cade pe i: ortoepíe.",
    example: "Scriem „este”, dar rostim „ieste”. Aceasta este o regulă de ortoepie.",
    pitfall: "Ortografia privește scrierea, iar ortoepia, rostirea.",
  },
  "hiatus": {
    explanation: "În gramatică, termenul folosit este „hiat”: întâlnirea a două vocale alăturate, rostite în silabe diferite. „Hiatus” înseamnă, în DOOM3, „discontinuitate”.",
    example: "În „poezie” sunt două hiaturi: po-e-zi-e.",
    pitfall: "În hiat, ambele sunete sunt vocale. În diftong, unul este semivocală, iar silaba este una singură.",
  },
  "echivoc": {
    explanation: "Este echivoc un enunț sau un gest care poate fi înțeles în mai multe feluri. Forme: echivoc, echivocă, echivoci, echivoce.",
    example: "„L-am văzut pe Andrei ieșind din casă” este echivoc: nu știm cine ieșea.",
    pitfall: "Echivoc nu înseamnă greșit. Un enunț poate fi corect gramatical și totuși neclar.",
  },
  "metafora": {
    explanation: "Metafora înlocuiește un cuvânt cu altul, pe baza unei comparații subînțelese. Plural: metafore.",
    example: "Comparație: „ochii ei sunt ca două stele”. Metaforă: „stelele ochilor ei”.",
    pitfall: "Dacă apar „ca”, „precum” sau „asemenea”, figura de stil este comparația, nu metafora.",
  },
  "diftong": {
    explanation: "Diftongul este format dintr-o vocală și o semivocală, rostite în aceeași silabă. Plural: diftongi.",
    example: "„Seară”, „iarnă” și „pai” conțin diftongi: ea, ia, ai.",
    pitfall: "Nu orice pereche de litere este diftong. În „geam”, grupul „ge” redă un singur sunet, iar cuvântul nu are diftong.",
  },
  "paronim": {
    explanation: "Paronimele sunt cuvinte foarte asemănătoare ca formă, dar cu sensuri diferite. Plural: paronime.",
    example: "„Eminent” înseamnă excepțional, iar „iminent”, gata să se întâmple.",
    pitfall: "Un pericol este iminent, nu eminent. Confuzia schimbă sensul enunțului.",
  },
  "anacolut": {
    explanation: "Anacolutul este o ruptură în construcția frazei: începutul nu se leagă gramatical de continuare. Plural: anacoluturi.",
    example: "„Eu, când am auzit, mi s-a făcut frică.” Corect: „Mie, când am auzit, mi s-a făcut frică.”",
    pitfall: "În literatură, anacolutul poate fi intenționat, pentru a imita vorbirea unui personaj.",
  },
  "oximoron": {
    explanation: "Oximoronul unește în aceeași expresie doi termeni care par să se excludă. Plural: oximoroane.",
    example: "„O tăcere asurzitoare”.",
    pitfall: "Antiteza pune față în față două idei opuse. Oximoronul le contopește într-o singură imagine.",
  },
  "hiperbola": {
    explanation: "Hiperbola exagerează intenționat dimensiunile sau importanța unui lucru. Plural: hiperbole.",
    example: "„Ți-am spus de o mie de ori.”",
    pitfall: "Accentul cade pe a doua silabă: hipérbolă. În matematică, același cuvânt numește o curbă.",
  },
  "elipsa": {
    explanation: "Elipsa este omiterea unor cuvinte care se înțeleg din context. Plural: elipse.",
    example: "„Eu am luat trenul, iar Ana, autobuzul.” Lipsește predicatul „a luat”.",
    pitfall: "Virgula din exemplu ține locul verbului omis. Nu desparte subiectul de predicat.",
  },
  "arhaism": {
    explanation: "Arhaismul este un cuvânt, o formă sau un sens ieșit din folosirea obișnuită. Plural: arhaisme.",
    example: "„Paharnic” numea un boier de la curtea domnească.",
    pitfall: "Regionalismul se folosește astăzi, dar numai într-o zonă. Arhaismul ține de trecutul limbii.",
  },
  "neologism": {
    explanation: "Neologismul este un cuvânt împrumutat de curând din altă limbă sau creat recent. Plural: neologisme.",
    example: "„Manager” și „site” sunt neologisme.",
    pitfall: "Articolul se leagă cu cratimă doar când finala se scrie altfel decât se rostește: „site-ul”, dar „managerul”.",
  },
  "eufemism": {
    explanation: "Eufemismul înlocuiește o expresie dură sau jignitoare cu una mai blândă. Plural: eufemisme.",
    example: "„A trecut în neființă”, în loc de „a murit”.",
    pitfall: "În rostire, e și u stau în silabe diferite: e-u-fe-mism.",
  },
  "omonim": {
    explanation: "Omonimele au aceeași formă, dar sensuri fără legătură între ele. Plural: omonime.",
    example: "„Lac” poate fi o apă stătătoare sau o soluție pentru lemn.",
    pitfall: "La cuvintele polisemantice, sensurile sunt înrudite: „gura omului” și „gura sacului”.",
  },
  "antonim": {
    explanation: "Antonimele sunt cuvinte cu sensuri opuse. Plural: antonime.",
    example: "„Zi” și „noapte”, „a urca” și „a coborî”.",
    pitfall: "Antonimele sunt aceeași parte de vorbire. Opusul lui „a se bucura” este „a se întrista”, nu „tristețe”.",
  },
  "sinonim": {
    explanation: "Sinonimele sunt cuvinte cu același sens sau cu sensuri foarte apropiate. Plural: sinonime.",
    example: "„Zăpadă”, „nea” și „omăt”.",
    pitfall: "Multe sinonime se pot înlocui doar în anumite contexte: spunem „față de masă”, nu „chip de masă”.",
  },
  "tautologie": {
    explanation: "Tautologia repetă aceeași idee. Poate fi o greșeală sau o construcție voită, care subliniază o însușire. Plural: tautologii.",
    example: "„Copiii sunt copii” este o tautologie voită: le scuză purtarea.",
    pitfall: "Nu orice repetare este o greșeală. Contează dacă aduce un sens în plus.",
  },
  "solecism": {
    explanation: "Solecismul este o greșeală de sintaxă: cuvintele sunt corecte, dar legătura dintre ele este greșită. Plural: solecisme.",
    example: "„Cartea care am citit-o” este greșit. Corect: „Cartea pe care am citit-o”.",
    pitfall: "O greșeală de scriere, ca „nici un” în loc de „niciun”, ține de ortografie. Nu este solecism.",
  },
  "citi": {
    explanation: "„A citi” este un verb tranzitiv de conjugarea a IV-a: a parcurge un text scris pentru a-i afla conținutul. Forme: citesc, citești, citește.",
    example: "„Citesc un roman.” „Roman” este complement direct.",
    pitfall: "La imperativ negativ se scrie cu un singur i: „Nu citi!”. „Citii” este perfectul simplu: „eu citii”.",
  },
};
