// Reviewed selections: these exercises practise the topic and its common confusions.
// Keep IDs explicit: matching words in answer options also matches distractors.
export const quizTopics: Record<string, { questionIds: string[]; introduction: string }> = {
  "LES-S18-CI-02": {
    questionIds: ["GRI-129", "GRI-143", "GRI-145", "GRI-344", "GRI-354", "GRI-367", "GRI-368", "GRI-374"],
    introduction: "Deosebește completiva indirectă de completiva prepozițională, subiectivă și completiva directă.",
  },
  "SES-S21-CAU": {
    questionIds: ["GRI-137", "GRI-138", "GRI-146", "GRI-191", "GRI-360", "GRI-372", "GRI-378", "GRI-381"],
    introduction: "Identifică circumstanțialul de cauză, deosebește-l de timp și scop și exersează punctuația cauzalei.",
  },
};

// Short introductions for the lists that contain a single category.
export const quizBankIntroductions: Record<string, string> = {
  "GRI-FON": "Numără sunetele și literele, recunoaște diftongii, triftongii și hiatul, desparte corect cuvintele în silabe și verifică-ți accentele după DOOM3.",
  "GRI-ORT": "Exersează scrierea cu cratimă și în cuvinte separate, formele admise de DOOM3 și folosirea semnelor de punctuație în enunț.",
  "GRI-VOC": "Lucrează cu sinonime, antonime, omonime și paronime, cu sensul cuvintelor în context, cu pleonasme și cu mijloacele de îmbogățire a vocabularului.",
  "GRI-NUM": "Deosebește felurile numeralului, verifică-i acordul și scrierea și stabilește când are valoare de substantiv, de adjectiv sau de adverb.",
  "GRI-PRON": "Recunoaște felurile pronumelui, deosebește pronumele de adjectivul pronominal și stabilește cazul și funcția sintactică a fiecărei forme.",
  "GRI-ART": "Recunoaște articolul hotărât, nehotărât, genitival și demonstrativ și deosebește-l de numeral și de pronume.",
  "GRI-PREP": "Recunoaște prepozițiile și locuțiunile prepoziționale și stabilește cazul pe care îl cer.",
  "GRI-SUBST": "Verifică genul, numărul și cazul substantivelor, formele de plural admise de DOOM3 și substantivele colective sau defective.",
  "GRI-VERB": "Identifică modul, timpul, diateza și valoarea verbului și deosebește verbele predicative de cele copulative și auxiliare.",
  "GRI-ADV": "Deosebește adverbul de adjectiv, recunoaște gradele de comparație și locuțiunile adverbiale și stabilește funcția lor în propoziție.",
  "GRI-SINT": "Analizează propoziția și fraza: funcții sintactice, felul subordonatelor, elemente de relație, expansiune, contragere și punctuație.",
};
