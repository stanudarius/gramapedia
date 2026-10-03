# Gramapedia — Knowledge Graph pentru teoria gramaticii române

- **Sursă:** `Teorie.pdf`, extras local cu Microsoft MarkItDown (offline).
- **Extras la:** 22 septembrie 2026.
- **Organizare:** programa este modelată pe unități, sesiuni și lecții, conform structurii furnizate pentru site.
- **Formate:** `teorie-extrasa.txt` păstrează extracția brută; acest fișier păstrează programa și nodurile de sursă.
- **Fidelitate:** teoria extrasă este păstrată în nodurile de sursă; `planned` înseamnă că tema este în programă, dar nu apare suficient în PDF-ul extras.
- **Scop:** bază de cunoaștere pentru explicații, quiz-uri și navigare între concepte în aplicația Gramapedia.

## Convenții

- `id` este identificatorul stabil al unui nod.
- `parent` arată poziția nodului în ierarhie.
- `source` leagă
- lecție de capitolele extrase din PDF.
- `present` = acoperire directă în PDF; `partial` = acoperire parțială; `planned` = nod de programă care trebuie completat ulterior; `supplementary` = material afișat separat de lecțiile propriu-zise.
- Legăturile folosesc sintaxa de tip `[[FON-001]]` pentru a putea fi indexate ulterior.

## Rădăcina grafului

## `GRA-ROOT` — Gramatica limbii române

- **tip:** domeniu
- **children:** [[CUR-01]], [[CUR-02]], [[CUR-03]], [[CUR-04]], [[CUR-05]], [[CUR-06]]
- **source nodes:** [[FON-001]], [[ORT-001]], [[SIL-001]], [[LEX-001]], [[LEX-002]], [[MOR-001]], [[MOR-002]], [[MOR-003]], [[MOR-004]], [[MOR-005]], [[MOR-006]], [[MOR-007]], [[MOR-008]], [[MOR-009]], [[MOR-010]], [[SIN-001]]

## Harta programei

| Unitate | Sesiuni |
| --- | --- |
| `[[CUR-01]]` 1. FONETICĂ — ORTOGRAFIE ȘI ORTOEPIE | S1 — Ortografie și ortoepie: Fonetica, partea I; S2 — Ortografie și ortoepie: Fonetica, partea a II-a |
| `[[CUR-02]]` 2. VOCABULAR | S3 — Cuvântul; S4 — Mijloace de îmbogățire a vocabularului |
| `[[CUR-03]]` 3. MORFOLOGIE — PĂRȚI DE VORBIRE FLEXIBILE | S5 — Verbul, partea I; S6 — Verbul, partea a II-a; S7 — Construcții sintactice; S8 — Substantivul; S9 — Articolul; S9 — Adjectivul; S10 — Numeralul; S11 — Pronumele, partea I; S12 — Pronumele, partea a II-a |
| `[[CUR-04]]` 4. MORFOLOGIE — PĂRȚI DE VORBIRE NEFLEXIBILE | S13 — Adverbul și prepoziția; S14 — Conjuncția și interjecția |
| `[[CUR-05]]` 5. SINTAXĂ | S15 — Predicatul; S15 — Subiectul. Acordul predicatului cu subiectul; S16 — Enunțul, propoziția, fraza; S17 — Atributul. Atributiva. Apoziția; S18 — Complementul direct; S18 — Complementul indirect; S19 — Complementul prepozițional; S20 — Circumstanțialul de mod; S20 — Circumstanțialul de timp; S20 — Circumstanțialul de loc; S21 — Circumstanțialul de cauză; S21 — Circumstanțialul de scop |
| `[[CUR-06]]` 6. ORTOGRAFIE ȘI PUNCTUAȚIE | S23 — Semne de ortografie. Scrierea cu literă mare |

## Reguli de numărare

- S1–S2 au împreună 7 lecții propriu-zise; testele sunt separate.
- S4 nu numără materialele suplimentare despre cuvintele de origine străină.
- S9 apare în două zone ale programei: articolul are 4 lecții, iar adjectivul are doar aplicații/teste.
- S15 apare pentru predicat și pentru subiect, exact ca în structura furnizată.
- S18 apare separat pentru complementul direct și complementul indirect.
- S20 apare pentru mod, timp și loc; S21 apare pentru cauză și scop.
- S22 nu este listată în structura furnizată; numerotarea sare de la S21 la S23.

## Noduri de programă

## `CUR-01` — 1. FONETICĂ — ORTOGRAFIE ȘI ORTOEPIE

- **tip:** unitate de programă
- **parent:** `GRA-ROOT`
- **children:** [[SES-S1]], [[SES-S2]]

### `SES-S1` — S1 — Ortografie și ortoepie: Fonetica, partea I

- **tip:** sesiune
- **parent:** `[[CUR-01]]`
- **lessons:** [[LES-S1-01]], [[LES-S1-02]], [[LES-S1-03]], [[LES-S1-04]]

#### `LES-S1-01` — Alfabetul limbii române

- **tip:** lecție
- **parent:** `SES-S1`
- **status:** `present`
- **source:** [[FON-001]]

### Conținut extras și normalizat

- **Definiție:** Alfabetul limbii române este totalitatea literelor folosite pentru a reda în scris sunetele limbii române, așezate într-o ordine stabilită prin convenție.
- **Componență:** Are **31 de litere**, dintre care 5 au semne diacritice: *ă, â, î, ș, ț*.

---

### A. LITERELE ALFABETULUI

*A a, Ă ă, Â â, B b, C c, D d, E e, F f, G g, H h, I i, Î î, J j, K k, L l, M m, N n, O o, P p, Q q, R r, S s, Ș ș, T t, Ț ț, U u, V v, W w, X x, Y y, Z z*

- Litera cu diacritice urmează imediat după litera de bază: *a, ă, â*; *i, î*; *s, ș*; *t, ț*. Această ordine se respectă în dicționar.
- Literele *k, q, w, y* apar mai ales în împrumuturi și în nume proprii: *kilogram*, *quasar*, *watt*, *yoga*.
- La *ș* și *ț*, semnul de sub literă este o **virgulă**, nu o sedilă.
- Diacriticele schimbă cuvântul: *fata* / *fața*, *sură* / *șură*, *peste* / *pește*.

---

### B. LITERĂ ȘI SUNET

**Sunetul** se aude și se rostește. **Litera** se vede și se scrie. De cele mai multe ori, unei litere îi corespunde un sunet: *carte* are 5 litere și 5 sunete. Excepții:

1. **O literă, două sunete:** *x* se citește [cs] în *taxi* sau [gz] în *examen*.
2. **Același sunet, litere diferite:**
   - *î* și *â* notează același sunet: *înger*, *pâine*;
   - sunetul [c] din *cal* se scrie cu *k* în *karate* și cu *q* în *quasar*.
3. **O literă, sunete diferite:** *w* se citește [v] în *watt* și [u] în *weekend*.

---

### C. GRUPURILE DE LITERE

Grupurile *ce, ci, ge, gi, che, chi, ghe, ghi* se citesc în două feluri:

| Situația | Ce notează grupul | Exemple |
| --- | --- | --- |
| *e* sau *i* este vocala silabei | consoană + vocală | *cer*, *cină*, *ger*, *chin*, *ghem* |
| în silabă există altă vocală | numai consoana; *e*, *i* sunt litere ajutătoare | *ceas*, *ciorbă*, *geam*, *chior*, *gheață* |
| *i* la sfârșit de cuvânt, neaccentuat | numai consoana | *maci*, *dragi*, *ochi*, *unghi* |

Litera *h* din *che, chi, ghe, ghi* este mereu literă ajutătoare.

---

### D. SCRIEREA CU *Î* ȘI CU *Â*

- **Se scrie *î*:**
  - la începutul cuvântului: *început*, *înger*;
  - la sfârșitul cuvântului: *a hotărî*, *a coborî*;
  - după un prefix, când cuvântul de bază începe cu *î*: *neîntrerupt*, *reîncepe*, *preîntâmpina*;
  - în compuse, când al doilea termen începe cu *î*: *bineînțeles*, *semiîntuneric*.
- **Se scrie *â*** în interiorul celorlalte cuvinte: *român*, *pâine*, *vânt*, *adânc*.

**Greșeală frecventă:** când adăugăm o terminație la *a hotărî*, *a coborî*, litera *î* ajunge în interiorul cuvântului și se scrie *â*.
- Greșit: *hotărît*, *coborît* / Corect: *hotărât*, *coborât*

---

### E. EXERCIȚIU REZOLVAT

**1. Ordonează alfabetic:** *țânțar, sanie, înger, tânăr, șal, inel*.
- Răspuns: *inel, înger, sanie, șal, tânăr, țânțar*. Litera *i* stă înainte de *î*, *s* înainte de *ș*, iar *t* înainte de *ț*.

**2. Câte litere și câte sunete au cuvintele?**

| Cuvântul | Litere | Sunete | Explicația |
| --- | --- | --- | --- |
| *taxi* | 4 | 5 | *x* = [cs] |
| *ghiozdan* | 8 | 6 | *h* și *i* sunt litere ajutătoare |
| *cine* | 4 | 4 | *i* este vocală |
| *unchi* | 5 | 3 | *h* și *i* sunt litere ajutătoare |

#### `LES-S1-02` — Tipuri de sunete. Valorile literelor

- **tip:** lecție
- **parent:** `SES-S1`
- **status:** `present`
- **source:** [[FON-001]]

### Conținut extras și normalizat

- **Definiție:** Sunetele limbii române se clasifică din punct de vedere funcțional și articulatoriu în vocale, semivocale și consoane.
- **Raportul sunet – literă:** Nu există o identitate absolută între numărul de litere și numărul de sunete, deoarece unele litere au valori multiple, iar unele grupuri de litere redau un singur sunet.

---

### A. VOCALELE (7)

Sunete care se rostesc fără obstacole în canalul fonator și pot alcătui singure o silabă:
- *a*, *e*, *i*, *o*, *u*, *ă*, *î/â*.
- Fiecare silabă din limba română conține **obligatoriu o singură vocală**. Numărul de silabe este întotdeauna egal cu numărul de vocale.

---

### B. SEMIVOCALELE (4)

Sunete cu proprietăți intermediare între vocale și consoane, care nu pot forma silabă singure:
- *e*, *i*, *o*, *u* (în neologisme și *y*).
- Se asociază întotdeauna cu o vocală în cadrul aceleiași silabe pentru a alcătui diftongi sau triftongi (*soare* [o = semivocală, a = vocală], *iarbă* [i = semivocală, a = vocală]).

---

### C. VALORILE MULTIPLE ALE LITERELOR

1. **Litera I:**
   - Vocală deplină: *vi-ne*, *i-nel*;
   - Semivocală: *iar-bă*, *pui*, *te-i*;
   - I scurt (asilabic / afonizat): la sfârșitul cuvintelor după consoană, marcând doar palatalizarea (*meri*, *lupi*, *bani*, *brazi*);
   - Literă ajutătoare: în grupurile *ci*, *gi*, *chi*, *ghi* (*meci*, *legi*, *ochi*).
2. **Litera E:**
   - Vocală deplină: *re-ce*;
   - Semivocală: *deal*, *sea-ră*;
   - Valoare diftongată [ie]: în pronumele personale (*eu*, *el*, *ei*, *ele*) și formele verbului *a fi* (*este*, *e*, *eram*, *erai*);
   - Literă ajutătoare: în grupurile *ce*, *ge*, *che*, *ghe* (*ceas*, *geam*, *ghea-ță*).

#### `LES-S1-03` — Corespondența sunet – literă

- **tip:** lecție
- **parent:** `SES-S1`
- **status:** `present`
- **source:** [[FON-001]]

### Conținut extras și normalizat

- **Definiție:** Corespondența sunet – literă reprezintă raportul dintre semnele grafice ale unui cuvânt (litere) și unitățile fonetice percepute acustic (sunete).
- **Regulă generală:** De regulă, fiecărei litere îi corespunde un sunet (*carte* = 5 litere, 5 sunete). Asimetriile apar în prezența literei *X* și a grupurilor de litere.

---

### A. LITERA X (O LITERĂ = DOUĂ SUNETE)

Litera *x* transcrie întotdeauna un grup de două consoane:
- Grupul [cs]: *box* (3 litere, 4 sunete: [b-o-c-s]), *fix*, *taxă*, *sfinx*, *pix*;
- Grupul [gz]: *examen* (6 litere, 7 sunete: [e-g-z-a-m-e-n]), *exact*, *exemplu*, *exotic*.

---

### B. GRUPURILE DE LITERE: CE, CI, GE, GI, CHE, CHI, GHE, GHI

Numărul de sunete se stabilește în funcție de prezența unei alte vocale în silabă:
1. **Dacă în silabă există o altă vocală:** litera *e* sau *i* din grup este doar **literă ajutătoare** (nu este sunet de sine stătător):
   - *ceas* [č a s] = 4 litere, 3 sunete (*e* = literă ajutătoare);
   - *cior-bă* [č o r b ă] = 6 litere, 5 sunete (*i* = literă ajutătoare);
   - *geam* [ğ a m] = 4 litere, 3 sunete (*e* = literă ajutătoare);
   - *chior* [k' o r] = 5 litere, 3 sunete (*h, i* = litere ajutătoare);
2. **Dacă în silabă nu există altă vocală:** litera *e* sau *i* este **vocală deplină**:
   - *ce-re* [č e r e] = 4 litere, 4 sunete;
   - *ci-ne* [č i n e] = 4 litere, 4 sunete;
   - *chin* [k' i n] = 4 litere, 3 sunete (*h* = literă ajutătoare, *i* = vocală);
   - *ghem* [g' e m] = 4 litere, 3 sunete (*h* = literă ajutătoare, *e* = vocală);
   - *ghid* [g' i d] = 4 litere, 3 sunete (*h* = literă ajutătoare, *i* = vocală).
3. **La final de cuvânt neaccentuat:** litera *i* este literă ajutătoare:
   - *maci* [m a č] = 4 litere, 3 sunete;
   - *dragi* [d r a ğ] = 5 litere, 4 sunete;
   - *ochi* [o k'] = 4 litere, 2 sunete;
   - *unghi* [u n g'] = 5 litere, 3 sunete.

#### `LES-S1-04` — Structura fonologică a cuvintelor: diftong, triftong, hiat

- **tip:** lecție
- **parent:** `SES-S1`
- **status:** `present`
- **source:** [[FON-001]]

### Conținut extras și normalizat

- **Definiție:** Structura fonologică a cuvintelor privește îmbinarea vocalelor și a semivocalelor în silabe, generând diftongi, triftongi sau hiaturi.

---

### A. DIFTONGUL

Grup de două sunete (o vocală și o semivocală) pronunțate în aceeași silabă:
1. **Diftong ascendent (urcător):** semivocală + vocală.
   - *soa-re* [o-a], *ploa-ie* [o-a], *iar-bă* [i-a], *deal* [e-a].
2. **Diftong descendent (coborâtor):** vocală + semivocală.
   - *mai-că* [a-i], *pâi-ne* [â-i], *greu* [e-u], *pui* [u-i], *câi-ne* [â-i].
3. **Diftong de joncțiune (morfologic):** format prin cratimă între cuvinte diferite (*să-i*, *i-am*, *ți-a*).

---

### B. TRIFTONGUL

Grup de trei sunete (o vocală și două semivocale) pronunțate în aceeași silabă:
1. **Triftong ascendent:** semivocală + semivocală + vocală (*a-ri-pioa-ră* [i-o-a], *cre-ioa-ne* [i-o-a]).
2. **Triftong centrat:** semivocală + vocală + semivocală (*le-oai-că* [o-a-i], *tră-iau* [i-a-u], *ve-neau* [e-a-u], *lu-poai-că* [o-a-i]).
3. **Triftong de joncțiune:** *mi-ai*, *i-au*, *ți-ai*.

---

### C. HIATUL

Întâlnirea a două vocale alăturate care fac parte din silabe diferite:
1. **Hiat cu vocale identice:** *a-a* (*con-tra-ar-gu-ment*), *e-e* (*a-le-e*, *li-ce-e*), *i-i* (*fi-in-ță*, *ști-in-ță*), *o-o* (*al-co-ol*, *co-o-pe-ra-tiv*), *u-u* (*va-cu-um*, *a-si-du-u*).
   - Pentru *fiică*, DOOM³ indică *fii-că*. Îndreptarul ortografic, ortoepic și de punctuație, ediția a VI-a, admite și *fi-i-că*. În *ființă*, despărțirea este *fi-in-ță*.
2. **Hiat cu vocale diferite:** *u-e* (*a-flu-ent*, *si-lu-e-tă*), *i-e* (*ro-chi-e*, *po-e-zi-e*), *o-e* (*bo-em*, *po-et*), *e-a* (*a-li-ne-at*, *re-al*), *o-a* (*cro-at*), *a-e* (*a-er*, *ma-es-tru*).
3. **Hiat sintactic:** Apare la granița dintre două cuvinte: *pe unde*, *de acolo*.

### `SES-S2` — S2 — Ortografie și ortoepie: Fonetica, partea a II-a

- **tip:** sesiune
- **parent:** `[[CUR-01]]`
- **lessons:** [[LES-S2-01]], [[LES-S2-02]], [[LES-S2-03]]
- **notes:**
  - S1 și S2 conțin 7 lecții propriu-zise; testele aferente sunt prezentate separat pe site.

#### `LES-S2-01` — Silaba. Despărțirea în silabe

- **tip:** lecție
- **parent:** `SES-S2`
- **status:** `present`
- **source:** [[SIL-001]]

### Conținut extras și normalizat

- **Definiție:** Silaba este o unitate fonetică articulată printr-un singur impuls respirator, organizată obligatoriu în jurul **unei singure vocale**.
- **Norme (DOOM):** Despărțirea în silabe se realizează prioritar **după pronunțare** (despărțire fonetică).

---

### A. REGULILE DESPĂRȚIRII FONETICE

1. **O consoană între două vocale (V - CV):** Consoana trece întotdeauna în silaba următoare:
   - *ca-să*, *ma-re*, *pa-tă*, *floa-re*, *vo-ioa-să*.
   - Grupurile *ch, gh* urmate de *e, i* trec împreună: *u-re-che*, *ve-ghe*.
2. **Două consoane între două vocale (VC - CV):** Se despart între ele:
   - *car-te*, *mun-te*, *mun-că*, *ar-mă*, *cos-tum*, *ac-tiv*.
   - **Excepție (ocluzivă/fricativă + l/r):** Când a doua consoană este *l* sau *r*, iar prima este *b, c, d, f, g, h, p, t, v*, ambele consoane trec în silaba următoare: *ta-blă*, *o-blig*, *co-dru*, *a-fla*, *li-tru*, *pe-hli-van*, *a-tlet*, *co-vrig*.
3. **Trei consoane între două vocale:**
   - **Caz general (VC - CCV):** *as-tru*, *con-tra*, *cin-ste*, *lin-gvist*.
   - **Excepție (VCC - CV):** La grupurile *l-p-t, m-p-t, m-p-ț, n-c-t, n-c-ț, n-c-ș, n-d-v, r-c-t, r-t-f, s-t-m*, despărțirea se face după a doua consoană: *sculp-tor*, *somp-tu-os*, *redemp-ți-u-ne*, *punc-taj*, *func-ți-e*, *sand-vici*, *arc-tic*, *jert-fă*, *ast-ma-tic*.

---

### B. DESPĂRȚIREA VOCALELOR ÎN HIAT

Două vocale alăturate se despart întotdeauna: *a-er*, *po-et*, *li-ce-e*, *va-cu-um*. Diftongii și triftongii nu se despart niciodată în interiorul lor (*soa-re*, *mai-că*, *le-oai-că*).

---

### C. INTERDICȚII LA CAPĂT DE RÂND

- Nu se lasă o singură literă la sfârșit sau început de rând (*a-ce-ea* se desparte *ace-ea*).
- Nu se despart numele proprii de persoană (*Mihai Eminescu*), siglele (*UNESCO*, *CFR*) și numeralele de substantivul determinat (*10 kg*, *25 de elevi*).

#### `LES-S2-02` — Accentul. Utilizarea corectă a accentului

- **tip:** lecție
- **parent:** `SES-S2`
- **status:** `present`
- **source:** [[FON-001]]

### Conținut extras și normalizat

- **Definiție:** Accentul este rostirea mai intensă a unei silabe dintr-un cuvânt, mai exact a vocalei din acea silabă.
- **Tipul accentului:** În limba română, accentul este **liber** (poate sta pe silabe diferite) și **mobil** (se poate muta când cuvântul își schimbă forma).

---

### A. LOCUL ACCENTULUI

- **Accent liber:** *pái-spre-ze-ce* (prima silabă), *u-zí-nă* (a doua), *în-flă-că-rát* (ultima).
- **Accent mobil:** *nóră – nuróri*, *zéro – zeróuri*, *rádio – radióuri*.
- **Cuvinte fără accent propriu:** prepozițiile și conjuncțiile scurte, articolele, formele neaccentuate ale pronumelor. Ele se rostesc împreună cu un cuvânt vecin: *la-múnte*, *îl-văd*.

---

### B. ROLUL DISTINCTIV AL ACCENTULUI

Cuvintele scrise la fel, dar accentuate diferit și cu sensuri diferite, se numesc **omografe**.

1. **Timpul verbului:** *el adúnă* (prezent) / *el adunắ* (perfect simplu); *el admíră* / *el admirắ*; *el áflă* / *el aflắ*.
2. **Persoana și timpul:** *tu aúzi* (prezent) / *el auzí* (perfect simplu); *tu iéși* / *el ieșí*.
3. **Partea de vorbire:**
   - *véselă* (adjectiv) / *vesélă* (substantiv: farfurii, castroane);
   - *altói* (substantiv) / *a altoí* (verb);
   - *báră* (substantiv) / *el barắ* (verb, perfect simplu).
4. **Sensul cuvântului:**

| Accentuat astfel | Înseamnă | Accentuat altfel | Înseamnă |
| --- | --- | --- | --- |
| *cópii* | reproduceri | *copíi* | băieți și fete |
| *tórturi* | prăjituri | *tortúri* | chinuri |
| *cúrele* | tratamentele | *curéle* | fâșii de piele |
| *țárină* | ogor | *țarínă* | soția țarului |
| *háină* | veșmânt | *haínă* | rea la suflet |
| *compánie* | unitate militară | *companíe* | societate, tovărășie |
| *coréctor* | persoană | *corectór* | aparat |

---

### C. NORMA: ACCENTUĂRI CORECTE

Forme recomandate de DOOM 3:

1. **Pe ultima silabă:** *anóst, caractér, dușmán, fenomén, firáv, gingáș, jiláv, simból, trapéz, vatmán*.
2. **Pe penultima silabă:** *ántic, íntim, manáger, míjloc, profésor, rádar, regízor, repórter, tráfic, únic, asfixíe, epilepsíe*.
3. **Pe antepenultima silabă:** *ámforă, áripă, butélie, fúrie, penúrie, póliță, dumínică*.
4. **Pe prima silabă, la cuvinte în *-iță*:** *dóctoriță, férfeniță, bívoliță, lápoviță, prépeliță, véveriță, gắrgăriță, mắgăriță*. Regula nu este generală: *fetíță*, *portíță*.

La unele cuvinte, ediția anterioară a dicționarului admitea două accentuări. DOOM 3 păstrează una singură la *ántic, íntim, jiláv, manáger, penúrie, profésor, tráfic*.

---

### D. CÂND SE SCRIE ACCENTUL

- În scrierea obișnuită, accentul **nu se notează**.
- Se poate marca atunci când ajută la deosebirea omografelor: *Am cumpărat o vesélă nouă.*
- Apare în dicționare și în manuale, pentru a arăta rostirea.
- Se păstrează în unele împrumuturi neadaptate: *à la*, *déjà-vu*.

---

### E. EXERCIȚIU REZOLVAT

**Unde cade accentul?** *Vesela gazdă a cumpărat o veselă pentru copii.*

1. ***Vesela** gazdă*: adjectiv, *ce fel de gazdă?* → *vésela*.
2. *o **veselă***: substantiv, are articolul *o* → *vesélă*.
3. *pentru **copii***: este vorba despre băieți și fete, nu despre reproduceri → *copíi*.

**Testul:** stabilește întâi partea de vorbire și sensul din context, apoi pune accentul.

#### `LES-S2-03` — Scrierea și pronunția cuvintelor de origine străină

- **tip:** lecție
- **parent:** `SES-S2`
- **status:** `present`
- **source:** [[FON-001]], [[ORT-001]]

### Conținut extras și normalizat

- **Definiție:** Cuvintele de origine străină sunt cuvinte preluate din alte limbi. Unele s-au adaptat la limba română, altele păstrează scrierea și rostirea din limba de origine.

---

### A. CUVINTE ADAPTATE

Se scriu cum se rostesc și se comportă ca orice cuvânt românesc:
- *lider* (engl. *leader*), *meci* (engl. *match*), *gol* (engl. *goal*), *șut* (engl. *shoot*), *blugi* (engl. *blue jeans*).
- Forme: *liderul – lideri*, *meciul – meciuri*, *golul – goluri*.

---

### B. CUVINTE NEADAPTATE SAU PARȚIAL ADAPTATE

Păstrează scrierea din limba de origine. Rostirea se învață odată cu scrierea:

| Se scrie | Se rostește aproximativ | Se scrie | Se rostește aproximativ |
| --- | --- | --- | --- |
| *weekend* | uíkend | *site* | sait |
| *design* | dizáin | *mouse* | maus |
| *mall* | mol | *show* | șou |
| *laptop* | léptop | *puzzle* | pázăl |
| *camping* | kémping | *pizza* | píța |

Unele cuvinte au două forme admise: *sendviș / sandvici*, *cocktail / cocteil*, *rugbi / rugby*, *pizza / pizză*.

---

### C. ARTICOLUL ȘI PLURALUL: CU SAU FĂRĂ CRATIMĂ

Ne uităm la **sfârșitul** cuvântului.

1. **Fără cratimă**, când finalul se citește ca în română:
   - *clickul – clickuri*, *linkul – linkuri*, *jobul – joburi*, *mallul – malluri*, *weekendul – weekenduri*, *laptopul – laptopuri*.
2. **Fără cratimă** și la cuvintele terminate în *-y*, potrivit DOOM 3:
   - *hobbyul – hobbyuri*, *storyul – storyuri*, *cowboyul*, *dandyul*.
3. **Cu cratimă**, când finalul se scrie altfel decât se rostește:
   - *site-ul – site-uri*, *mouse-ul – mouse-uri*, *show-ul – show-uri*, *puzzle-ul – puzzle-uri*, *bleu-ul*.

**Atenție:** contează numai finalul. *Designul* se scrie fără cratimă, deși *i* se citește [ai], fiindcă *n* de la sfârșit se rostește ca în română.

---

### D. PLURALUL

- **Neutre:** de obicei *-uri*: *bloguri*, *branduri*, *trenduri*. Unele au *-e*: *bannere*, *bestsellere*, *thrillere*.
- **Masculine:** *-i*: *designeri*, *fani*, *hackeri*, *manageri*.
- **Feminine:** *pizza – pizze*.
- **Invariabile:** *un cowboy – doi cowboy*.
- În română nu se adaugă *-s* din engleză. *Chips* îl are deja în forma de bază, iar pluralul este *chipsuri*.

---

### E. GREȘELI FRECVENTE

- Greșit: *week-end* / Corect: *weekend*
- Greșit: *job-uri*, *link-uri*, *mall-ul* / Corect: *joburi*, *linkuri*, *mallul*
- Greșit: *siteul*, *mouseul* / Corect: *site-ul*, *mouse-ul*
- Greșit: *hobby-uri* / Corect: *hobbyuri*
- Greșit: *lideruri* / Corect: *lideri* (masculin: *un lider, doi lideri*)
- Accentul: *manáger*, nu *mánager*.

Când există un cuvânt românesc potrivit, îl putem prefera: *legătură* pentru *link*, *sfârșit de săptămână* pentru *weekend*.

---

### F. EXERCIȚIU REZOLVAT

**Adaugă articolul hotărât:** *trend, smartphone, gadget, party*.

1. *trend*: *d* se citește *d* → *trendul*.
2. *smartphone*: *e* final nu se rostește → *smartphone-ul*.
3. *gadget*: *t* se citește *t* → *gadgetul*.
4. *party*: se termină în *-y* → *partyul*.

## `CUR-02` — 2. VOCABULAR

- **tip:** unitate de programă
- **parent:** `GRA-ROOT`
- **children:** [[SES-S3]], [[SES-S4]]

### `SES-S3` — S3 — Cuvântul

- **tip:** sesiune
- **parent:** `[[CUR-02]]`
- **lessons:** [[LES-S3-01]], [[LES-S3-02]], [[LES-S3-03]], [[LES-S3-04]], [[LES-S3-05]], [[LES-S3-06]], [[LES-S3-07]], [[LES-S3-08]], [[LES-S3-09]], [[LES-S3-10]], [[LES-S3-11]]

#### `LES-S3-01` — Cuvântul: formă și sens

- **tip:** lecție
- **parent:** `SES-S3`
- **status:** `present`
- **source:** [[LEX-001]]

### Conținut extras și normalizat

- **Definiție:** Cuvântul este unitatea de bază a vocabularului. El unește o **formă** (sunetele rostite, literele scrise) și un **sens** (înțelesul).
- **Legătura dintre formă și sens** este, de regulă, convențională: nimic din sunetele cuvântului *masă* nu seamănă cu obiectul. De aceea, același obiect are alt nume în alte limbi.

---

### A. FORMA CUVÂNTULUI

1. **Forma sonoră și forma scrisă:** *chem* are 4 litere, dar numai 3 sunete.
2. **Cuvinte cu mai multe forme** (părți de vorbire flexibile): *carte, cărți, cărții, cărților*. Sunt forme ale aceluiași cuvânt.
3. **Cuvinte cu o singură formă** (părți de vorbire neflexibile): *aici*, *ieri*, *pentru*, *și*.

În dicționar, cuvântul apare cu **forma-tip**: substantivul la singular, nearticulat (*carte*), adjectivul la masculin singular (*bun*), verbul la infinitiv (*a citi*).

---

### B. SENS LEXICAL ȘI SENS GRAMATICAL

- **Sensul lexical** este înțelesul propriu-zis, explicat în dicționar.
- **Sensul gramatical** este dat de formă: gen, număr, caz, persoană, mod, timp.

La *cărților*, sensul lexical este „lucrare tipărită și legată”, iar cel gramatical: feminin, plural, genitiv sau dativ, articulat hotărât.

---

### C. SENS PROPRIU ȘI SENS FIGURAT

| Sensul | Ce înseamnă | *picior* | *aripă* |
|---|---|---|---|
| **propriu de bază** | sensul principal, de obicei primul în dicționar | *M-am lovit la **picior**.* | ***aripa** păsării* |
| **propriu secundar** | s-a dezvoltat din cel de bază, de obicei prin asemănare; este obișnuit pentru toți vorbitorii | ***piciorul** mesei* | ***aripa** avionului* |
| **figurat** | folosire neobișnuită, expresivă | *a trăi pe **picior** mare* | ***aripile** imaginației* |

Sensul propriu se numește și **denotativ**, iar cel figurat, **conotativ**.

---

### D. ROLUL CONTEXTULUI

Enunțul arată ce sens are cuvântul sau, ca la omonimele *bancă* – *bancă*, despre care cuvânt este vorba:
- *Banca era vopsită în verde.* → scaun lung
- *Banca i-a acordat un credit.* → instituție

---

### E. CONFUZII FRECVENTE

1. **Secundar sau figurat?** Întreabă-te dacă este numele obișnuit al lucrului.
   - *gura sacului* → sens secundar: așa se numește, în mod curent, deschizătura
   - *o inimă de piatră* → sens figurat: *de piatră* înseamnă aici „nemiloasă”
2. **Formă nouă sau cuvânt nou?**
   - *carte – cărți* → două forme ale aceluiași cuvânt
   - *carte – cărticică* → două cuvinte: al doilea este derivat cu un sufix

---

### F. EXERCIȚIU REZOLVAT

*Precizați sensul cuvântului „rădăcină” în fiecare enunț.*

1. *Stejarul are **rădăcini** adânci.* → sens propriu de bază: partea plantei care o fixează în pământ
2. *Dentistul a tratat **rădăcina** dintelui.* → sens propriu secundar: partea dintelui fixată în os, asemănătoare ca poziție cu rădăcina plantei
3. *Trebuie să găsim **rădăcina** răului.* → sens figurat: „originea, cauza”

#### `LES-S3-02` — Categorii semantice

- **tip:** lecție
- **parent:** `SES-S3`
- **status:** `present`
- **source:** [[LEX-001]]

### Conținut extras și normalizat

- **Definiție:** Categoriile semantice grupează cuvintele după relațiile dintre **formă** și **sens**: sinonime, antonime, omonime, paronime. Tot aici se studiază **polisemia**, adică existența mai multor sensuri la același cuvânt.

---

### A. PRIVIRE DE ANSAMBLU

| Categoria | Forma | Sensul | Exemplu |
|---|---|---|---|
| **Sinonime** | diferită | identic sau apropiat | *timp – vreme* |
| **Antonime** | diferită | opus | *lumină – întuneric* |
| **Omonime** | identică | diferit, fără legătură | *lac* (apă) – *lac* (soluție pentru lemn) |
| **Paronime** | foarte asemănătoare | diferit | *eminent* (remarcabil) – *iminent* (gata să se producă) |
| **Cuvânt polisemantic** | un singur cuvânt | mai multe sensuri, legate între ele | *masă* (mobilă; mâncare) |
| **Câmp lexical** | cuvinte diferite | aceeași temă | *ploaie, ninsoare, vânt, ger* |

---

### B. CÂTE CUVINTE COMPARĂM?

- **Polisemia** privește **un singur cuvânt**.
- **Sinonimia, antonimia, omonimia și paronimia** se stabilesc între **cel puțin două cuvinte**. Antonimele și paronimele se dau, de obicei, în perechi; sinonimele pot forma o serie: *a vorbi, a grăi, a cuvânta*.
- **Câmpul lexical** cuprinde **un grup deschis** de cuvinte, la care se pot adăuga mereu altele.

Sinonimele și antonimele trebuie să fie **aceeași parte de vorbire**: antonimul lui *a se bucura* este *a se întrista*, nu *tristețe*.

---

### C. CUM RECUNOȘTI CATEGORIA

1. Cuvintele au **aceeași formă**?
   - sensurile se leagă între ele → **cuvânt polisemantic**
   - sensurile nu au legătură → **omonime**
2. Formele sunt **aproape la fel**, iar sensurile diferă? → **paronime**
3. Formele sunt **diferite**? Compară sensurile:
   - se pot înlocui unul cu altul în enunț → **sinonime**
   - se opun → **antonime**
   - țin doar de aceeași temă → **câmp lexical**

---

### D. CONFUZII FRECVENTE

1. **Paronime sau omonime?**
   - *familial – familiar* → paronime: diferă printr-un sunet
   - *liliac* (arbust) – *liliac* (animal) → omonime: formă identică
2. **Antonime sau termeni din același câmp lexical?**
   - *cald – rece* → antonime
   - *roșu – albastru* → sunt diferite, dar nu opuse; aparțin câmpului lexical al culorilor
3. **Familie lexicală sau câmp lexical?**
   - *floare, floricică, florar* → familie lexicală: cuvinte formate de la același cuvânt de bază
   - *lalea, trandafir, garoafă* → câmp lexical: toate denumesc flori, dar au rădăcini diferite

---

### E. EXERCIȚIU REZOLVAT

*Stabiliți relația dintre cuvintele fiecărei perechi.*

1. *primejdie – pericol* → **sinonime**: *A scăpat de primejdie. / A scăpat de pericol.*
2. *a urca – a coborî* → **antonime**: două verbe cu sensuri opuse
3. *original – originar* → **paronime**: „inedit, autentic” / „care provine din...”
4. *cer* (în *cer senin*) – *cer* (în *Eu cer ajutor*) → **omonime**: un substantiv și un verb
5. *gura copilului – gura peșterii* → **cuvânt polisemantic**: al doilea sens vine din primul, prin asemănare („deschizătură”)

#### `LES-S3-03` — Sinonime

- **tip:** lecție
- **parent:** `SES-S3`
- **status:** `present`
- **source:** [[LEX-001]]

### Conținut extras și normalizat

- **Definiție:** Sinonimele sunt cuvinte sau grupuri stabile de cuvinte cu **formă diferită** și cu **sens identic ori foarte apropiat**. Ele aparțin **aceleiași părți de vorbire**.

---

### A. DUPĂ GRADUL DE ASEMĂNARE A SENSULUI

1. **Sinonime totale** — au același sens și se pot înlocui unul cu altul. Sunt puține, mai ales termeni de specialitate:
   - *azot = nitrogen*; *sodiu = natriu*;
   - *stomatologie = dentistică*; *lexic = vocabular*.
2. **Sinonime parțiale** — se suprapun numai la unele sensuri sau diferă prin nuanță:
   - *față = chip = obraz = figură*, dar numai *față de masă*;
   - *drum = cale*, dar *cale ferată*;
   - *cald – fierbinte*: al doilea arată o intensitate mai mare.

---

### B. DUPĂ ALCĂTUIRE

1. **Lexicale** (cuvânt – cuvânt): *a aminti = a pomeni*, *zăpadă = nea = omăt*.
2. **Lexico-frazeologice** (cuvânt – locuțiune sau expresie):
   - *a observa = a băga de seamă*;
   - *a fugi = a o lua la sănătoasa*;
   - *a se înfuria = a-și ieși din fire*.
3. **Frazeologice** (locuțiune sau expresie – locuțiune sau expresie):
   - *a-și lua tălpășița = a o lua la sănătoasa*;
   - *cu judecată = cu scaun la cap*.

---

### C. REGISTRUL

Sinonimele pot avea același sens, dar nu se potrivesc în orice situație.

| Registrul | Exemplu |
|---|---|
| neutru | *a muri* |
| oficial | *a deceda* |
| solemn, atenuat | *a se stinge, a trece în neființă* |
| familiar | *a da ortul popii* |

La fel, *porumb* aparține limbii literare, iar *păpușoi* și *cucuruz* sunt regionale.

---

### D. ALEGEREA ÎN CONTEXT

Un cuvânt cu mai multe sensuri are sinonime diferite pentru fiecare sens:
- *țesătură **aspră*** → *zgrunțuroasă*
- *profesor **aspru*** → *sever*
- *iarnă **aspră*** → *geroasă*

**Testul înlocuirii:** pune sinonimul în enunț. Sensul trebuie să rămână același, iar îmbinarea să fie firească.

---

### E. GREȘELI FRECVENTE

1. **Altă parte de vorbire:** pentru *curajos* (adjectiv)
   - Greșit: *curaj* / Corect: *viteaz, îndrăzneț*
2. **Sinonim ales fără context:** pentru *proaspăt* din *o știre proaspătă*
   - Greșit: *fraged* / Corect: *recentă, nouă*
3. **Altă formă gramaticală:** pentru *a zărit*
   - Greșit: *a observa* / Corect: *a observat* (același mod, timp, persoană și număr)
4. **Repetarea aceleiași idei:**
   - Greșit: *Am ajuns la timp și la vreme.* / Corect: *Am ajuns la timp.*

---

### F. EXERCIȚIU REZOLVAT

*Dați sinonime potrivite pentru cuvintele îngroșate: Bătrânul **a grăit** **domol** despre o întâmplare **veche**.*

- **a grăit** → *a vorbit* (verb, perfect compus, persoana a III-a singular)
- **domol** → *liniștit, încet* (adverb: *cum a grăit?*)
- **veche** → *îndepărtată, de demult*; nu *bătrână*, care nu se potrivește cu *întâmplare*

Rezultat: *Bătrânul a vorbit liniștit despre o întâmplare îndepărtată.*

#### `LES-S3-04` — Sinonime neologice în limba română

- **tip:** lecție
- **parent:** `SES-S3`
- **status:** `present`
- **source:** [[LEX-001]]

### Conținut extras și normalizat

- **Definiție:** Sinonimele neologice sunt cuvinte intrate în limbă în epoca modernă, cele mai multe împrumutate din franceză, latină, italiană sau engleză, care au același sens ori un sens apropiat cu un cuvânt mai vechi.

---

### A. PERECHI: TERMEN VECHI – NEOLOGISM

| Termen vechi | Neologism | Neologismul în context |
|---|---|---|
| *amănunt* | **detaliu** | *A explicat fiecare detaliu.* |
| *a îngădui* | **a permite** | *Regulamentul nu permite accesul.* |
| *fățărnicie* | **ipocrizie** | *I-a reproșat ipocrizia.* |
| *singuratic* | **solitar** | *Duce o viață solitară.* |
| *izbândă* | **victorie** | *Echipa a obținut o victorie clară.* |
| *primejdie* | **pericol** | *Alpiniștii erau în pericol.* |
| *zadarnic* | **inutil** | *Efortul a fost inutil.* |
| *prielnic* | **favorabil** | *Am avut vânt favorabil.* |
| *trecător* | **efemer** | *Gloria poate fi efemeră.* |
| *veșnic* | **etern** | *Orașul etern este Roma.* |
| *a înștiința* | **a informa** | *Vă informăm că programul s-a schimbat.* |
| *a se potrivi* | **a corespunde** | *Rezultatul corespunde așteptărilor.* |

---

### B. DIFERENȚA DE REGISTRU

- **Termenul vechi** este adesea mai cald, popular sau poetic: *taina codrului*, *izbânda voinicului*.
- **Neologismul** este, de regulă, neutru și precis. Se potrivește în stilul științific, oficial și publicistic: *secret de serviciu*, *victorie electorală*.

---

### C. DIFERENȚA DE SENS

Cele mai multe perechi sunt sinonime **parțiale**:
- *a bănui – a suspecta*: *Este suspectat de furt*, dar *Bănuiesc că va ploua* (nu *suspectez*).
- *adâncime – profunzime*: *adâncimea lacului este de zece metri*, dar *profunzimea ideilor*.
- *rugăminte – petiție*: petiția este numai o cerere scrisă, adresată unei autorități. Mai apropiat de *rugăminte* este *solicitare*.

---

### D. GREȘELI FRECVENTE

1. **Neologism cu sens greșit:**
   - *fortuit* înseamnă „întâmplător”, nu „forțat”. Corect: *Întâlnirea a fost fortuită; nu o plănuise nimeni.*
   - *salutar* înseamnă „binefăcător, salvator”, nu „care salută”. Corect: *Ploaia a fost salutară pentru culturi.*
2. **Formă greșită:** Greșit: *repercursiune* / Corect: *repercusiune* („urmare, consecință”)
3. **Alăturarea celor două sinonime:** Greșit: *detalii amănunțite* / Corect: *detalii* sau *o prezentare amănunțită*
4. **Registru nepotrivit:** într-o discuție obișnuită, *Am achiziționat o pâine* sună artificial. Firesc: *Am cumpărat o pâine.*

---

### E. EXERCIȚIU REZOLVAT

*Înlocuiți cuvintele îngroșate cu sinonime neologice: I-am adresat directorului o **rugăminte** și am primit **îngăduința** de a folosi sala. **Amănuntele** sunt în anexă.*

- **rugăminte** → *solicitare*
- **îngăduința** → *permisiunea* (se păstrează articolul hotărât)
- **amănuntele** → *detaliile* (se păstrează pluralul articulat)

Rezultat: *I-am adresat directorului o solicitare și am primit permisiunea de a folosi sala. Detaliile sunt în anexă.* Textul a trecut în registrul oficial, potrivit pentru o cerere.

#### `LES-S3-05` — Antonime

- **tip:** lecție
- **parent:** `SES-S3`
- **status:** `present`
- **source:** [[LEX-001]]

### Conținut extras și normalizat

- **Definiție:** Antonimele sunt cuvinte cu **sensuri opuse**, care aparțin **aceleiași părți de vorbire** și se referă la aceeași însușire, stare, acțiune sau relație: *cald – rece* (temperatura), *a urca – a coborî* (direcția).

---

### A. FORMAREA ANTONIMELOR

1. **Cu rădăcini diferite:**
   - substantive: *lumină – întuneric*, *prieten – dușman*, *pace – război*
   - adjective: *bun – rău*, *înalt – scund*, *frumos – urât*
   - verbe: *a veni – a pleca*, *a deschide – a închide*
   - adverbe: *aproape – departe*, *sus – jos*
2. **Cu prefix negativ sau privativ:**
   - *ne-*: *cinstit – necinstit*, *clar – neclar*
   - *in-, im-, i-*: *cert – incert*, *posibil – imposibil*, *legal – ilegal*
   - *des-, dez-*: *a coase – a descoase*, *a lega – a dezlega*, *a arma – a dezarma*
   - *non-*: *conformist – nonconformist*, *violență – nonviolență*
   - *a-*: *normal – anormal*
3. **Cu prefixe opuse:** *a subestima – a supraestima*, *antebelic – postbelic*.

---

### B. ANTONIMIA DEPINDE DE SENS

Un cuvânt cu mai multe sensuri poate avea antonime diferite, după context:

| Cuvântul | În context | Antonimul |
|---|---|---|
| **drept** | *linie dreaptă* | *strâmbă, curbă* |
| | *judecător drept* | *nedrept* |
| | *mâna dreaptă* | *stângă* |
| **tare** | *pâine tare* | *moale* |
| | *cafea tare* | *slabă* |
| | *vorbește tare* (adverb) | *încet* |
| **slab** | *om slab* | *gras* |
| | *elev slab* | *bun* |
| | *lumină slabă* | *puternică* |

**Antonime parțiale** sunt cele care se opun numai prin unele dintre sensuri: *dulce – amar* pentru gust (*migdale dulci – migdale amare*), dar *apă dulce – apă sărată*.

---

### C. OPOZIȚII CU SAU FĂRĂ TREPTE

- **Cu trepte intermediare:** *cald – (călduț) – rece*. *Nu e cald* nu înseamnă neapărat *e rece*.
- **Fără trepte:** *viu – mort*, *prezent – absent*. Dacă un elev nu este prezent, este absent.

---

### D. GREȘELI FRECVENTE

1. **Altă parte de vorbire:** pentru *a se bucura*
   - Greșit: *tristețe* / Corect: *a se întrista*
2. **Negația în locul antonimului:** pentru *înalt*
   - Greșit: *nu e înalt* / Corect: *scund*
3. **Cuvinte diferite, dar nu opuse:** *mic – mediu* nu sunt antonime; corect: *mic – mare*.
4. **Prefix negativ fără antonimie.** Nu orice cuvânt cu *ne-* sau *non-* este opusul cuvântului de bază:
   - *nebun* nu este antonimul lui *bun*
   - *netot* înseamnă „prost”, nu contrarul lui *tot*
   - *nonsens* înseamnă „absurditate”, deci nu se opune sensurilor obișnuite ale lui *sens*: *sensul unui cuvânt*, *sens giratoriu*

---

### E. EXERCIȚIU REZOLVAT

*Dați antonime potrivite pentru cuvintele îngroșate: Drumul **vechi** **urcă** **ușor** spre sat.*

- **vechi** → *nou*; nu *tânăr*, care se opune lui *bătrân*
- **urcă** → *coboară* (verb, prezent, persoana a III-a singular)
- **ușor** → *abrupt, brusc*: aici *ușor* înseamnă „lin, treptat”, deci antonimul nu este *greu*

Concluzie: stabilește întâi sensul din enunț, apoi caută antonimul.

#### `LES-S3-06` — Omonime

- **tip:** lecție
- **parent:** `SES-S3`
- **status:** `present`
- **source:** [[LEX-001]]

### Conținut extras și normalizat

- **Definiție:** Omonimele sunt cuvinte cu **formă identică** (se scriu și se pronunță la fel), dar cu **sensuri complet diferite**, fără legătură între ele. De regulă, au și origini diferite.

---

### A. OMONIME LEXICALE

Sunt **aceeași parte de vorbire**.

1. **Totale** — toate formele sunt identice, și la singular, și la plural:
   - *liliac* (arbust) – *liliac* (animal); plural: *lilieci*
   - *lac* (apă) – *lac* (soluție pentru lemn); plural: *lacuri*
   - *bancă* (scaun) – *bancă* (instituție); plural: *bănci*
   - *pană* (de pasăre) – *pană* (defecțiune); plural: *pene*
2. **Parțiale** — coincid numai unele forme, de obicei cele de singular:

| Singular | Plural și sens |
|---|---|
| *masă* | *mese* (mobile) / *mase* (mulțimi) |
| *bandă* | *benzi* (fâșii) / *bande* (grupuri de răufăcători) |
| *car* | *care* (vehicule) / *cari* (insecte) |
| *elan* | *elani* (animale) / *elanuri* (avânturi) |
| *colț* | *colți* (dinți) / *colțuri* (unghiuri) |
| *cot* | *coate* (ale brațului) / *coturi* (ale râului) / *coți* (unitate de măsură) |

*Colț* și *cot* au la bază câte un singur cuvânt vechi, dar sensurile s-au îndepărtat, iar pluralele diferite le separă astăzi.

---

### B. OMONIME GRAMATICALE

1. **Lexico-gramaticale** — sunt **părți de vorbire diferite**:
   - *cer* (substantiv) – *cer* (verb: *eu cer*)
   - *mare* (substantiv) – *mare* (adjectiv)
   - *vie* (substantiv) – *vie* (adjectiv: *plantă vie*)
   - *sare* (substantiv) – *sare* (verb: *el sare*)
2. **Morfologice** — sunt forme identice ale **aceluiași cuvânt**:
   - *(eu) citesc – (ei) citesc*
   - *(niște) case – (unei) case*

---

### C. OMOFONE ȘI OMOGRAFE

- **Omofone:** se pronunță la fel, dar se scriu diferit: *neam – ne-am*, *cei – ce-i*, *sau – s-au*.
- **Omografe:** se scriu la fel, dar se pronunță diferit, de obicei prin accent: *véselă* (bucuroasă) – *vesélă* (farfurii, pahare), *cópii* (reproduceri) – *copíi* (persoane).

---

### D. OMONIMIE SAU POLISEMIE?

Caută o legătură între sensuri.
- *masă* (mobilă) – *masă* (mâncare) → **polisemie**: mâncarea se servește pe masă
- *masă* (mobilă) – *masă* (mulțime) → **omonimie**: nicio legătură; și pluralul diferă

Granița nu este mereu evidentă. Dicționarul te ajută: omonimele au, de regulă, articole separate, iar sensurile unui cuvânt polisemantic stau în același articol.

---

### E. GREȘELI FRECVENTE

Pluralul greșit schimbă sensul:
- Greșit: *benzi de hoți* / Corect: *bande de hoți*
- Greșit: *colții camerei* / Corect: *colțurile camerei*

---

### F. EXERCIȚIU REZOLVAT

*Explicați valorile cuvântului „nouă”: **Nouă** ne place casa **nouă**, cu **nouă** ferestre.*

- primul **nouă** → pronume personal, persoana I plural, dativ (*cui place?*)
- al doilea **nouă** → adjectiv, feminin singular, de la *nou* (*ce fel de casă?*)
- al treilea **nouă** → numeral cardinal (*câte ferestre?*)

Sunt trei părți de vorbire diferite cu aceeași formă: **omonime lexico-gramaticale**.

#### `LES-S3-07` — Cuvinte monosemantice și polisemantice

- **tip:** lecție
- **parent:** `SES-S3`
- **status:** `present`
- **source:** [[LEX-001]]

### Conținut extras și normalizat

- **Definiție:** După numărul de sensuri, cuvintele sunt **monosemantice** (au un singur sens) sau **polisemantice** (au două ori mai multe sensuri, legate între ele).

---

### A. CUVINTE MONOSEMANTICE

Sunt mai ales termeni tehnici și științifici, care trebuie să fie exacți: *clorofilă*, *hipotenuză*, *stetoscop*, *azot*, *paralelogram*, *carburator*.

---

### B. CUVINTE POLISEMANTICE

Sunt foarte numeroase, mai ales printre cuvintele vechi și des folosite. Sensurile pornesc de la un **sens de bază**.

1. **masă**
   - sens de bază: mobilă — *A pus caietul pe masă.*
   - sens secundar: mâncare — *Masa este gata.*
   - sens secundar: ospăț — *Au dat o masă mare.*
2. **ochi**
   - sens de bază: organul vederii — *Are ochi verzi.*
   - sensuri secundare: *ochi de geam*, *ochi de apă*, *ochi de aragaz*
3. **gură**
   - sens de bază: cavitatea din partea de jos a feței — *A deschis gura.*
   - sensuri secundare: *gura sacului*, *gura peșterii*, *gură de metrou*

**Atenție la plural!** Un cuvânt polisemantic poate avea plurale diferite: *ochi* pentru organul vederii, dar *ochiuri* pentru cele de geam, de apă, de aragaz și pentru ouăle prăjite.

---

### C. CUM APAR SENSURILE NOI

1. **Prin asemănare** (metaforă): *piciorul omului* → *piciorul mesei*, fiindcă și el susține.
2. **Prin legătură logică** (metonimie): *masă* (mobila) → *masă* (mâncarea de pe ea); *A băut un **pahar*** = conținutul paharului.

---

### D. POLISEMIE SAU OMONIMIE?

| | Polisemie | Omonimie |
|---|---|---|
| Câte cuvinte sunt? | unul singur | două sau mai multe |
| Sensurile | au legătură între ele | nu au legătură |
| În dicționar, de regulă | un singur articol | articole separate |
| Exemplu | *gura copilului – gura peșterii* | *liliac* (arbust) – *liliac* (animal) |

**Testul:** poți explica al doilea sens pornind de la primul? Dacă da, este polisemie. Dacă nu, este omonimie.

---

### E. GREȘELI FRECVENTE

1. **Confuzia dintre sensuri și forme:** *masă, mese, mesei* sunt forme ale cuvântului, nu sensuri diferite.
2. **Sensul stabilit fără context:** *foaie* poate fi de hârtie sau de plăcintă. Numai enunțul arată care: *Am scris pe o **foaie** albă.*

---

### F. EXERCIȚIU REZOLVAT

*Arătați dacă „limbă” este cuvânt polisemantic în enunțurile de mai jos.*

1. *Și-a mușcat **limba**.* → sensul de bază: organ din cavitatea bucală
2. ***Limba** română este o limbă romanică.* → mijloc de comunicare; legătura: organul participă la vorbire
3. *S-a rupt **limba** ceasului.* → piesă lunguiață; legătura: asemănarea de formă

Sensurile 2 și 3 se explică prin sensul 1, deci **limbă** este un singur cuvânt, **polisemantic**.

#### `LES-S3-08` — Paronimele. Confuzii paronimice

- **tip:** lecție
- **parent:** `SES-S3`
- **status:** `present`
- **source:** [[LEX-001]]

### Conținut extras și normalizat

- **Definiție:** Paronimele sunt cuvinte cu **formă foarte asemănătoare**, care diferă de obicei prin unul sau două sunete, dar au **sensuri diferite**.
- **Atracția paronimică** este greșeala prin care un cuvânt, de regulă mai puțin cunoscut, este înlocuit cu paronimul lui.

---

### A. PERECHI FRECVENTE

| Paronime | Sensuri |
|---|---|
| *eminent – iminent* | remarcabil – gata să se producă, de neevitat |
| *familial – familiar* | de familie – cunoscut, obișnuit; simplu, prietenos |
| *original – originar* | inedit, autentic – care provine din...; inițial |
| *temporal – temporar* | referitor la timp – de scurtă durată, provizoriu |
| *literal – literar* | cuvânt cu cuvânt – referitor la literatură |
| *solidar – solitar* | unit cu alții – singuratic, izolat |
| *petrolier – petrolifer* | referitor la petrol – care conține petrol |
| *virtuos – virtuoz* | cu multe virtuți – artist cu tehnică desăvârșită |
| *complement – compliment* | parte de propoziție – laudă |
| *alineat – aliniat* | rând nou, retras, într-un text – așezat în linie |
| *speță – speze* | caz judecat; specie – cheltuieli |
| *conjunctură – conjectură* | împrejurări – presupunere |
| *numeral – numerar* | parte de vorbire – bani lichizi |
| *a emigra – a imigra* | a pleca din țara sa – a se stabili într-o țară străină |
| *a evoca – a invoca* | a aduce în minte trecutul – a chema în ajutor; a aduce ca argument |
| *a enerva – a inerva* | a irita – a stimula un organ (despre nervi) |
| *a apropia – a apropria* | a pune mai aproape – a-și însuși |

---

### B. GREȘELI FRECVENTE

- Greșit: *Pericolul este eminent.* / Corect: *Pericolul este **iminent**.*
- Greșit: *El este original din Cluj.* / Corect: *El este **originar** din Cluj.*
- Greșit: *Are un loc de muncă temporal.* / Corect: *Are un loc de muncă **temporar**.*
- Greșit: *Mi-a făcut un complement.* / Corect: *Mi-a făcut un **compliment**.*
- Greșit: *Începe un nou aliniat.* / Corect: *Începe un nou **alineat**.*
- Greșit: *platformă petroliferă* / Corect: *platformă **petrolieră***, dar *zonă **petroliferă***

Ambele forme pot fi corecte, cu sensuri diferite: *atmosferă **familială*** (din familie), *atmosferă **familiară*** (cunoscută, prietenoasă).

---

### C. CUM EVIȚI CONFUZIA

1. **Înlocuiește cu un sinonim:** *măsură provizorie* → *măsură **temporară***.
2. **Leagă-l de familia lui:** *familial* – *familie*; *solidar* – *solidaritate*; *solitar* – *solitudine*.
3. **Reține un reper:** ***e**migrant* = **e**xit, iese din țară; ***i**migrant* = **i**ntră într-o țară.

**Paronime sau omonime?** Omonimele au formă identică (*lac – lac*). Paronimele au forme apropiate, dar diferite (*numeral – numerar*).

---

### D. EXERCIȚIU REZOLVAT

*Alegeți forma corectă: Bunicul **a evocat / a invocat** anii de școală, iar avocatul **a evocat / a invocat** un articol de lege.*

- **a evocat** anii de școală → a adus în minte fapte trecute
- **a invocat** un articol de lege → l-a folosit ca argument

Verificare: *și-a amintit de anii de școală*, *s-a sprijinit pe un articol de lege*. Sensurile se potrivesc.

#### `LES-S3-09` — Pleonasmul

- **tip:** lecție
- **parent:** `SES-S3`
- **status:** `present`
- **source:** [[LEX-001]]

### Conținut extras și normalizat

- **Definiție:** Pleonasmul este o greșeală de exprimare care constă în alăturarea unor cuvinte sau construcții ce repetă inutil aceeași idee.
- **Exemplu:** în *a coborî jos*, verbul *a coborî* înseamnă deja „a merge în jos”. Cuvântul *jos* nu adaugă nimic, deci este de prisos.

---

### A. TESTUL PLEONASMULUI

1. **Află sensul exact** al fiecărui cuvânt, la nevoie din dicționar.
2. **Elimină** cuvântul bănuit că este de prisos.
3. **Compară:** dacă înțelesul rămâne același, construcția este pleonastică. Dacă se pierde o informație, nu este pleonasm.

---

### B. PLEONASME FRECVENTE

| Greșit | De ce | Corect |
| --- | --- | --- |
| *a urca sus*, *a coborî jos* | verbul arată deja direcția | *a urca*, *a coborî* |
| *a ieși afară* | a ieși = a merge afară | *a ieși* |
| *a avansa înainte* | a avansa = a merge înainte | *a avansa* |
| *a repeta din nou* | a repeta = a spune sau a face din nou | *a repeta* |
| *a conviețui împreună* | a conviețui = a trăi împreună | *a conviețui* |
| *a prefera mai bine* | a prefera = a considera mai bun | *a prefera* |
| *protagonist principal* | protagonistul are rolul principal | *protagonist* |
| *hemoragie de sânge* | hemoragie = scurgere de sânge | *hemoragie* |
| *scurtă alocuțiune* | alocuțiune = cuvântare scurtă | *alocuțiune* |
| *dureri nevralgice* | nevralgie = durere pe traiectul unui nerv | *nevralgii* |
| *mujdei de usturoi* | mujdeiul se face din usturoi | *mujdei* |
| *monopol exclusiv* | monopol = drept exclusiv | *monopol* |
| *babă bătrână* | babă = femeie bătrână | *babă* |

**Pleonasme gramaticale** (se repetă cuvinte cu același rol):
- două conjuncții adversative: Greșit: *dar însă* / Corect: *dar* sau *însă*;
- două cuvinte de aproximare: Greșit: *în jur de vreo zece*, *circa aproximativ douăzeci* / Corect: *în jur de zece*, *vreo zece*, *circa douăzeci*.

---

### C. PLEONASM SAU REPETIȚIE INTENȚIONATĂ?

- **Pleonasmul** apare din neatenție sau pentru că vorbitorul nu cunoaște sensul unui cuvânt.
- **Repetiția expresivă** este voită și întărește ideea: *Am văzut cu ochii mei.* / *Am auzit cu urechile mele.* / *Mergea departe, departe.*

---

### D. CONSTRUCȚII CARE NU SUNT PLEONASME

1. **Determinantul aduce o informație nouă:**
   - *A repetat de trei ori.* (arată numărul)
   - *hemoragie internă* (arată felul)
   - *A urcat la etaj.* (arată locul)
2. **Complementul are aceeași idee ca verbul, dar este însoțit de o precizare:** *A trăit o viață liniștită.* (*liniștită* aduce informația nouă)
3. **Dublarea complementului cerută de gramatică:** ***O** ajut **pe mama**.* / ***Le**-am dat **copiilor** cărți.*

---

### E. EXERCIȚIU REZOLVAT

*Corectează enunțul: Protagonistul principal a ieșit afară și a repetat din nou replica de două ori.*

- **protagonistul principal** — pleonasm: protagonistul este personajul principal. Se elimină *principal*.
- **a ieșit afară** — pleonasm: verbul arată direcția. Se elimină *afară*.
- **a repetat din nou** — pleonasm: verbul arată reluarea. Se elimină *din nou*.
- **de două ori** — nu este pleonasm: arată numărul repetărilor.
- **Corect:** *Protagonistul a ieșit și a repetat replica de două ori.*

#### `LES-S3-10` — Câmpul lexical

- **tip:** lecție
- **parent:** `SES-S3`
- **status:** `present`
- **source:** [[LEX-001]]

### Conținut extras și normalizat

- **Definiție:** Câmpul lexical este un grup de cuvinte înrudite ca sens, care denumesc elemente din același domeniu al realității.
- **Exemplu:** *mamă, tată, frate, soră, unchi, mătușă, cumnat* formează câmpul lexical al rudeniei. Sensul lor comun este „persoană din familie”.

---

### A. CUM RECUNOȘTI UN CÂMP LEXICAL

1. **Sens comun:** toate cuvintele au o trăsătură de înțeles pe care o poți numi: „culoare”, „rudă”, „fenomen al vremii”.
2. **Aceeași parte de vorbire**, de regulă: numai substantive, numai adjective sau numai verbe.
3. **Forma nu contează:** cuvintele pot avea rădăcini complet diferite.

---

### B. EXEMPLE

- **Școala** (substantive): *elev, profesor, clasă, catalog, manual, tablă, recreație, temă, notă, examen*.
- **Vremea** (substantive): *ploaie, ninsoare, viscol, vânt, ger, arșiță, ceață, furtună*.
- **Culorile** (adjective): *roșu, albastru, galben, verde, purpuriu, azuriu, plumburiu*.
- **Mișcarea** (verbe): *a merge, a alerga, a păși, a fugi, a sări, a înainta*.
- **Sentimentele** (substantive): *bucurie, tristețe, teamă, furie, mirare, dor*.

---

### C. CE AU ÎN COMUN ȘI PRIN CE SE DEOSEBESC

Cuvintele din același câmp au o trăsătură comună, dar se deosebesc prin altele. Exemplu: mobilă pe care se stă.

| Cuvânt | Pentru câte persoane | Spătar | Brațe |
| --- | --- | --- | --- |
| *taburet* | una | nu | nu |
| *fotoliu* | una | da | da |
| *canapea* | mai multe | da | de regulă |

---

### D. CONFUZII FRECVENTE

1. **Câmp lexical sau familie lexicală?** Testul: caută **rădăcina**.
   - *floare, floricică, florar, florărie, a înflori* → familie lexicală (aceeași rădăcină; pot fi părți de vorbire diferite)
   - *lalea, trandafir, crin, garoafă, ghiocel* → câmp lexical al florilor (sens comun, rădăcini diferite)
2. **Câmp lexical sau sinonime?** Testul: **înlocuiește** un cuvânt cu altul.
   - *zăpadă* și *omăt* → sinonime: denumesc același lucru
   - *zăpadă* și *ploaie* → nu sunt sinonime, dar fac parte din același câmp
   - Sinonimele pot intra împreună într-un câmp: *drum, cale, șosea, potecă, stradă*.
3. **Un cuvânt cu mai multe sensuri** poate intra în mai multe câmpuri lexicale. *Rădăcină* stă alături de:
   - *tulpină, frunză, floare* (părțile plantei);
   - *putere, fracție, ecuație* (matematică).

---

### E. EXERCIȚIU REZOLVAT

*Găsește intrusul și numește câmpul lexical: stejar, fag, brad, pădurar, tei, salcie.*

- **Sensul comun:** *stejar, fag, brad, tei, salcie* denumesc specii de arbori.
- **Intrusul:** *pădurar* denumește o persoană, omul care păzește pădurea.
- **Răspuns:** câmpul lexical al arborilor. *Pădurar* face parte din familia lexicală a cuvântului *pădure* și din câmpul lexical al meseriilor.

#### `LES-S3-11` — Îmbinări libere de cuvinte. Locuțiuni

- **tip:** lecție
- **parent:** `SES-S3`
- **status:** `present`
- **source:** [[LEX-001]], [[LEX-002]]

### Conținut extras și normalizat

- **Definiție:** Îmbinarea liberă este o grupare de cuvinte făcută pe moment, în care fiecare cuvânt își păstrează sensul. Locuțiunea este un grup stabil de cuvinte, cu sens unitar, care se comportă ca o singură parte de vorbire.
- **Exemplu:** *Ține **cartea** în mână.* (îmbinare liberă) / ***Ține minte** numărul.* (locuțiune: *reține*)

---

### A. TESTE DE DEOSEBIRE

1. **Înlocuirea:** locuțiunea are, de regulă, un echivalent dintr-un singur cuvânt: *a băga de seamă* = *a observa*.
2. **Schimbarea unui termen:** în îmbinarea liberă poți pune alt cuvânt: *ține cartea / caietul / mingea*. În locuțiune nu poți: *ține minte*, dar nu „ține creier”.
3. **Adăugarea unui determinant:** *ține cartea **nouă***, dar *minte*, din *ține minte*, nu primește, de regulă, un atribut.
4. **Ordinea:** cele mai multe locuțiuni au ordine fixă: *din când în când*, *fără doar și poate*.

Locuțiunile verbale permit totuși mici intercalări: *Ține **bine** minte.* / *Și-a adus **imediat** aminte.*

---

### B. TIPURI DE LOCUȚIUNI

Tipul este dat de partea de vorbire cu care este echivalentă locuțiunea.

| Tip | Exemple |
| --- | --- |
| verbală | *a-și aduce aminte* (= a-și aminti), *a băga de seamă* (= a observa), *a-și bate joc* (= a batjocori) |
| substantivală | *ținere de minte* (= memorie), *părere de rău* (= regret), *băgare de seamă* (= atenție) |
| adjectivală | *de treabă* (= cumsecade), *cu scaun la cap* (= chibzuit), *cu dare de mână* (= bogat) |
| adverbială | *din când în când* (= uneori), *pe neașteptate* (= brusc), *fără doar și poate* (= sigur) |
| prepozițională | *în fața*, *în spatele*, *în ciuda*, *din cauza*, *față de* |
| conjuncțională | *pentru că*, *în timp ce*, *cu toate că*, *măcar că* |
| pronominală, interjecțională | *Excelența Sa*; *vai de mine!* |

- Locuțiunea se analizează **ca un întreg**. În *Și-a bătut joc de noi*, *joc* nu este complement direct: predicatul este *și-a bătut joc*.
- Unele locuțiuni adverbiale pot fi predicat când sunt urmate de *că*: *Fără doar și poate / că va reuși./* Locuțiunea adverbială *într-adevăr* nu este predicativă: *Într-adevăr, a reușit.*

---

### C. LOCUȚIUNI ȘI EXPRESII

- **Expresia** este tot un grup stabil, dar are un sens figurat, plastic: *a bate apa în piuă* (a vorbi mult și fără rost), *a-și lua inima în dinți* (a prinde curaj), *a da ortul popii* (a muri).
- Granița dintre ele nu este mereu strictă.

---

### D. CONFUZII FRECVENTE

1. *Este un om **de treabă**.* → locuțiune adjectivală (= cumsecade) / *S-a apucat **de treabă**.* → îmbinare liberă (*treabă* = muncă)
2. ***În fața** casei e un nuc.* → locuțiune prepozițională (= înaintea) / ***Pe fața** ta sunt lacrimi.* → prepoziție + substantiv (*fața* = chipul)
3. *Stă **în spate**.* → locuțiune adverbială / *Stă **în spatele** casei.* → locuțiune prepozițională (cere genitivul)
4. *în momentul când*, *în locul unde* → nu sunt locuțiuni: *momentul* și *locul* își păstrează sensul și sunt determinate de o propoziție.

---

### E. EXERCIȚIU REZOLVAT

*Din când în când, omul acela de treabă își aducea aminte de casa bunicilor.*

- **din când în când** — locuțiune adverbială de timp (= uneori)
- **de treabă** — locuțiune adjectivală (= cumsecade), determină *omul*
- **își aducea aminte** — locuțiune verbală (= își amintea), predicat verbal
- **casa bunicilor** — îmbinare liberă: se poate spune și *casa vecinilor*, *grădina bunicilor*

### `SES-S4` — S4 — Mijloace de îmbogățire a vocabularului

- **tip:** sesiune
- **parent:** `[[CUR-02]]`
- **lessons:** [[LES-S4-01]], [[LES-S4-02]], [[LES-S4-03]]
- **notes:**
  - Materialele/testele despre scrierea și pronunțarea cuvintelor de origine străină sunt suplimentare și nu intră în numărul lecțiilor propriu-zise.

#### `LES-S4-01` — Mijloace INTERNE de îmbogățire a vocabularului: Derivare, Compunere, Conversiune

- **tip:** lecție
- **parent:** `SES-S4`
- **status:** `present`
- **source:** [[LEX-002]]

### Conținut extras și normalizat

- **Definiție:** Mijloacele interne de îmbogățire a vocabularului sunt procedeele prin care limba formează cuvinte noi din cuvinte pe care le are deja: **derivarea**, **compunerea** și **conversiunea**.

---

### A. DERIVAREA

Se formează un cuvânt nou cu ajutorul **sufixelor** (după rădăcină) și al **prefixelor** (înaintea ei).
- **Rădăcina** este partea comună tuturor cuvintelor din aceeași familie: *verz-ui*, *verd-eață*, *în-verz-i*.
- **Cuvântul de bază** este cuvântul de la care se formează direct altul: *pădure* → *pădurar*.

1. **Cu sufixe:** *scriitor*, *băiețel*, *tineresc*, *prietenește*.
2. **Cu prefixe:** *neom*, *a reciti*, *străvechi*, *a desface*, *arhiplin*.
3. **Parasintetică** (prefix și sufix adăugate simultan): *frunză* → *a înfrunzi*; *bătrân* → *a îmbătrâni*; *pădure* → *a împăduri*.
4. **Regresivă** (cuvântul se scurtează): *a blestema* → *blestem*; *a câștiga* → *câștig*; *a păzi* → *pază*; *mandarină* → *mandarin*.

---

### B. COMPUNEREA

Se unesc două sau mai multe cuvinte, care formează unul nou.
1. **Prin contopire (sudare):** *bunăvoință*, *untdelemn*, *altceva*, *doisprezece*.
2. **Prin alăturare:** cu cratimă (*câine-lup*, *floarea-soarelui*, *prim-ministru*) sau fără (*Baia Mare*).
3. **Prin abreviere:** *CFR*, *ONU*, *TAROM*.
4. **Cu elemente savante** (*tele-*, *bio-*, *-logie*): *biologie*, *televiziune*. Multe asemenea cuvinte au fost preluate gata formate din alte limbi.

---

### C. CONVERSIUNEA

Cuvântul trece la altă parte de vorbire, fără prefixe sau sufixe.
1. **Devine substantiv:** ***Frumosul** ne încântă.* / ***Rănitul** a fost salvat.* / ***Binele** făcut nu se uită.*
2. **Devine adjectiv:** *carte **citită***, *mână **tremurândă***, *haine **gata***.
3. **Devine adverb:** *Vorbește **frumos**.* / ***Dimineața** aleargă în parc.* / *frumoasă **foc***.

---

### D. PAȘII ANALIZEI

1. Găsește cuvântul din care provine **direct** cuvântul analizat.
2. Compară-le: ce s-a adăugat sau ce s-a pierdut?
3. Numește procedeul:
   - s-a adăugat un sufix sau un prefix → derivare; s-a pierdut finalul → derivare regresivă;
   - s-au unit două cuvinte → compunere;
   - forma a rămas, dar s-a schimbat partea de vorbire → conversiune.

---

### E. CONFUZII FRECVENTE

1. **Prefix adevărat sau fals?** Înlătură prefixul presupus: trebuie să rămână un cuvânt românesc cu sens apropiat.
   - *a reciti* → *a citi* (derivat) / *a repeta* → „a peta” nu există (împrumut)
   - *a se răzgândi* → *a gândi* (derivat) / *război* → *boi* nu are legătură de sens (nu este derivat)
2. **Sufix adevărat sau fals?** *băiețel* vine de la *băiat*. *Inel* și *purcel* sunt moștenite din latină, nu formate în română.
3. **Sufix sau desinență?** Sufixul formează un cuvânt nou: *pădure* → *pădurice*. Desinența schimbă doar forma aceluiași cuvânt: *pădure* → *păduri*.
4. **Parasintetic sau derivat în etape?** *A împăduri* este parasintetic: nu există „a păduri”. *Nedreptate* s-a format în etape: *drept* → *dreptate* → *nedreptate*.

---

### F. EXERCIȚIU REZOLVAT

*Cum s-a format cuvântul „reîmpădurire”?*

- **pădure** — cuvântul de bază
- **a împăduri** — derivat parasintetic: *îm-* + *pădur-* + *-i*
- **a reîmpăduri** — derivat cu prefixul *re-* („din nou”)
- **reîmpădurire** — derivat cu sufixul *-re*; substantiv care denumește acțiunea

#### `LES-S4-02` — Mijloace EXTERNE de îmbogățire a vocabularului: Împrumuturi Lexicale

- **tip:** lecție
- **parent:** `SES-S4`
- **status:** `present`
- **source:** [[LEX-001]], [[LEX-002]]

### Conținut extras și normalizat

- **Definiție:** Mijloacele externe de îmbogățire a vocabularului sunt **împrumuturile lexicale** (cuvinte preluate din alte limbi) și **calcurile lingvistice** (cuvinte și sensuri create în română după un model străin).

---

### A. ÎMPRUMUTURI VECHI

Au intrat în limbă mai ales pe cale orală, prin contactul dintre vorbitori. Astăzi nu mai par străine.

| Origine | Exemple |
| --- | --- |
| slavă | *duh*, *slugă*, *dragoste*, *ceas*, *izvor*, *prieten*, *plug* |
| maghiară | *gând*, *chip*, *oraș*, *gazdă*, *marfă*, *neam*, *hotar* |
| turcă | *ciorbă*, *dușman*, *ciorap*, *tavan*, *ghiozdan*, *musafir* |
| greacă | *folos*, *patimă*, *a pedepsi*, *ieftin*, *proaspăt*, *buzunar* |

---

### B. ÎMPRUMUTURI NOI (NEOLOGISME)

Au intrat în limbă mai ales din secolul al XIX-lea încoace, de regulă prin scris, școală, știință și presă.
- **Din franceză:** *creion*, *condiție*, *bulevard*, *parfum*, *restaurant*, *fotoliu*.
- **Din franceză și latina cultă:** *literatură*, *spectacol*, *fraternitate*.
- **Din germană:** *șurub*, *maistru*, *halbă*, *cartof*, *chelner*.
- **Din engleză:** *management*, *marketing*, *site*, *computer*, *trend*.

Unele s-au adaptat la scrierea românească: *lider*, *meci*, *fotbal*. Altele își păstrează forma străină: *site*, *show*, *weekend*.

---

### C. DUBLETE ETIMOLOGICE

Uneori, același cuvânt latinesc a ajuns în română pe două căi: o dată **moștenit** din latina populară, a doua oară **împrumutat** ca neologism. De regulă, cele două forme au sensuri diferite.

| Moștenit | Neologism | Cuvântul latinesc |
| --- | --- | --- |
| *des* | *dens* | *densus* |
| *drept* | *direct* | *directus* |
| *bătrân* | *veteran* | *veteranus* |
| *rece* | *recent* | *recens* |

---

### D. CALCUL LINGVISTIC

Se copiază modelul străin, dar cu material românesc.
1. **Calc de structură** (se traduc părțile cuvântului): *bunăstare* (după germ. *Wohlstand*), *a întreprinde* (după fr. *entreprendre*), *zgârie-nori* (după fr. *gratte-ciel*).
2. **Calc semantic** (un cuvânt existent primește un sens nou): *cerc*, cu sensul „grup de oameni cu preocupări comune” (după fr. *cercle*).
3. **Calc frazeologic** (se traduce o expresie): *a face act de prezență* (după fr. *faire acte de présence*).

---

### E. CONFUZII FRECVENTE

1. **Moștenit sau împrumutat?** *Apă*, *casă*, *frunte*, *soacră* sunt moștenite din latină. Nu sunt împrumuturi: au existat în limbă de la formarea ei.
2. **Împrumut sau calc?** La împrumut se preia forma străină: *weekend*. La calc, cuvintele sunt românești: *zgârie-nori*.
3. **Împrumut sau derivat?** *Floricică* s-a format în română, de la *floare*. *Inflorescență* a fost împrumutat din franceză.
4. **Necesar sau de prisos?** *Software* numește o realitate nouă. *Meeting* poate fi înlocuit cu *ședință* sau *întâlnire*.

---

### F. EXERCIȚIU REZOLVAT

*Precizează cum au ajuns în limbă cuvintele: oraș, frunte, bulevard, bunăstare, computer.*

- **oraș** — împrumut vechi, din maghiară
- **frunte** — moștenit din latină, deci nu este împrumut
- **bulevard** — neologism, din franceză
- **bunăstare** — calc de structură, după un model german
- **computer** — neologism, din engleză

#### `LES-S4-03` — Familia Lexicală

- **tip:** lecție
- **parent:** `SES-S4`
- **status:** `present`
- **source:** [[LEX-002]]

### Conținut extras și normalizat

- **Definiție:** Familia lexicală (familia de cuvinte) cuprinde toate cuvintele formate de la aceeași rădăcină prin derivare, compunere și conversiune.
- **Rădăcina** este partea comună, care poartă sensul de bază: ***verd**e*, ***verd**eață*, ***verz**ui*, *a în**verz**i*.

---

### A. CONDIȚIILE UNEI FAMILII LEXICALE

1. **Aceeași rădăcină**, chiar dacă unele sunete ale ei se schimbă.
2. **Legătură de sens** cu cuvântul de bază.
3. **Părțile de vorbire pot fi diferite:** *verde* (adjectiv), *verdeață* (substantiv), *a înverzi* (verb).

---

### B. EXEMPLU: FAMILIA CUVÂNTULUI *BUN*

| Procedeu | Cuvinte |
| --- | --- |
| cu sufixe | *bunic*, *bunicuță*, *bunătate* (moștenit din latină, dar simțit în română ca *bun* + *-ătate*) |
| cu prefixe | *străbun*, *străbunic* |
| parasintetic | *a îmbuna* (de la *bun*), *a îmbunătăți* (de la *bunătate*) |
| compunere | *bunăvoință*, *bunăstare*, *bun-simț* |
| conversiune | *un bun* (substantiv: lucru de valoare) |

Familia crește în etape: *bunătate* → *a îmbunătăți* → *îmbunătățire*.

---

### C. SCHIMBĂRI DE SUNETE ÎN RĂDĂCINĂ

Alternanțele fonetice nu scot cuvântul din familie:
- *o / oa*: *floare* – *floricică*, *florar*
- *d / z*: *verde* – *verzui*, *a înverzi*
- *a / ă* și *t / ț*: *frate* – *frățesc*, *a înfrăți*
- *ia / ie* și *t / ț*: *băiat* – *băiețel*
- *â / ă*: *mână* – *mănușă*

---

### D. CE NU INTRĂ ÎN FAMILIA LEXICALĂ

1. **Formele aceluiași cuvânt:** *flori*, *florile*, *florilor* sunt forme ale lui *floare*, nu cuvinte noi.
2. **Cuvintele care doar seamănă:** *omidă* și *omletă* nu au legătură cu *om*. Din familia lui *om* fac parte *omenesc*, *omenie*, *neom*.
3. **Sinonimele:** *codru* are sens apropiat de *pădure*, dar altă rădăcină.
4. **Împrumuturile cu origine înrudită:** *inflorescență* și *fraternitate* nu s-au format în română de la *floare* și *frate*, ci au fost împrumutate gata formate.

---

### E. FAMILIE LEXICALĂ SAU CÂMP LEXICAL?

- **Familia lexicală** are aceeași rădăcină: *pădure, pădurar, pădurice, păduros, a împăduri*.
- **Câmpul lexical** are un sens comun, dar rădăcini diferite: *pădure, crâng, codru, dumbravă*.
- **Testul:** scrie cuvintele unul sub altul și subliniază partea comună. Dacă o găsești și sensul se leagă, ai o familie lexicală.

---

### F. EXERCIȚIU REZOLVAT

*Alege cuvintele din familia lexicală a lui „frate”: frățior, soră, frăție, fraților, a înfrăți, fraternitate, frățește, înfrățire.*

- **Fac parte:**
  - *frățior*, *frăție*, *frățește* — derivate cu sufixe;
  - *a înfrăți* — derivat parasintetic: *în-* + *frăț-* + *-i*;
  - *înfrățire* — derivat de la *a înfrăți*, cu sufixul *-re*.
- **Nu fac parte:**
  - *soră* — altă rădăcină; este în același câmp lexical, al rudeniei;
  - *fraților* — formă a cuvântului *frate* (plural, genitiv-dativ sau vocativ);
  - *fraternitate* — împrumut, nu cuvânt format în română.

## `CUR-03` — 3. MORFOLOGIE — PĂRȚI DE VORBIRE FLEXIBILE

- **tip:** unitate de programă
- **parent:** `GRA-ROOT`
- **children:** [[SES-S5]], [[SES-S6]], [[SES-S7]], [[SES-S8]], [[SES-S9-ART]], [[SES-S9-ADJ]], [[SES-S10]], [[SES-S11]], [[SES-S12]]

### `SES-S5` — S5 — Verbul, partea I

- **tip:** sesiune
- **parent:** `[[CUR-03]]`
- **lessons:** [[LES-S5-01]], [[LES-S5-02]], [[LES-S5-03]]

#### `LES-S5-01` — Verbul: Definiție și clasificare. Locuțiunea verbală

- **tip:** lecție
- **parent:** `SES-S5`
- **status:** `present`
- **source:** [[MOR-006]]

### Conținut extras și normalizat

- **Definiție:** Verbul este partea de vorbire flexibilă care exprimă o acțiune (*a citi*), o stare (*a dormi*) sau existența (*a fi*, *a exista*). Își schimbă forma după diateză, mod, timp, persoană și număr și este centrul de organizare al propoziției.

---

### A. VERBE PREDICATIVE, COPULATIVE ȘI AUXILIARE

1. **Predicative:** au înțeles de sine stătător și formează singure predicatul verbal, la un mod personal: *El **citește** o carte.*
2. **Copulative:** leagă subiectul de numele predicativ și formează împreună cu acesta predicatul nominal: *Ana **este** elevă.* Cele mai folosite sunt *a fi*, *a deveni* (întotdeauna copulativ), *a ajunge*, *a ieși*, *a se face*, *a părea*, *a rămâne*, *a însemna*, *a se numi*.
3. **Auxiliare:** ajută la formarea modurilor și a timpurilor compuse sau a pasivului: *a avea*, *a vrea*, *a fi*. Se analizează împreună cu verbul pe care îl însoțesc.

Același verb poate avea valori diferite:

| Verbul | Auxiliar | Copulativ | Predicativ |
| --- | --- | --- | --- |
| *a fi* | *Va **fi** plecat.* | *Ana **este** veselă.* | *Ana **este** acasă.* (se află) |
| *a avea* | ***Am** citit.* | – | ***Am** un câine.* |
| *a vrea* | ***Voi** citi.* | – | ***Vreau** o carte.* |
| *a ajunge* | – | *A **ajuns** medic.* | *A **ajuns** acasă.* |
| *a ieși* | – | *A **ieșit** campion.* | *A **ieșit** din casă.* |
| *a rămâne* | – | *A **rămas** uimit.* | *A **rămas** acasă.* |

---

### B. ALTE CLASIFICĂRI

1. **După complementul direct:**
   - **Tranzitive:** pot primi un complement direct: *Scrie o scrisoare.* (*ce?*)
   - **Intranzitive:** nu pot primi un complement direct: *Merge la școală.* / *Copilul doarme.*
   - Unele verbe pot fi de ambele feluri: *Vorbește engleza.* (tranzitiv) / *Vorbește încet.* (intranzitiv)
2. **După persoana care face acțiunea:**
   - **Personale:** se pot raporta la o persoană sau la un lucru: *Eu plec.* / *Trenul pleacă.*
   - **Impersonale:** nu au un asemenea subiect: *Plouă.* / *Trebuie / să plecăm./*
   - Unele verbe pot fi de ambele feluri: *Banii ajung.* (personal) / *Ajunge / cât ai alergat!/* (impersonal)

---

### C. LOCUȚIUNEA VERBALĂ

Este un grup stabil de cuvinte care conține un verb și are înțelesul unui singur verb:
- *a băga de seamă* = a observa
- *a lua parte* = a participa
- *a-și aduce aminte* = a-și aminti
- *a-și bate joc* = a batjocori
- *a o lua la fugă* = a începe să fugă

Verbul din locuțiune se conjugă: *țin minte*, *am ținut minte*, *ținând minte*. La un mod personal, toată locuțiunea este un singur predicat verbal: *Elevii **au luat parte** la concurs.*

---

### D. CONFUZII FRECVENTE

1. **Copulativ sau predicativ?** După un verb copulativ aflăm ce este sau cum este subiectul.
   - *A ieșit **primul** la concurs.* → copulativ (al câtelea este?)
   - *A ieșit **în curte**.* → predicativ (*unde?*)
2. **Auxiliar sau predicativ?** Auxiliarul formează un singur predicat cu verbul care urmează.
   - ***Am** scris o temă.* → auxiliar (*am scris* = perfect compus)
   - ***Am** de scris o temă.* → predicativ (*de scris* este supin)
3. **Locuțiune sau îmbinare liberă?** Înlocuiește grupul cu un singur verb. Dacă merge, iar cuvintele nu se pot analiza separat, este locuțiune.
   - *A luat parte la joc.* (= a participat) → locuțiune verbală
   - *A luat o parte din tort.* (*ce a luat?* o parte) → verb și complement direct

---

### E. MODEL DE ANALIZĂ

*Ploua, dar Ana devenise veselă, fiindcă își adusese aminte de vacanță.*

- **ploua** — verb predicativ, impersonal, intranzitiv; predicat verbal
- **devenise** — verb copulativ, personal; formează predicatul nominal cu *veselă*
- **își adusese aminte** — locuțiune verbală (= își amintise); predicat verbal

#### `LES-S5-02` — Conjugare. Persoană. Număr

- **tip:** lecție
- **parent:** `SES-S5`
- **status:** `present`
- **source:** [[MOR-006]]

### Conținut extras și normalizat

- **Definiție:** Conjugarea este grupa în care se încadrează un verb după terminația infinitivului. A conjuga un verb înseamnă a-i schimba forma după mod, timp, persoană și număr.

---

### A. CELE PATRU CONJUGĂRI

| Conjugarea | Infinitivul se termină în | Exemple |
| --- | --- | --- |
| I | *-a* | *a cânta*, *a lucra*, *a crea* |
| a II-a | *-ea* | *a vedea*, *a cădea*, *a plăcea*, *a tăcea*, *a bea* |
| a III-a | *-e* neaccentuat | *a merge*, *a bate*, *a spune*, *a rămâne* |
| a IV-a | *-i* sau *-î* | *a dormi*, *a citi*, *a fi*, *a coborî*, *a hotărî* |

**Cum aflăm conjugarea:** trecem verbul la infinitiv, cu *a* în față, și privim terminația: *tăceam* → *a tăcea* → conjugarea a II-a.

**Atenție:** *a crea* și *a agrea* sunt de conjugarea I. Sunetul *e* ține de rădăcină, iar terminația este *-a*: *noi creăm*, ca *noi lucrăm*.

---

### B. CONJUGAREA A II-A SAU A III-A?

Ascultă accentul la *noi* și *voi*, la prezent:
- cade pe terminație (*tăcem*, *cădeți*) → conjugarea a II-a: *a tăcea*, *a cădea*
- cade pe rădăcină (*batem*, *rămâneți*) → conjugarea a III-a: *a bate*, *a rămâne*

Infinitivul apare și la viitor și la condițional, deci greșeala se repetă acolo:
- Greșit: *a place*, *va place*, *ar apare*, *va dispare* / Corect: *a plăcea*, *va plăcea*, *ar apărea*, *va dispărea*
- Greșit: *a ținea*, *va rămânea* / Corect: *a ține*, *va rămâne*

---

### C. PERSOANA ȘI NUMĂRUL

- **Persoana I** arată vorbitorul, **persoana a II-a**, pe cel cu care vorbim, iar **persoana a III-a**, pe cel despre care vorbim.
- **Numărul** este singular sau plural.

| Persoana | *a cânta* | *a lucra* | *a vedea* | *a merge* | *a citi* |
| --- | --- | --- | --- | --- | --- |
| eu | cânt | lucrez | văd | merg | citesc |
| tu | cânți | lucrezi | vezi | mergi | citești |
| el / ea | cântă | lucrează | vede | merge | citește |
| noi | cântăm | lucrăm | vedem | mergem | citim |
| voi | cântați | lucrați | vedeți | mergeți | citiți |
| ei / ele | cântă | lucrează | văd | merg | citesc |

- Unele verbe primesc la prezent sufixul *-ez* (conjugarea I: *lucrez*) sau *-esc*, *-ăsc* (conjugarea a IV-a: *citesc*, *hotărăsc*).
- Când două persoane au aceeași formă, decide subiectul: *eu merg* / *ei merg*; *el cântă* / *ei cântă*.
- Verbele **unipersonale** se folosesc numai la persoana a III-a: *plouă*, *ninge*, *trebuie*, *se cuvine*.

---

### D. UN „I” SAU DOI „I”?

- Cu un *i*: *tu mergi*, *tu vezi*, *tu lucrezi*.
- Cu doi *i*: *tu scrii*, *tu știi*, *tu vii*, *tu ții*, *să fii*.
- Cu doi *i* la *eu* și la *tu*: *mă apropii* / *te apropii*, *întârzii*, *sperii*.
- La persoana a II-a nu se scriu trei *i*. Greșit: *să fiii* / Corect: *să fii*.
- După *vei*, după *ai* din condițional și după *poți* stă infinitivul; *a fi* și *a ști* au un singur *i*. Greșit: *vei fii*, *vei știi* / Corect: *vei fi*, *vei ști*.
- *Să **fii** atent!* (tu, prezent) / *Se poate să **fi** plecat.* (*fi* ajută la formarea perfectului)

---

### E. MODEL DE ANALIZĂ

*Ei cred că vei apărea la timp.*

- **cred** — verbul *a crede*, conjugarea a III-a (*-e* neaccentuat), persoana a III-a, plural; subiectul *ei* îl deosebește de *eu cred*
- **vei apărea** — verbul *a apărea*, conjugarea a II-a (*-ea*), viitor, persoana a II-a, singular; după *vei* stă infinitivul, deci nu scriem *vei apare*

#### `LES-S5-03` — Moduri și timpuri verbale

- **tip:** lecție
- **parent:** `SES-S5`
- **status:** `present`
- **source:** [[MOR-006]]

### Conținut extras și normalizat

- **Definiție:** Modul arată cum privește vorbitorul acțiunea: sigură, posibilă, dorită, poruncită. Timpul arată momentul acțiunii față de momentul vorbirii: prezent, trecut sau viitor.

---

### A. MODURILE PERSONALE (PREDICATIVE)

Au forme după persoană și pot fi predicat.
- **Indicativul:** acțiune sigură, reală: *Învăț zilnic.*
- **Conjunctivul:** acțiune posibilă, realizabilă; semnul lui este *să*: *Vreau **să învăț**.* Poate exprima și un îndemn: ***Să mergem!***
- **Condiționalul-optativ:** acțiune dorită sau condiționată: ***Aș învăța**, dacă aș avea timp.*
- **Imperativul:** poruncă, îndemn, rugăminte; are forme numai pentru persoana a II-a: ***Învață!***

| Modul și timpul | Forma | Ce arată |
| --- | --- | --- |
| Indicativ prezent | *învăț* | acțiune din prezent sau repetată |
| Imperfect | *învățam* | acțiune trecută, neterminată |
| Perfect simplu | *învățai* | acțiune trecută, încheiată de curând; apare mai ales în povestiri și în unele regiuni |
| Perfect compus | *am învățat* | acțiune trecută și încheiată |
| Mai-mult-ca-perfect | *învățasem* | acțiune încheiată înaintea altei acțiuni trecute |
| Viitor | *voi învăța*; popular: *o să învăț*, *am să învăț* | acțiune care va urma |
| Viitor anterior | *voi fi învățat* | acțiune viitoare, încheiată înaintea altei acțiuni viitoare |
| Conjunctiv prezent / perfect | *să învăț* / *să fi învățat* | acțiune posibilă |
| Condițional prezent / perfect | *aș învăța* / *aș fi învățat* | acțiune dorită sau condiționată |

---

### B. MODURILE NEPERSONALE (NEPREDICATIVE)

Nu au forme după persoană și nu pot fi singure predicat.

| Modul | Forma | Exemplu |
| --- | --- | --- |
| Infinitiv | *a învăța*; perfect: *a fi învățat* | *Dorința **de a învăța** e mare.* |
| Gerunziu | *învățând* | ***Învățând**, a reușit.* |
| Participiu | *învățat* | *lecția **învățată*** |
| Supin | prepoziție + *învățat* | *Am **de învățat**.* |

---

### C. FORME CARE CER ATENȚIE

**Imperativul singular negativ** se formează cu infinitivul fără *a*:

| Verbul | Afirmativ (tu) | Negativ (tu) | Plural (voi) |
| --- | --- | --- | --- |
| *a face* | *fă!* | *nu face!* | *faceți!* |
| *a zice* | *zi!* | *nu zice!* | *ziceți!* |
| *a duce* | *du!* | *nu duce!* | *duceți!* |
| *a aduce* | *adu!* | *nu aduce!* | *aduceți!* |
| *a veni* | *vino!* | *nu veni!* | *veniți!* |
| *a fi* | *fii!* | *nu fi!* | *fiți!* |

- Greșit: *Nu fă asta!*, *Nu zi nimic!*, *Nu te du!*, *Nu fii trist!*
- Corect: *Nu face asta!*, *Nu zice nimic!*, *Nu te duce!*, *Nu fi trist!*

**Mai-mult-ca-perfectul la plural** are *-ră-*: *noi citiserăm*, *voi citiserăți*, *ei citiseră*.

---

### D. CONFUZII FRECVENTE

1. **Perfect sau pasiv?**
   - *Să **fi ascultat** sfatul!* → conjunctiv perfect, activ (*fi* nu se schimbă)
   - *Vrei să **fii ascultat** de colegi.* → conjunctiv prezent, pasiv (*să fiu*, *să fii*, *să fie*)
2. **Perfect compus sau condițional prezent?** Privim verbul de după auxiliar: *am **citit*** (participiu → perfect compus) / *am **citi*** (infinitiv → condițional: *noi am citi*).
3. **Participiu sau supin?** Supinul are prepoziție și nu se acordă: *cărți **citite*** (participiu) / *cărți **de citit*** (supin).

---

### E. MODEL DE ANALIZĂ

*Ajungând la gară, am văzut că trenul plecase, așa că va trebui să așteptăm.*

- **ajungând** — gerunziu, mod nepersonal
- **am văzut** — indicativ, perfect compus, persoana I
- **plecase** — indicativ, mai-mult-ca-perfect: plecarea a avut loc înainte de *am văzut*
- **va trebui** — indicativ, viitor
- **să așteptăm** — conjunctiv, prezent, persoana I, plural

### `SES-S6` — S6 — Verbul, partea a II-a

- **tip:** sesiune
- **parent:** `[[CUR-03]]`
- **lessons:** [[LES-S6-01]], [[LES-S6-02]]

#### `LES-S6-01` — Forme verbale nepersonale

- **tip:** lecție
- **parent:** `SES-S6`
- **status:** `present`
- **source:** [[MOR-006]]

### Conținut extras și normalizat

- **Definiție:** Formele verbale nepersonale (modurile nepredicative) sunt forme ale verbului care nu au categoria persoanei și a numărului și nu pot îndeplini singure funcția de predicat verbal.

---

### A. CELE PATRU FORME VERBALE NEPERSONALE

#### 1. Infinitivul
Forma de dicționar a verbului, precedată adesea de prepoziția *a*:
- Timpuri: Prezent (*a citi*) și Perfect (*a fi citit*).
- Funcții sintactice: Subiect (*A citi este o plăcere*); Nume predicativ (*Dorința lui era de a călători*); Complement direct (*Nu poate veni*); Complement prepozițional (*S-a săturat de a aștepta*); Atribut verbal (*Plăcerea de a citi*).

#### 2. Gerunziul
Exprimă o acțiune în desfășurare, terminat în sufixul *-ind* sau *-ând* (*citind*, *mergând*):
- Funcții sintactice: Circumstanțial de mod (*A plecat alergând*); Circumstanțial de timp (*Mergând pe drum, s-a întâlnit cu el*); Circumstanțial de cauză (*Nefiind atent, a greșit*); Atribut adjectival (când se acordă: *mână tremurândă*).

#### 3. Participiul
Exprimă o acțiune terminată și suferită de un obiect, terminat în *-t* sau *-s* (*citit*, *mers*, *scris*):
- Valoare verbală în timpuri compuse: *am citit*, *aș fi mers*.
- Valoare adjectivală (prin conversiune, se acordă în gen, număr și caz): *carte citită*, *perete văruit* (atribut adjectival).

#### 4. Supinul
Format din prepoziție (*de*, *la*, *pentru*, *după*) + participiul verbului (*de citit*, *la pescuit*, *pentru cules*):
- Funcții sintactice: Subiect (*E ușor de învățat*); Nume predicativ (*Lecția este de învățat*); Complement direct (*Am de scris o temă*); Circumstanțial de scop (*Au plecat la vânat*); Atribut verbal (*Mașină de cusut*).

#### `LES-S6-02` — Posibilități combinatorii ale verbului

- **tip:** lecție
- **parent:** `SES-S6`
- **status:** `present`
- **source:** [[MOR-006]]

### Conținut extras și normalizat

- **Definiție:** Posibilitățile combinatorii ale verbului sunt legăturile sintactice pe care el le poate avea în propoziție: ca termen regent, când alte cuvinte depind de el, sau ca termen subordonat, când el determină alt cuvânt.

---

### A. VERBUL CA TERMEN REGENT

| Partea de propoziție | Forma | Exemplu |
| --- | --- | --- |
| Subiect | nominativ | ***Elevul** citește.* |
| Nume predicativ (la verbele copulative) | de regulă, nominativ | *Radu a devenit **medic**.* |
| Complement direct | acuzativ, cu sau fără *pe* | *Citesc **o carte**.* / *Îl văd **pe Dan**.* |
| Complement indirect | dativ, fără prepoziție | *Le mulțumesc **colegilor**.* |
| Complement prepozițional | prepoziția cerută de verb | *Se gândește **la vacanță**.* |
| Complement de agent | *de*, *de către* + acuzativ | *Tema este scrisă **de elev**.* |
| Circumstanțiale | adverb, substantiv cu prepoziție etc. | ***Mâine** vine **acasă**.* |

Verbul rămâne regent și la un mod nepersonal: *Citind **cartea**, a adormit.* (*cartea* = CD al gerunziului *citind*)

---

### B. CE CERE FIECARE VERB

Înțelesul verbului hotărăște ce determinări îi trebuie:
- **niciun complement:** *Plouă.* / *Copilul doarme.*
- **un complement direct** (*ce?*, *pe cine?*): *a construi o casă*, *a saluta un vecin*
- **un complement indirect** (*cui?*): *a mulțumi cuiva*, *a aparține cuiva*
- **un complement direct și unul indirect:** *Îi ofer **colegului** (CI) **premiul** (CD).*
- **un complement prepozițional:** *a depinde de*, *a se baza pe*, *a renunța la*, *a consta în*
- **un nume predicativ:** *a deveni*, *a fi* (copulativ)
- **de regulă, un circumstanțial de loc:** *a locui undeva*

Circumstanțialele se pot adăuga la multe verbe și, de cele mai multe ori, pot lipsi: *Copilul doarme (liniștit) (după-amiaza).*

---

### C. NORMA: PREPOZIȚIA POTRIVITĂ

- Greșit: *S-a bazat în mărturii.* / Corect: *S-a bazat **pe** mărturii.*
- Greșit: *A abuzat funcția.* / Corect: *A abuzat **de** funcție.*

Când se schimbă prepoziția, se poate schimba sensul: *Ține **la** echipă.* (îi este dragă) / *Ține **cu** echipa.* (o susține)

---

### D. VERBUL CA TERMEN SUBORDONAT

La un mod nepersonal, verbul poate determina:
1. **un substantiv** (atribut verbal): *obiceiul **de a citi***; *mașină **de scris***
2. **un adjectiv:** *un text greu **de citit***
3. **alt verb:** *Poate **înota**.* (CD) / *A plecat **alergând**.* (CM) / *Se teme **de a vorbi** în public.* (CP)

La un mod personal, verbul poate fi predicatul unei subordonate: *Știu / că **vine**./*

---

### E. CONFUZII FRECVENTE

1. **CI sau CP?** *Îi vorbesc **mamei**.* (*cui?*, dativ → CI) / *Vorbesc **despre mama**.* (*despre cine?* → CP)
2. **CD sau CP cu *pe*?** Numai CD se poate relua prin *îl*, *o*, *îi*, *le*: *Îl aștept **pe Dan**.* → CD / *Mă bazez **pe Dan**.* → CP
3. **CP sau circumstanțial?** *Se gândește **la mare**.* (*la ce?* → CP) / *Pleacă **la mare**.* (*unde?*, se poate înlocui cu *acolo* → CL)
4. **Regentul este verbul sau substantivul?** *Teama **de câini** i-a trecut.* → regent *teama*, deci atribut / *Se teme **de câini**.* → regent *se teme*, deci CP

---

### F. MODEL DE ANALIZĂ

*Ieri, Ana i-a povestit bunicii despre excursie.*

Regentul este verbul **a povestit** (predicat verbal). De el depind:
- **Ana** — subiect, în nominativ (*cine a povestit?*)
- **i- ... bunicii** — CI, în dativ, dublat prin *i-* (*cui?*)
- **despre excursie** — CP, în acuzativ (*despre ce?*)
- **ieri** — CT (*când?*)

### `SES-S7` — S7 — Construcții sintactice

- **tip:** sesiune
- **parent:** `[[CUR-03]]`
- **lessons:** [[LES-S7-01]], [[LES-S7-02]], [[LES-S7-03]], [[LES-S7-04]]

#### `LES-S7-01` — Construcții active și pasive

- **tip:** lecție
- **parent:** `SES-S7`
- **status:** `present`
- **source:** [[MOR-006]]

### Conținut extras și normalizat

- **Definiție:** Construcția activă și cea pasivă prezintă aceeași acțiune din două direcții. În construcția activă, de regulă, subiectul face acțiunea. În construcția pasivă, subiectul o suportă, iar autorul ei poate fi arătat prin complementul de agent. Descrierea tradițională vorbește despre diateza activă și diateza pasivă.

---

### A. CONSTRUCȚIA ACTIVĂ

De regulă, subiectul gramatical este autorul acțiunii:
- *Elevul **a redactat** compunerea.*
- *Soarele **răsare**.*

---

### B. CONSTRUCȚIA PASIVĂ

1. **Cu *a fi*:** auxiliarul *a fi* + participiul acordat cu subiectul în gen și număr: *Compunerea **a fost redactată** de elev.* / *Textele **au fost redactate** de elev.*
2. **Cu *se* (reflexiv-pasivă):** *Aici **se construiește** o școală.* (= este construită)

Grupul *a fi* + participiu este **un singur predicat verbal**. Timpul îl arată forma lui *a fi*:

| Timpul sau modul | Activ | Pasiv |
| --- | --- | --- |
| prezent | *Ana scrie cartea.* | *Cartea **este scrisă** de Ana.* |
| imperfect | *Ana scria cartea.* | *Cartea **era scrisă** de Ana.* |
| perfect compus | *Ana a scris cartea.* | *Cartea **a fost scrisă** de Ana.* |
| viitor | *Ana va scrie cartea.* | *Cartea **va fi scrisă** de Ana.* |
| condițional prezent | *Ana ar scrie cartea.* | *Cartea **ar fi scrisă** de Ana.* |

---

### C. COMPLEMENTUL DE AGENT

- Arată cine face acțiunea unui verb la pasiv: *Lecția este explicată **de profesor**.* (*de cine?*, *de către cine?*)
- Este introdus prin *de* sau *de către* și stă în acuzativ.
- Poate lipsi când autorul nu este cunoscut sau nu contează: *Drumul a fost reparat.*
- Poate sta și pe lângă un participiu: *o carte scrisă **de un medic***.

---

### D. CUM TRECEM DE LA ACTIV LA PASIV

*Profesorul explică lecția.*
1. Complementul direct devine subiect: *lecția*.
2. Punem *a fi* la modul și timpul verbului activ: *explică* (prezent) → *este*.
3. Adăugăm participiul acordat cu noul subiect: *este explicată*.
4. Subiectul activ devine complement de agent: *de profesor*.

Rezultă: *Lecția este explicată de profesor.*

**Numai verbele tranzitive** pot trece la pasivul cu *a fi*. Nu trec verbele intranzitive (*a merge*, *a dormi*) și nici unele verbe tranzitive, ca *a avea* sau *a durea*: *Am o carte.* / *Mă doare capul.*

**Acordul la pasivul cu *se*:** Greșit: *S-a vândut toate biletele.* / Corect: *S-**au** vândut toate biletele.* (subiect: *biletele*)

---

### E. CONFUZII FRECVENTE

1. **Pasiv sau predicat nominal?** Încearcă să adaugi un agent și să treci propoziția la activ.
   - *Poarta este închisă de paznic în fiecare seară.* → *Paznicul închide poarta.* → pasiv, predicat verbal
   - *Astăzi, magazinul este închis.* → arată cum este magazinul, nu o acțiune → predicat nominal
2. **Pasiv sau timp compus activ?** Vezi dacă subiectul face acțiunea.
   - *Până diseară, Ion **va fi terminat** tema.* → Ion o termină: activ, viitor anterior
   - *Tema **va fi terminată** de Ion.* → tema suportă acțiunea: pasiv, viitor
3. **Agent sau alt grup cu *de*?**
   - *Zidul a fost ridicat **de meșteri**.* → meșterii l-au ridicat: complement de agent
   - *Zidul a fost ridicat **de curând**.* → *când?*: circumstanțial de timp
4. **Subiect sau complement direct?** În *Compunerea a fost redactată*, *compunerea* este subiect, deși suportă acțiunea: *Compunerile au fost redactate.*

---

### F. MODEL DE ANALIZĂ

*Premiile au fost înmânate câștigătorilor de către primar.*

- **au fost înmânate** — predicat verbal, construcție pasivă, indicativ, perfect compus
- **premiile** — subiect, substantiv neutru la plural; participiul se acordă cu el: *înmânate*
- **câștigătorilor** — CI (*cui?*)
- **de către primar** — complement de agent (*de către cine?*)
- Forma activă: *Primarul le-a înmânat câștigătorilor premiile.*

#### `LES-S7-02` — Construcții reflexive

- **tip:** lecție
- **parent:** `SES-S7`
- **status:** `present`
- **source:** [[MOR-006]], [[MOR-002]]

### Conținut extras și normalizat

- **Definiție:** Construcțiile reflexive sunt cele în care verbul este însoțit de un **pronume reflexiv** în acuzativ sau în dativ. Pronumele are aceeași persoană și același număr ca verbul: *eu **mă** spăl*, *tu **te** speli*, *el **se** spală*.

---

### A. FORMELE PRONUMELUI REFLEXIV

| Persoana | Acuzativ | Dativ |
| --- | --- | --- |
| eu | *mă* gândesc | *îmi* imaginez |
| tu | *te* gândești | *îți* imaginezi |
| el / ea | *se* gândește | *își* imaginează |
| noi | *ne* gândim | *ne* imaginăm |
| voi | *vă* gândiți | *vă* imaginați |
| ei / ele | *se* gândesc | *își* imaginează |

Forme proprii există numai la persoana a III-a: *se*, *își*, *(pe) sine*, *sie*, *sieși*. La persoanele I și a II-a se folosesc formele pronumelui personal.

---

### B. REFLEXIVUL CU FUNCȚIE SINTACTICĂ

1. **Complement direct** (acuzativ): *Copilul **se** spală.* (pe sine)
2. **Complement indirect** (dativ): ***Își** acordă o șansă.* (sieși)
3. **Atribut pronominal** (dativ posesiv): ***Își** spală mâinile.* (= mâinile sale)

Când acțiunea este **reciprocă**, pronumele are tot funcție: *Ana și Dan **se** salută.* (unul pe altul → CD) / *Ana și Dan **își** scriu.* (unul altuia → CI)

---

### C. REFLEXIVUL FĂRĂ FUNCȚIE SINTACTICĂ

Pronumele face parte din verb sau este doar o marcă a construcției:
1. **Verbe folosite numai cu reflexiv:** *a se mândri*, *a se sfii*, *a se căi*.
2. **Verbe care își schimbă sensul:** *a se uita* (= a privi) / *a uita* (= a nu-și aminti); *a se duce* (= a merge) / *a duce* (= a transporta).
3. **Verbe care arată o schimbare sau o stare:** *Frunzele **se** scutură.* / *Cerul **se** înseninează.*
4. **Reflexivul pasiv:** *Cărțile **se** vând repede.* (= sunt vândute)
5. **Reflexivul impersonal:** ***Se** știe / că vine./* / *Aici **se** doarme bine.*

În descrierea tradițională, **diateza reflexivă** cuprinde verbele la care pronumele nu are funcție sintactică.

---

### D. NORMA

- Pronumele urmează persoana verbului. Greșit: *Noi se ducem.* / Corect: *Noi **ne** ducem.*
- La pasivul cu *se*, verbul se acordă cu subiectul. Greșit: *Se vinde cărți.* / Corect: *Se **vând** cărți.*
- *S-a* se scrie cu cratimă în formele de perfect compus: *s-a spălat*, *s-a mai dus*. *Sa* este posesiv: *cartea sa*.
- La imperativ plural: Greșit: *Duce-ți-vă!* / Corect: *Duceți-vă!*

---

### E. CONFUZII FRECVENTE

1. **Reflexiv sau personal?** Compară persoana pronumelui cu persoana verbului.
   - *Eu **mă** văd în oglindă.* → aceeași persoană: reflexiv
   - *El **mă** vede.* → persoane diferite: pronume personal
2. **Cu funcție sau fără?** Adaugă *pe sine*, *unul pe altul* (CD) sau *sieși*, *unul altuia* (CI).
   - *Se laudă.* → *Se laudă pe sine.* → CD
   - *Se miră.* → nu se poate spune *se miră pe sine* → fără funcție
3. **CI sau atribut?** Încearcă posesivul.
   - ***Își** pierde cheile.* → *cheile sale* → atribut
   - ***Își** cumpără cărți.* → *cui?* sieși → CI
4. **Pasiv sau impersonal?** Caută subiectul.
   - *Se aud pași.* → *pașii sunt auziți*, subiect *pași* → pasiv
   - *Se circulă greu.* → nu are subiect → impersonal

---

### F. MODEL DE ANALIZĂ

*Ana s-a uitat în oglindă, și-a aranjat părul și s-a lăudat.*

- **s-** (*s-a uitat*) — fără funcție: *a se uita* înseamnă „a privi”
- **și-** (*și-a aranjat părul*) — atribut pronominal, dativ posesiv (= părul său)
- **s-** (*s-a lăudat*) — CD, acuzativ (s-a lăudat pe sine)

#### `LES-S7-03` — Construcții impersonale

- **tip:** lecție
- **parent:** `SES-S7`
- **status:** `present`
- **source:** [[SIN-001]], [[MOR-006]]

### Conținut extras și normalizat

- **Definiție:** Construcțiile impersonale sunt cele al căror predicat nu se raportează la o persoană care face acțiunea. Verbul stă la persoana a III-a singular. Locul subiectului rămâne gol (*Plouă.*) sau este ocupat, cel mai des, de o **propoziție subiectivă** (*Trebuie / să plecăm./*).

---

### A. CONSTRUCȚII FĂRĂ SUBIECT

- **Fenomene ale naturii și momente ale zilei:** *Plouă.* / *Ninge.* / *Tună.* / *S-a înserat.*
- **Unele verbe cu *se* impersonal:** *Aici se doarme bine.* / *Pe gheață se circulă greu.*

**Testul:** la fenomenele naturii, întrebarea *cine?* sau *ce?* nu are sens (*cine plouă?*). La verbele cu *se* impersonal nu se poate adăuga un subiect: nu spunem *Ion se doarme bine*.

---

### B. CONSTRUCȚII CARE CER O SUBIECTIVĂ

1. **Verbe:** *trebuie*, *urmează*, *rămâne*, *ajunge*, *merită*: *Trebuie / să înveți./*
2. **Verbe cu *se*:** *se știe*, *se zice*, *se cuvine*, *se întâmplă*: *Se știe / că a reușit./*
3. **Verbe cu pronume neaccentuat:** *îmi place*, *îmi convine*, *mă miră*: *Mă miră / că nu a sunat./*
4. **Expresii cu *a fi*:** *e bine*, *e sigur*, *e ușor*, *e de dorit*, *e păcat*: *E bine / să repeți./*
5. **Verbe la pasiv:** *este interzis*, *este dovedit*: *Este interzis / să fumezi./*
6. **Adverbe și locuțiuni adverbiale predicative:** *desigur*, *firește*, *probabil*, *fără doar și poate*: *Probabil / că a uitat./*

Subiectul poate fi și un verb la infinitiv sau la supin: *E ușor **a critica**.* / *E ușor **de criticat**.*

---

### C. ACELAȘI VERB, PERSONAL ȘI IMPERSONAL

| Personal | Impersonal |
| --- | --- |
| *Trenul **urmează** ruta veche.* | ***Urmează** / să plecăm./* |
| *Dan **rămâne** acasă.* | ***Rămâne** / să vedem./* |
| *Banii **ajung**.* | ***Ajunge** / cât ai alergat!/* |
| *Ana **pare** obosită.* | ***Pare** / că plouă./* |

---

### D. NORMA

- *A trebui* nu are forme pentru *eu*, *tu*, *noi*, *voi*. Greșit: *eu trebuiam să plec* / Corect: *eu **trebuia** să plec*. La persoana a III-a plural sunt corecte ambele: *ei trebuia să plece* / *ei trebuiau să plece*.
- Greșit: *Temele trebuiesc făcute.* / Corect: *Temele **trebuie** făcute.*
- Subiectiva așezată după regentă nu se desparte prin virgulă: *E bine să repeți.*

---

### E. CONFUZII FRECVENTE

1. **Subiectivă sau completivă directă?** Vezi dacă regenta are deja subiect.
   - ***Se știe** / că ai câștigat./* → nu are alt subiect; *ce se știe?* → SB
   - ***Ana știe** / că ai câștigat./* → subiectul este *Ana*; *ce știe Ana?* → CD
2. **Subiectivă sau predicativă?**
   - *E sigur / că vine./* → *e sigur* este impersonal → SB
   - *Părerea mea este / că vine./* → subiectul este *părerea* → PR
3. **Adverb predicativ sau adverb izolat?** De regulă, adverbul este predicat când este urmat de *că* sau *să*.
   - *Desigur / că te ajut./* → două predicate, două propoziții
   - *Desigur, te ajut.* → un predicat, o propoziție
4. **Impersonal sau subiect nedeterminat?**
   - *Tună.* → nimeni nu face acțiunea: fără subiect
   - *Bate la ușă.* → cineva bate, dar nu știm cine: subiect nedeterminat

---

### F. MODEL DE ANALIZĂ

*Se știe / că trebuie / să citim zilnic./*

- **P1** *se știe* — propoziție principală; predicat verbal, reflexiv impersonal
- **P2** *că trebuie* — SB (*ce se știe?*); predicat verbal, verb impersonal
- **P3** *să citim zilnic* — SB pe lângă *trebuie* (*ce trebuie?*); predicat verbal personal, subiect inclus *noi*

#### `LES-S7-04` — Construcții incidente

- **tip:** lecție
- **parent:** `SES-S7`
- **status:** `present`
- **source:** [[MOR-006]]

### Conținut extras și normalizat

- **Definiție:** Construcțiile incidente sunt cuvinte, grupuri de cuvinte sau propoziții intercalate într-un enunț, prin care vorbitorul comentează ce spune, arată sursa informației sau precizează cine vorbește. **Nu au legătură sintactică** cu restul enunțului.

---

### A. TIPURI DE CONSTRUCȚII INCIDENTE

1. **Cuvinte și grupuri de cuvinte:**
   - siguranță sau îndoială: *desigur*, *firește*, *bineînțeles*, *fără îndoială*;
   - o reacție: *din păcate*, *din fericire*;
   - un punct de vedere: *după părerea mea*, *la urma urmei*.
   - *Rezultatul, **din fericire**, a fost pozitiv.*
2. **Propoziții:**
   - cu verbe de declarație, lângă vorbirea directă: *zise el*, *răspunse mama*, *întrebă profesorul*;
   - de opinie sau de rezervă: *cred eu*, *mi se pare*, *după cum știi*.
   - *Examenul, **cred eu**, nu va fi atât de dificil.*

---

### B. ROLUL SINTACTIC

- Cuvântul sau grupul incident **nu are funcție sintactică**: nu este nici atribut, nici complement, nici circumstanțial.
- Propoziția incidentă nu depinde de propoziția în care este intercalată și nu este regenta ei. În analiza frazei se numerotează separat și se notează „incidentă”.
- În interiorul ei, cuvintele au funcții obișnuite: în *cred eu*, *cred* este predicat, iar *eu* este subiect.

**Testul:** scoate construcția. Enunțul rămâne corect și complet; se pierde numai comentariul: *Examenul nu va fi atât de dificil.*

---

### C. PUNCTUAȚIA

1. **Virgule**, cel mai des: *Adevărul, firește, va ieși la iveală.*
2. **Linii de pauză**, pentru o izolare mai puternică: *Adevărul — firește — va ieși la iveală.*
3. **Paranteze**, pentru un comentariu secundar: *Adevărul (firește) va ieși la iveală.*

- În mijlocul enunțului, semnul se pune **de ambele părți**. Greșit: *Examenul, cred eu nu va fi greu.* / Corect: *Examenul, cred eu, nu va fi greu.*
- La început sau la sfârșit ajunge o singură virgulă: *Din păcate, a plouat.* / *A plouat, din păcate.*
- În dialog: *— Plec, zise el, dar mă întorc repede.* După *?* și *!* nu se mai pune virgulă, iar verbul se scrie cu literă mică: *— Vii? întrebă Dan.*
- Uzul variază la unele cuvinte scurte. *Poate* și *probabil* apar adesea neizolate: *Probabil vine mâine.*

---

### D. CONFUZII FRECVENTE

1. **Incidentă sau regentă?** Regenta are o subordonată legată de ea, de obicei prin *că* sau *să*.
   - ***Cred** / că va ploua./* → *cred* este regentă (*ce cred?*)
   - *Va ploua,/ **cred**,/ spre seară./* → *cred* este incidentă
   - ***Desigur** / că vin./* → *desigur* este regentă, adverb predicativ
   - ***Desigur**, vin.* → *desigur* este incident; enunțul are o singură propoziție
2. **Incidentă sau principală care anunță vorbirea directă?**
   - ***El zise:** „Plec.”* → principală, urmată de două puncte
   - *„Plec”, **zise el**.* → incidentă
3. **Incidentă sau apoziție?** Apoziția numește aceeași ființă sau același lucru ca regentul și are funcție sintactică.
   - *Ana, **sora mea**, a venit.* → apoziție (*Ana, adică sora mea*)
   - *Ana, **din fericire**, a venit.* → construcție incidentă
4. **Incidentă sau vocativ?** Amândouă se izolează și nu au funcție sintactică, dar vocativul numește persoana căreia i te adresezi.
   - ***Maria**, vino!* → vocativ
   - *Maria, **știi bine**, nu minte.* → propoziție incidentă

---

### E. MODEL DE ANALIZĂ

*Colegii mei,(1)/ mi se pare,(2)/ au câștigat concursul,(1)/ din fericire./*

- **P1** *Colegii mei au câștigat concursul*: principală.
- **P2** *mi se pare*: propoziție incidentă, izolată prin virgule; nu depinde de P1.
- ***din fericire***: grup incident, fără funcție sintactică; nu are predicat, deci nu este propoziție.
- În P1: *colegii* = subiect; *mei* = atribut adjectival; *au câștigat* = predicat verbal; *concursul* = complement direct.
- **Proba:** *Colegii mei au câștigat concursul.* Enunțul rămâne complet.

### `SES-S8` — S8 — Substantivul

- **tip:** sesiune
- **parent:** `[[CUR-03]]`
- **lessons:** [[LES-S8-01]], [[LES-S8-02]], [[LES-S8-03]], [[LES-S8-04]]

#### `LES-S8-01` — Tipuri de substantive: comune, proprii, simple, compuse. Locuțiunea substantivală

- **tip:** lecție
- **parent:** `SES-S8`
- **status:** `present`
- **source:** [[MOR-005]]

### Conținut extras și normalizat

- **Definiție:** Substantivul este partea de vorbire flexibilă care denumește ființe (*copil*), lucruri (*carte*), fenomene ale naturii (*ploaie*), stări sufletești (*bucurie*), acțiuni (*plecare*), însușiri și noțiuni abstracte (*curaj*, *libertate*).
- **Locuțiunea substantivală:** Grupul de cuvinte cu sens unitar, echivalent cu un substantiv: *părere de rău* = *regret*.

---

### A. DUPĂ ÎNȚELES

1. **Comune:** denumesc obiecte de același fel și se scriu cu literă mică: *carte*, *oraș*, *copil*.
2. **Proprii:** individualizează o ființă, un loc, o sărbătoare, un astru și se scriu cu majusculă: *Mihai*, *București*, *Dunărea*, *Crăciun*, *Marte*.
3. **Colective** (de regulă comune): la singular, denumesc o mulțime de elemente de același fel: *stol*, *turmă*, *echipă*, *frunziș*.

**Atenție:** Numele de popoare, de limbi, de zile și de luni sunt substantive comune: *român*, *engleză*, *marți*, *ianuarie*.

---

### B. DUPĂ ALCĂTUIRE ȘI FORMARE

1. **Simple:** *om*, *masă*, *copac*.
2. **Compuse:**
   - sudate: *bunăvoință*, *untdelemn*
   - cu cratimă: *floarea-soarelui*, *câine-lup*
   - din cuvinte scrise separat: *Baia Mare*, *Marea Neagră*
   - din abrevieri: *CFR*, *ONU*
3. **Derivate**, cu sufixe sau prefixe: *muncitor*, *bunătate*, *frunziș*, *neatenție*.
4. **Provenite prin conversiune** din altă parte de vorbire, de obicei prin articulare:
   - din adjectiv: *Frumosul ne încântă.*
   - din verb la supin: *Cititul mă liniștește.*
   - din adverb: *Binele învinge.*
   - din pronume: *S-au certat pentru un nimic.*

---

### C. CUM SE SCHIMBĂ SUBSTANTIVELE COMPUSE

| Ce se schimbă | Singular | Plural |
|---|---|---|
| ambii termeni | *redactor-șef*, *mamă-soacră*, *locotenent-colonel* | *redactori-șefi*, *mame-soacre*, *locotenenți-colonei* |
| numai primul | *floare-de-colț*, *bloc-turn* | *flori-de-colț*, *blocuri-turn* |
| numai ultimul | *prim-ministru*, *nou-născut* | *prim-miniștri*, *nou-născuți* |
| niciunul | *un zgârie-nori* | *doi zgârie-nori* |

La genitiv-dativ, articulat: *mamei-soacre*, *florii-soarelui*, *bunăvoinței*.

- Greșit: *mamei-soacră*, *redactor-șefi* / Corect: *mamei-soacre*, *redactori-șefi*

---

### D. LOCUȚIUNEA SUBSTANTIVALĂ

Multe locuțiuni substantivale provin din locuțiuni verbale:
- *a-și aduce aminte* → *aducere-aminte* (= amintire)
- *a lua aminte* → *luare-aminte* (= atenție)
- *a băga de seamă* → *băgare de seamă* (= atenție)
- *a-i părea rău* → *părere de rău* (= regret)

Locuțiunea se analizează ca un singur cuvânt și are o singură funcție sintactică: ***Părerea de rău** era sinceră.* → subiect (= *regretul*)

---

### E. CONFUZII FRECVENTE

1. **Locuțiune substantivală sau substantiv compus?**
   - *băgare de seamă* → locuțiune: are la bază o locuțiune verbală și se înlocuiește cu *atenție*
   - *floarea-soarelui* → substantiv compus: este numele unei plante
2. **Locuțiune substantivală sau verbală?**
   - *Are multe **aduceri-aminte**.* → substantivală (= amintiri)
   - *Și-**a adus aminte** de noi.* → verbală (= și-a amintit); se conjugă
3. **Substantiv sau adjectiv?**
   - ***Leneșul** mai mult aleargă.* → substantiv (articulat, subiect)
   - *Elevul **leneș** a pierdut concursul.* → adjectiv (*ce fel de elev?*)

---

### F. MODEL DE ANALIZĂ

*Băgarea de seamă a lui Andrei a salvat floarea-soarelui din grădină.*

- **băgarea de seamă** — locuțiune substantivală, feminin, singular, nominativ; subiect
- **(a lui) Andrei** — substantiv propriu, simplu, masculin, singular, genitiv; atribut substantival genitival
- **floarea-soarelui** — substantiv comun, compus, feminin, singular, acuzativ; complement direct
- **din grădină** — substantiv comun, simplu, feminin, singular, acuzativ cu prepoziția *din*; atribut substantival prepozițional

#### `LES-S8-02` — Gen, număr, caz. Substantive colective. Substantive defective. Punctuația vocativului

- **tip:** lecție
- **parent:** `SES-S8`
- **status:** `present`
- **source:** [[MOR-005]]

### Conținut extras și normalizat

- **Definiție:** Substantivul are trei categorii gramaticale: **genul**, **numărul** și **cazul**. Genul este fix; numărul și cazul se schimbă după context.

---

### A. GENUL

| Gen | Test | Exemple |
|---|---|---|
| masculin | *un – doi* | *un băiat – doi băieți*, *un nufăr – doi nuferi* |
| feminin | *o – două* | *o fată – două fete*, *o carte – două cărți* |
| neutru | *un – două* | *un scaun – două scaune*, *un hotel – două hoteluri* |

Genul gramatical nu arată întotdeauna sexul: *o călăuză* și *o persoană* sunt feminine și când numesc un bărbat; *animal* este neutru.

---

### B. NUMĂRUL

1. **Aceeași formă la singular și la plural:** *un unchi – doi unchi*, *o învățătoare – două învățătoare*, *un nume – două nume*.
2. **Plurale cu sensuri diferite:**
   - *vise* (în somn) / *visuri* (aspirații)
   - *rapoarte* (relatări) / *raporturi* (relații)
   - *benzi* (fâșii) / *bande* (grupuri de răufăcători)
   - *capete* (părți ale corpului) / *capi* (conducători) / *capuri* (promontorii)
3. **Plurale acceptate amândouă:** *niveluri / nivele*, *coperți / coperte*, *căpșuni / căpșune*, *cireșe / cireși* (fructele).
4. **Defective de plural** (numai singular): *curaj*, *aur*, *miere*, *lene*, *fotbal*.
5. **Defective de singular** (numai plural): *ochelari*, *aplauze*, *blugi*, *tăieței*, *funeralii*.

**Atenție la termeni:** „defectiv de plural” înseamnă că pluralul **lipsește**.

---

### C. SUBSTANTIVELE COLECTIVE

Au formă de singular, dar denumesc un grup de elemente de același fel: *tineret*, *armată*, *stol*, *turmă*, *făget*, *pietriș*. Multe au și plural: *stoluri*, *turme*.

- Verbul stă la singular: *Echipa **a câștigat**.* (nu *au câștigat*)
- Când colectivul are un atribut la plural, se acceptă ambele forme: *O mulțime de oameni **a aplaudat** / **au aplaudat**.*

---

### D. CAZUL: FORME CARE PUN PROBLEME

1. **Un *i*, doi sau trei?** La masculin, articolul hotărât adaugă un *i* la forma de plural:

| Singular | Plural nearticulat | Plural articulat |
|---|---|---|
| *elev* | *doi elevi* | *elevii* |
| *membru* | *doi membri* | *membrii* |
| *copil* | *doi copii* | *copiii* |
| *fiu* | *doi fii* | *fiii* |

   - Greșit: *cei cinci membrii* / Corect: *cei cinci membri*
2. **Genitiv-dativul feminin articulat** = forma de după *unei* + *-i*: *unei case → casei*, *unei cărți → cărții*, *unei femei → femeii*. Substantivele în *-ie* cu *i* rostit separat au *-iei*: *familie → familiei*.
3. **Numele de persoane:** *Ana → Anei*, *Maria → Mariei*, *Ioana → Ioanei*, *Floarea → Floarei*, *Floricica → Floricicăi*.

---

### E. VOCATIVUL

Exprimă o chemare sau o adresare și **nu are funcție sintactică**. Forme: *Ioane!* / *Ion!*, *băiete!* / *băiatule!*, *domnule!*, *soro!* / *soră!*, *fetelor!*

Se desparte **obligatoriu prin virgulă** de restul enunțului:
- la început: *Andrei, vino aici!*
- în interior, între două virgule: *Vino, Andrei, mai aproape!*
- la sfârșit: *Unde ai fost, Andrei?*

**Vocativ sau subiect?**
- *Ana deschide fereastra.* → subiect (*cine deschide?*)
- *Ana, deschide fereastra!* → vocativ; subiectul este *tu*, inclus

---

### F. MODEL DE ANALIZĂ

*Copii, ascultați sfatul bunicii!*

- **copii** — substantiv comun, masculin, plural, vocativ, nearticulat; fără funcție sintactică
- **sfatul** — substantiv comun, neutru (*un sfat – două sfaturi*), singular, acuzativ, articulat hotărât; complement direct
- **bunicii** — substantiv comun, feminin, singular, genitiv, articulat hotărât (*unei bunici → bunicii*); atribut substantival genitival

#### `LES-S8-03` — FUNCȚII SINTACTICE. Corelarea cazului morfologic cu funcția sintactică

- **tip:** lecție
- **parent:** `SES-S8`
- **status:** `present`
- **source:** [[MOR-005]]

### Conținut extras și normalizat

- **Definiție:** Cazul este forma pe care o ia substantivul pentru a exprima raportul lui cu alte cuvinte din propoziție. Fiecare caz poate exprima anumite funcții sintactice.

---

### A. CAZURI, ÎNTREBĂRI, FUNCȚII

| Caz | Întrebări | Funcție | Exemplu |
|---|---|---|---|
| Nominativ | *cine? ce?* | subiect | ***Elevul** citește.* |
| | | nume predicativ | *Tatăl meu este **inginer**.* |
| | | atribut apozițional | *Prietenul meu, **Andrei**, a venit.* |
| Acuzativ | *pe cine? ce?* | complement direct | *Citesc **un roman**.* |
| Genitiv | *al, a, ai, ale cui?* | atribut genitival | *Cartea **elevului** e nouă.* |
| | | nume predicativ | *Cartea este **a elevului**.* |
| Dativ | *cui?* | complement indirect | *I-am dat premiul **elevului**.* |
| | | atribut în dativ | *Era nepot **unui rege**.* |
| Vocativ | — | fără funcție | ***Elevule**, vino!* |

---

### B. FUNCȚII CU PREPOZIȚIE

1. **Acuzativ:**
   - complement prepozițional: *Mă gândesc **la examen**.*
   - complement de agent: *Cartea este citită **de elev**.*
   - circumstanțial de loc: *Merg **la școală**.*
   - circumstanțial de timp: *Plecăm **după prânz**.*
   - circumstanțial de mod: *Muncește **cu sârguință**.*
   - circumstanțial de cauză: *Tremură **de frig**.*
   - circumstanțial de scop: *Economisește **pentru excursie**.*
   - atribut prepozițional: *Casa **de piatră** e veche.*
   - nume predicativ: *Casa este **de piatră**.*
2. **Genitiv:**
   - circumstanțial de loc: *S-a așezat **în fața clasei**.*
   - circumstanțial de cauză: *A căzut **din cauza poleiului**.*
   - complement prepozițional: *Au votat **împotriva deciziei**.*
   - atribut prepozițional: *Pomul **din fața casei** a rodit.*
3. **Dativ:**
   - circumstanțial de cauză: *A reușit **datorită muncii**.*
   - circumstanțial de mod: *A acționat **conform legii**.*
   - nume predicativ: *El este **asemenea tatălui** său.*

---

### C. PREPOZIȚIA CERE CAZUL

- **Acuzativ:** *la, pe, în, din, cu, de, pentru, fără, lângă, sub, spre, despre, de la, față de*
- **Genitiv:** *asupra, contra, împotriva, deasupra, înaintea, în fața, în jurul, din cauza, în ciuda*
- **Dativ:** *datorită, grație, mulțumită, conform, contrar, potrivit, asemenea*

La al doilea termen coordonat, genitivul primește articolul genitival, dativul nu:
- Corect: *împotriva alcoolului și **a** tutunului* (genitiv)
- Corect: *conform legilor și normelor* (dativ); Greșit: *conform legilor și a normelor*

---

### D. CONFUZII FRECVENTE

1. **Nominativ sau acuzativ?** Înlocuiește substantivul cu un pronume.
   - *Vine **trenul**.* → *Vine **el**.* → nominativ, subiect
   - *Aștept **trenul**.* → ***Îl** aștept.* → acuzativ, complement direct
2. **Genitiv sau dativ?** Formele sunt identice. Caută regentul.
   - *Caietul **elevului** e nou.* → regent substantiv, *al cui?* → genitiv (*un caiet **al** elevului*)
   - *I-am scris **elevului**.* → regent verb, *cui?* → dativ (dublat prin *i-*)
   - *Dau cartea **copilului**.* → ambele citiri sunt posibile: cartea lui (genitiv) sau îi dau lui (dativ)
3. **Întrebarea se pune de la regent.** În *S-a așezat în fața clasei*, substantivul *clasei* este în genitiv, dar grupul răspunde la *unde?*: este circumstanțial, nu atribut.

---

### E. MODEL DE ANALIZĂ

*Înaintea serbării, elevii clasei i-au dăruit profesoarei un album cu fotografii.*

- **înaintea serbării** — genitiv, cerut de prepoziția *înaintea*; circumstanțial de timp (*când?*)
- **elevii** — nominativ; subiect (*cine a dăruit?*)
- **clasei** — genitiv; atribut substantival genitival (*ai cui elevi?*)
- **profesoarei** — dativ; complement indirect (*cui?*), dublat prin *i-*
- **un album** — acuzativ; complement direct (*ce?*)
- **cu fotografii** — acuzativ cu prepoziția *cu*; atribut substantival prepozițional (*ce fel de album?*)

#### `LES-S8-04` — Posibilități combinatorii ale substantivului

- **tip:** lecție
- **parent:** `SES-S8`
- **status:** `present`
- **source:** [[MOR-005]]

### Conținut extras și normalizat

- **Definiție:** Posibilitățile combinatorii ale substantivului arată cu ce cuvinte se poate îmbina: ca **regent** (centru al grupului nominal) primește atribute; ca termen **subordonat** depinde de un verb, de un adjectiv, de alt substantiv etc.

---

### A. SUBSTANTIVUL CA REGENT

Determinanții substantivului au funcția de atribut:
1. **Atribut adjectival:** *elev **silitor***, ***această** carte*, ***doi** prieteni*
2. **Atribut substantival:**
   - genitival: *cartea **profesorului***
   - prepozițional: *rochie **de mătase***
   - apozițional: *Andrei, **colegul** meu, a venit.*
   - în dativ: *nepot **unui rege***
3. **Atribut pronominal:** *casa **ei***, *sfatul **acestuia***
4. **Atribut verbal:** *dorința **de a învăța***, *uneltele **de pescuit***
5. **Atribut adverbial:** *cursul **de mâine***
6. **Propoziție atributivă:** *Cartea / **pe care o citesc** / e captivantă./*

---

### B. SUBSTANTIVUL CA TERMEN SUBORDONAT

| Regent | Funcții | Exemple |
|---|---|---|
| verb | complement direct | *Citesc **o carte**.* |
| | complement indirect | *Îi scriu **bunicii**.* |
| | complement prepozițional | *Se teme **de câini**.* |
| | complement de agent | *Este lăudat **de profesor**.* |
| | circumstanțiale | *Locuiește **la munte**.* |
| adjectiv | complement prepozițional | *plin **de speranță**, demn **de laudă*** |
| | complement indirect | *util **elevilor*** |
| adverb | complement indirect | *A decis favorabil **echipei**.* |
| interjecție | complement direct | *Iată **casa**!* |
| | complement indirect | *Bravo **echipei**!* |
| substantiv | atribut | *acoperișul **casei*** |

**Subiectul** și **numele predicativ** se leagă tot de verb: ***Ana** este **elevă**.* Subiectul impune acordul verbului: ***Elevii** citesc.*

---

### C. ARTICULAREA DUPĂ PREPOZIȚIE

1. După o prepoziție care cere acuzativul, substantivul **fără determinanți** rămâne, de regulă, nearticulat: *Merg **la școală**.* / *Cartea e **pe masă**.*
2. Când are un determinant care îl individualizează, se articulează: *Merg **la școala** din sat.* / *Cartea e **pe masa** din bucătărie.*
3. **Excepții frecvente:**
   - după *cu*, la instrumente și mijloace de transport: *Scriu cu **stiloul**.* / *Vin cu **trenul**.*
   - la persoane bine cunoscute: *Merg la **bunica**.*

---

### D. ARTICULAREA PE LÂNGĂ ALȚI DETERMINANȚI

- Fără articol hotărât: ***acest** elev*, ***fiecare** elev*, ***ambii** elevi*, ***cei trei** elevi*
- Cu articol hotărât: *elevul **acesta***, ***toți** elevii*, ***amândoi** elevii*

- Greșit: *cei trei elevii*, *ambii elevii* / Corect: *cei trei elevi*, *ambii elevi*

---

### E. CONFUZII FRECVENTE

Aceeași îmbinare de cuvinte poate avea funcții diferite. Decide **regentul**.

1. *Teama **de câini** i-a trecut.* → regent substantiv → atribut
   *Se teme **de câini**.* → regent verb → complement prepozițional
2. *Drumul **la munte** a fost lung.* → *care drum?* → atribut
   *Pleacă **la munte**.* → *unde pleacă?* → circumstanțial de loc
3. *Era plin **de noroi**.* → regent adjectivul *plin* → complement prepozițional
   *O pată **de noroi** se vedea.* → regent substantiv → atribut

---

### F. MODEL DE ANALIZĂ

*Acești elevi dornici de aventură au plecat în excursia de la munte.*

- **elevi** — subiect; centrul grupului nominal *acești elevi dornici de aventură*
- **acești**, **dornici** — atribute adjectivale ale lui *elevi*
- **de aventură** — complement prepozițional al adjectivului *dornici*
- **au plecat** — predicat verbal
- **în excursia** — circumstanțial de loc; substantivul este articulat, pentru că are un determinant
- **de la munte** — atribut substantival prepozițional al lui *excursia* (*care excursie?*)

### `SES-S9-ART` — S9 — Articolul

- **tip:** sesiune
- **parent:** `[[CUR-03]]`
- **lessons:** [[LES-S9-ART-01]], [[LES-S9-ART-02]], [[LES-S9-ART-03]], [[LES-S9-ART-04]]
- **notes:**
  - „Articolul – Aplicații” și „Articolul – Exerciții” sunt materiale suplimentare, separate de cele 4 lecții declarate.

#### `LES-S9-ART-01` — Articolul hotărât

- **tip:** lecție
- **parent:** `SES-S9-ART`
- **status:** `present`
- **source:** [[MOR-003]]

### Conținut extras și normalizat

- **Definiție:** Articolul hotărât este partea de vorbire auxiliară care însoțește substantivul și arată că obiectul denumit este cunoscut, individualizat: *Am văzut **filmul**.* (un film știut de vorbitori). Nu are funcție sintactică proprie; se analizează împreună cu substantivul.
- **Poziție:** de regulă este **enclitic** (lipit la sfârșitul substantivului); forma *lui* poate fi și **proclitică** (așezată înaintea numelui).

---

### A. FORMELE ARTICOLULUI ENCLITIC

| Gen și număr | Nominativ-acuzativ | Genitiv-dativ |
|---|---|---|
| masculin singular | *-(u)l*, *-le*, *-a*: *omul*, *fratele*, *popa* | *-lui*: *omului*, *fratelui*; la unele în *-ă*, articolul *-i*: *popii* |
| neutru singular | *-(u)l*, *-le*: *scaunul*, *numele* | *-lui*: *scaunului*, *numelui* |
| feminin singular | *-a*: *casa*, *cartea*, *steaua* | *-i*: *casei*, *cărții*, *stelei* |
| masculin plural | *-i*: *oamenii*, *băieții* | *-lor*: *oamenilor*, *băieților* |
| feminin și neutru plural | *-le*: *casele*, *scaunele* | *-lor*: *caselor*, *scaunelor* |

- **Vocala de legătură:** după consoană, *-l* se leagă prin *-u-*: *om-u-l*. Dacă substantivul se termină în *-u*, se adaugă numai *-l*: *codru – codrul*, *leu – leul*.
- **Cu cratimă** se leagă la unele împrumuturi și la sigle: *site-ul*, *SMS-ul*.
- La femininele în *-ă*, articolul *-a* ia locul lui *-ă*: *casă – casa*. La unele apare un *-u-*: *stea – steaua*, *cafea – cafeaua*, *zi – ziua*.

---

### B. ARTICOLUL PROCLITIC *LUI*

Marchează genitivul și dativul înaintea:
- numelor masculine de persoană: *cartea **lui** Mihai*, *i-am scris **lui** Luca*;
- numelor feminine care nu se termină în *-a*: ***lui** Carmen*, ***lui** Lili*;
- numelor de luni: *zilele **lui** martie*;
- unor cuvinte ca *nenea, tanti, vodă*: *părerea **lui** nenea*.

Numele feminine în *-a* își schimbă terminația: *Mariei*, *Anei*, *Floricicăi*.

---

### C. GREȘELI FRECVENTE

1. ***lui* înaintea femininelor în *-a*:**
   - Greșit: *lui Maria*, *lui mama* / Corect: *Mariei*, *mamei*
2. **Lipsa lui *-l* în scris.** În vorbirea familiară, *-l* adesea nu se aude, dar se scrie:
   - Greșit: *omu*, *copilu* / Corect: *omul*, *copilul*
3. **Un *i* în minus sau în plus:** *copii* (nearticulat) / *copiii* (articulat)
   - Greșit: *Copii aleargă în curte.* / Corect: ***Copiii** aleargă în curte.*
   - Greșit: *niște membrii* / Corect: *niște membri*

---

### D. CONFUZII FRECVENTE

1. ***Lui*: articol sau pronume?**
   - *cartea **lui** Mihai* → articol hotărât (stă înaintea unui nume)
   - *cartea **lui*** → pronume personal (ține locul numelui)
2. **Plural nearticulat sau articulat?** Încearcă să pui *niște* înainte. Dacă se potrivește, substantivul este nearticulat.
   - *Visăm la **concedii** frumoase.* → nearticulat (*niște concedii*); articulat: *concediile*
   - *Mă gândesc la **anii** de odinioară.* → articulat
3. **Substantiv provenit prin articulare:** articolul poate transforma alte părți de vorbire în substantive: *frumos – **frumosul***, *bine – **binele***.

---

### E. MODEL DE ANALIZĂ

*Fratele lui Mihai a citit cărțile bunicii.*

- **fratele** — substantiv articulat cu *-le*, masculin, singular, nominativ; subiect
- **lui Mihai** — substantiv propriu în genitiv, marcat de articolul hotărât proclitic *lui*; atribut substantival genitival
- **a citit** — predicat verbal
- **cărțile** — substantiv articulat cu *-le*, feminin, plural, acuzativ; complement direct
- **bunicii** — substantiv articulat cu *-i* (*unei bunici → bunicii*), feminin, singular, genitiv; atribut substantival genitival

#### `LES-S9-ART-02` — Articolul nehotărât

- **tip:** lecție
- **parent:** `SES-S9-ART`
- **status:** `present`
- **source:** [[MOR-003]]

### Conținut extras și normalizat

- **Definiție:** Articolul nehotărât este partea de vorbire auxiliară care prezintă obiectul denumit în mod general, fără să îl individualizeze: ***Un** copil plânge.* (nu știm care)
- **Poziție:** este întotdeauna **proclitic**, adică stă înaintea substantivului. Nu are funcție sintactică.

---

### A. FORMELE ARTICOLULUI NEHOTĂRÂT

| Gen și număr | Nominativ-acuzativ | Genitiv-dativ |
|---|---|---|
| masculin și neutru singular | ***un** băiat*, ***un** scaun* | ***unui** băiat*, ***unui** scaun* |
| feminin singular | ***o** fată*, ***o** carte* | ***unei** fete*, ***unei** cărți* |
| plural, toate genurile | ***niște** băieți*, ***niște** fete* | ***unor** băieți*, ***unor** fete* |

- După *unei*, substantivul feminin are de obicei forma de plural: *două cărți – unei cărți*, *două case – unei case*.
- Articolul se poate uni cu prepozițiile *în*, *din*, *prin*: *într-**un** sat*, *dintr-**o** carte*, *printr-**o** pădure*.
- Între articol și substantiv poate sta un adjectiv: ***un** frumos apus*.

---

### B. LA CE FOLOSEȘTE

1. **Introduce ceva nou în discurs.** Când revine, substantivul primește articol hotărât: *Am văzut **un** câine. **Câinele** era rănit.*
2. **Formează substantive** din alte părți de vorbire: ***un** înțelept*, ***un** nimic*.
3. **Dă sens comun unui nume propriu:** *Muzeul a cumpărat **un** Grigorescu.* (= un tablou de Grigorescu)

---

### C. VALORILE LUI *UN* ȘI *O*

1. **Articol nehotărât:** *Pe stradă trecea **o** femeie.* (nu contează numărul)
2. **Numeral cardinal:** *Am **un** frate și două surori.* / *A greșit doar **o** literă.* (contează numărul; se poate spune *un singur*, *o singură*)
3. **Adjectiv pronominal nehotărât**, în pereche cu *alt*, *altul*, *alta*: ***Un** elev întreabă, altul răspunde.*
4. **Pronume personal** (numai *o*): ***O** aștept pe Ana.* (ține locul unui nume; stă pe lângă verb)

---

### D. VALORILE LUI *NIȘTE*

- **Articol nehotărât**, înaintea unui substantiv la **plural**: ***niște** elevi*, ***niște** cărți*.
- **Adjectiv pronominal nehotărât**, înaintea unui substantiv la **singular** care nu se numără: ***niște** brânză*, ***niște** lapte* (= o cantitate de).

**Test:** uită-te la numărul substantivului. *Niște cărți*: plural, deci articol. *Niște lapte*: singular, nume de materie, deci adjectiv pronominal.

---

### E. GREȘELI FRECVENTE

1. **Două articole la același substantiv:**
   - Greșit: *un omul*, *niște copiii* / Corect: *un om*, *niște copii*
2. ***La* în locul dativului:**
   - Greșit: *Am dat cartea la un coleg.* / Corect: *I-am dat cartea **unui** coleg.*
3. **Forma feminină după *unei*:**
   - Greșit: *unei școală* / Corect: *unei școli*

---

### F. MODEL DE ANALIZĂ

*Un băiat și două fete au adus niște scoici unei profesoare.*

- **un** — numeral cardinal cu valoare adjectivală (este pus alături de *două*); atribut adjectival
- **băiat**, **fete** — subiect multiplu
- **niște** — articol nehotărât, plural, acuzativ (*o scoică – niște scoici*); fără funcție sintactică
- **scoici** — complement direct (*ce au adus?*)
- **unei** — articol nehotărât, feminin, singular, dativ; fără funcție sintactică
- **profesoare** — complement indirect (*cui au adus?*)

#### `LES-S9-ART-03` — Articolul genitival

- **tip:** lecție
- **parent:** `SES-S9-ART`
- **status:** `present`
- **source:** [[MOR-003]]

### Conținut extras și normalizat

- **Definiție:** Articolul genitival (numit și posesiv) leagă un substantiv sau un pronume în genitiv ori un adjectiv posesiv de substantivul care denumește obiectul posedat: *un caiet **al** elevului*, *o carte **a** mea*. Nu are funcție sintactică proprie.

---

### A. FORMELE ARTICOLULUI GENITIVAL

| Obiectul posedat | Forma | Exemple |
|---|---|---|
| masculin și neutru singular | *al* | *un coleg **al** Anei*, *un caiet **al** Anei* |
| feminin singular | *a* | *o carte **a** Anei* |
| masculin plural | *ai* | *niște colegi **ai** Anei* |
| feminin și neutru plural | *ale* | *niște cărți **ale** Anei*, *niște caiete **ale** Anei* |

La genitiv-dativ plural există forma rară *alor*: *Le-am scris **alor** mei.*

---

### B. REGULA DE ACORD

Articolul genitival se acordă în gen și număr cu **obiectul posedat**, nu cu posesorul:
- *o carte **a** elevilor* → *a*, pentru că *o carte* este feminin singular
- *niște pantofi **ai** fetei* → *ai*, pentru că *pantofi* este masculin plural

**La pronumele relativ *care*** se fac două acorduri: articolul cu obiectul posedat, care urmează; *cărui / cărei / căror* cu posesorul, aflat înainte:
- *băiatul **a cărui** soră cântă* (*a* – *soră*; *cărui* – *băiatul*)
- *fata **al cărei** frate cântă* (*al* – *frate*; *cărei* – *fata*)

---

### C. CÂND APARE ȘI CÂND LIPSEȘTE

**Lipsește** când genitivul stă imediat după un substantiv articulat hotărât: *cartea elevului*, *cartea mea*. Lipsește și imediat după prepozițiile cu genitivul: *asupra elevului*.

**Apare:**
1. după un substantiv nearticulat sau cu articol nehotărât: *o carte **a** elevului*, *acest coleg **al** meu*;
2. când între substantiv și genitiv se află alt cuvânt: *cartea nouă **a** elevului*;
3. la al doilea genitiv coordonat: *părinții Anei și **ai** Mariei*, *împotriva alcoolului și **a** tutunului*;
4. după verbul *a fi*: *Cartea este **a** elevului.*
5. când posesivul stă înaintea substantivului: ***al** meu copil*.

**În structura altor cuvinte:** *al*, *a* fac parte din numeralul ordinal (***al** doilea*, ***a** treia*), iar *al, a, ai, ale* fac parte din pronumele posesiv (***Al meu** e mai nou.*). Acolo nu se analizează separat.

---

### D. GREȘELI FRECVENTE

- Greșit: *un prieten a lui Dan* / Corect: *un prieten **al** lui Dan*
- Greșit: *niște colegi a mei* / Corect: *niște colegi **ai** mei*
- Greșit: *fata a cărui frate cântă* / Corect: *fata **al cărei** frate cântă*
- Greșit: *împotriva alcoolului și tutunului* / Corect: *împotriva alcoolului și **a** tutunului*

---

### E. CONFUZII FRECVENTE

1. **Valorile lui *a*:**
   - *o poezie **a** poetului* → articol genitival (la plural: *poezii **ale** poetului*)
   - *Ana **a** plecat.* → verb auxiliar
   - *dorința de **a** pleca* → marca infinitivului
   - *Miroase **a** tei.* → prepoziție
2. **Valorile lui *ai*:**
   - *colegi **ai** Anei* → articol genitival
   - ***Ai** plecat devreme.* → verb auxiliar / ***Ai** o carte.* → verb predicativ

**Test:** schimbă numărul obiectului posedat. Dacă forma se schimbă (*a – ale*, *al – ai / ale*), este articol genitival.

---

### F. MODEL DE ANALIZĂ

*O colegă a Mariei a recitat două poezii ale poetului.*

- **a** (*a Mariei*) — articol genitival, feminin, singular; acordat cu *colegă*
- **Mariei** — substantiv propriu în genitiv; împreună cu *a*, atribut substantival genitival
- **a recitat** — predicat verbal; aici *a* este verb auxiliar
- **ale** — articol genitival, feminin, plural; acordat cu *poezii*
- **poetului** — substantiv comun în genitiv; împreună cu *ale*, atribut substantival genitival

#### `LES-S9-ART-04` — Articolul demonstrativ

- **tip:** lecție
- **parent:** `SES-S9-ART`
- **status:** `present`
- **source:** [[MOR-003]]

### Conținut extras și normalizat

- **Definiție:** Articolul demonstrativ (numit și adjectival) este partea de vorbire auxiliară care leagă un adjectiv de substantivul determinat (*omul **cel** bun*) sau ajută la substantivizarea unui adjectiv (***cei** harnici*). Nu are funcție sintactică proprie.

---

### A. FORMELE ARTICOLULUI DEMONSTRATIV

| Gen și număr | Nominativ-acuzativ | Genitiv-dativ |
|---|---|---|
| masculin și neutru singular | *băiatul **cel** harnic* | *băiatului **celui** harnic* |
| feminin singular | *fata **cea** harnică* | *fetei **celei** harnice* |
| masculin plural | *băieții **cei** harnici* | *băieților **celor** harnici* |
| feminin și neutru plural | *fetele **cele** harnice* | *fetelor **celor** harnice* |

Articolul se acordă cu substantivul în gen, număr și caz.

---

### B. CÂND SE FOLOSEȘTE

1. **Leagă de substantiv** un adjectiv sau o locuțiune adjectivală: *zâna **cea** isteață*, *omul **cel** cu dare de mână*.
2. **Formează superlativul relativ:** ***cel** mai bun elev*, ***cea** mai pricepută colegă*.
3. **Substantivizează** adjective și numerale: ***Cei** harnici vor reuși.* / ***Cei** doi au plecat.* / ***Cea** de-a doua a renunțat.*
4. **Stă înaintea numeralului cardinal** care determină un substantiv: ***cei** trei copii*.
5. **Intră în nume proprii:** *Ștefan **cel** Mare*, *Mircea **cel** Bătrân*, *Ecaterina **cea** Mare*.

---

### C. NORMĂ ȘI GREȘELI FRECVENTE

1. **Acordul în genitiv-dativ:**
   - Greșit: *fetei cea harnică* / Corect: *fetei **celei** harnice*
   - Greșit: *celei mai bună eleve* / Corect: *celei mai **bune** eleve*
2. **Numele cu *lui*:** după *lui*, *cel* nu se schimbă: *domnia lui Ștefan **cel** Mare*.
3. **Substantivul de după *cei* + numeral** este nearticulat:
   - Greșit: *cei șapte miniștrii* / Corect: *cei șapte miniștri*
4. **La superlativul adverbului**, *cel* este invariabil:
   - Greșit: *Ele aleargă cele mai repede.* / Corect: *Ele aleargă **cel** mai repede.*
   - Corect: *elevii **cel** mai bine pregătiți* (superlativul lui *bine*), dar *elevii **cei** mai buni* (superlativul lui *bun*)

---

### D. ARTICOL SAU PRONUME?

*Cel, cea, cei, cele* sunt **pronume demonstrative** când înseamnă *acela, aceea, aceia, acelea* și țin locul unui substantiv. Atunci au funcție sintactică. De obicei sunt urmate de *care* sau de o prepoziție.

| Enunț | Valoare |
|---|---|
| *Elevul **cel** harnic a câștigat.* | articol: leagă adjectivul de substantiv |
| ***Cel** harnic este felicitat.* | articol: substantivizează adjectivul |
| ***Cel** de acolo este fratele meu.* | pronume (= *acela*), subiect |
| ***Cea** care vine e sora mea.* | pronume (= *aceea*), subiect |
| *Poetul adevărat, **cel** care ne emoționează, nu moare.* | pronume, atribut pronominal apozițional |

**Test:** înlocuiește cu *acela* și vezi ce urmează.
- Urmează un adjectiv sau un numeral (și ordinal: *cea de-a doua*) → articol.
- Urmează *care* sau o prepoziție, iar cuvântul ține locul unui substantiv → pronume.
- **Atenție:** în *omul **cel** cu dare de mână*, *cel* stă între substantiv și o locuțiune adjectivală, fără virgulă: este articol.

---

### E. MODEL DE ANALIZĂ

*Cei curajoși au urcat pe vârful cel mai înalt, iar cei din vale au așteptat.*

- **cei** (*curajoși*) — articol demonstrativ, masculin, plural, nominativ; fără funcție sintactică
- **(cei) curajoși** — adjectiv substantivizat; subiect al verbului *au urcat*
- **pe vârful** — circumstanțial de loc (*unde?*)
- **cel mai înalt** — adjectiv la superlativ relativ, format cu articolul *cel*; atribut adjectival
- **cei** (*din vale*) — pronume demonstrativ (= *aceia*), masculin, plural, nominativ; subiect al verbului *au așteptat*
- **din vale** — atribut substantival prepozițional al lui *cei*

### `SES-S9-ADJ` — S9 — Adjectivul

- **tip:** sesiune
- **parent:** `[[CUR-03]]`
- **lessons:** [[SUP-S9-ADJ-01]], [[SUP-S9-ADJ-02]]
- **notes:**
  - Pagina afișează 2 teste/aplicații, dar nu listează lecții propriu-zise; ele nu intră în numărul lecțiilor.

#### `SUP-S9-ADJ-01` — Adjectivul – Aplicații

- **tip:** material suplimentar
- **parent:** `SES-S9-ADJ`
- **status:** `present`
- **source:** [[MOR-004]]

### Conținut extras și normalizat

- **Definiție:** Această secțiune oferă o sinteză aplicată privind identificarea, acordul și clasificarea adjectivelor în enunțuri complexe, evidențiind capcanele gramaticale frecvente la examene.

---

### A. CAPCANE DE ACORD ÎN GEN, NUMĂR ȘI CAZ

1. **Adjectivul determină două sau mai multe substantive de genuri diferite:**
   - Substantive feminine + masculine (persoane): adjectivul ia forma de **masculin plural**:
     - *Băiatul și fata sunt **atenți**.*
   - Substantive feminine + neutre (lucruri): adjectivul ia forma de **feminin/neutru plural**:
     - *Băncile (fem.) și scaunele (neutru) sunt **noi**.*
   - Două substantive neutre, la singular, cer acordul adjectivului la plural:
     - *Dulapul și scaunul sunt **vopsite**.*
   - Pentru substantive de genuri diferite care denumesc lucruri, acordul poate depinde de număr și de ordinea termenilor; nu se aplică automat regula pentru persoane.
2. **Adjective invariabile (fără flexiune):**
   - Nu își schimbă forma niciodată, indiferent de genul, numărul sau cazul substantivului:
     - *bluză **gri**, pantaloni **gri**, pantofi **gri**;*
     - *fată **cumsecade**, băieți **cumsecade**;*
     - *rochii **bordo**, mașini **bej**, cafea **maro**;*
     - *neologisme terminate în „-ce”: **eficace**, **motrice**, **perspicace**.*

---

### B. DIFERENȚIEREA ADJECTIVELOR DE ALTE PĂRȚI DE VORBIRE (CONVERSIUNE)

- **Adjectiv vs. Adverb:**
  - *Cântecul este **frumos**.* (determină substantivul *cântecul* = adjectiv, nume predicativ).
  - *Ea cântă **frumos**.* (determină verbul *cântă* = adverb de mod, circumstanțial de mod).
- **Adjectiv provenit din participiu (adjectiv participial):**
  - *Cartea este **citită** de elev.* (diateză pasivă: *este citită* = predicat verbal).
  - *Cartea **citită** zace pe masă.* (adjectiv participial cu funcție de atribut adjectival).

#### `SUP-S9-ADJ-02` — Adjectivul – Gradele de comparație

- **tip:** material suplimentar
- **parent:** `SES-S9-ADJ`
- **status:** `present`
- **source:** [[MOR-004]]

### Conținut extras și normalizat

- **Definiție:** Gradele de comparație arată măsura în care un obiect are o însușire, singur sau în comparație cu altele. Schema de mai jos cuprinde și mijloacele expresive ale superlativului absolut, și adjectivele care nu admit comparație.

---

### A. MATRICEA GRADELOR DE COMPARAȚIE

1. **Pozitiv:** *un munte înalt*.
2. **Comparativ:**
   - **De superioritate:** *mai înalt*;
   - **De egalitate:** *la fel de înalt, tot atât de înalt, deopotrivă de înalt*;
   - **De inferioritate:** *mai puțin înalt*.
3. **Superlativ:**
   - **Relativ (de superioritate/inferioritate):** *cel mai înalt, cel mai puțin înalt*;
   - **Absolut:**
     - Cu adverbe de mod: *foarte înalt, tare înalt, prea înalt*;
     - Mijloace expresive și stilistice: *nemaipomenit de înalt, nespus de înalt, extraordinar de înalt, înalt-înalt, înalt din cale-afară, o frumusețe de fată*.

---

### B. ADJECTIVE FĂRĂ GRADE DE COMPARAȚIE (GREȘELI FRECVENTE)

Sunt greșite formulările precum *„cel mai optim”*, *„mai complet”*, *„foarte perfect”*. Următoarele categorii nu admit comparație:
- Însușiri absolute: *mort, viu, rotund, pătrat, triunghiular, complet, întreg, unic, egal*;
- Forme latinești de comparativ sau superlativ: *superior, inferior, anterior, posterior, interior, exterior, optim, maxim, minim, suprem, extrem*;
- Termeni tehnici și științifici: *acvatic, terestru, electric, feroviar, oxigenat*.

### `SES-S10` — S10 — Numeralul

- **tip:** sesiune
- **parent:** `[[CUR-03]]`
- **lessons:** [[LES-S10-01]], [[LES-S10-02]]

#### `LES-S10-01` — Tipuri de numeral

- **tip:** lecție
- **parent:** `SES-S10`
- **status:** `present`
- **source:** [[MOR-001]]

### Conținut extras și normalizat

- **Definiție:** Numeralul este partea de vorbire flexibilă care exprimă un număr, numărul obiectelor sau ordinea lor prin numărare.

---

### A. TIPURI DE NUMERAL

| Tip | Ce arată | Exemple |
| --- | --- | --- |
| cardinal | un număr | *unu*, *doi*, *paisprezece*, *douăzeci și trei*, *o sută* |
| ordinal | locul într-o serie | *primul*, *întâi*, *al doilea*, *a doua*, *al zecelea* |
| colectiv | însoțirea, grupul | *amândoi*, *ambii*, *toți trei*, *tustrei*, *câteșitrei* |
| multiplicativ | de câte ori crește ceva | *dublu*, *triplu*, *întreit*, *înzecit* |
| distributiv | împărțirea în grupuri egale | *câte unu*, *câte doi*, *doi câte doi* |
| fracționar | o parte dintr-un întreg | *o doime*, *o treime*, *un sfert*, *trei optimi* |
| adverbial | de câte ori se face ceva | *o dată*, *de două ori*, *de zece ori* |

- Cardinalul este **simplu** (*trei*, *zece*, *o sută*) sau **compus** (*unsprezece*, *patruzeci și cinci*).
- Fracționarul se comportă ca un substantiv: *O treime din elevi a lipsit.*

---

### B. VALORILE NUMERALULUI

1. **Substantivală** — stă singur, în locul substantivului: ***Doi** au sosit.*
2. **Adjectivală** — însoțește un substantiv: ***Doi** elevi au sosit.*
3. **Adverbială** — determină un verb, un adjectiv sau un adverb: *A muncit **dublu**.*

---

### C. FORME

| Nominativ-acuzativ | Genitiv | Dativ |
| --- | --- | --- |
| *doi elevi*, *două eleve* | *a doi elevi*, *a două eleve* | *la doi elevi*, *la două eleve* |
| *cei doi*, *cele două* | *celor doi*, *celor două* | *celor doi*, *celor două* |
| *ambii*, *ambele* | *ambilor*, *ambelor* | *ambilor*, *ambelor* |
| *amândoi*, *amândouă* | *amândurora* | *amândurora* |
| *al doilea*, *a doua* | *celui de-al doilea*, *celei de-a doua* | *celui de-al doilea*, *celei de-a doua* |

- Înaintea substantivului se spune *amânduror*: *amânduror elevilor*. Singur sau după substantiv: *amândurora*.
- **Articolul substantivului:** *ambii **elevi***, dar *amândoi **elevii***.
  - Greșit: *ambii elevii*, *amândoi elevi* / Corect: *ambii elevi*, *amândoi elevii*

---

### D. FUNCȚII SINTACTICE

1. **Subiect:** ***Trei** au lipsit.*
2. **Nume predicativ:** *Noi suntem **patru**.*
3. **Atribut adjectival:** *Am citit **două** romane.* / *Stă la etajul **al treilea**.*
4. **Atribut genitival:** *Părerea **amândurora** contează.*
5. **Complement direct:** *I-am felicitat **pe amândoi**.*
6. **Complement indirect:** *Le-am oferit **amândurora** premii.*
7. **Complement prepozițional:** *Mă bazez **pe amândoi**.*
8. **Circumstanțial:** de timp — *Vine **la opt**.*; de loc — *S-a așezat **între cei doi**.*; de mod — *A repetat **de două ori**.*

---

### E. CONFUZII FRECVENTE

1. **Numeral sau substantiv?** *Am **zece** caiete.* → numeral / *Am luat **un zece**.* → substantiv (nota), cu articol
   - *Costă **două sute** de lei.* → numeral / *Au venit **sute** de oameni.* → substantiv, cu sens aproximativ
2. **Numeral sau adjectiv?** *Primul* este numeral ordinal. *Ultimul* este adjectiv: nu arată un număr.
3. **Numeral sau adverb?** *clasa **întâi*** → numeral / ***Întâi** citești, apoi scrii.* → adverb (= mai întâi)

---

### F. MODEL DE ANALIZĂ

*Amândoi frații au sosit în a doua zi, iar patru dintre colegi au venit doi câte doi.*

- **amândoi** — numeral colectiv, valoare adjectivală, masculin, plural, nominativ; atribut adjectival (*care frați?*)
- **a doua** — numeral ordinal, valoare adjectivală, feminin, singular, acuzativ; atribut adjectival (*a câta zi?*)
- **patru** — numeral cardinal, valoare substantivală, nominativ; subiect (*cine a venit?*)
- **doi câte doi** — numeral distributiv, valoare adverbială; circumstanțial de mod (*cum au venit?*)

#### `LES-S10-02` — Numeralul. Alte aspecte

- **tip:** lecție
- **parent:** `SES-S10`
- **status:** `present`
- **source:** [[MOR-001]]

### Conținut extras și normalizat

- **Definiție:** Pe lângă tipurile de bază, numeralul ridică trei probleme: **repetarea** și **aproximarea**, **valorile cuvintelor** *un* și *o*, **scrierea și acordul** formelor.

---

### A. NUMERALUL ADVERBIAL (DE REPETIȚIE)

Arată de câte ori se face o acțiune sau de câte ori o însușire este mai mare: *o dată*, *de două ori*, *de zece ori*.
- **Circumstanțial de mod:** *A repetat **de două ori**.* / *Curtea este **de trei ori** mai mare.*
- **Atribut adverbial**, pe lângă un substantiv provenit din verb: *Cititul **de două ori** ajută memoria.*

---

### B. EXPRIMAREA APROXIMĂRII

- Cu un cuvânt ajutător: *vreo zece*, *circa douăzeci*, *aproximativ treizeci*, *la o sută de oameni*.
- Cu două numerale legate prin cratimă: *doi-trei elevi*, *zece-cincisprezece zile*.
- Ajunge un singur cuvânt de aproximare. Greșit: *în jur de vreo zece* / Corect: *în jur de zece* sau *vreo zece*

---

### C. VALORILE LUI *UN* ȘI *O*

| Valoare | Exemplu | Test |
| --- | --- | --- |
| numeral cardinal | *Am mâncat **un** măr și două piersici.* / *Doar **o** elevă a venit.* | se opune altui număr; merge „un singur” |
| articol nehotărât | *Am văzut **un** film.* | la plural devine *niște* |
| adjectiv pronominal nehotărât | ***O** studentă citea, alta desena.* | în pereche cu *altul*, *alta* |
| pronume personal (*o*) | ***O** cunosc pe Maria.* | = pe ea; complement direct |
| verb auxiliar (*o*) | ***O** să plec mâine.* | formează viitorul |

- În locuțiuni ca *a luat-o la fugă*, *o* nu are funcție sintactică.
- *Unu* este numeral, *unul* este pronume nehotărât: *A venit **unu**, nu doi.* / *A venit **unul**, nu altul.*

---

### D. SCRIERE ȘI ACORD

1. **Genul:** *doisprezece băieți*, *douăsprezece fete*; *douăzeci și doi de lei*, *douăzeci și două de pagini*.
   - Greșit: *doisprezece fete*, *ora doisprezece* / Corect: *douăsprezece fete*, *ora douăsprezece*
2. **Unu sau una la sfârșit:** *douăzeci și unu de elevi*, *douăzeci și una de eleve*.
3. **Prepoziția *de*:** ne uităm la ultimele două cifre.
   - 1–19: fără *de* — *nouăsprezece cărți*, *o sută paisprezece elevi*
   - 20–99 și sutele, miile întregi: cu *de* — *douăzeci de cărți*, *o sută de elevi*
4. **Forme corecte:** *paisprezece*, *șaisprezece*, *optsprezece*, *șaizeci*; *al optulea*, *al nouălea*.
   - Greșit: *patrusprezece*, *șasesprezece*, *al optălea* / Corect: *paisprezece*, *șaisprezece*, *al optulea*
5. **Întâi:** după substantiv rămâne neschimbat: *clasa întâi*, *clasei întâi*. Înainte se acordă: *întâia clasă*, *întâii clase*. Forma *clasa întâia* este familiară.
6. **Ordinalele se acordă:** *etajul al doilea*, *clasa a doua*, *clasa a douăsprezecea*. Cu cifre: *al II-lea*, *a II-a*.

---

### E. CONFUZII FRECVENTE

- *Am citit **o dată** poezia.* → numeral adverbial (o singură dată, nu de două ori)
- *A fost **odată** un împărat.* → adverb (= cândva)
- *1 Decembrie este **o dată** importantă.* → articol + substantiv (= zi din calendar)

---

### F. MODEL DE ANALIZĂ

*Doar o elevă a recitat poezia de trei ori, iar vreo zece colegi au ascultat-o.*

- **o** (elevă) — numeral cardinal, valoare adjectivală, feminin, singular, nominativ; atribut adjectival. Adverbul *doar* arată că se numără.
- **de trei ori** — numeral adverbial; circumstanțial de mod
- **zece** — numeral cardinal, valoare adjectivală; atribut adjectival. *Vreo* este adverb și arată aproximarea.
- **-o** (au ascultat-o) — pronume personal, acuzativ; complement direct

### `SES-S11` — S11 — Pronumele, partea I

- **tip:** sesiune
- **parent:** `[[CUR-03]]`
- **lessons:** [[LES-S11-01]], [[LES-S11-02]], [[LES-S11-03]], [[LES-S11-04]], [[LES-S11-05]]

#### `LES-S11-01` — Pronumele personal

- **tip:** lecție
- **parent:** `SES-S11`
- **status:** `present`
- **source:** [[MOR-002]]

### Conținut extras și normalizat

- **Definiție:** Pronumele personal este partea de vorbire flexibilă care desemnează persoanele legate de comunicare: cine vorbește (persoana I), cu cine se vorbește (persoana a II-a), despre cine sau despre ce se vorbește (persoana a III-a).

---

### A. FORMELE PRONUMELUI PERSONAL

| Nominativ | Acuzativ accentuat | Acuzativ neaccentuat | Dativ accentuat | Dativ neaccentuat |
|---|---|---|---|---|
| eu | (pe) mine | mă, m- | mie | îmi, mi |
| tu | (pe) tine | te | ție | îți, ți |
| el | (pe) el | îl, l- | lui | îi, i |
| ea | (pe) ea | o | ei | îi, i |
| noi | (pe) noi | ne | nouă | ne, ni |
| voi | (pe) voi | vă, v- | vouă | vă, v-, vi |
| ei | (pe) ei | îi, i- | lor | le, li |
| ele | (pe) ele | le | lor | le, li |

- **Genitiv:** numai la persoana a III-a: *(al, a, ai, ale) lui, ei, lor*.
- **Vocativ:** numai la persoana a II-a: *tu!*, *voi!*
- ***Dânsul, dânsa, dânșii, dânsele*** sunt tot pronume personale, de persoana a III-a.

---

### B. FUNCȚII SINTACTICE

1. **Subiect:** ***Ea** a sosit prima.*
2. **Nume predicativ:** *Câștigătorul este **el**.*
3. **Complement direct:** ***Îl** ajut **pe el**.*
4. **Complement indirect:** ***Îmi** spune **mie**.*
5. **Complement prepozițional:** *Mă bazez **pe tine**.*
6. **Complement de agent:** *Afișul a fost desenat **de ea**.*
7. **Atribut pronominal:** *Părerea **lui** contează.* (genitiv) / *Cadoul **de la ea** mi-a plăcut.* (acuzativ) / ***I**-am cunoscut fratele.* (dativ posesiv: fratele lui sau al ei)
8. **Circumstanțial:** *Am mers **la ei**.* (de loc) / *Din cauza **lui** am întârziat.* (de cauză) / *Aleargă mai repede **decât mine**.* (de mod)

**Fără funcție sintactică** sunt vocativul (*Tu, vino aici!*) și dativul etic, care exprimă doar participarea afectivă: ***Mi ți**-l prinde și **mi ți**-l ceartă.*

---

### C. SCRIEREA CU CRATIMĂ

| Pronume + verb | Alt cuvânt |
|---|---|
| ***I-a** dat cartea.* | ***Ia** cartea!* (verbul *a lua*) |
| ***V-a** chemat.* | ***Va** veni.* (auxiliar de viitor) |
| ***Ne-am** întâlnit.* | *Îmi este **neam**.* (rudă) |
| ***L-a** văzut.* | *Merge **la** școală.* (prepoziție) |
| ***M-ai** ajutat.* | ***Mai** vreau.* (adverb) |

**Testul:** pune verbul la prezent. Dacă apare un pronume, scrii cu cratimă: *v-a chemat* → *vă cheamă*; *i-a dat* → *îi dă*. La fel se scrie *le-am spus* (*le spun*).

---

### D. GREȘELI FRECVENTE

- Greșit: *mai înalt decât eu* / Corect: *mai înalt **decât mine***
- Greșit: *Ajut pe el.* / Corect: ***Îl** ajut pe el.*
- Greșit: *Iei au plecat.* / Corect: ***Ei** au plecat.* (*iei* este verb: *tu iei*)

---

### E. CONFUZII FRECVENTE

1. ***ne, vă*:** ***Ne** vede.* (*pe cine?* → acuzativ, CD) / ***Ne** scrie.* (*cui?* → dativ, CI)
2. ***îi*:** ***Îi** văd pe colegi.* (plural, CD) / ***Îi** scriu colegului.* (singular, CI)
3. ***le*:** ***Le** văd pe colege.* (CD) / ***Le** scriu colegelor.* (CI)
4. ***o*:** ***O** aștept.* (pronume: *pe ea*) / *Aștept **o** colegă.* (articol, lângă un substantiv)
5. ***lui*:** *cartea **lui*** (pronume) / *cartea **lui** Ion* (articol, lângă un nume)

---

### F. MODEL DE ANALIZĂ

*I-am spus Mariei / că o aștept lângă ei./*

- **i-** — persoana a III-a singular, feminin, dativ, formă neaccentuată; complement indirect, dublat prin *Mariei*
- **o** — persoana a III-a singular, feminin, acuzativ, formă neaccentuată; complement direct
- **(lângă) ei** — persoana a III-a plural, masculin, acuzativ cu prepoziție, formă accentuată; circumstanțial de loc

#### `LES-S11-02` — Pronumele personal de politețe

- **tip:** lecție
- **parent:** `SES-S11`
- **status:** `present`
- **source:** [[MOR-002]]

### Conținut extras și normalizat

- **Definiție:** Pronumele personal de politețe (reverențial) arată respectul vorbitorului față de persoana cu care vorbește sau despre care vorbește. Are forme numai pentru persoanele a II-a și a III-a.

---

### A. FORMELE PRONUMELUI DE POLITEȚE

| Persoana | Nominativ-acuzativ | Genitiv-dativ | Abrevieri |
|---|---|---|---|
| a II-a sg. | dumneata | dumitale | d-ta, d-tale |
| a II-a pl. | dumneavoastră | dumneavoastră | dv., dvs. (rar: d-voastră) |
| a III-a sg. m. | dumnealui | dumnealui | d-lui |
| a III-a sg. f. | dumneaei | dumneaei | — |
| a III-a pl. | dumnealor | dumnealor | d-lor |

- *Dumneavoastră* se folosește și pentru o singură persoană: *Dumneavoastră sunteți noul profesor?*
- *Dumneasa* (genitiv-dativ *dumisale*) este o formă învechită.
- DOOM 3 înregistrează și pronumele scrise cu literă mică și cu cratimă *domnia-ta, domnia-sa, domnia-voastră* (genitiv-dativ: *domniei-tale, domniei-sale, domniei-voastre*).

---

### B. GRADE DE POLITEȚE

1. **Fără marcă de politețe** (pronume personale): *tu, el, ea*
2. **Politețe medie:** *dumneata, dumnealui, dumneaei*
3. **Politețe ridicată:** *dumneavoastră, domnia-sa*
4. **Adresare oficială sau solemnă:** locuțiuni pronominale de politețe

**Locuțiunile pronominale de politețe** se scriu cu majusculă la ambele cuvinte: *Excelența Voastră* (ambasadori, miniștri), *Majestatea Sa* (regi), *Sfinția Sa* (fețe bisericești), *Măria Ta* (domnitori, în texte istorice). După DOOM 3, *Domnia Sa*, scris astfel, se referă la un domnitor sau la un boier; pentru o persoană de astăzi se scrie *domnia-sa*.

---

### C. ACORDUL

- *Dumneavoastră* cere verbul la **persoana a II-a plural**, chiar dacă vorbim cu o singură persoană: *Dumneavoastră **sunteți** directorul?*
- *Dumneata* cere **persoana a II-a singular**: *Dumneata **ești** vecinul nostru.*
- *Dumnealui, dumneaei* cer **persoana a III-a singular**: *Dumneaei **este** medic.*
- Adjectivul arată genul și numărul real: *Sunteți **mulțumit**, domnule?* / *Sunteți **mulțumită**, doamnă?* / *Sunteți **mulțumiți**, domnilor?*

---

### D. FUNCȚII SINTACTICE

1. **Subiect:** ***Dumnealui** a semnat.*
2. **Nume predicativ:** *Câștigătoarea este **dumneaei**.*
3. **Complement direct:** *Vă caut **pe dumneavoastră**.*
4. **Complement indirect:** *Ți-am scris **dumitale**.*
5. **Complement prepozițional:** *Contez **pe dumneavoastră**.*
6. **Atribut pronominal genitival:** *Părerea **dumneaei** contează.*

---

### E. GREȘELI FRECVENTE

- Greșit: *Dumneavoastră este martor.* / Corect: *Dumneavoastră **sunteți** martor.*
- Greșit: *Dumneavoastră a semnat?* / Corect: *Dumneavoastră **ați** semnat?*
- Greșit: *Dumneata sunteți amabil.* / Corect: *Dumneata **ești** amabil.* sau *Dumneavoastră **sunteți** amabil.*

---

### F. CONFUZII FRECVENTE

1. ***cartea dumneavoastră* / *cartea voastră*:** *dumneavoastră* este pronume în genitiv (atribut pronominal), iar *voastră* este adjectiv posesiv (atribut adjectival). **Testul:** pune substantivul la plural: *cărțile **dumneavoastră*** (neschimbat), dar *cărțile **voastre***.
2. ***dumnealui* / *dânsul*:** *dumnealui* este pronume de politețe; *dânsul* este pronume personal.
3. ***Vă** rog*: forma neaccentuată *vă* aparține pronumelui personal *voi*, folosit aici în adresarea politicoasă.

---

### G. MODEL DE ANALIZĂ

*Dumneavoastră le-ați mulțumit părinților dumnealui.*

- **dumneavoastră** — pronume personal de politețe, persoana a II-a plural, nominativ; subiect
- **ați mulțumit** — predicat verbal, persoana a II-a plural, acordat cu subiectul
- **le-... părinților** — complement indirect, dublat prin *le-*
- **dumnealui** — pronume personal de politețe, persoana a III-a singular, masculin, genitiv; atribut pronominal genitival (*ai cui părinți?*)

#### `LES-S11-03` — Pronumele reflexiv

- **tip:** lecție
- **parent:** `SES-S11`
- **status:** `present`
- **source:** [[MOR-002]]

### Conținut extras și normalizat

- **Definiție:** Pronumele reflexiv însoțește un verb și are aceeași persoană și același număr cu subiectul lui. Arată, de obicei, că acțiunea se întoarce asupra subiectului: *Copilul **se** spală.*

---

### A. FORMELE PRONUMELUI REFLEXIV

Are numai două cazuri, acuzativ și dativ. Forme proprii există **doar la persoana a III-a**, aceleași la singular și la plural. La persoanele I și a II-a se folosesc formele pronumelui personal.

| Persoana | Acuzativ neaccentuat | Dativ neaccentuat |
|---|---|---|
| I sg. | mă, m- | îmi, mi |
| a II-a sg. | te | îți, ți |
| a III-a sg. și pl. | **se, s-** | **își, și** |
| I pl. | ne | ne, ni |
| a II-a pl. | vă, v- | vă, v-, vi |

**Forme accentuate la persoana a III-a:** acuzativ *(pe, la, cu) sine*; dativ *sie, sieși*.

---

### B. REFLEXIV SAU PERSONAL?

- *(Eu) **mă** spăl.* → reflexiv: *eu* și *mă* numesc aceeași persoană
- *(El) **mă** strigă.* → personal: *el* și *mă* numesc persoane diferite

**Testul:** treci pronumele la persoana a III-a.
- Apare *se* sau *își* → reflexiv: *Mă spăl* → *El **se** spală*; *Îmi cumpăr o carte* → *El **își** cumpără o carte*.
- Apare *îl, o, îi, le* → personal: *Mă strigă* → ***Îl** strigă*; *Îmi cumperi o carte* → ***Îi** cumperi o carte*.

---

### C. CU FUNCȚIE SINTACTICĂ

1. **Complement direct** (acuzativ): *Copilul **se** spală.* / *El **se** laudă **pe sine**.*
2. **Complement indirect** (dativ): ***Își** acordă o șansă.*
3. **Atribut pronominal** (dativ posesiv): ***Își** spală mâinile.* (= mâinile sale)
4. **Complement prepozițional:** *Este mulțumit **de sine**.*
5. **Atribut pronominal prepozițional:** *Încrederea **în sine** îl ajută.*

Pronumele reflexiv nu poate fi subiect, pentru că nu are nominativ.

---

### D. FĂRĂ FUNCȚIE SINTACTICĂ

1. **Face parte din verb:** *a se gândi, a se mira, a se teme, a-și aminti*. *Ana **se** gândește la vacanță.*
2. **Arată pasivul:** ***Se** construiește un pod.* (= este construit)
3. **Arată impersonalul:** ***Se** știe / că munca ajută./*

**Testul pentru *se*:** încearcă să adaugi *pe sine* sau, la mai multe persoane, *unul pe altul*. *Se laudă **pe sine*** este posibil → are funcție. *Se gândește pe sine* nu este posibil → *se* nu are funcție.

---

### E. SCRIEREA CORECTĂ

| Pronume reflexiv | Alt cuvânt |
|---|---|
| ***S-a** dus acasă.* | *casa **sa*** (adjectiv posesiv) |
| ***S-au** întors.* | *azi **sau** mâine* (conjuncție) |
| ***Și-a** luat haina.* | *A cântat **și a** dansat.* (conjuncție + auxiliar) |
| ***S-ar** duce la mare.* | *Copiii **sar** coarda.* (verb) |

- Greșit: *Șia pierdut cheile.* / Corect: ***Și-a** pierdut cheile.*
- Greșit: *Sa supărat.* / Corect: ***S-a** supărat.*

**Testul:** la prezent, pronumele rămâne: *s-a dus* → *se duce*; *și-a luat* → *își ia*.

---

### F. MODEL DE ANALIZĂ

*Radu și-a luat ghiozdanul / și s-a gândit numai la sine./*

- **și-** (*a luat*) — pronume reflexiv, persoana a III-a singular, dativ, formă neaccentuată; atribut pronominal al lui *ghiozdanul* (*al cui ghiozdan?*)
- **și** — conjuncție coordonatoare; nu este pronume
- **s-** — pronume reflexiv, persoana a III-a singular, acuzativ, formă neaccentuată; face parte din verbul *a se gândi*, fără funcție sintactică
- **(la) sine** — pronume reflexiv, persoana a III-a singular, acuzativ, formă accentuată; complement prepozițional

#### `LES-S11-04` — Pronumele și adjectivul pronominal posesiv

- **tip:** lecție
- **parent:** `SES-S11`
- **status:** `present`
- **source:** [[MOR-002]]

### Conținut extras și normalizat

- **Definiție:** Pronumele posesiv ține locul numelui posesorului și al obiectului posedat: *Caietul tău e aici, **al meu** e acasă.* (*al meu* = caietul care îmi aparține). Când stă pe lângă un substantiv, devine **adjectiv pronominal posesiv**: *caietul **meu***.

---

### A. FORMELE POSESIVULUI

| Posesorul | Masculin și neutru sg. | Feminin sg. | Masculin pl. | Feminin și neutru pl. |
|---|---|---|---|---|
| eu | al meu | a mea | ai mei | ale mele |
| tu | al tău | a ta | ai tăi | ale tale |
| el, ea | al său | a sa | ai săi | ale sale |
| noi | al nostru | a noastră | ai noștri | ale noastre |
| voi | al vostru | a voastră | ai voștri | ale voastre |

- **Pentru mai mulți posesori de persoana a III-a** nu există posesiv. Se folosește pronumele personal în genitiv: *al lor, a lor, ai lor, ale lor*.
- **Genitiv-dativ, adjectiv feminin singular:** *prietenei **mele***, *unei prietene **a mele***.
- **Genitiv-dativ plural, pronume:** *alor mei, alor mele* (*Le-am scris **alor mei**.*).

---

### B. DUBLUL ACORD

- **Persoana și numărul** depind de **posesor**: *cartea **mea*** (a mea, a unuia singur) / *cartea **noastră*** (a mai multora).
- **Genul, numărul și cazul** depind de **obiectul posedat**: *caietul **meu***, *cartea **mea***, *cărțile **mele***.

---

### C. PRONUME SAU ADJECTIV?

**Testul:** caută substantivul determinat.
- *Cartea **mea** e nouă.* → adjectiv (însoțește *cartea*); atribut adjectival
- ***A mea** e nouă.* → pronume (ține locul substantivului); subiect

**Articolul *al, a, ai, ale* apare și la adjectiv**, când:
- substantivul este articulat nehotărât: *un coleg **al meu***;
- între substantiv și posesiv stă alt cuvânt: *cartea aceasta **a mea***;
- posesivul stă înainte (rar): ***ai mei** colegi*.

---

### D. FUNCȚII SINTACTICE

**Adjectivul** este mereu **atribut adjectival**. **Pronumele** poate fi:
1. **Subiect:** ***Al meu** a venit.*
2. **Nume predicativ:** *Cartea este **a mea**.*
3. **Complement direct:** *Caietul tău e aici; îl caut **pe al meu**.*
4. **Complement indirect:** *Le-am scris **alor mei**.*
5. **Complement prepozițional:** *Mă gândesc **la ai mei**.*
6. **Atribut pronominal genitival:** *Părerea **alor mei** contează.*

**Cazul după locuțiuni prepoziționale:** în *în fața **mea***, adjectivul se acordă cu *fața*, deci stă în **acuzativ**, nu în genitiv. În *în fața **lui***, *lui* este pronume personal în genitiv.

---

### E. GREȘELI FRECVENTE

- Greșit: *noștrii, voștrii* / Corect: ***noștri, voștri*** (cu un singur *i*)
- Greșit: *unei prietene a mea* / Corect: *unei prietene **a mele***
- Greșit: *niște colegi al meu* / Corect: *niște colegi **ai mei***
- Greșit: *Elevii au venit cu părinții săi.* / Corect: *Elevii au venit cu părinții **lor**.* (mai mulți posesori)

---

### F. CONFUZII FRECVENTE

1. ***său* / *lui, ei*:** *său* este adjectiv posesiv și se acordă (*fratele **său***, *sora **sa***). *Lui, ei, lor* sunt pronume personale în genitiv și nu se schimbă (*fratele **ei***, *sora **ei***). Funcția: atribut adjectival / atribut pronominal genitival.
2. **Claritatea:** *său* nu arată genul posesorului, dar *lui* și *ei* îl arată: *fratele **ei*** (al Anei).
3. ***sa* / *s-a*:** *mama **sa*** / ***s-a** dus*. ***săi* / *să-i*:** *frații **săi*** / *vreau **să-i** spun*.

---

### G. MODEL DE ANALIZĂ

*Colega mea și-a pierdut stiloul, așa că i l-am dat pe al meu.*

- **mea** — adjectiv pronominal posesiv, persoana I, un singur posesor, feminin, singular, nominativ; atribut adjectival al lui *colega*
- **(pe) al meu** — pronume posesiv, persoana I, un singur posesor, neutru (= stiloul), singular, acuzativ cu prepoziția *pe*; complement direct, dublat prin *l-*

#### `LES-S11-05` — Pronumele și adjectivul pronominal demonstrativ

- **tip:** lecție
- **parent:** `SES-S11`
- **status:** `present`
- **source:** [[MOR-002]]

### Conținut extras și normalizat

- **Definiție:** Pronumele demonstrativ ține locul unui substantiv și arată apropierea, depărtarea, identitatea sau diferențierea față de alt obiect: ***Acesta** e mai bun.* Când stă pe lângă un substantiv și se acordă cu el, devine **adjectiv pronominal demonstrativ**: ***acest** caiet*.

---

### A. FELURI ȘI FORME

| Felul | M. sg. | F. sg. | M. pl. | F. pl. | G-D sg. (m. / f.) | G-D pl. |
|---|---|---|---|---|---|---|
| de apropiere | acesta | aceasta | aceștia | acestea | acestuia / acesteia | acestora |
| de depărtare | acela | aceea | aceia | acelea | aceluia / aceleia | acelora |
| de identitate | același | aceeași | aceiași | aceleași | aceluiași / aceleiași | acelorași |
| de diferențiere | celălalt | cealaltă | ceilalți | celelalte | celuilalt / celeilalte | celorlalți / celorlalte |

- Neutrul are la singular forma de masculin, iar la plural, forma de feminin.
- **Forme familiare:** *ăsta, asta, ăștia, astea*; *ăla, aia, ăia, alea*.
- *Asta* și *aceasta* pot avea sens neutru, de „lucrul acesta”: ***Asta** e sigur.*

---

### B. LOCUL ADJECTIVULUI DEMONSTRATIV

La apropiere și la depărtare, forma se schimbă după loc:

| Înaintea substantivului | După substantiv |
|---|---|
| *acest elev, această fată* | *elevul acesta, fata aceasta* |
| *acel elev, acea fată* | *elevul acela, fata aceea* |
| *acestei fete, acelor elevi* | *fetei acesteia, elevilor acelora* |

După substantiv se folosește forma lungă, cu *-a*, iar substantivul este articulat hotărât. Demonstrativul se acordă și în **caz**: *inginerului **acestuia***, nu *inginerului acesta*.

---

### C. FUNCȚII SINTACTICE

**Adjectivul** este **atribut adjectival**. **Pronumele** poate fi:
1. **Subiect:** ***Acela** a câștigat.*
2. **Nume predicativ:** *Răspunsul corect este **acesta**.*
3. **Complement direct:** *Îl aleg **pe acesta**.*
4. **Complement indirect:** *I-am scris **aceluia**.*
5. **Complement prepozițional:** *Mă gândesc **la aceasta**.*
6. **Atribut pronominal genitival:** *Ideea **celuilalt** e mai bună.*

---

### D. GREȘELI FRECVENTE

- Greșit: *aceeași elevi* / Corect: ***aceiași** elevi* (masculin plural)
- Greșit: *aceiași fată* / Corect: ***aceeași** fată* (feminin singular)
- Greșit: *mama aceleași fete* (când e vorba de o singură fată) / Corect: *mama **aceleiași** fete*
- Greșit: *părerea aceloraș elevi* / Corect: *părerea **acelorași** elevi*
- Greșit: *fetei aceasta* / Corect: *fetei **acesteia***

**Pe scurt:** *aceeași* = una singură, *aceiași* = mai mulți, *aceleași* = mai multe, *aceleiași* = genitiv-dativ, una singură.

---

### E. CONFUZII FRECVENTE

1. **Pronume sau adjectiv?** ***Aceștia** au plecat.* (pronume, subiect) / ***Acești** copii au plecat.* (adjectiv, atribut adjectival)
2. ***aceea* / *acea*:** *fata **aceea***, ***Aceea** e sora mea* / ***acea** fată* (numai înaintea substantivului)
3. ***cel*:**
   - *Elevul **cel** harnic reușește.* → articol demonstrativ (leagă adjectivul de substantiv)
   - ***Cel** de dincolo e mai bun.* → pronume demonstrativ (= *acela*)

---

### F. MODEL DE ANALIZĂ

*Aceleiași eleve i-am dat cartea aceasta, iar aceluia, un caiet.*

- **aceleiași** — adjectiv pronominal demonstrativ de identitate, feminin, singular, dativ, acordat cu *eleve*; atribut adjectival
- **aceasta** — adjectiv pronominal demonstrativ de apropiere, așezat după substantiv, feminin, singular, acuzativ, acordat cu *cartea*; atribut adjectival
- **aceluia** — pronume demonstrativ de depărtare, masculin, singular, dativ; complement indirect

### `SES-S12` — S12 — Pronumele, partea a II-a

- **tip:** sesiune
- **parent:** `[[CUR-03]]`
- **lessons:** [[LES-S12-01]], [[LES-S12-02]], [[LES-S12-03]], [[LES-S12-04]], [[LES-S12-05]]
- **notes:**
  - Aplicațiile aferente apar separat pe site.

#### `LES-S12-01` — Pronumele și adjectivul pronominal nehotărât

- **tip:** lecție
- **parent:** `SES-S12`
- **status:** `present`
- **source:** [[MOR-002]]

### Conținut extras și normalizat

- **Definiție:** Pronumele nehotărât este partea de vorbire flexibilă care ține locul unui substantiv, oferind o indicație foarte vagă, nedeterminată sau cantitativ aproximativă asupra ființelor, lucrurilor ori însușirilor acestora.

---

### A. CLASIFICARE DUPĂ STRUCTURĂ

1. **Pronume nehotărâte simple:**
   - *unul, altul, atât, tot, mult, puțin*.
2. **Pronume nehotărâte compuse:**
   - Cu elementul **fie-**: *fiecare, fiecine* (*fiece* este numai adjectiv pronominal);
   - Cu elementul **ori-**: *oricine, orice, oricare, oricât*;
   - Cu elementul **oare-**: *oarecine, oarece, oarecare*;
   - Cu elementul **vre-**: *vreunul, vreuna* (*vreun, vreo* sunt numai adjective pronominale);
   - Cu particula postpusă **-va**: *cineva, ceva, careva, câtva*.
3. **Locuțiuni pronominale nehotărâte:**
   - Grupuri stabile de cuvinte cu valoare de pronume nehotărât: *nu știu cine, nu știu ce, te miri cine, cine știe cine, cine știe ce, te miri ce*.

---

### B. FORME CAZUALE ȘI FLEXIUNE

- Pronumele *fiecare, oricine, cineva* au forme flexionare pentru Genitiv-Dativ:
  - *oricui, fiecăruia, fiecăreia, cuiva*;
- Pronumele *unul, altul, vreunul* au forme complete de gen, număr și caz:
  - N-Ac: *unul, una, unii, unele*;
  - G-D: *unuia, uneia, unora*.

---

### C. ADJECTIVUL PRONOMINAL NEHOTĂRÂT (CONVERSIUNE)

Când determină nemijlocit un substantiv și se acordă cu acesta în gen, număr și caz, pronumele nehotărât devine **adjectiv pronominal nehotărât** și îndeplinește funcția de **atribut adjectival**:
- *Fiecare (pronume nehotărât, subiect) a primit o diplomă.*
- *Fiecare elev (adjectiv pronominal nehotărât, atribut adjectival) a primit o diplomă.*
- *Am citit **oarecare** cărți.* (adjectiv pronominal nehotărât).
- *A plecat fără **vreo** ezitare.* (adjectiv pronominal nehotărât).

---

### D. FUNCȚII SINTACTICE

1. **Subiect:** *Cineva a bătut la ușă.*
2. **Nume predicativ:** *El a devenit altul.*
3. **Complement direct:** *Am întâlnit pe cineva cunoscut.*
4. **Complement indirect:** *I-am povestit fiecăruia întâmplarea.*
5. **Atribut pronominal genitival:** *Părerile unora au fost utile.*

#### `LES-S12-02` — Pronumele și adjectivul pronominal negativ

- **tip:** lecție
- **parent:** `SES-S12`
- **status:** `present`
- **source:** [[MOR-002]]

### Conținut extras și normalizat

- **Definiție:** Pronumele negativ este partea de vorbire flexibilă care ține locul unui substantiv într-un enunț negativ, exprimând absența totală sau excluderea unei persoane, a unui lucru ori a unei cantități.

---

### A. REGULA DUBLEI NEGAȚII ÎN LIMBA ROMÂNĂ

În limba română literară, pronumele negativ cere **în mod obligatoriu** ca predicatul propoziției să fie la **formă negativă** (însoțit de adverbul *nu* sau de alt formant negativ):
- *Nimeni **nu a sosit** la gară.* (corect);
- *Niciunul dintre ei **nu a lipsit**.* (corect).

---

### B. FORME ȘI FLEXIUNE CAZUALĂ

1. **Pentru persoane:**
   - *nimeni* (are forme cazuale: N-Ac: *nimeni, pe nimeni*; G-D: *nimănui*). Nu are forme de feminin sau plural.
2. **Pentru lucruri:**
   - *nimic / nimica* (invariabil, folosit numai la N-Ac: *N-am văzut nimic*).
3. **Pentru persoane și lucruri (dintr-un grup determinat):**
   - *niciunul, niciuna, niciunii, niciunele*;
   - Genitiv-Dativ: *niciunuia, niciuneia, niciunora*.

---

### C. ADJECTIVUL PRONOMINAL NEGATIV ȘI ORTOGRAFIA DOOM-3

Când însoțește un substantiv și se acordă cu el, devine **adjectiv pronominal negativ**:
- Forme: *niciun, nicio, niciunui, niciunei*;
- **Normă ortografică DOOM-3:** Se scriu legat într-un singur cuvânt:
  - *Nu am **niciun** motiv de supărare.* (adjectiv pronominal negativ, atribut adjectival);
  - *N-am găsit **nicio** carte utilă.* (adjectiv pronominal negativ).
- **Atenție la scrierea separată (*nici un*):** Se scrie disjuns când *nici* este adverb sau conjuncție, iar *un* este numeral sau articol:
  - *Nu a venit **nici un** elev, nici doi.* (adverb + numeral);
  - *Nu e **nici un** geniu, nici un prost.* (conjuncție + substantiv articulat).

---

### D. FUNCȚII SINTACTICE

1. **Subiect:** *Nimeni nu vorbește.*
2. **Nume predicativ:** *Nu ești nimeni pentru el.*
3. **Complement direct:** *N-am întâlnit pe niciunul.*
4. **Complement indirect:** *Nu i-am cerut nimănui ajutorul.*
5. **Complement prepozițional:** *Nu mă bazez pe nimic.*
6. **Atribut pronominal genitival:** *Intervenția nimănui nu a contat.*

#### `LES-S12-03` — Pronumele și adjectivul pronominal interogativ

- **tip:** lecție
- **parent:** `SES-S12`
- **status:** `present`
- **source:** [[MOR-002]]

### Conținut extras și normalizat

- **Definiție:** Pronumele interogativ este partea de vorbire flexibilă care ține locul numelui unei persoane sau al unui lucru așteptat ca răspuns la o întrebare formulată într-o propoziție interogativă.

---

### A. FORMELE PRONUMELUI INTEROGATIV

1. ***Cine?* (doar pronume, numai pentru persoane):**
   - Nominativ: *Cine a venit?*
   - Acuzativ: *Pe cine cauți?*
   - Genitiv-Dativ: *Cui i-ai dat cartea?* / *A cui casă este aceasta?*
2. ***Ce?* (invariabil, pentru lucruri sau identitate):**
   - Nominativ-Acuzativ: *Ce s-a auzit?* / *Ce dorești?*
3. ***Care?* (pentru selecție dintr-un grup cunoscut):**
   - N-Ac: *care, pe care*;
   - G-D: *căruia, căreia, cărora*: *Căruia dintre voi i-a plăcut piesa?*
4. ***Cât, câtă, câți, câte?* (exprimă cantitatea):**
   - G-D plural: *câtora*.

---

### B. ADJECTIVUL PRONOMINAL INTEROGATIV

Pronumele *ce, care, cât, câtă, câți, câte* devin **adjective pronominale interogative** atunci când stau pe lângă un substantiv și se acordă cu acesta în gen, număr și caz:
- *Care elev a răspuns primul?* (adjectiv pronominal interogativ, atribut adjectival);
- *Ce carte ai împrumutat de la bibliotecă?* (adjectiv pronominal interogativ);
- *Câte mere ai cules din livadă?* (adjectiv pronominal interogativ).
- *Pronumele **cine** NU poate deveni niciodată adjectiv pronominal!*

---

### C. METODA DE DETERMINARE A FUNCȚIEI SINTACTICE

Funcția sintactică a pronumelui interogativ este identică cu a cuvântului care îl înlocuiește în răspunsul la întrebare (metoda substituirii):
- *— **Cine** a sosit? — **Elevul** a sosit.* (*elevul* = subiect → *cine* = **subiect**).
- *— **Pe cine** admiri? — Pe **profesor** îl admir.* (*pe profesor* = complement direct → *pe cine* = **complement direct**).
- *— **Cui** i-ai mulțumit? — **Prietenului** i-am mulțumit.* (*prietenului* = complement indirect → *cui* = **complement indirect**).
- *— **A cui** este mașina? — A **vecinului**.* (*Mașina este a vecinului*: *a vecinului* = nume predicativ → *a cui* = **nume predicativ**).

#### `LES-S12-04` — Pronumele și adjectivul pronominal relativ

- **tip:** lecție
- **parent:** `SES-S12`
- **status:** `present`
- **source:** [[MOR-002]]

### Conținut extras și normalizat

- **Definiție:** Pronumele relativ leagă o propoziție subordonată de regenta ei și, în același timp, are funcție sintactică în subordonată: *Știu / **cine** a venit./*

---

### A. FORMELE RELATIVULUI

| Nominativ-acuzativ | Genitiv-dativ | Observații |
|---|---|---|
| care | cărui(a), cărei(a), căror(a) | persoane și lucruri |
| cine | cui | numai persoane; numai pronume |
| ce | — | invariabil |
| cât, câtă, câți, câte | câtor(a) (plural) | cantitate |
| cel ce, cea ce, cei ce, cele ce | celui ce, celei ce, celor ce | compus, cu sensul „acela care” |
| ceea ce | — | compus invariabil, cu sensul „lucrul care” |

**Adjectiv pronominal relativ:** *care, ce, cât* pot însoți un substantiv. Atunci sunt atribute adjectivale: *Nu știu / **ce** carte citește./*

---

### B. DUBLUL ROL

1. **Element de relație:** leagă subordonata de regentă.
2. **Parte de propoziție în subordonată:**
   - Subiect: *Elevul / **care** a câștigat / e colegul meu./*
   - Nume predicativ: *Nu știu / **cine** este el./*
   - Complement direct: *Cartea / **pe care** am citit-o / mi-a plăcut./*
   - Complement indirect: *Omul / **căruia** i-am scris / a răspuns./*
   - Complement prepozițional: *Știu / **la ce** te gândești./*
   - Atribut pronominal genitival: *Fata / **al cărei** frate cântă / e aici./*
   - Circumstanțial de loc: *Satul / **în care** locuiesc / e mic./*

**Cum afli funcția:** înlocuiește relativul cu substantivul pe care îl reia și lucrează numai cu subordonata: *pe care am citit-o* → *am citit **cartea*** → complement direct.

---

### C. *PE CARE*

- Când relativul *care* este complement direct, prepoziția *pe* este obligatorie, iar complementul se reia prin *îl, o, îi, le*: *filmul **pe care l**-am văzut*, *casele **pe care le**-am văzut*.
- Când este subiect, *care* stă fără *pe*: *filmul **care** a început*.

---

### D. *AL CĂRUI, A CĂREI*

- ***Al, a, ai, ale*** se acordă cu obiectul posedat, care urmează.
- ***Cărui, cărei, căror*** se acordă cu posesorul, care se află înainte.
- *fata **al cărei** frate* (*al* → *frate*; *cărei* → *fata*); *băiatul **a cărui** soră* (*a* → *soră*; *cărui* → *băiatul*)
- După substantiv se folosește forma lungă, cu *-a*: *omul în casa **căruia** ai intrat*.

---

### E. GREȘELI FRECVENTE

- Greșit: *cartea care am citit-o* / Corect: *cartea **pe care** am citit-o*
- Greșit: *fata a cărui frate* / Corect: *fata **al cărei** frate*
- Greșit: *ceeace, ceiace, ceea-ce* / Corect: ***ceea ce*** (două cuvinte, fără cratimă)
- Greșit: *Cea ce spui e corect.* / Corect: ***Ceea ce** spui e corect.* (= lucrul pe care îl spui)

---

### F. CONFUZII FRECVENTE

1. **Relativ sau interogativ?** ***Cine** a venit?* → interogativ (întrebare directă) / *Știu / **cine** a venit./* → relativ (leagă două propoziții)
2. ***ceea ce* / *cea ce*:** ***Ceea ce** spui mă bucură.* (= lucrul pe care) / ***Cea ce** a câștigat e sora mea.* (= aceea care; mai obișnuit: *cea care*)
3. ***ce* / *că*:** *Știu / **ce** vrei./* (pronume, CD: *vrei ceva*) / *Știu / **că** vii./* (conjuncție, fără funcție)

---

### G. MODEL DE ANALIZĂ

*Colega / al cărei frate m-a ajutat / știe / ce carte caut./*

- **al cărei** — pronume relativ, feminin, singular, genitiv; leagă atributiva de regentă; atribut pronominal genitival al lui *frate*. Articolul *al* se acordă cu *frate*, iar *cărei* se acordă cu *colega*.
- **ce** — adjectiv pronominal relativ, invariabil, pe lângă *carte* (acuzativ); leagă completiva directă de regentă; atribut adjectival al lui *carte*

#### `LES-S12-05` — Pronumele și adjectivul pronominal de întărire

- **tip:** lecție
- **parent:** `SES-S12`
- **status:** `present`
- **source:** [[MOR-002]]

### Conținut extras și normalizat

- **Definiție:** Adjectivul pronominal de întărire subliniază persoana sau obiectul despre care se vorbește: *Directorul **însuși** ne-a felicitat.* (el, nu altcineva). Ca **pronume**, fără un cuvânt alăturat, este învechit. Astăzi se folosește ca **adjectiv pronominal**, pe lângă un substantiv sau un pronume.

---

### A. FORMELE DE ÎNTĂRIRE

| Persoana | Masculin | Feminin, nominativ-acuzativ | Feminin, genitiv-dativ |
|---|---|---|---|
| I sg. | eu însumi | eu însămi | mie însemi |
| a II-a sg. | tu însuți | tu însăți | ție înseți |
| a III-a sg. | el însuși | ea însăși | ei înseși |
| I pl. | noi înșine | noi însene | nouă însene |
| a II-a pl. | voi înșivă | voi însevă | vouă însevă |
| a III-a pl. | ei înșiși | ele însele / înseși | lor însele / înseși |

- **Forma se schimbă după caz numai la feminin singular:** *fata **însăși***, dar *fetei **înseși***. Masculinul rămâne la fel: *băiatul **însuși***, *băiatului **însuși***.
- La feminin plural, persoana a III-a, sunt corecte ambele forme: *elevele **însele*** și *elevele **înseși***.
- **Sfârșitul cuvântului arată persoana:** *-mi* (eu), *-ți* (tu), *-și* (el, ea, ei, ele), *-ne* (noi), *-vă* (voi).

---

### B. ACORDUL ȘI LOCUL

- Se acordă cu substantivul sau cu pronumele în **gen, număr și caz**, iar cu pronumele personal și în **persoană**.
- Stă, de regulă, după pronume: *ea **însăși***. Pe lângă un substantiv poate sta înainte sau după: ***însuși** profesorul* / *profesorul **însuși***.
- Poate însoți și pronumele reflexiv: *Se întreabă pe sine **însuși**.* / *Se întreabă pe sine **însăși**.* (după genul subiectului)

---

### C. FUNCȚIA SINTACTICĂ

Este întotdeauna **atribut adjectival**, oricare ar fi funcția cuvântului pe care îl însoțește:
1. Pe lângă un subiect: *Ana **însăși** a recunoscut.*
2. Pe lângă un complement direct: *Am întrebat-o pe ea **însăși**.*
3. Pe lângă un complement indirect: *I-am scris autoarei **înseși**.*
4. Pe lângă un atribut: *Aceasta e părerea autorului **însuși**.*

---

### D. GREȘELI FRECVENTE

- Greșit: *ea însuși* / Corect: *ea **însăși***
- Greșit (spune o fată): *eu însumi* / Corect: *eu **însămi***
- Greșit: *Mariei însăși* / Corect: *Mariei **înseși***
- Greșit: *ei însuși au spus* / Corect: *ei **înșiși** au spus*
- Greșit: *noi înșiși* / Corect: *noi **înșine***
- Greșit: *voi înșiși* / Corect: *voi **înșivă***
- Greșit: *copiilor însăși* / Corect: *copiilor **înșiși***

**Cum alegi forma:** stabilește, pe rând, persoana, genul, numărul și, la feminin singular, cazul. Pentru *Mariei* ai persoana a III-a, feminin, singular, dativ → ***înseși***.

---

### E. CONFUZII FRECVENTE

1. ***înseși* singular sau plural?** *Autoarei **înseși** i-a plăcut.* (singular, dativ) / *Autoarele **înseși** au venit.* (plural, nominativ)
2. ***ei înseși* / *ei înșiși*:** *I-am spus **ei înseși**.* (unei femei, dativ) / *Au venit **ei înșiși**.* (mai mulți, nominativ)
3. **De întărire sau reflexiv?** *El **însuși** gătește.* (adjectiv de întărire; se poate înlocui cu *chiar el*) / *El **se** laudă.* (pronume reflexiv, legat de verb)
4. ***însuși* / *a-și însuși*:** *profesorul **însuși*** (accent pe *în-*) / *Vrea să-și **însușească** regula.* (verb: să o învețe bine)

---

### F. MODEL DE ANALIZĂ

*Eu însămi i-am dus directoarei înseși scrisoarea.* (vorbește o fată)

- **însămi** — adjectiv pronominal de întărire, persoana I, feminin, singular, nominativ, acordat cu *eu*; atribut adjectival
- **înseși** — adjectiv pronominal de întărire, persoana a III-a, feminin, singular, dativ, acordat cu *directoarei*; atribut adjectival

## `CUR-04` — 4. MORFOLOGIE — PĂRȚI DE VORBIRE NEFLEXIBILE

- **tip:** unitate de programă
- **parent:** `GRA-ROOT`
- **children:** [[SES-S13]], [[SES-S14]]

### `SES-S13` — S13 — Adverbul și prepoziția

- **tip:** sesiune
- **parent:** `[[CUR-04]]`
- **lessons:** [[LES-S13-01]], [[LES-S13-02]]

#### `LES-S13-01` — Adverbul

- **tip:** lecție
- **parent:** `SES-S13`
- **status:** `present`
- **source:** [[MOR-007]]

### Conținut extras și normalizat

- **Definiție:** Adverbul este partea de vorbire neflexibilă care determină, de obicei, un verb (*merge **încet***), un adjectiv (***foarte** bun*) sau un alt adverb (***destul de** repede*). Arată locul, timpul, modul, uneori cauza sau scopul. Unele adverbe au grade de comparație.

---

### A. CLASIFICARE

1. **După structură:**
   - simple: *aici, acum, bine, ieri, sus*
   - compuse: *alaltăieri, astă-seară, deseori, oricând, niciodată*
   - locuțiuni adverbiale: *din când în când, pe neașteptate, pe de rost, de jur împrejur*
2. **După înțeles:**
   - de loc: *aici, acolo, aproape, departe, pretutindeni*
   - de timp: *azi, mâine, curând, târziu, niciodată*
   - de mod: *bine, repede, agale, astfel, deloc*
3. **După rolul în comunicare:**
   - interogative: ***Unde** ai fost?*
   - relative (leagă o subordonată): *Știu / **unde** ai fost./*
   - nehotărâte: *cândva, undeva, cumva, oricând*
   - negative: *niciodată, nicăieri, nicicum*

---

### B. GRADELE DE COMPARAȚIE

- **Pozitiv:** *bine*
- **Comparativ:** de superioritate *mai bine*; de egalitate *la fel de bine*; de inferioritate *mai puțin bine*
- **Superlativ relativ:** *cel mai bine*, *cel mai puțin bine*
- **Superlativ absolut:** *foarte bine, extraordinar de bine*

Au grade multe adverbe de mod și unele de loc sau de timp: *mai departe, mai târziu*. **Nu au grade:** *acum, ieri, aici, astfel, deloc, complet, total*.

---

### C. FUNCȚII SINTACTICE

1. **Circumstanțial de loc:** *Locuiește **aici**.*
2. **Circumstanțial de timp:** ***Ieri** a plouat.*
3. **Circumstanțial de mod:** *Scrie **frumos**.*
4. **Circumstanțial de scop:** *A venit **înadins** ca să te vadă.*
5. **Atribut adverbial:** *Cursul **de mâine** se amână.*
6. **Nume predicativ:** *Aici totul e **altfel**.*
7. **Predicat verbal** (adverbul predicativ, urmat de *că*): ***Desigur** / că va veni./* La fel: *firește, probabil, pesemne, poate, bineînțeles*. Fără *că*, nu mai este predicat: ***Probabil** va veni.*

**Fără funcție sintactică:** *nu, mai, cam, chiar, doar, numai, tocmai, oare* și adverbul *și* (= de asemenea): ***Și** Ana vine.*

---

### D. GREȘELI FRECVENTE

- Greșit: *Am decât două minute.* / Corect: *Am **doar** două minute.* sau *Nu am **decât** două minute.* (*decât* cu acest sens cere verb negativ)
- Greșit: *S-a vindecat mai complet.* / Corect: *S-a vindecat **complet**.*
- Greșit: *elevii cei mai bine pregătiți* / Corect: *elevii **cel** mai bine pregătiți* (*cel* ține de adverbul *bine* și nu se schimbă)
- Greșit: *copii noi-născuți* / Corect: *copii **nou**-născuți*

---

### E. CONFUZII FRECVENTE

1. **Adverb sau adjectiv?** *Copiii cântă **frumos**.* (determină verbul → adverb) / *un cântec **frumos*** (determină substantivul → adjectiv). **Testul:** treci la plural sau la feminin; adjectivul se schimbă (*cântece **frumoase***), adverbul nu (*Fetele cântă **frumos***).
2. **Adverb sau prepoziție?** *Cartea e **deasupra**.* (adverb) / *Cartea e **deasupra** caietului.* (prepoziție, urmată de genitiv)
3. ***poate*:** ***Poate** / că vine./* (adverb predicativ) / *El **poate** / să vină./* (verbul *a putea*)
4. ***odată* / *o dată*:** *A fost **odată** un rege.* (= cândva) / *Merg **o dată** pe lună.* (= o singură dată)

---

### F. MODEL DE ANALIZĂ

*Mâine vom pleca de acolo mult mai devreme.*

- **mâine** — adverb de timp; circumstanțial de timp (*când?*)
- **de acolo** — adverb de loc cu prepoziție; circumstanțial de loc (*de unde?*)
- **mult** — adverb de mod; circumstanțial de mod pe lângă *mai devreme* (*cu cât?*)
- **mai devreme** — adverb de timp, gradul comparativ de superioritate; circumstanțial de timp (*când?*)

#### `LES-S13-02` — Prepoziția

- **tip:** lecție
- **parent:** `SES-S13`
- **status:** `present`
- **source:** [[MOR-009]]

### Conținut extras și normalizat

- **Definiție:** Prepoziția este partea de vorbire neflexibilă care leagă un atribut, un complement sau un circumstanțial de cuvântul determinat: *casă **de** piatră*, *merg **la** școală*. Pe lângă un substantiv sau un pronume, îi cere un anumit caz.

---

### A. CLASIFICARE DUPĂ STRUCTURĂ

1. **Simple:** *la, pe, de, cu, în, sub, spre, fără, pentru, contra*
2. **Compuse:**
   - scrise în cuvinte separate: *de la, de pe, de lângă, pe la, până la*
   - scrise într-un cuvânt: *dintre, dinspre, despre, înspre, printre*
3. **Locuțiuni prepoziționale:** *în fața, din cauza, în ciuda, de-a lungul, față de, împreună cu, în loc de*

---

### B. CAZUL CERUT

| Cazul | Prepoziții și locuțiuni | Exemplu |
|---|---|---|
| **Acuzativ** | *la, pe, de, cu, din, în, spre, sub, peste, prin, pentru, după, fără, între*; *față de, alături de, împreună cu, în loc de, înainte de, conform cu* | *Vine cu **trenul**.* |
| **Genitiv** | *asupra, deasupra, dedesubtul, înaintea, înapoia, împrejurul, contra, împotriva*; *în fața, în spatele, din cauza, din pricina, în ciuda, în pofida, în timpul* | *Stă în fața **școlii**.* |
| **Dativ** | *datorită, mulțumită, grație, conform, contrar, potrivit, asemenea, aidoma* | *A reușit datorită **muncii**.* |

- **Testul genitiv sau dativ:** adaugă un al doilea substantiv. La genitiv apare *al, a, ai, ale*: *din cauza ploii și **a vântului***. La dativ, nu: *datorită muncii și **talentului***.
- Înaintea unui verb la infinitiv sau la supin ori a unui adverb, prepoziția nu cere caz: *fără a **saluta***, *mașină de **scris***, *cursul de **ieri***.
- După o prepoziție cu acuzativul, substantivul fără determinant stă, de regulă, nearticulat: *pe **masă***, dar *pe **masa** rotundă*. Prepoziția *cu* face adesea excepție: *cu **trenul***.

---

### C. ROLUL ÎN PROPOZIȚIE

Prepoziția **nu are funcție sintactică proprie**. Se analizează împreună cu grupul pe care îl introduce. Aceeași prepoziție apare la funcții diferite:
- *Mă gândesc **la mare**.* → complement prepozițional
- *Merg **la mare**.* → circumstanțial de loc
- *Vacanța **la mare** a fost scurtă.* → atribut

---

### D. GREȘELI FRECVENTE

- Greșit: *conform legea* / Corect: *conform **legii*** sau *conform **cu legea***
- Greșit: *contrar cu așteptările* / Corect: *contrar **așteptărilor***
- Greșit: *din cauza la ploaie* / Corect: *din cauza **ploii***
- Greșit: *datorită muncii și a talentului* / Corect: *datorită muncii și **talentului***
- **Recomandare de stil:** pentru un rezultat favorabil se preferă *datorită* (*Datorită antrenorului am câștigat*), iar pentru unul nefavorabil, *din cauza* (*Din cauza ceții am întârziat*).

---

### E. CONFUZII FRECVENTE

1. ***până*:** *Merg **până la** gară.* (prepoziție) / *Aștept / **până** vii./* (conjuncție: introduce o propoziție)
2. ***de*:** *casă **de** piatră* (prepoziție) / ***De** știam,/ veneam./* (conjuncție, = dacă)
3. ***datorită* / *datorată*:** *A reușit **datorită** efortului.* (prepoziție) / *reușita **datorată** efortului* (adjectiv: *succesul **datorat***)
4. ***mulțumită*:** ***Mulțumită** ție am terminat.* (prepoziție) / *Ana este **mulțumită**.* (adjectiv)
5. ***înaintea* / *înainte*:** *Stă **înaintea** casei.* (prepoziție) / *Merge **înainte**.* (adverb)

---

### F. MODEL DE ANALIZĂ

*Din cauza ploii, elevii au așteptat până la prânz în fața școlii.*

- **din cauza** — locuțiune prepozițională, cere genitivul; *din cauza ploii* = circumstanțial de cauză
- **până la** — prepoziție compusă, cere acuzativul; *până la prânz* = circumstanțial de timp
- **în fața** — locuțiune prepozițională, cere genitivul; *în fața școlii* = circumstanțial de loc

### `SES-S14` — S14 — Conjuncția și interjecția

- **tip:** sesiune
- **parent:** `[[CUR-04]]`
- **lessons:** [[LES-S14-01]], [[LES-S14-02]]
- **notes:**
  - Aplicațiile sunt afișate separat față de lecțiile propriu-zise.

#### `LES-S14-01` — Conjuncția

- **tip:** lecție
- **parent:** `SES-S14`
- **status:** `present`
- **source:** [[MOR-008]]

### Conținut extras și normalizat

- **Definiție:** Conjuncția este partea de vorbire neflexibilă cu rol de instrument gramatical, care asigură legătura sintactică între două părți de propoziție de același fel (în propoziție) sau între două propoziții (în frază). Nu are funcție sintactică de sine stătătoare.

---

### A. CLASIFICARE DUPĂ STRUCTURĂ

1. **Conjuncții simple:** *și, nici, dar, iar, însă, ci, sau, ori, fie, dacă, de, că, să, căci*;
2. **Conjuncții compuse:** *ca să, deși, încât, deoarece, fiindcă, întrucât*;
3. **Locuțiuni conjuncționale:** Grupuri sudate de cuvinte cu rol de conjuncție:
   - Coordonatoare: *precum și, ca și, nu numai... ci și, fie că... fie că*;
   - Subordonatoare: *în timp ce, după ce, până să, din cauză că, pentru ca să, măcar că, cu toate că, fără să, ca și cum, în caz că*.

---

### B. CLASIFICARE DUPĂ RAPORTUL SINTACTIC EXPRIMAT

#### 1. Conjuncții coordonatoare (leagă unități de pe același plan sintactic):
- **Copulative:** leagă elemente asociative (*și, nici, precum și*);
- **Adversative:** exprimă opoziția (*dar, iar, însă, ci*):
  - **Punctuație:** La granița dintre termenii coordonați prin *dar, iar, însă, ci* se pune virgulă: *A învățat, dar nu a înțeles.* *Însă* aflat în interiorul propoziției nu se izolează automat: *El însă nu a venit*;
- **Disjunctive:** exprimă alegerea sau excluderea (*sau, ori, fie*):
  - Dacă sunt repetate (*sau... sau*, *fie... fie*), se despart prin virgulă;
- **Conclusive:** exprimă urmarea sau concluzia firească (*deci, așadar, prin urmare*):
  - Punctuația depinde de poziție și de integrarea în enunț: *A învățat, deci știe*, dar *Trebuie deci să plecăm*. Nu orice apariție a lui *deci* se izolează prin virgule.

#### 2. Conjuncții subordonatoare (leagă o propoziție subordonată de regenta ei):
- **Nespecializate (pot introduce mai multe tipuri de subordonate):**
  - *că, să, ca să, dacă, de*;
- **Specializate:**
  - Cauzale: *deoarece, fiindcă, întrucât, căci*;
  - Concesive: *deși, măcar că, cu toate că*;
  - Consecutive: *încât, încât să*;
  - Finale: *pentru ca să*.

---

### C. DIFERENȚIEREA CONJUNCȚIEI DE ALTE PĂRȚI DE VORBIRE

- *Iar* adverb (*A venit iar la noi.* = din nou) vs. *iar* conjuncție adversativă (*Eu scriu, iar el citește.*).
- *De* prepoziție (*Pahar de sticlă.*) vs. *de* conjuncție (*De plouă, stăm în casă.* = dacă).

#### `LES-S14-02` — Interjecția

- **tip:** lecție
- **parent:** `SES-S14`
- **status:** `present`
- **source:** [[MOR-010]]

### Conținut extras și normalizat

- **Definiție:** Interjecția este partea de vorbire neflexibilă care exprimă în mod spontan și direct senzații fizice, stări afective (bucurie, durere, uimire, teamă), manifestări de voință, îndemnuri sau reproduce zgomote din lumea înconjurătoare (onomatopee).

---

### A. CLASIFICAREA INTERJECȚIILOR

1. **Interjecții propriu-zise:**
   - Exprimă stări sufletești și emoții: *ah!, oh!, vai!, aoleu!, uf!, brr!, bravo!*;
   - Exprimă un îndemn sau o manifestare de voință: *hai!, haide!, ho!, stop!, nani!, marș!*;
   - De adresare și atragere a atenției: *măi!, băi!, bre!, hei!, sst!, psst!*.
2. **Interjecții onomatopeice (onomatopee):**
   - Reproduc zgomote din natură: *poc!, trosc!, pleosc!, buf!, pic-pic!, zbrrr!, bum!, ham-ham!, miau!*.
3. **Locuțiuni interjecționale:**
   - Formule fixe exclamative: *ia te uită!, halal să-ți fie!, ferească Dumnezeu!, pe naiba!, vai de mine!*.

---

### B. FUNCȚII SINTACTICE ALE INTERJECȚIEI

Deși multe interjecții sunt echivalente cu o propoziție neanalizabilă (enunț de sine stătător), unele pot îndeplini funcții sintactice clasice:
1. **Predicat verbal (interjecție predicativă):**
   - *Iată casa bunicilor!* (predicat verbal = privește; *casa* = complement direct);
   - *Pupăza zbrrr! pe o creangă.* (predicat verbal = a zburat);
   - *Pisica haț! pe șoarece.* (predicat verbal = a prins);
   - *Hai mai repede la școală!* (predicat verbal = mergi).
2. **Nume predicativ:**
   - *E **vai** de el.* (nume predicativ pe lângă copulativul *e*);
   - *Purtarea lui a fost **bravo**.*
3. **Complement direct:**
   - *Am auzit **poc!** în curte.* (*ce am auzit?*);
   - *Și-a auzit **trosc!** la încheietură.*
4. **Subiect:**
   - *Se aude **mor-mor** în tufiș.* (*ce se aude?*);
   - *Din cer răsună **bum!***
5. **Circumstanțial de mod:**
   - *Mergem **hopa-hopa** pe drumul pietruit.* (*cum mergem?*).

---

### C. TOPICĂ ȘI PUNCTUAȚIE

- Interjecțiile afective sau de adresare sunt urmate de **semnul exclamării** sau se izolează prin **virgulă** când sunt intercalate:
  - *Vai, ce sperietură am tras!*
  - *Măi băiatule, fii atent la drum!*
- Interjecțiile predicative urmate de complement direct nu se despart prin virgulă de acesta: *Iată soluția problemei.*

## `CUR-05` — 5. SINTAXĂ

- **tip:** unitate de programă
- **parent:** `GRA-ROOT`
- **children:** [[SES-S15-PRED]], [[SES-S15-SUB]], [[SES-S16]], [[SES-S17]], [[SES-S18-CD]], [[SES-S18-CI]], [[SES-S19]], [[SES-S20-MOD]], [[SES-S20-TMP]], [[SES-S20-LOC]], [[SES-S21-CAU]], [[SES-S21-SCOP]]

### `SES-S15-PRED` — S15 — Predicatul

- **tip:** sesiune
- **parent:** `[[CUR-05]]`
- **lessons:** [[LES-S15-PRED-01]], [[SUP-S15-PRED-01]]
- **notes:**
  - Capitolul afișează un test/aplicație, fără
- lecție propriu-zisă listată separat în conținutul vizibil.

#### `SUP-S15-PRED-01` — Predicatul — test/aplicație

- **tip:** material suplimentar
- **parent:** `SES-S15-PRED`
- **status:** `present`
- **source:** [[MOR-006]], [[SIN-001]]

### Conținut extras și normalizat

- **Definiție:** Ghid aplicat de identificare a predicatului verbal, a predicatului nominal, a verbelor copulative și a capcanelor de delimitare sintactică în frază.

---

### A. PREDICAT VERBAL vs. PREDICAT NOMINAL

1. **Predicatul verbal (PV):** Exprimă acțiunea sau starea subiectului. Poate fi exprimat prin:
   - Verb la mod personal (indicativ, conjunctiv, condițional, imperativ);
   - Interjecție predicativă (*Iată casa!*, *Hai mai repede!*, *Pupăza zbrrr! pe o creangă.*);
   - Adverb predicativ urmat de *că/să* (*Desigur că vine.*).
2. **Predicatul nominal (PN):** Arată cine este, ce este sau cum este subiectul.
   - Structură: **Verb copulativ** (formă flexibilă) + **Nume predicativ** (simplu sau multiplu).

---

### B. VALORILE LUI „A FI” (PREDICATIV vs. COPULATIV vs. AUXILIAR)

1. **Predicativ (PV):** Când are sensul de *a exista, a se afla, a costa, a dura, a proveni*:
   - *Cartea **este** pe birou.* (PV = se află).
   - *Spectacolul **este** de două ore.* (PV = durează).
2. **Copulativ (formează PN):** Când leagă subiectul de numele predicativ:
   - *Prietenul meu **este medic**.* (PN = copulativ + nume predicativ).
3. **Auxiliar:** Ajută la formarea timpurilor compuse (viitor anterior, conjunctiv perfect, condițional perfect) și a diatezei pasive:
   - *Voi **fi** terminat tema.* (auxiliar pentru viitor anterior).
   - *Casa a **fost** construită.* (auxiliar pentru diateza pasivă).

#### `LES-S15-PRED-01` — Predicativa

- **tip:** lecție
- **parent:** `SES-S15-PRED`
- **status:** `present`
- **source:** [[SIN-001]]

### Conținut extras și normalizat

- **Definiție:** Propoziția predicativă (PR) este subordonata care îndeplinește la nivel de frază rolul de **nume predicativ** al unui verb copulativ din propoziția regentă, formând împreună cu acesta un predicat nominal la nivelul frazei. Răspunde la întrebările: *ce este?*, *cum este?*, *ce se face?*, *cum devine?* (adresate verbului copulativ din regentă).

---

### A. TERMENI REGENȚI (VERBELE COPULATIVE)

Regenta conține întotdeauna un **verb copulativ incomplet**, care are deja subiect (exprimat sau subînțeles), dar îi lipsește numele predicativ:
1. *a fi:* *Dorința lui a fost / să devină medic./*
2. *a deveni:* *Băiatul a devenit / ce și-au dorit părinții./*
3. *a ajunge:* *El a ajuns / cum îl știau toți./*
4. *a ieși:* *După concurs a ieșit / cum sperase antrenorul./*
5. *a se face:* *Vremea s-a făcut / cum e mai plăcut./*
6. *a părea:* *Prietenul meu părea / că nu înțelege nimic./*
7. *a rămâne:* *El a rămas / ce a fost întotdeauna: un om cinstit./*
8. *a însemna:* *A învăța înseamnă / să descoperi lumea./*

---

### B. ELEMENTE INTRODUCTIVE DE RELAȚIE

- **Conjuncții subordonatoare:** *că, să, ca să, dacă, de*;
  - *Întrebarea este / dacă va veni la timp./*
  - *Ținta noastră este / să câștigăm competiția./*
- **Pronume și adjective pronominale relative/nehotărâte:** *ce, cine, care, oricine, orice*;
  - *Mihai a devenit / ce a vrut el./*
  - *Câștigătorul va fi / oricine se va antrena cel mai mult./*
- **Adverbe relative:** *cum, precum, cât*:
  - *Purtarea lui este / cum nu se poate mai potrivită./*

---

### C. EXPANSIUNE ȘI CONTRAGERE

- **Expansiune (Nume predicativ → Propoziție Predicativă):**
  - *Dorința lui a fost succesul. (NP)* → *Dorința lui a fost / să aibă succes./ (PR)*
  - *El a devenit profesor. (NP)* → *El a devenit / ce și-a dorit./ (PR)*
  - *Părerea mea este afirmativă. (NP)* → *Părerea mea este / că ai procedat corect./ (PR)*
- **Contragere (Propoziție Predicativă → Nume predicativ):**
  - *El a rămas / cum a fost mereu./ (PR)* → *El a rămas neschimbat. (NP)*
  - *Propunerea mea este / să plecăm imediat./ (PR)* → *Propunerea mea este plecarea imediată. (NP)*

---

### D. TOPICĂ ȘI PUNCTUAȚIE

- Propoziția predicativă stă de regulă **după verbul copulativ regent** și **nu se desparte prin virgulă** de acesta când legătura este directă:
  - *Visul lui este / să zboare cu avionul./* (fără virgulă!).
- Chiar și atunci când este antepusă (caz rar, stilistic), nu se desparte prin virgulă dacă legătura este directă (*Ce am fost / sunt și acum.*).

---

### E. CONFUZII FRECVENTE: PREDICATIVĂ vs. SUBIECTIVĂ

Cea mai frecventă greșeală este confuzia dintre Predicativă (PR) și Subiectivă (SB) pe lângă verbul *a fi*:
- **Dacă verbul copulativ din regentă ARE SUBIECT** (în regentă sau dedus din acord), subordonata este **PREDICATIVĂ**:
  - ***Problema (subiect)** este / că nu avem timp./ (PR)*
  - ***Eu (subiect)** sunt / cine trebuie./ (PR)*
- **Dacă verbul *a fi* din regentă NU ARE SUBIECT** (este impersonal), subordonata este **SUBIECTIVĂ**:
  - *E bine / că ai venit./ (SB)* (*e bine* = expresie impersonală; *că ai venit* este subiectul, exprimat printr-o propoziție).

### `SES-S15-SUB` — S15 — Subiectul. Acordul predicatului cu subiectul

- **tip:** sesiune
- **parent:** `[[CUR-05]]`
- **lessons:** [[LES-S15-SUB-01]], [[LES-S15-SUB-02]], [[LES-S15-SUB-03]]

#### `LES-S15-SUB-01` — Subiectul exprimat. Subiectul neexprimat

- **tip:** lecție
- **parent:** `SES-S15-SUB`
- **status:** `present`
- **source:** [[SIN-001]]

### Conținut extras și normalizat

- **Definiție:** Subiectul este partea principală de propoziție despre care se spune ceva cu ajutorul predicatului: arată cine face acțiunea, cine o suportă sau cine are o însușire ori o stare. Răspunde la întrebările *cine?* și *ce?*, puse predicatului.

---

### A. CUM GĂSIM SUBIECTUL

1. Găsim predicatul: *Pe deal **aleargă** un iepure.*
2. Întrebăm: *cine aleargă?* → *un iepure*.
3. Verificăm acordul, fiindcă subiectul dă numărul și persoana verbului: *aleargă un iepure* → *aleargă doi iepuri*.

---

### B. SUBIECTUL EXPRIMAT

Poate fi exprimat prin:
1. **Substantiv:** *Bunicul citește.*
2. **Pronume:** personal (*Ea scrie un eseu.*), demonstrativ (*Acesta este colegul meu.*), posesiv (*Ai mei au plecat.*), nehotărât (*Cineva a sunat.*), negativ (*Nimeni nu știe.*), interogativ (*Cine a venit?*), relativ (*Omul / care a sunat / este vecinul meu./*).
3. **Numeral:** *Doi au câștigat.*
4. **Verb la infinitiv:** *A citi este o plăcere.*
5. **Verb la supin:** *E ușor de criticat.*
6. **Verb la gerunziu:** *Se aude tunând.*
7. **Interjecție:** *Se auzea cioc-cioc la ușă.*

În frază, locul subiectului poate fi luat de o **propoziție subiectivă**: *Cine muncește / are rezultate./*

Subiectul este **simplu** când are un singur termen, chiar la plural (*Copiii aleargă.*), și **multiplu** când are doi sau mai mulți (*Ion și Maria vin.*).

---

### C. SUBIECTUL NEEXPRIMAT

1. **Inclus** — persoana I sau a II-a, arătată de forma verbului: *Citesc o carte.* (eu) / *Mergeți la școală?* (voi)
2. **Subînțeles** — persoana a III-a, cunoscută din context: *Maria a venit. Era obosită.* (Maria)
3. **Nedeterminat** — cineva face acțiunea, dar nu știm cine: *Bate la ușă.* / *Scrie în ziar despre asta.*

---

### D. PROPOZIȚII FĂRĂ SUBIECT

Unele verbe impersonale, mai ales cele care denumesc fenomene ale naturii, nu au subiect: *Plouă.* / *Ninge.* / *S-a înserat.*

**Testul:** la *Bate la ușă*, întrebarea *cine bate?* are sens, chiar dacă nu știm răspunsul: subiectul este neexprimat. La *Plouă*, întrebarea *cine plouă?* nu are sens: subiectul lipsește.

---

### E. TOPICĂ ȘI PUNCTUAȚIE

- Subiectul stă des înaintea predicatului, dar poate sta și după el: *A venit vara.* / *S-a comunicat știrea.* Rămâne subiect exprimat.
- Subiectul nu se desparte prin virgulă de predicat: *Elevii din prima bancă au răspuns.*
- Între ele poate sta un element izolat, dar între două virgule: *Ana, sora mea, a plecat.*
- Termenii subiectului multiplu se despart între ei prin virgulă dacă nu sunt legați prin *și*, *sau*, *ori*, dar după ultimul nu se pune virgulă: *Ana, Dan și Mihai au venit.*

---

### F. CONFUZII FRECVENTE

1. **Subiect sau complement direct?** Trecem cuvântul la plural. Dacă se schimbă și verbul, cuvântul este subiect. Dacă verbul are aceeași formă la singular și la plural (*el lucrează*, *ei lucrează*), facem proba la perfectul compus: *a lucrat*, *au lucrat*.
   - *Îmi place cântecul.* → *Îmi plac cântecele.* (*cântecul* = subiect; *îmi* = CI)
   - *Mă doare ochiul.* → *Mă dor ochii.* (*ochiul* = subiect; *mă* = CD)
   - *Citesc cartea.* → *Citesc cărțile.* (verbul nu se schimbă: *cartea* = CD)
2. ***S-au vândut cărțile*** sau ***Au vândut cărțile***? În prima, *cărțile* este subiect: *S-a vândut cartea*. În a doua, *cărțile* este CD: *Le-au vândut* (ei).
3. **Subiect sau vocativ?** *Ana deschide fereastra.* (*Ana* = subiect) / *Ana, deschide fereastra!* (*Ana* = vocativ, fără funcție; subiectul este *tu*, inclus)

---

### G. SUBIECTUL CARE NU STĂ ÎN NOMINATIV

De regulă, subiectul stă în nominativ. Excepție: un pronume relativ poate fi subiect în subordonata lui, dar poate lua forma cerută de regentă.

*Restituie cartea / cui ți-a împrumutat-o./*
- *Cui restitui cartea?* → toată subordonata *cui ți-a împrumutat-o* (CI). Verbul *restituie* cere dativul, de aceea apare forma *cui*.
- *Cine ți-a împrumutat-o?* → *cui*, subiectul subordonatei, în dativ.
- **Proba:** *Restituie cartea celui / care ți-a împrumutat-o./* Dativul trece la *celui*, iar subiectul *care* este în nominativ.

Compară: *Nu știu / cui i-ai dat cartea./* Aici *cui* este CI al verbului *ai dat*, iar subiectul este *tu*, inclus.

---

### H. MODEL DE ANALIZĂ

*Seara se aud greierii în grădina bunicilor.*
- *se aud* = predicat verbal
- *greierii* = subiect exprimat, simplu, prin substantiv în nominativ, așezat după predicat (*ce se aude?*)
- *seara* = CT (*când?*)
- *în grădina* = CL (*unde?*)
- *bunicilor* = atribut substantival în genitiv (*a cui grădină?*)

#### `LES-S15-SUB-02` — Acordul predicatului cu subiectul

- **tip:** lecție
- **parent:** `SES-S15-SUB`
- **status:** `present`
- **source:** [[SIN-001]]

### Conținut extras și normalizat

- **Definiție:** Acordul predicatului cu subiectul înseamnă că verbul la mod personal ia persoana și numărul subiectului. La predicatul nominal și la pasiv, adjectivul sau participiul se acordă cu subiectul și în gen.

---

### A. ACORDUL GRAMATICAL (REGULA GENERALĂ)

- **Persoană și număr:** *Elevul citește.* / *Elevii citesc.*
- **Nume predicativ adjectiv:** *Camera este curată.* / *Camerele sunt curate.*
- **Participiu la pasiv:** *Scrisoarea a fost trimisă.* / *Scrisorile au fost trimise.*

Căutăm subiectul, nu substantivul cel mai apropiat, și ținem seama de el și când stă după verb: ***S-au vândut** biletele.* / *Îmi **plac** merele.*

---

### B. SUBIECTUL MULTIPLU

1. **Termeni legați prin *și*:** de regulă, plural: *Mama și tata **au sosit**.*
2. **Persoane diferite:** persoana I are întâietate față de a II-a și a III-a, iar a II-a, față de a III-a.
   - *Eu și tu **vom merge** la teatru.* (= noi)
   - *Tu și el **veți prezenta** proiectul.* (= voi)
3. **Termeni legați prin *sau*, *ori*:** singular, dacă se exclud: *Ori Andrei, ori Mihai **va câștiga** finala.* Dacă nu se exclud, plural: *Ploaia sau vântul **pot strica** recolta.*
4. ***Nici..., nici...*:** de regulă, plural: *Nici Ana, nici Dan nu **au venit**.*
5. **Genul adjectivului:** la persoane de genuri diferite se folosește masculinul plural: *Ana și Dan sunt **veseli**.*

---

### C. ACORDUL DUPĂ ÎNȚELES

Unele cuvinte sunt la singular, dar numesc mai multe ființe sau lucruri: *majoritatea*, *o mulțime*, *o parte*, *jumătate*. Când sunt urmate de un plural, se admit ambele acorduri:
- *Majoritatea elevilor **a votat** / **au votat**.*
- *O parte dintre colegi **a plecat** / **au plecat**.*

Fără un determinant la plural, rămâne singularul: *Echipa **a câștigat**.* / *Jumătate din clasă **a lipsit**.*

---

### D. ACORDUL PRIN ATRACȚIE

Verbul se acordă din greșeală cu un cuvânt mai apropiat decât subiectul:
- Greșit: *Calitatea produselor **sunt** bune.* / Corect: *Calitatea produselor **este** bună.*
- Greșit: *Fiecare dintre voi **veți primi** o carte.* / Corect: *Fiecare dintre voi **va primi** o carte.*
- Greșit: *Niciunul dintre martori nu **au vorbit**.* / Corect: *Niciunul dintre martori nu **a vorbit**.*
- Greșit: *Directorul, împreună cu angajații, **au semnat**.* / Corect: *Directorul, împreună cu angajații, **a semnat**.*

---

### E. SITUAȚII CARE CER ATENȚIE

1. **Politețea:** *dumneavoastră* cere verbul la persoana a II-a plural, dar adjectivul rămâne la singular pentru o singură persoană: *Dumneavoastră **sunteți** foarte **amabilă**, doamnă.*
2. ***Care*** ia persoana și numărul cuvântului înlocuit: *Eu, care **am întârziat**, îmi cer scuze.*
3. ***Cel care*, *cei care*:** *Cel care **învață** reușește.* / *Cei care **învață** reușesc.* În *Eu sunt cel care **a greșit***, verbul se acordă cu *cel*; aceasta este forma recomandată în exprimarea îngrijită.
4. ***Unul dintre cei care*:** *Este unul dintre cei care **au câștigat**.* (*care* înlocuiește *cei*)
5. **Subiectiva:** verbul regent stă la singular: ***E** bine / să repeți regulile./*

---

### F. MODEL DE ANALIZĂ

*Una dintre elevele din clasa noastră a fost premiată.*

- **Subiectul:** *una* (*cine a fost premiată?*), persoana a III-a, singular, feminin
- **Predicatul:** *a fost premiată*, verb la pasiv: *a fost* este la singular, iar *premiată*, la feminin singular
- **Capcana:** *elevele* este mai aproape de verb, dar *dintre elevele* este atribut. Greșit: *Una dintre eleve au fost premiate.*

#### `LES-S15-SUB-03` — Subiectiva

- **tip:** lecție
- **parent:** `SES-S15-SUB`
- **status:** `present`
- **source:** [[SIN-001]]

### Conținut extras și normalizat

- **Definiție:** Propoziția subiectivă (SB) este propoziția subordonată care îndeplinește la nivel de frază rolul de **subiect** al predicatului dintr-o propoziție regentă lipsită de subiect exprimat sau subînțeles. Răspunde la întrebările: *cine?*, *ce?* (adresate predicatului din regentă).

---

### A. TERMENI REGENȚI

Subiectiva poate ocupa poziția de subiect a unui verb personal sau a unei construcții impersonale:
1. **Verbe personale:**
   - *Cine învață / reușește./* (*cine învață* este subiectul lui *reușește*).
   - Nu orice subordonată de lângă un verb impersonal este subiectivă: în *Se înserează înainte să ajungem*, subordonata este temporală.
2. **Verbe și construcții folosite impersonal:**
   - *trebuie, urmează, rămâne, se cuvine, se cade, pasă, ajunge*:
   - *Trebuie / să învățăm zilnic./*
   - *Urmează / să stabilim data examenului./*
   - *Rămâne / să vedem / cine va câștiga./*
3. **Expresii verbale impersonale (format din verbul copulativ *a fi* + adverb, locuțiune adverbială sau substantiv):**
   - *e bine, e rău, e ușor, e greu, e sigur, e adevărat, e păcat, e drept, e timpul, e cazul*:
   - *E bine / să fim pregătiți./*
   - *E sigur / că vor veni toți colegii./*
4. **Adverbe și locuțiuni adverbiale predicative (urmate obligatoriu de *că* sau *să*):**
   - *desigur, firește, probabil, fără îndoială, negreșit, pesemne*:
   - *Firește / că ai dreptate./*
   - *Fără îndoială / că vom reuși./*
5. **Verbe la diateza reflexiv-impersonală:**
   - *se știe, se aude, se zice, se zvonește, se crede, se speră, se vede*:
   - *Se știe / că munca aduce satisfacții./*
   - *Se aude / că va ploua diseară./*
6. **Verbe la diateza pasivă cu sens impersonal:**
   - *este dovedit, este demonstrat, a fost stabilit*:
   - *A fost stabilit / când va avea loc conferința./*

---

### B. ELEMENTE INTRODUCTIVE DE RELAȚIE

- **Conjuncții subordonatoare:** *că, să, ca să, dacă, de*;
  - *E probabil / că va sosi mâine./*
  - *Se cere / să fim punctuali./*
- **Pronume și adjective pronominale relative/nehotărâte:** *cine, ce, oricine, orice, care*;
  - *Cine poate / oase roade./*
  - *Ce se naște din pisică / șoareci mănâncă./*
- **Adverbe relative:** *unde, când, cum, cât*:
  - *Nu se știe / când va începe spectacolul./*

---

### C. EXPANSIUNE ȘI CONTRAGERE

- **Expansiune (Subiect → Propoziție Subiectivă):**
  - *Harnicul are de toate. (subiect)* → *Cine e harnic / are de toate./ (SB)*
  - *E bine a învăța. (subiect infinitival)* → *E bine / să înveți./ (SB)*
  - *Sosirea lui este sigură. (subiect)* → *Este sigur / că va sosi el./ (SB)*
- **Contragere (Propoziție Subiectivă → Subiect):**
  - *Cine întârzie / este penalizat./ (SB)* → *Întârziatul este penalizat. (subiect)*
  - *E păcat / să minți./ (SB)* → *Minciuna este un păcat. (subiect)*

---

### D. TOPICĂ ȘI PUNCTUAȚIE

- **Postpusă regentei (poziție frecventă):** **Nu se desparte prin virgulă** de regenta impersonală (*E cert că vine*, *Trebuie să asculți*).
- **Antepusă regentei:** În construcția obișnuită, nu se pune virgulă între subiectivă și regentă (*Cine fuge după doi iepuri nu prinde niciunul*). Dacă subiectiva este reluată în regentă printr-un demonstrativ, se marchează delimitarea (*Cine învață, acela reușește*).

---

### E. CAPCANA ESENȚIALĂ: SB vs. CD CU PRONUME ÎN DATIV / ACUZATIV

Pe lângă verbe impersonale care conțin pronume reflexiv sau forme clitice de Dativ/Acuzativ (*îmi place, mă doare, îmi convine, îmi pasă*), subordonata este **SUBIECTIVĂ**, nu completivă:
- ***Îmi** place / să citesc romane./* → *ce îmi place?* subiectul gramatical este *să citesc* (SB); pronumele *îmi* este complement indirect în regentă!

### `SES-S16` — S16 — Enunțul, propoziția, fraza

- **tip:** sesiune
- **parent:** `[[CUR-05]]`
- **lessons:** [[LES-S16-01]], [[LES-S16-02]]

#### `LES-S16-01` — Enunțul. Propoziția. Fraza

- **tip:** lecție
- **parent:** `SES-S16`
- **status:** `present`
- **source:** [[SIN-001]]

### Conținut extras și normalizat

- **Definiție:** Enunțul este o comunicare cu înțeles de sine stătător, delimitată prin pauze în vorbire și prin semne de punctuație în scris. Poate fi alcătuit dintr-o propoziție sau dintr-o frază.

---

### A. ENUNȚUL

Un enunț poate fi:
- **o propoziție:** *Plouă.*
- **o frază:** *Dacă termini tema,/ poți ieși la joacă./*
- **un cuvânt sau un grup fără predicat:** *Foc!* / *Ajutor!* / *Da.*

---

### B. PROPOZIȚIA

- **Definiție:** Propoziția este unitatea sintactică organizată, de regulă, în jurul unui singur **predicat**. Regula de bază: un predicat = o propoziție.

Propozițiile se clasifică după mai multe criterii, pe care nu le amestecăm:

| Criteriu | Tipuri | Exemple |
| --- | --- | --- |
| Structura | **simplă** (numai părți principale); **dezvoltată** (și părți secundare) | *Copiii aleargă.*; *Copiii veseli aleargă în parc.* |
| Scopul comunicării | **enunțiativă** (asertivă); **interogativă**; **imperativă** | *El citește.*; *Ce citești?*; *Citește!* |
| Aspectul | **afirmativă**; **negativă** | *El citește.*; *El nu citește.* |
| Dependența | **principală**; **subordonată** (secundară) | *Știu*; *că vine* (în *Știu / că vine./*) |
| Prezența predicatului | **cu predicat exprimat**; **eliptică** (predicatul se deduce din context) | *Cine a venit?*; *Ana.* (= Ana a venit) |

**Exclamativă** este propoziția rostită cu emoție puternică: *Ce frumos citești!* Este des trecută la scopul comunicării, dar arată atitudinea vorbitorului și se combină cu celelalte tipuri: *N-ai înțeles nimic!* este negativă și exclamativă.

---

### C. PRINCIPALĂ, SUBORDONATĂ, REGENTĂ

- **Principala (PP)** nu depinde de altă propoziție.
- **Subordonata** depinde de un cuvânt din altă propoziție și îndeplinește o funcție pe lângă el. În *Știu / că vine./*, întrebăm *ce știu?* → *că vine* = completivă directă (CD).
- **Regenta** este propoziția de care depinde o subordonată. Poate fi principală sau, la rândul ei, subordonată.

---

### D. FRAZA. CUM NUMĂRĂM PROPOZIȚIILE

- **Definiție:** Fraza este unitatea sintactică formată din **două sau mai multe propoziții**, dintre care cel puțin una este principală.
- Propozițiile se leagă prin **coordonare** (sunt pe același plan) sau prin **subordonare** (una depinde de alta).

Numărăm predicatele, nu verbele:
1. **Predicatul nominal** se numără o dată, cu verb copulativ și nume predicativ: *Ana este harnică și veselă.* (o propoziție)
2. **Timpurile compuse și formele pasive** sunt un singur predicat: *am plecat*, *voi pleca*, *o să plec*, *a fost ales*.
3. **Infinitivul, gerunziul, participiul și supinul** nu formează singure predicat: *Pot citi.* (o propoziție), dar *Pot / să citesc./* (două: conjunctivul este mod personal).
4. **Adverbele și interjecțiile predicative** se numără: *Poate / că vine./* (două) / *Iată casa!* (una)
5. **Predicatul subînțeles** se numără și el: *Ana citește un roman,/ iar Dan o revistă./* (două: *Dan citește*)

---

### E. SEGMENTAREA PAS CU PAS

*Când a ajuns acasă, Ana a aflat că fratele ei, care învață la Cluj, vine mâine.*
1. **Subliniem predicatele:** *a ajuns*, *a aflat*, *învață*, *vine* → patru propoziții.
2. **Încercuim cuvintele de legătură:** *când*, *că*, *care*.
3. **Punem granițele** și numerotăm. O propoziție întreruptă păstrează același număr: *Când a ajuns acasă,(1)/ Ana a aflat (2)/ că fratele ei,(3)/ care învață la Cluj,(4)/ vine mâine.(3)/*

---

### F. CONFUZII FRECVENTE

- **Virgula nu arată mereu o graniță.** *Ana, sora mea, cumpără mere, pere și prune.* are un singur predicat, deci este o propoziție.
- ***Și* nu leagă mereu propoziții.** *Ana și Dan citesc.* (o propoziție) / *Ana citește / și Dan scrie./* (două)
- **Comparația fără predicat** nu este propoziție: *Dan aleargă mai repede decât Ana.* (*decât Ana* = CM comparativ)
- **Regenta nu este mereu principală.** În fraza de la E, P3 este subordonată lui P2, dar este regentă pentru P4.

---

### G. MODEL DE ANALIZĂ

Fraza de la E:
- **P1** *Când a ajuns acasă* = circumstanțială de timp (CT), depinde de *a aflat* (*când a aflat?*)
- **P2** *Ana a aflat* = principală (PP), regentă pentru P1 și P3; enunțiativă, afirmativă, simplă
- **P3** *că fratele ei vine mâine* = completivă directă (CD), depinde de *a aflat* (*ce a aflat?*)
- **P4** *care învață la Cluj* = atributivă (AT), depinde de *fratele* (*care frate?*)

#### `LES-S16-02` — Raporturi de coordonare și de subordonare în frază

- **tip:** lecție
- **parent:** `SES-S16`
- **status:** `present`
- **source:** [[MOR-008]], [[SIN-001]]

### Conținut extras și normalizat

- **Definiție:** Într-o frază, propozițiile se leagă prin două raporturi: **coordonarea**, între propoziții aflate pe același plan, și **subordonarea**, între o propoziție și termenul de care ea depinde.

---

### A. COORDONAREA

- **Definiție:** Raport de egalitate: niciuna dintre propoziții nu depinde de cealaltă. Se coordonează principale între ele sau, de regulă, subordonate de același fel, care depind de același termen.
- Se realizează prin **conjuncții coordonatoare**:

| Tip | Conjuncții | Exemplu |
| --- | --- | --- |
| Copulativ | *și*, *nici*, *nu numai că... ci și* | *Citesc / și ascult muzică./* |
| Adversativ | *dar*, *însă*, *iar*, *ci* | *Am vrut să vin,/ dar nu am putut./* |
| Disjunctiv | *sau*, *ori*, *fie... fie* | *Vii / sau pleci?/* |
| Conclusiv | *deci*, *așadar*, *prin urmare* | *A muncit,/ deci a reușit./* |

- Se realizează și prin **juxtapunere** (alăturare), fără cuvânt de legătură: *Ușa se deschide,/ copiii intră,/ lecția începe./*

---

### B. COORDONAREA ÎNTRE SUBORDONATE

Două subordonate de același fel pot depinde de același cuvânt:
- *Știu / că a venit / și că a plecat./* (două CD, amândouă pe lângă *știu*)
- *Cred / că a venit / și a plecat./* A doua conjuncție *că* lipsește, dar *a plecat* este tot CD: *ce cred? că a plecat*.

Dar în *Mi-a spus / că pleacă / și m-a îmbrățișat./*, ultima propoziție nu răspunde la *ce mi-a spus?*. Este principală, coordonată cu *Mi-a spus*.

---

### C. SUBORDONAREA

- **Definiție:** Raport de dependență: subordonata depinde de un termen din regentă și îndeplinește o funcție sintactică pe lângă el.
- Se realizează prin:
  - **conjuncții și locuțiuni conjuncționale subordonatoare:** *că, să, dacă, deoarece, deși, pentru că*;
  - **pronume și adjective pronominale relative:** *cine, care, ce, cât*;
  - **adverbe relative:** *unde, când, cum, cât*.
- Aceste cuvinte nu introduc mereu o subordonată: *Când vii?* și *Să mergem!* sunt principale, dar în *Știu / când vii./* și *Vreau / să mergem./* a doua propoziție este subordonată.

---

### D. PUNCTUAȚIA

- **Fără virgulă** înainte de *și*, *sau*, *ori* folosite o singură dată: *L-am chemat / și a venit./*
- **Cu virgulă** la juxtapunere, înainte de *dar, iar, însă, ci*, înaintea propoziției conclusive și când conjuncția se repetă: *Nici nu scrie,/ nici nu citește./*
- Înainte de *și* poate apărea o virgulă care închide un element izolat: *A sunat Dan, vărul meu,/ și ne-a invitat la mare./* Virgula ține de apoziția *vărul meu*, nu de *și*.
- **La subordonare**, virgula depinde de felul subordonatei. De exemplu, completiva directă așezată după regentă nu se desparte, de regulă: *Știu / că vii./*

---

### E. CONFUZII FRECVENTE

1. ***Și* conjuncție sau adverb?** Conjuncția leagă două unități de același fel. Adverbul înseamnă „de asemenea” sau „deja” și nu leagă nimic.
   - *Ana cântă / și dansează./* (conjuncție, două propoziții)
   - *Cântă și Ana.* (= de asemenea; adverb, o propoziție) / *Ai și venit?* (= deja; adverb)
2. ***Iar* conjuncție sau adverb?** *Eu scriu,/ iar el citește./* (conjuncție) / *A venit iar la noi.* (= din nou; adverb)
3. ***Dar* sau *ci*?** *Ci* apare după o negație și înlocuiește ce s-a negat: *Nu plânge,/ ci râde./* *Dar* păstrează ambele afirmații: *Nu e bogat,/ dar e fericit./*
4. ***Însă*** poate sta și în interiorul propoziției, fără virgule: *Eu am plecat,/ el însă a rămas./*

---

### F. SCHEMA FRAZEI

Notații:
- **/** = granița dintre propoziții; **P1, P2...** = numărul propoziției
- **PP** = principală; **SB** = subiectivă; **PR** = predicativă; **AT** = atributivă
- **CD** = completivă directă; **CI** = completivă indirectă; **CP** = completivă prepozițională
- **CL** = circumstanțială de loc; **CT** = de timp; **CM** = de mod; **CZ** = de cauză; **CS** = de scop; condiționala, concesiva și consecutiva se scriu întreg

Schema se face pe niveluri: sus principalele, sub ele subordonatele lor, apoi subordonatele acestora. Coordonatele stau pe același nivel.

---

### G. MODEL DE ANALIZĂ

*Mama știe (1)/ că Ana,(2)/ care învață mult,(3)/ va câștiga concursul (2)/ și că va fi fericită,(4)/ dar nu spune nimic.(5)/*

| Nivel | Propoziția | Felul ei | Legătura |
| --- | --- | --- | --- |
| 1 | P1 *Mama știe* | PP | regentă pentru P2 și P4 |
| 1 | P5 *dar nu spune nimic* | PP | coordonată adversativ cu P1 |
| 2 | P2 *că Ana va câștiga concursul* | CD | depinde de *știe* (*ce știe?*) |
| 2 | P4 *și că va fi fericită* | CD | depinde de *știe*; coordonată copulativ cu P2 |
| 3 | P3 *care învață mult* | AT | depinde de *Ana* din P2 |

P2 este subordonată lui P1, dar regentă pentru P3.

### `SES-S17` — S17 — Atributul. Atributiva. Apoziția

- **tip:** sesiune
- **parent:** `[[CUR-05]]`
- **lessons:** [[LES-S17-01]], [[LES-S17-02]], [[LES-S17-03]]
- **notes:**
  - Aplicațiile pentru atribut și atributivă sunt listate separat.

#### `LES-S17-01` — Atributul

- **tip:** lecție
- **parent:** `SES-S17`
- **status:** `present`
- **source:** [[MOR-004]], [[MOR-005]]

### Conținut extras și normalizat

- **Definiție:** Atributul (AT) este partea secundară de propoziție care determină un substantiv sau un înlocuitor al acestuia. Răspunde la întrebările: *care?*, *ce fel de?*, *al (a, ai, ale) cui?*, *câți?*, *câte?*.

---

### A. TERMENI REGENȚI

1. **Substantiv:** *Casa **bunicilor** e la munte.*
2. **Pronume:** *Cineva **din clasă** a strigat.*
3. **Numeral cu valoare substantivală:** *Doi **dintre colegi** au lipsit.*

---

### B. TIPURI DE ATRIBUTE

1. **Atribut adjectival** — se acordă cu regentul în gen, număr și caz. Se exprimă prin:
   - adjectiv: *Elevii **harnici** au primit premii.*
   - adjectiv provenit din participiu: *Cartea **citită** e pe masă.*
   - adjectiv pronominal: ***Acest** elev este colegul **meu**.*
   - numeral cu valoare adjectivală: *Am **două** caiete.*
   - gerunziu acordat: *mâini **tremurânde***
2. **Atribut substantival genitival:** *Cartea **elevului** este nouă.*
3. **Atribut substantival prepozițional:**
   - în acuzativ: *Pădurea **de fagi** este tânără.*
   - în genitiv: *Copacul **din fața casei** a căzut.*
4. **Atribut substantival în dativ** — rar, mai ales după un substantiv nearticulat: *Era nepot **unui rege**.*
5. **Atribut substantival apozițional:** *Colegul meu, **Andrei**, a câștigat.*
6. **Atribut pronominal:**
   - genitival: *Cartea **lui** este nouă.*
   - prepozițional: *Cadoul **de la el** mi-a plăcut.*
   - în dativ posesiv: ***Îmi** spăl cămașa.* (= cămașa mea)
7. **Atribut verbal:**
   - infinitiv: *Dorința **de a reuși** este puternică.*
   - supin: *Uneltele **de pescuit** sunt pregătite.*
   - gerunziu neacordat: *O cutie **conținând** scrisori s-a pierdut.*
8. **Atribut adverbial:** *Cursul **de mâine** este anulat.*

---

### C. MAI MULTE ATRIBUTE

- Același substantiv poate avea mai multe atribute: ***Acești doi** elevi **harnici** au câștigat.* (trei atribute adjectivale ale lui *elevi*)
- Un atribut poate avea, la rândul lui, un atribut: *Acoperișul **casei vecinului** e roșu.* (*casei* determină *acoperișul*; *vecinului* determină *casei*)

---

### D. TOPICĂ ȘI PUNCTUAȚIE

- Atributul stă de obicei după regent. Numeralul cardinal și unele adjective pronominale stau de regulă înainte: *trei cărți*, *fiecare elev*.
- Atributul strâns legat de regent nu se desparte prin virgulă: *Cartea de pe masă este a mea.*
- Atributele coordonate, între care s-ar putea pune *și*, se despart prin virgulă când *și* lipsește: *o zi caldă, senină*.
- Atributul explicativ, care doar adaugă o informație, se izolează între două virgule: *Stejarul, **bătrân și uriaș**, umbrea curtea.*

---

### E. CONFUZII FRECVENTE

Testul de bază: caută **regentul**. Dacă este substantiv sau înlocuitor al lui, ai un atribut.

1. **Atribut sau nume predicativ?**
   - *Cartea **nouă** e pe masă.* → atribut adjectival (*care carte?*)
   - *Cartea este **nouă**.* → nume predicativ (legat de subiect prin verbul copulativ *este*)
2. **Atribut sau circumstanțial?**
   - *Casa **de la munte** e veche.* → atribut (*care casă?*)
   - *Merg **la munte**.* → circumstanțial de loc (*unde merg?*)
3. **Atribut sau complement prepozițional?**
   - *Gândul **la examen** mă neliniștește.* → atribut (regent: substantivul *gândul*)
   - *Mă gândesc **la examen**.* → complement prepozițional (regent: verbul *mă gândesc*)
4. **Atribut în dativ posesiv sau complement indirect?**
   - ***Îmi** spăl cămașa.* → atribut pronominal (*a cui cămașă?* a mea)
   - ***Îmi** oferă o carte.* → complement indirect (*cui oferă?* mie)
5. **Atribut adjectival sau pronominal?**
   - *cartea **mea*** → adjectival (adjectiv posesiv, se acordă: *cărțile mele*)
   - *cartea **ei*** → pronominal genitival (pronume personal, nu se acordă: *cărțile ei*)

---

### F. MODEL DE ANALIZĂ

*Vechea dorință a bunicii de a vedea marea i-a emoționat pe nepoții ei.*

- **dorință** — subiect
- **vechea** — atribut adjectival (*care dorință?*)
- **a bunicii** — atribut substantival genitival (*a cui dorință?*)
- **de a vedea** — atribut verbal, infinitiv (*ce fel de dorință?*)
- **marea** — complement direct al verbului *a vedea*
- **a emoționat** — predicat verbal
- **i-... pe nepoții** — complement direct, dublat prin *i-*
- **ei** — atribut pronominal genitival (*ai cui nepoți?*)

#### `LES-S17-02` — Atributiva

- **tip:** lecție
- **parent:** `SES-S17`
- **status:** `present`
- **source:** [[SIN-001]]

### Conținut extras și normalizat

- **Definiție:** Propoziția atributivă (AT) îndeplinește la nivel de frază rolul unui **atribut**, determinând un substantiv, un pronume sau un numeral din propoziția regentă. Răspunde la întrebările: *care?*, *ce fel de?*, *al (a, ai, ale) cui?*, *câți?*, *câte?*.

---

### A. TERMENI REGENȚI

1. **Substantiv:** *Băiatul / care învață / obține premiul întâi./*
2. **Pronume:** *Acela / care întârzie / pierde startul./*
3. **Numeral cu valoare substantivală:** *Trei dintre ei / care au venit / au ajutat echipa./*

---

### B. ELEMENTE INTRODUCTIVE DE RELAȚIE

- **Pronume și adjective pronominale relative:** *care, cine, ce, cât, al cărui, a cărei, ai căror, ale căror*;
  - *Copilul / a cărui mamă este medic / vrea să devină chirurg./*
- **Adverbe relative:** *unde, când, cum, cât* (atunci când determină un substantiv cu sens spațial, temporal sau modal):
  - *Orașul / unde am copilărit / s-a schimbat mult./* (*care oraș?* → AT)
  - *Clipa / când a sunat clopotul / a fost emoționantă./* (*care clipă?* → AT)
- **Conjuncții și locuțiuni conjuncționale:** *că, să, ca să, dacă*;
  - *Gândul / că va reuși / îi dădea aripi./* (*ce fel de gând?* → AT)
  - *Dorința / să călătorească / l-a însoțit mereu.*

---

### C. CLASIFICARE FUNDAMENTALĂ: DETERMINATIVĂ vs. EXPLICATIVĂ

1. **Atributiva determinativă (neizolată):**
   - Este indispensabilă sensului regentei; restrânge sfera termenului determinat.
   - **Nu se desparte NICIODATĂ prin virgulă** de termenul regent:
   - *Elevii / care s-au pregătit temeinic / au promovat examenul.* (doar aceia, nu toți).
2. **Atributiva explicativă (izolată):**
   - Aduce o informație suplimentară, o notă descriptivă sau o paranteză. Poate fi omisă fără a distruge sensul de bază al regentei.
   - **Se izolează OBLIGATORIU prin virgule**:
   - *Mihai,/ care este colegul meu de bancă,/ a câștigat olimpiada.*

---

### D. EXPANSIUNE ȘI CONTRAGERE

- **Expansiune (Atribut → Propoziție Atributivă):**
  - *Omul muncitor are roade. (AT)* → *Omul / care muncește / are roade./ (AT)*
  - *Cărțile citite sunt valoroase. (AT participial)* → *Cărțile / care au fost citite / sunt valoroase./ (AT)*
  - *Dorința de învățare îl animă. (AT)* → *Dorința / să învețe / îl animă./ (AT)*
- **Contragere (Propoziție Atributivă → Atribut):**
  - *Spectacolul / care ne-a încântat / s-a terminat./ (AT)* → *Spectacolul încântător s-a terminat. (AT adjectival)*
  - *Zilele / când eram copii / nu se uită./ (AT)* → *Zilele copilăriei nu se uită. (AT genitival)*

---

### E. REGULA STRICTĂ DE ACORD A LUI *CARE* LA GENITIV

Articolul posesiv-genitival (*al, a, ai, ale*) din structura *al cărui / a cărei* se acordă **în gen și număr cu substantivul determinat din subordonată (obiectul posedat)**, iar pronumele relativ *cărui / cărei / căror* se acordă **cu substantivul regent (posesorul)**:
- *Scriitorul (masc. sg. - posesor) / a cărui carte (fem. sg. - obiect posedat) a apărut.../*
- *Scriitoarea (fem. sg. - posesor) / ai cărei fani (masc. pl. - obiect posedat) aplaudau.../*

#### `LES-S17-03` — Apoziția. Norme de punctuație

- **tip:** lecție
- **parent:** `SES-S17`
- **status:** `present`
- **source:** [[ORT-001]], [[MOR-005]]

### Conținut extras și normalizat

- **Definiție:** Apoziția este atributul substantival (sau echivalentul său) care reia, explică sau precizează regentul. Numește aceeași ființă sau același lucru ca regentul și stă, de obicei, imediat după el.
- **Cazul:** Stă de regulă în **nominativ**, oricare ar fi cazul regentului: *Cartea lui Andrei, prietenul meu, este nouă.* Uneori se acordă în caz cu acesta.

---

### A. TERMENI REGENȚI

1. **Substantiv:** *Colegul meu, **Andrei**, a câștigat.*
2. **Pronume:** *Noi, **elevii**, am pregătit serbarea.* (verbul se acordă cu subiectul *noi*, nu cu apoziția)
3. **Numeral cu valoare substantivală:** *Doi dintre colegi, **Ana și Mihai**, au lipsit.*

---

### B. TIPURI DE APOZIȚIE

1. **Apoziția simplă** — nu are determinanți proprii:
   - *Colegul meu, **Andrei**, a câștigat.*
2. **Apoziția dezvoltată** — are unul sau mai mulți determinanți:
   - *Dunărea, **fluviu european**, traversează mai multe țări.* (*european* determină *fluviu*)
   - *Dunărea, **cel mai lung fluviu din Uniunea Europeană**, izvorăște din Germania.*
3. **Apoziția multiplă** — are mai mulți termeni coordonați: *Am doi frați: **Ion și Matei**.*

**Atenție:** Când explicația are predicat propriu, nu mai este parte de propoziție, ci propoziție subordonată (apozitivă): *Visul meu,/ **să devin scriitor**,/ s-a împlinit./*

---

### C. MIJLOACE DE EXPRIMARE

- **Substantiv:** *Andrei, **colegul** meu, a venit.*
- **Pronume:** *Elevul atent, **cel** din prima bancă, a răspuns.* (atribut pronominal apozițional)
- **Cu un cuvânt explicativ** (*adică*, *anume*, *și anume*):
  - *Am vizitat capitala, **adică Bucureștiul**.*
  - *Un singur elev, **anume Radu**, a știut răspunsul.*
  - *Doi colegi, **și anume Ana și Mihai**, au lipsit.*

---

### D. PUNCTUAȚIA APOZIȚIEI

1. **Apoziția izolată** se desparte prin virgule sau prin linii de pauză, **de ambele părți**:
   - *Colegul meu, Andrei, a câștigat.*
   - *Colegul meu — Andrei — a câștigat.*
2. **La sfârșitul enunțului**, a doua virgulă lipsește, fiindcă urmează punctul: *L-am întâlnit pe Andrei, colegul meu.*
3. **Două puncte** pot anunța apoziția așezată la sfârșit: *Am doi frați: Ion și Matei.*
4. **Apoziția neizolată**, strâns legată de regent, nu se desparte prin virgulă: *Poetul **Eminescu** s-a născut în 1850.*

**Greșeală frecventă — o singură virgulă:**
- Greșit: *Andrei, colegul meu a venit.* (dacă *Andrei* este cel care a venit)
- Corect: *Andrei, colegul meu, a venit.* Cele două virgule izolează apoziția, nu despart subiectul de predicat.

---

### E. FORME SPECIALE

- **Apoziția acordată în caz** apare mai rar: *Cartea elevului, a colegului meu, este nouă.* (genitiv) / *Le mulțumesc lor, prietenilor mei.* (dativ)
- **Apoziția în vocativ:** *Bădie Ioane!* (*Bădie* = vocativ, fără funcție; *Ioane* = apoziție în vocativ).
- Nu este apoziție: *Dragă mamă!* (*mamă* = vocativ; *dragă* = atribut adjectival)

---

### F. CONFUZII FRECVENTE

Testul de bază: pune *adică* între cei doi termeni. Dacă numesc aceeași ființă sau același lucru, al doilea este apoziție.

1. **Apoziție sau vocativ?**
   - *Andrei, **colegul meu**, a venit.* → apoziție (*Andrei, adică colegul meu*)
   - ***Andrei**, vino!* → vocativ, fără funcție sintactică (îl strig pe Andrei)
2. **Apoziție sau enumerare?**
   - *Andrei, **colegul meu**, și Maria au venit.* → apoziție: au venit două persoane
   - *Andrei, **colegul meu** și Maria au venit.* → subiect multiplu: au venit trei persoane
3. **Apoziție sau atribut genitival?**
   - *Cartea lui Andrei, **prietenul meu**, este nouă.* → apoziție (Andrei este prietenul meu)
   - *Cartea **prietenului meu** este nouă.* → atribut genitival (*a cui carte?*)

---

### G. MODEL DE ANALIZĂ

*Andrei, colegul meu de bancă, a citit romanul „Baltagul”.*

- **Andrei** — subiect
- **colegul** — atribut substantival apozițional, în nominativ; apoziție dezvoltată, izolată prin două virgule
- **meu** — atribut adjectival al lui *colegul*
- **de bancă** — atribut substantival prepozițional al lui *colegul*
- **a citit** — predicat verbal
- **romanul** — complement direct (*ce a citit?*)
- **„Baltagul”** — atribut substantival apozițional al lui *romanul*; apoziție simplă, neizolată

### `SES-S18-CD` — S18 — Complementul direct

- **tip:** sesiune
- **parent:** `[[CUR-05]]`
- **lessons:** [[LES-S18-CD-01]], [[LES-S18-CD-02]]

#### `LES-S18-CD-01` — Complementul direct

- **tip:** lecție
- **parent:** `SES-S18-CD`
- **status:** `present`
- **source:** [[MOR-002]], [[MOR-005]]

### Conținut extras și normalizat

- **Definiție:** Complementul direct (CD) este partea secundară de propoziție care arată obiectul asupra căruia se exercită direct acțiunea. Răspunde la întrebările *pe cine?* și *ce?*.
- Substantivul, pronumele și numeralul cu această funcție stau în **acuzativ**, cu sau fără prepoziția *pe*.

---

### A. TERMENI REGENȚI

1. **Verb tranzitiv, la orice mod:** *Citesc **o carte**.* / *Citind **cartea**, a adormit.*
2. **Locuțiune verbală tranzitivă:** *Țin minte **numărul**.*
3. **Interjecție predicativă:** *Iată **casa**!*

Unele verbe sunt tranzitive într-un enunț și intranzitive în altul:
- *Vorbește **engleza**.* (CD: *o vorbește*) / *Vorbește încet.* (fără CD)
- *Am urcat **bagajele**.* (CD: *le-am urcat*) / *Am urcat la etaj.* (fără CD)

---

### B. MIJLOACE DE EXPRIMARE

1. **Substantiv fără prepoziție:** *Citesc **o carte**.*
2. **Substantiv cu prepoziția *pe*:** *O ajut **pe mama**.*
3. **Pronume:** *Îl ajut **pe el**.* / *Copilul **se** spală.* / ***Ce** citești?* / *Nu văd **nimic**.*
4. **Numeral:** *I-am felicitat **pe amândoi**.*
5. **Verb la infinitiv:** *Știe **a cânta** frumos.* / *Nu poate **veni**.*
6. **Verb la supin:** *Am terminat **de scris**.*
7. **Verb la gerunziu:** *Aud **tunând**.*
8. **Interjecție:** *Aud **tic-tac**.*
9. **Propoziție completivă directă:** *Știu / că vine./*

**Construcția cu supin:** în *Am **de rezolvat o problemă***, *de rezolvat* este CD al verbului *am*, iar *o problemă* este CD al supinului (*ce am de rezolvat?*). În *Am o problemă **de rezolvat***, *o problemă* este CD al lui *am*, iar *de rezolvat* este atribut verbal.

---

### C. PREPOZIȚIA *PE*

1. **Obligatorie**, de regulă, înaintea:
   - numelor de persoane: *Îl aștept **pe Ion**.*
   - pronumelor personale accentuate: *Îl ajut **pe el**.*
   - pronumelor *cine*, *cineva*, *nimeni*: ***Pe cine** cauți?*
   - demonstrativelor: *Îl iau **pe acesta**.* (dar, cu sens neutru: *Știu **asta**.*)
   - numeralelor cu sens hotărât: *Îi ajut **pe cei doi**.*
   - pronumelui relativ *care*.
2. **Posibilă** la substantive comune care denumesc persoane: *Aștept **medicul**.* / *Îl aștept **pe medic**.*
3. **Exclusă**, de regulă, la nume de lucruri și la *ce*, *ceva*, *nimic*: *Citesc **o carte**.*

**Greșeală frecventă — *care* fără *pe*:**
- Greșit: *cartea care am citit-o* / Corect: *cartea **pe care** am citit-o*
- Forma *care* fără prepoziție este, de regulă, subiect: *cartea **care** mi-a plăcut*.

---

### D. DUBLAREA COMPLEMENTULUI DIRECT

Același CD poate apărea de două ori: o dată prin substantiv sau pronume accentuat și o dată prin forma neaccentuată (*îl*, *o*, *îi*, *le* etc.). Este un singur CD.
- **Anticipare:** ***O** ajut **pe mama**.*
- **Reluare:** ***Cartea** am citit-**o** ieri.*
- **De regulă, dublarea este obligatorie** la pronumele personal accentuat (*Îl ajut pe el*, nu *Ajut pe el*) și la *pe care* (*cartea pe care am citit-o*, nu *cartea pe care am citit*).
- De regulă nu se dublează substantivul cu sens nehotărât și pronumele *cine*, *cineva*, *nimeni*: *Citesc o carte.*

---

### E. TOPICĂ ȘI PUNCTUAȚIE

- CD stă de obicei după verb. Așezat înainte, este adesea reluat.
- Nu se desparte de verb printr-o virgulă. Un element izolat dintre ele stă între două virgule: *Am citit, în vacanță, trei romane.*

---

### F. CONFUZII FRECVENTE

1. **CD sau subiect?** Verbul se acordă cu subiectul.
   - *Librarul vinde **cărți**.* → CD / *Se vând **cărți**.* → subiect
   - *Îmi place **cartea**.* → subiect (*îmi plac cărțile*)
   - ***Mă** doare **capul**.* → *capul* = subiect; *mă* = CD
2. **CD sau complement prepozițional cu *pe*?** Numai CD poate fi dublat prin *îl*, *o*, *îi*, *le*.
   - *Îl supăr **pe Radu**.* → CD
   - *Mă supăr **pe Radu**.* → complement prepozițional
   - La fel, cer complement prepozițional: *a se baza pe*, *a conta pe*, *a se bizui pe*, *a se enerva pe*.
3. **CD sau circumstanțial?**
   - *A citit **două cărți**.* → CD (*ce?*; *le-a citit*)
   - *A mers **două ore**.* → circumstanțial de timp (*cât timp?*)

---

### G. MODEL DE ANALIZĂ

*Pe Ioana am așteptat-o ieri două ore în fața școlii.*

- **am așteptat** — predicat verbal; subiect inclus (*eu* sau *noi*)
- **pe Ioana ... -o** — complement direct, reluat prin *-o* (*pe cine?*)
- **ieri** — circumstanțial de timp (*când?*)
- **ore** — circumstanțial de timp (*cât timp?*); **două** — atribut adjectival
- **în fața școlii** — circumstanțial de loc (*unde?*)

#### `LES-S18-CD-02` — Completiva directă

- **tip:** lecție
- **parent:** `SES-S18-CD`
- **status:** `present`
- **source:** [[SIN-001]]

### Conținut extras și normalizat

- **Definiție:** Propoziția completivă directă (CD) îndeplinește la nivel de frază rolul unui **complement direct**, arătând obiectul asupra căruia se exercită nemijlocit acțiunea verbului tranzitiv din propoziția regentă. Răspunde la întrebările: *pe cine?*, *ce?*.

---

### A. TERMENI REGENȚI

1. **Verb tranzitiv (la mod personal sau nepersonal):**
   - *Văd / că ai terminat tema./*
   - *Auzind / cum strigă cineva,/ a alergat la fereastră./* (regent: gerunziu tranzitiv)
2. **Locuțiune verbală tranzitivă:**
   - *A băgat de seamă / că lipsea cineva din sală./*
   - *Nu a ținut minte / ce i-am explicat./*
3. **Interjecție predicativă cu regim tranzitiv:**
   - *Iată / ce am găsit în bibliotecă!/*
   - *Uite / cine a sosit la noi!/*

---

### B. ELEMENTE INTRODUCTIVE DE RELAȚIE

- **Conjuncții subordonatoare:** *că, să, ca să, dacă, de*;
  - *Știu / că ești sincer./*
  - *Vreau / să învăț totul temeinic./*
  - *Te întreb / dacă vii mâine la școală./*
- **Pronume și adjective pronominale relative/nehotărâte:** *cine, ce, care, cât, oricine, orice*;
  - *Am cumpărat / ce mi-a plăcut./*
  - *Aleg / pe care îl consider cel mai bun./*
- **Adverbe relative:** *unde, când, cum, cât*;
  - *Nu știu / unde a plecat./* (*ce nu știu?* → CD)
  - *Îmi amintesc / cum s-a întâmplat totul./* (*ce îmi amintesc?* → CD)

---

### C. EXPANSIUNE ȘI CONTRAGERE

- **Expansiune (Complement direct → Propoziție Completivă directă):**
  - *Văd sosirea trenului. (CD)* → *Văd / că sosește trenul./ (CD)*
  - *Aud un cântec frumos. (CD)* → *Aud / cum cântă cineva la pian./ (CD)*
  - *Doresc succesul vostru. (CD)* → *Doresc / să aveți succes deplin./ (CD)*
- **Contragere (Propoziție Completivă directă → Complement direct):**
  - *Știe / ce a învățat./ (CD)* → *Își știe lecția. (CD)*
  - *Prefer / să citesc o carte./ (CD)* → *Prefer lectura unei cărți. (CD)*

---

### D. DUBLA EXPRIMARE (ANTICIPARE ȘI RELUARE)

Când este introdusă prin pronume relative cu prepoziția *pe*, completiva directă este dublată prin forme clitice de Acuzativ:
- **Reluare:** *Pe cine a fost harnic,/ **l**-am premiat.* (cliticul *l-* reia CD).
- **Anticipare:** ***Îl** recunosc imediat / pe cine a fost coleg cu mine./* (cliticul *îl* anticipează CD).

---

### E. TOPICĂ ȘI PUNCTUAȚIE

- **Postpusă regentei:** De regulă **nu se desparte prin virgulă** (*Știu ce vrei*, *Vreau să merg*).
- **Antepusă regentei:** Se desparte prin virgulă când este reluată printr-un pronume demonstrativ (*Ce ai promis ieri,/ **aceea** să respecți.*).

---

### F. CONFUZII FRECVENTE: CD vs. SUBIECTIVĂ (SB)

- Verbele impersonale reflexive sau expresiile impersonale cer **Subiectivă**, nu Completivă Directă:
  - *Se știe / că a reușit./* → **SB** (*se știe* este verb reflexiv impersonal).
  - *Știu / că a reușit./* → **CD** (*știu* este verb personal tranzitiv: *eu știu ce?*).

### `SES-S18-CI` — S18 — Complementul indirect

- **tip:** sesiune
- **parent:** `[[CUR-05]]`
- **lessons:** [[LES-S18-CI-01]], [[LES-S18-CI-02]]

#### `LES-S18-CI-01` — Complementul indirect

- **tip:** lecție
- **parent:** `SES-S18-CI`
- **status:** `present`
- **source:** [[MOR-002]], [[MOR-005]], [[MOR-009]]

### Conținut extras și normalizat

- **Definiție:** Complementul indirect (CI) este partea secundară de propoziție în cazul **dativ, fără prepoziție**, care arată cui i se adresează sau i se atribuie acțiunea ori însușirea. Răspunde la întrebarea *cui?*. Grupurile cu prepoziție cerută de termenul regent (*mă gândesc la tine*, *mă bazez pe el*) sunt **complemente prepoziționale**; vezi lecția „Complementul prepozițional”.

---

### A. TERMENI REGENȚI

- **Verb:** *Îi ofer flori mamei.* / *Reușita se datorează muncii.*
- **Locuțiune verbală:** *Arbitrul a pus capăt discuției.*
- **Adjectiv:** *Este un sfat util tuturor.*
- **Adverb (mai rar):** *Juriul a interpretat regula favorabil echipei noastre.*
- **Interjecție:** *Bravo ție!* / *Vai mie!*

---

### B. MIJLOACE DE EXPRIMARE

1. **Substantiv în dativ:** *Îi ofer flori mamei.*
2. **Pronume în dativ:** *Le dau lor un premiu.* (personal) / *Își acordă o șansă.* (reflexiv) / *Nu i-am spus nimănui.* (negativ) / *Cui i-ai scris?* (interogativ)
3. **Numeral în dativ:** *Le-am oferit amândurora premii.*
4. **Propoziție completivă indirectă:** *I-am mulțumit / cui m-a ajutat./*

**Formele neaccentuate** de dativ sunt *îmi, îți, îi, își, ne, vă, le*. În grupuri apar forme scurte: ***Mi**-l dă.* / ***I**-a scris.* / ***Ni** le-a trimis.*

---

### C. DUBLAREA COMPLEMENTULUI INDIRECT

Același complement indirect poate apărea de două ori: ***Îi** ofer flori **mamei**.* Ambele forme sunt complemente indirecte ale aceluiași verb și numesc aceeași persoană.

- **De regulă, dublarea este necesară** când complementul este un pronume personal accentuat pe lângă un verb (*Îmi spune mie*, nu *Spune mie*) sau un nume de persoană așezat înaintea verbului (*Elevului i-am dat cartea*).
- **Dublarea este frecventă, dar nu obligatorie** când numele de persoană stă după verb: *Le-am mulțumit părinților.* / *Am mulțumit părinților.*
- **Dublarea lipsește adesea** la numele de lucruri: *Reușita se datorează muncii.*

---

### D. TOPICĂ ȘI PUNCTUAȚIE

- Complementul indirect stă de obicei după verb, dar poate fi așezat și înaintea lui, pentru subliniere.
- Forma neaccentuată stă, de regulă, înaintea verbului. La imperativul afirmativ și la gerunziu trece după el: *Spune-i!* / *spunându-i*.
- Verbul nu se desparte prin virgulă de complementul indirect. Un element izolat dintre ele se pune între două virgule: *I-am dat, firește, colegului cartea.*
- Complementele indirecte de același fel se despart prin virgulă sau se leagă prin *și*: *Le-am scris mamei, tatei și bunicilor.*

---

### E. CONFUZII FRECVENTE

1. **CI sau dativ posesiv:** *Îmi cumpăr o cămașă.* (*cui?* → CI) / *Îmi spăl cămașa.* (= cămașa **mea** → atribut pronominal). Dativul posesiv poate fi reflexiv (*Își spală mâinile*) sau personal (*I-am cunoscut fratele*). Testul: se poate înlocui cu *meu, tău, său, lui*.
2. **CI sau atribut în genitiv:** *I-am dat **elevului** cartea.* (*cui?* → dativ, CI) / *Cartea **elevului** este nouă.* (*a cui?* → genitiv, atribut). *Am dat cartea elevului* poate avea ambele înțelesuri; în *I-am dat elevului cartea*, dublarea prin *i-* și topica arată că este vorba de CI.
3. **CI sau complement direct:** *Ne scrie.* (*cui?* → CI) / *Ne vede.* (*pe cine?* → CD).
4. **CI sau subiect:** *Adolescenților le plac melodiile.* → *melodiile* = subiect; *adolescenților*, *le* = CI.
5. **Dativ cu prepoziție:** *datorită*, *mulțumită*, *grație*, *conform*, *contrar* cer dativul, dar grupul nu este CI: *Datorită ție am reușit.* (circumstanțial de cauză) / *A acționat conform legii.* (circumstanțial de mod).
6. **Dativ pe lângă un substantiv:** este atribut, nu CI: *Acordarea de premii elevilor a durat o oră.*

---

### F. MODEL DE ANALIZĂ

*Elevii i-au oferit profesoarei un buchet de flori.*

- *Elevii* – subiect, substantiv în nominativ;
- *au oferit* – predicat verbal;
- *i-* – complement indirect, pronume personal, formă neaccentuată, dativ; dublează *profesoarei*;
- *profesoarei* – complement indirect (*cui i-au oferit?*), substantiv în dativ;
- *un buchet* – complement direct (*ce au oferit?*), substantiv în acuzativ;
- *de flori* – atribut substantival prepozițional al lui *buchet*, substantiv în acuzativ.

#### `LES-S18-CI-02` — Completiva indirectă

- **tip:** lecție
- **parent:** `SES-S18-CI`
- **status:** `present`
- **source:** [[SIN-001]]

### Conținut extras și normalizat

- **Definiție:** Propoziția completivă indirectă (CI) este subordonata care îndeplinește la nivel de frază rolul de **complement indirect în cazul Dativ** al unui termen din propoziția regentă. Răspunde la întrebarea: *cui?*.

---

### A. TERMENI REGENȚI

1. **Verb sau locuțiune verbală (tranzitivă sau intranzitivă) care cere Dativul:**
   - *I-am oferit ajutorul / cui a solicitat./*
   - *Am dat o mână de ajutor / cui s-a aflat la ananghie./*
2. **Adjectiv cu regim de Dativ:**
   - *Este recunoscător / cui l-a sprijinit la nevoie./*
   - *Succesul a fost folositor / cui a știut să muncească./*
3. **Adverb sau interjecție cu regim de Dativ:**
   - *Bravo / cui a rezolvat problema fără greșeală!/*
   - *Cinste / cui își face datoria cu onoare!/*

---

### B. ELEMENTE INTRODUCTIVE DE RELAȚIE

- **Pronume relative la cazul Dativ:** în special *cui*;
  - *I-am povestit întâmplarea / cui a vrut să asculte./*
  - *Am trimis o scrisoare / cui s-a înscris la curs./*
- **Pronume nehotărâte cu valoare relativă, la Dativ:** *oricui*;
  - *Îi acord atenție / oricui îmi solicită sprijinul./*
- **Adjective pronominale relative/nehotărâte în Dativ:**
  - *I-am dat cartea / cărui elev a cerut-o./*

---

### C. EXPANSIUNE ȘI CONTRAGERE

- **Expansiune (Complement Indirect în Dativ → Propoziție Completivă Indirectă):**
  - *I-am oferit flori mamei. (CI)* → *I-am oferit flori / cui mi-a dat viață./ (CI)*
  - *Îi acordăm respect învingătorului. (CI)* → *Îi acordăm respect / cui a câștigat competiția./ (CI)*
  - *Răspunde numai colegului. (CI)* → *Răspunde numai / cui îl întreabă./ (CI)*
- **Contragere (Propoziție Completivă Indirectă → Complement Indirect):**
  - *Cui a câștigat / i-am oferit premiul./ (CI)* → *I-am oferit premiul câștigătorului. (CI)*
  - *Am urat succes / cui pleca la drum./ (CI)* → *Am urat succes călătorului. (CI)*

---

### D. DUBLA EXPRIMARE (ANTICIPARE ȘI RELUARE)

La fel ca la complementul indirect în Dativ din propoziție, completiva indirectă este frecvent dublată în regentă prin forme clitice (neaccentuate) de pronume personal în Dativ:
- **Reluare (când CI este antepusă regentei):**
  - *Cui a învățat bine,/ **îi** acordăm o bursă.* (cliticul *îi* reia subordonata CI).
- **Anticipare (când CI este postpusă regentei):**
  - ***I**-am explicat totul / cui a dorit să înțeleagă./* (cliticul *i-* anticipează subordonata CI).

---

### E. TOPICĂ ȘI PUNCTUAȚIE

- **Postpusă regentei:** De regulă, nu se desparte prin virgulă dacă este neizolată (*Dăruiește cartea cui dorește să citească*). Dacă este anticipată insistent sau adăugată ca o lămurire suplimentară, poate fi izolată prin virgulă.
- **Antepusă regentei:** Poate fi detașată prin virgulă când este pusă în relief (*Cui mă roagă, îi răspund cu plăcere*). Dublarea printr-un clitic nu impune singură virgula.

---

### F. CONFUZII FRECVENTE ȘI CAPCANE DE ANALIZĂ

1. **Completiva indirectă (Dativ) vs. Completiva prepozițională (Acuzativ):**
   - *I-am mulțumit / cui m-a salvat./* (CI: răspunde la *cui?*, cere cazul Dativ).
   - *M-am gândit / la cine m-a ajutat./* (CP: răspunde la *la cine?*, cere prepoziția *la* + Acuzativ).
2. **Completiva indirectă vs. Propoziția subiectivă:**
   - *Cui învață / **îi** place cartea./* → *îi place* este un verb personal cu subiectul *cartea*; subordonata 1 răspunde la *cui?* și este **completivă indirectă**.
   - *Cine învață / are de toate./* → subordonata 1 răspunde la *cine are?* și este **propoziție subiectivă**.

### `SES-S19` — S19 — Complementul prepozițional

- **tip:** sesiune
- **parent:** `[[CUR-05]]`
- **lessons:** [[LES-S19-01]], [[LES-S19-02]]

#### `LES-S19-01` — Complementul prepozițional

- **tip:** lecție
- **parent:** `SES-S19`
- **status:** `present`
- **source:** [[MOR-009]]

### Conținut extras și normalizat

- **Definiție:** Complementul prepozițional (CP) este partea secundară de propoziție introdusă printr-o **prepoziție sau locuțiune prepozițională cerută de termenul regent**. Răspunde la întrebări care cuprind prepoziția: *la cine?*, *la ce?*, *de cine?*, *despre ce?*, *pe cine?*, *asupra cui?*. Este distinct de complementul indirect, care stă în dativ, fără prepoziție. Manualele mai vechi îl includeau la complementul indirect.

---

### A. DIFERENȚA FAȚĂ DE COMPLEMENTUL INDIRECT

- **Complementul indirect:** regentul cere dativul, fără prepoziție: *Îi ofer mamei flori.* (*cui?*)
- **Complementul prepozițional:** regentul cere o anumită prepoziție:
  - *Mă gândesc **la** tine.* (nu: *Mă gândesc tine*)
  - *Mă bazez **pe** el.*
  - *Se ocupă **de** copii.*

Același verb le poate avea pe amândouă: *I-am povestit **Anei** (CI) **despre excursie** (CP).*

Schimbarea prepoziției poate modifica sensul: *Ține **la** echipă.* (îi este dragă) / *Ține **cu** echipa.* (o susține).

---

### B. TERMENI REGENȚI

- **Verb:** *a se gândi la*, *a se bucura de*, *a depinde de*, *a se teme de*, *a se ocupa de*, *a ține la*, *a aspira la*, *a se interesa de*, *a vorbi despre*, *a conta pe*, *a miza pe*, *a opta pentru*.
- **Locuțiune verbală:** *Are grijă de fratele mai mic.*
- **Adjectiv:** *mândru de*, *capabil de*, *dornic de*, *indiferent față de*, *supărat pe*. În *Ana este mândră de tine*, regentul este adjectivul *mândră*, nu verbul *este*: grupul rămâne și fără verb (*o mamă mândră de copiii ei*).
- **Interjecție (rar):** *Vai de leneși!*

---

### C. CAZURI ȘI MIJLOACE DE EXPRIMARE

Cazul este impus de prepoziție: **acuzativ** (*Mă tem de examen*) sau **genitiv** (*Câinele s-a năpustit asupra hoțului*; *Au votat împotriva deciziei*).

1. **Substantiv:** *Se gândește la examen.*
2. **Pronume:** *Mă bazez pe tine.* / *Nu se teme de nimic.*
3. **Numeral:** *Mă bazez pe amândoi.*
4. **Verb la infinitiv sau la supin:** *Se teme de a vorbi în public.* / *M-am plictisit de așteptat.*
5. **Propoziție completivă prepozițională:** *Se gândește / la ce i-ai spus./*

---

### D. TOPICĂ ȘI PUNCTUAȚIE

- Stă de obicei după regent. Poate fi mutat înainte, pentru subliniere, fără virgulă: *Pe tine mă bazez.*
- Verbul nu se desparte prin virgulă de complementul prepozițional. Un element izolat dintre ele se pune între două virgule: *Mă gândesc, firește, la tine.*

---

### E. CONFUZII FRECVENTE

Aceeași prepoziție poate introduce funcții diferite. Contează regentul și întrebarea.

1. **Circumstanțial de loc:** *Se gândește la școală.* (*la ce?* → CP) / *Merge la școală.* (*unde?* → CL). Testul: locul se poate înlocui cu *acolo*.
2. **Circumstanțial de timp:** *Se gândește la prânz.* (la masa de prânz → CP) / *Se întoarce la prânz.* (*când?* → CT).
3. **Circumstanțial de cauză:** *Se teme de frig.* (*de ce anume?* → CP) / *Tremură de frig.* (= din cauza frigului → CZ).
4. **Circumstanțial de scop:** *A optat pentru excursie.* (*pentru ce?* → CP) / *Economisește pentru excursie.* (*cu ce scop?* → CS).
5. **Circumstanțial de mod:** *Se ocupă cu pictura.* (*cu ce?* → CP) / *Pictează cu răbdare.* (*cum?* → CM).
6. **Complement direct cu *pe*:** *Îl ajut pe Ion.* → CD, pentru că numele se poate înlocui cu *îl*: *Îl ajut.* / *Mă bazez pe Ion.* → CP, pentru că *pe* se păstrează: *Mă bazez pe el.*
7. **Atribut prepozițional:** *Se teme de câini.* (regent verb → CP) / *Teama de câini i-a trecut.* (regent substantiv → AT).

---

### F. MODEL DE ANALIZĂ

*Ana este mândră de fratele ei / și se bazează pe sfaturile lui./*

- *Ana* – subiect, substantiv în nominativ;
- *este mândră* – predicat nominal: *este* = verb copulativ, *mândră* = nume predicativ, adjectiv;
- *de fratele* – complement prepozițional al adjectivului *mândră* (*de cine?*), substantiv în acuzativ;
- *ei* – atribut pronominal genitival al lui *fratele*;
- *se bazează* – predicat verbal; subiectul subînțeles este *Ana*;
- *pe sfaturile* – complement prepozițional al verbului *se bazează* (*pe ce?*), substantiv în acuzativ;
- *lui* – atribut pronominal genitival al lui *sfaturile*.

#### `LES-S19-02` — Completiva prepozițională

- **tip:** lecție
- **parent:** `SES-S19`
- **status:** `present`
- **source:** [[SIN-001]]

### Conținut extras și normalizat

- **Definiție:** Propoziția completivă prepozițională (CP) îndeplinește la nivel de frază rolul unui **complement prepozițional**, corespunzând unui grup prepozițional cerut de un verb, adjectiv sau adverb din regentă. Răspunde la întrebări prepoziționale: *la ce?*, *la cine?*, *despre ce?*, *despre cine?*, *pentru ce?*, *de cine/ce?*, *cu cine/ce?*.

---

### A. TERMENI REGENȚI ȘI VERBE CU REGIM PREPOZIȚIONAL

1. **Verbe și locuțiuni verbale cu prepoziție obligatorie:**
   - *a se gândi la, a spera la, a visa la*;
   - *a se baza pe, a conta pe, a se sprijini pe*;
   - *a se bucura de, a se teme de, a se mira de, a se sătura de, a se feri de*;
   - *a discuta despre, a vorbi despre, a se îngriji de*;
   - *a avea grijă de, a-și bate joc de, a da dovadă de*.
2. **Adjective cu regim prepozițional:**
   - *apt pentru, dornic de, capabil de, mândru de, sigur de, mulțumit de*:
   - *Este capabil / să rezolve problema fără ajutor./*
3. **Adverbe sau interjecții:**
   - *Vai / de cine nu învață la timp!/*

---

### B. ELEMENTE INTRODUCTIVE DE RELAȚIE

- **Conjuncții subordonatoare:** *că, să, ca să, dacă, de*;
  - *Mă gândesc / să plec în excursie./*
  - *Mă mir / că a sosit atât de repede./*
  - *Mă îndoiesc / că va reuși la examen./*
- **Pronume și adjective pronominale relative precedate de prepoziție:** *la ce, despre cine, cu cine, pe ce, de ceea ce*;
  - *Mă bazez / pe ce mi-ai promis ieri./*
  - *Vorbim / despre cine a câștigat concursul./*
- **Adverbe relative:** *la cum vorbește, de unde a apărut*.

---

### C. EXPANSIUNE ȘI CONTRAGERE

- **Expansiune (Complement prepozițional → Propoziție Completivă prepozițională):**
  - *Se gândește la vacanță. (CP)* → *Se gândește / să meargă în vacanță./ (CP)*
  - *Se teme de eșec. (CP)* → *Se teme / că va eșua./ (CP)*
  - *Mă bucur de reușita ta. (CP)* → *Mă bucur / că ai reușit./ (CP)*
- **Contragere (Propoziție Completivă prepozițională → Complement prepozițional):**
  - *Mă bazez / pe ce mi-ai promis./ (CP)* → *Mă bazez pe promisiunea ta. (CP)*
  - *S-a săturat / să tot aștepte./ (CP)* → *S-a săturat de așteptare. (CP)*

---

### D. TOPICĂ ȘI PUNCTUAȚIE

- **Postpusă regentei (poziție firească):** Nu se desparte prin virgulă când determină direct regenta (*Se gândește să plece*).
- **Antepusă regentei:** Se desparte prin virgulă când este plasată la începutul frazei pentru subliniere (*La ce mi-ai spus,/ mă gândesc neîncetat.*).

---

### E. CONFUZII FRECVENTE ȘI DIFERENȚIERE SINTACTICĂ

1. **CP vs. Completivă Indirectă (CI):**
   - Completiva indirectă cere cazul **Dativ fără prepoziție** (*cui?*): *I-am mulțumit / cui m-a sprijinit./*
   - Completiva prepozițională corespunde unui complement cu prepoziție. Poate avea un relativ precedat de prepoziție (*Mă gândesc la cine m-a sprijinit*) sau poate fi introdusă printr-o conjuncție (*Se teme că va întârzia*).
2. **CP vs. Circumstanțiale de loc sau mod cu prepoziții similare:**
   - *Mă gândesc / la ce s-a întâmplat./* (CP: *la* e cerut de verbul *a se gândi*, nu e locație fizică).
   - *Am alergat / până unde se termina strada./* (CL: indică o limită în spațiul fizic).

### `SES-S20-MOD` — S20 — Circumstanțialul de mod

- **tip:** sesiune
- **parent:** `[[CUR-05]]`
- **lessons:** [[LES-S20-MOD-01]], [[LES-S20-MOD-02]]

#### `LES-S20-MOD-01` — Circumstanțialul de mod

- **tip:** lecție
- **parent:** `SES-S20-MOD`
- **status:** `present`
- **source:** [[MOR-007]]

### Conținut extras și normalizat

- **Definiție:** Circumstanțialul de mod (CM), numit și „complement circumstanțial de mod”, este partea secundară de propoziție care arată **modul în care se desfășoară** acțiunea sau măsura ori gradul unei acțiuni sau însușiri. Răspunde la întrebările *cum?*, *în ce fel?*, *cât?*, *în ce măsură?*.

---

### A. TERMENI REGENȚI

- **Verb sau locuțiune verbală:** *Scrie frumos.* / *Și-a adus aminte cu greu.*
- **Adjectiv:** *Era vizibil emoționată.*
- **Adverb:** *Aleargă mai repede decât mine.*
- **Interjecție predicativă:** *Hai repede!*

---

### B. FELURI

1. **Propriu-zis** (*cum?*, *în ce fel?*): *Merge agale.*
2. **De măsură sau de cantitate** (*cât?*, *cu cât?*, *în ce măsură?*): *S-a schimbat mult.* / *Biletul s-a scumpit cu zece lei.*
3. **Comparativ:** numește termenul cu care se face comparația:
   - *El este mai înalt decât fratele său.* (*decât fratele său* = CM comparativ)
   - *Aleargă la fel de repede ca tine.* (*ca tine* = CM comparativ)

În comparații, după *decât* și *ca*, pronumele personal stă în acuzativ: *mai înalt decât mine*, nu *decât eu*. În *Scrie mai bine decât tine* sunt două circumstanțiale: *mai bine* (propriu-zis) și *decât tine* (comparativ).

---

### C. MIJLOACE DE EXPRIMARE

1. **Adverb de mod:** *Scrie frumos.* Poate proveni:
   - din substantiv: *Doarme buștean.* / *Tace chitic.*
   - din participiu: *Vorbește deschis.*
   - prin derivare cu sufixul *-ește*: *Vorbește prostește.*
2. **Locuțiune adverbială de mod:** *A intrat pe furiș.* / *Cântă de minune.*
3. **Substantiv sau pronume cu prepoziție:** *Se comportă cu demnitate.* (acuzativ) / *A acționat conform legii.* (dativ) / *S-a comportat asemenea lui.* (dativ)
4. **Numeral:** *A repetat de două ori.* / *Înaintau doi câte doi.*
5. **Verb la gerunziu:** *Vine șchiopătând.*
6. **Verb la infinitiv:** *A plecat fără a saluta.*
7. **Verb la supin:** *E mai ușor de spus decât de făcut.* (*decât de făcut* = CM comparativ; *de spus* = subiect)
8. **Interjecție:** *Mașina mergea hopa-hopa.*
9. **Propoziție circumstanțială de mod:** *A procedat / cum a știut./*

---

### D. TOPICĂ ȘI PUNCTUAȚIE

- După verb, circumstanțialul strâns legat de el nu se desparte prin virgulă: *Lucrează cu răbdare.*
- Între subiect și predicat se poate izola, dar nu este obligatoriu; dacă se izolează, se pun ambele virgule: *Elevii, în liniște, au ieșit.*
- La începutul propoziției, de obicei nu cere virgulă dacă este scurt: *Încet se lăsa seara.* Construcția cu gerunziu așezată la început se desparte de regulă: *Șchiopătând, a ajuns la mal.*

---

### E. CONFUZII FRECVENTE

1. **Adverb sau adjectiv:** *Copilul scrie frumos.* (*cum scrie?* → adverb, CM) / *Copilul frumos scrie.* (*care copil?* → adjectiv, atribut). Testul este pluralul: *Copiii scriu frumos*, dar *copiii frumoși*.
2. **Participiu devenit adverb:** *Ea vorbește răgușit.* (*cum?* → CM) / *Are o voce răgușită.* (acordat cu *voce* → atribut adjectival).
3. **„Bine” sau „bun”:** pe lângă verb se folosește adverbul: *Cântă bine.* Pe lângă substantiv se folosește de regulă adjectivul: *un cântec bun*.
4. **CM sau nume predicativ:** *Ana cântă bine.* (verb predicativ → CM) / *Ana este bine.* (*este* e copulativ și are nevoie de *bine* ca să formeze predicatul → nume predicativ).
5. **CM sau atribut:** *Merge repede.* (regent verb → CM) / *Mersul repede obosește.* (regent substantiv → atribut adverbial). *Lucrează cu răbdare.* (CM) / *Un om cu răbdare reușește.* (atribut substantival prepozițional).
6. **Gerunziul** nu este mereu CM: *Vine șchiopătând.* (*cum?* → CM) / *Neînvățând, a luat o notă mică.* (*din ce cauză?* → CZ).

---

### F. MODEL DE ANALIZĂ

*Ana desenează cu răbdare / și vorbește mai încet decât fratele ei./*

- *Ana* – subiect, substantiv în nominativ;
- *desenează*, *vorbește* – predicate verbale; subiectul subînțeles al lui *vorbește* este *Ana*;
- *cu răbdare* – circumstanțial de mod propriu-zis (*cum desenează?*), substantiv în acuzativ cu prepoziție;
- *mai încet* – circumstanțial de mod propriu-zis (*cum vorbește?*), adverb la comparativul de superioritate;
- *decât fratele* – circumstanțial de mod comparativ, pe lângă *mai încet*, substantiv în acuzativ;
- *ei* – atribut pronominal genitival al lui *fratele*.

#### `LES-S20-MOD-02` — Circumstanțiala de mod

- **tip:** lecție
- **parent:** `SES-S20-MOD`
- **status:** `present`
- **source:** [[SIN-001]]

### Conținut extras și normalizat

- **Definiție:** Propoziția circumstanțială de mod (CM) îndeplinește la nivel de frază rolul unui **circumstanțial de mod**, arătând modul în care se desfășoară acțiunea din regentă, măsura/gradul acesteia sau calitatea unei stări. Răspunde la întrebările: *cum?*, *în ce fel?*, *în ce mod?*, *cât?*, *în ce măsură?*.

---

### A. TIPURI DE CIRCUMSTANȚIALE DE MOD

1. **Modale propriu-zise:** Arată modul direct de executare a acțiunii:
   - *A vorbit / cum îi era obiceiul./*
   - *A rezolvat ecuația / așa cum i s-a explicat./*
2. **Modale comparative:**
   - **Comparative de egalitate:** *A procedat / cum ar fi procedat un profesionist./* (corelativ: *așa... cum*)
   - **Comparative de inegalitate (superioritate/inferioritate):** *A alergat mai repede / decât se aștepta antrenorul./* (corelativ: *mai mult... decât*, *mai puțin... decât*)
3. **Modale comparative condiționale:** Exprimă o comparație ipotetică sau nereală:
   - *Se comporta / ca și cum nu s-ar fi întâmplat nimic./*
   - *Pășea prudent / ca și când ar fi mers pe gheață subțire./*

---

### B. TERMENI REGENȚI

1. **Verb sau locuțiune verbală:** *A procedat / cum a știut mai bine./*
2. **Adjectiv:** *Este frumos / cum rar se poate vedea./*
3. **Adverb:** *Cântă la fel de bine / cum cânta tatăl său./*
4. **Interjecție predicativă:** *Hai / cum poți mai repede!/*

---

### C. ELEMENTE INTRODUCTIVE DE RELAȚIE

- **Adverbe relative de mod:** *cum, precum, cât*;
- **Locuțiuni conjuncționale:** *după cum, după cât, pe cât, ca și cum, ca și când, de parcă, fără să, fără ca să*;
  - *A plecat din sală / fără să scoată vreun cuvânt./*
  - *M-a privit / de parcă mă vedea pentru prima oară./*
- **Pronume / adjective pronominale relative precedate de prepoziție cu sens modal:** *prin ce*.

---

### D. EXPANSIUNE ȘI CONTRAGERE

- **Expansiune (Circumstanțial de mod → Propoziție Circumstanțială de mod):**
  - *A acționat conform legii. (CM)* → *A acționat / cum prevede legea./ (CM)*
  - *A răspuns fără ezitare. (CM)* → *A răspuns / fără să ezite./ (CM)*
  - *Merge legănându-se. (CM gerunzial)* → *Merge / cum se leagănă bărcile pe valuri./ (CM)*
- **Contragere (Propoziție Circumstanțială de mod → Circumstanțial de mod):**
  - *A pictat tabloul / cum l-a învățat maestrul./ (CM)* → *A pictat tabloul conform învățăturii maestrului. (CM)*
  - *A trecut strada / fără să se uite în jur./ (CM)* → *A trecut strada fără atenție. (CM)*

---

### E. TOPICĂ ȘI PUNCTUAȚIE

- **Postpusă regentei (poziție normală):** Nu se desparte prin virgulă când este o modală propriu-zisă neizolată (*A procedat cum a știut*).
- **Antepusă regentei:** Se desparte prin virgulă când stă înaintea regentei și este subliniată (*Cum a promis,/ așa a făcut.*).
- **Modalele comparative și condiționale:** Se despart de regulă prin virgulă când introduc o nuanță explicativă sau nereală (*Se uita la cer,/ ca și cum ar fi așteptat o minune.*).

---

### F. CONFUZII FRECVENTE ȘI CAPCANE

1. **CM introdusă prin *cum* vs. Alte subordonate:**
   - *A procedat / cum a putut./* → **Circumstanțială de mod** (*cum?*).
   - *Cum nu a învățat,/ a luat notă mică./* → **Circumstanțială de cauză** (*cum* antepus = *fiindcă*).
   - *Văd / cum coboară trenul./* → **Completivă directă** (*ce văd?*).
   - *O zi / cum a fost ieri / nu se mai repetă./* → **Atributivă** (*ce fel de zi?*).
2. **Construcția cu *fără să*:** Poate introduce o modală negativă, dar și alte valori, precum cea concesivă, în funcție de context: *A ieșit / fără să ceară voie./* (CM).

### `SES-S20-TMP` — S20 — Circumstanțialul de timp

- **tip:** sesiune
- **parent:** `[[CUR-05]]`
- **lessons:** [[LES-S20-TMP-01]], [[LES-S20-TMP-02]]

#### `LES-S20-TMP-01` — Circumstanțialul de timp

- **tip:** lecție
- **parent:** `SES-S20-TMP`
- **status:** `present`
- **source:** [[MOR-007]]

### Conținut extras și normalizat

- **Definiție:** Circumstanțialul de timp (CT), numit și „complement circumstanțial de timp”, este partea secundară de propoziție care arată **când**, **de când**, **până când** sau **cât timp** se desfășoară acțiunea ori durează starea. Răspunde la întrebările *când?*, *de când?*, *până când?*, *cât timp?*, *cât de des?*

---

### A. TERMENI REGENȚI

1. **Verb sau locuțiune verbală:** *Plecăm mâine.* / *Abia seara și-a adus aminte de temă.*
2. **Adjectiv:** *Este un oraș aglomerat vara.*
3. **Interjecție predicativă:** *Hai mâine la noi!*

---

### B. MIJLOACE DE EXPRIMARE

1. **Adverb de timp:** *Ieri am plecat.*
2. **Locuțiune adverbială de timp:** *Mă vizitează din când în când.* / *Și-a făcut ghiozdanul de cu seară.*
3. **Substantiv la Acuzativ cu prepoziție:** *Vin după cină.* / *Plecăm în august.*
4. **Substantiv la Acuzativ fără prepoziție:** *Anul trecut am fost la mare.* / *A citit două ore.*
5. **Substantiv la Genitiv cu prepoziție sau locuțiune prepozițională:** *Am sosit înaintea mamei.* / *În timpul verii citesc mult.*
6. **Pronume cu prepoziție sau locuțiune prepozițională:** *Am ajuns după tine.* / *Am plecat odată cu ei.*
7. **Numeral cu prepoziție:** *Vine la opt.*
8. **Adjectiv cu prepoziția *de*:** *Se cunosc de mici.* (= de când erau mici)
9. **Verb la infinitiv:** *S-a trezit înainte de a răsări soarele.*
10. **Verb la gerunziu:** *Ajungând acasă, am sunat-o.*
11. **Propoziție circumstanțială de timp:** *Când a sosit,/ toți s-au bucurat./*

---

### C. SUBSTANTIV SAU ADVERB DE TIMP?

Pentru anotimpuri, zilele săptămânii și părțile zilei:
- **Adverb de timp (CT):** determină un verb, fără prepoziție și fără atribut: *Toamna se numără bobocii.* / *Luni avem test.*
- **Substantiv:** este subiect (*Toamna e bogată*), are atribut sau are prepoziție.
- **Atenție:** și substantivul poate fi CT, dacă răspunde la întrebarea *când?*: *Toamna trecută am plantat un nuc.* / *La toamnă mergem la liceu.*

---

### D. LOCUȚIUNI ADVERBIALE DE TIMP

- *din când în când*, *din vreme în vreme*, *zi de zi*, *an de an*, *de cu seară*, *pe urmă*, *la început*, *în veci*

---

### E. TOPICĂ ȘI PUNCTUAȚIE

- **La început**, circumstanțialul scurt stă de obicei fără virgulă: *Ieri am plecat.* Construcția cu gerunziu se desparte de regulă prin virgulă: *Ajungând acasă, am sunat-o.*
- **Între subiect și predicat** se poate izola, dar cu ambele virgule: *Maria, ieri, a plecat.*
- **După verb**, dacă este strâns legat de el, nu se desparte: *Am plecat ieri.*

---

### F. CONFUZII FRECVENTE

1. **CT vs. complement direct:**
   - *A citit două ore.* → **CT** (cât timp? = *timp de două ore*).
   - *A citit două cărți.* → **CD** (ce a citit?).
   - *A pierdut două ore.* → **CD** (ce a pierdut?).
2. **CT vs. subiect:**
   - *Toamna plouă des.* → **CT** (când plouă?).
   - *Toamna e frumoasă.* → **subiect** (ce e frumoasă?).
3. **CT vs. atribut:**
   - *Vin mâine.* → **CT** (când vin?).
   - *Cursul de mâine se amână.* → **AT** (care curs?).
4. **CT vs. complement prepozițional:**
   - *Plecăm la vară.* → **CT** (când plecăm?).
   - *Mă gândesc la vară.* → **CP** (la ce mă gândesc?).
5. **CT vs. circumstanțial de loc:**
   - *A sosit înaintea mea.* → **CT** (când?).
   - *Un munte se înalță înaintea mea.* → **CL** (unde?).

---

### G. MODEL DE ANALIZĂ

*Sâmbăta trecută Andrei a alergat două ore prin parc.*
- *sâmbăta* = CT (când?), substantiv în Acuzativ, fără prepoziție;
- *trecută* = atribut adjectival (care sâmbătă?);
- *Andrei* = subiect;
- *a alergat* = predicat verbal;
- *ore* = CT (cât timp?);
- *două* = atribut adjectival, exprimat prin numeral;
- *prin parc* = CL (unde?).

#### `LES-S20-TMP-02` — Circumstanțiala de timp

- **tip:** lecție
- **parent:** `SES-S20-TMP`
- **status:** `present`
- **source:** [[SIN-001]]

### Conținut extras și normalizat

- **Definiție:** Propoziția circumstanțială de timp (CT) îndeplinește la nivel de frază rolul unui **circumstanțial de timp**, arătând momentul, durata, frecvența sau raportul temporal în care se realizează acțiunea sau starea din regentă. Răspunde la întrebările: *când?*, *de când?*, *până când?*, *cât timp?*, *de câte ori?*.

---

### A. RAPORTURI TEMPORALE FAȚĂ DE REGENTĂ

1. **Simultaneitate:** Acțiunea din subordonată se petrece în același timp cu acțiunea din regentă:
   - *Când a sosit profesorul,/ elevii s-au ridicat în picioare./*
   - *În timp ce citeam,/ ascultam muzică în surdină./*
   - *Pe măsură ce urcam muntele,/ aerul devenea mai rece./*
2. **Anterioritate:** Acțiunea din subordonată are loc înaintea acțiunii din regentă:
   - *După ce a terminat proiectul,/ a plecat în vacanță./*
   - *Îndată ce a aflat vestea,/ m-a sunat bucuros./*
   - *Cum a terminat ora,/ a ieșit în pauză./* (*cum* = *de îndată ce*)
3. **Posterioritate:** Acțiunea din subordonată are loc după acțiunea din regentă:
   - *A plecat din gară / înainte ca trenul să sosească./*
   - *Am așteptat / până când s-a înserat de-a binelea./*

---

### B. ELEMENTE INTRODUCTIVE DE RELAȚIE

- **Adverbe relative de timp:** *când, cât* (*Cât a trăit, a iubit arta*);
- **Adverbe nehotărâte compuse:** *oricând, oricât*;
- **Conjuncții și locuțiuni conjuncționale temporale:**
  - *după ce, până ce, până să, înainte să, înainte ca... să, în timp ce, în vreme ce, pe măsură ce, odată ce, îndată ce, de îndată ce, de cum, abia... când, ori de câte ori*.
- **Corelative în regentă:** *atunci, acum, totdeauna, niciodată*:
  - *Când a sunat clopoțelul,/ **atunci** am predat lucrarea.*

---

### C. EXPANSIUNE ȘI CONTRAGERE

- **Expansiune (Circumstanțial de timp → Propoziție Circumstanțială de timp):**
  - *La sosirea trenului am coborât. (CT)* → *Când a sosit trenul,/ am coborât./ (CT)*
  - *În timpul vacanței a călătorit mult. (CT)* → *În timp ce se afla în vacanță,/ a călătorit mult./ (CT)*
  - *Înainte de răsăritul soarelui am plecat. (CT)* → *Înainte să răsară soarele,/ am plecat./ (CT)*
- **Contragere (Propoziție Circumstanțială de timp → Circumstanțial de timp):**
  - *După ce a terminat cursurile,/ a mers la bibliotecă./ (CT)* → *După terminarea cursurilor, a mers la bibliotecă. (CT)*
  - *Până să apună soarele,/ am ajuns la cabană./ (CT)* → *Până la apusul soarelui, am ajuns la cabană. (CT)*

---

### D. TOPICĂ ȘI PUNCTUAȚIE

- **Antepusă regentei:** Se desparte de regulă prin virgulă de regentă (*Când s-a luminat de ziuă,/ am pornit la drum.*). O temporală strâns legată de regentă poate să nu fie izolată: *Când îl văd mă bucur*.
- **Postpusă regentei:** Nu se desparte prin virgulă când este o determinare temporală strânsă (*Am ajuns acasă când s-a înserat.*). Dacă este izolată, adăugată explicativ sau introdusă prin *înainte să / după ce*, se poate despărți prin virgulă.
- **Intercalată în regentă:** Se izolează între virgule: *Profesorul,/ când a intrat în clasă,/ a salutat călduros.*

---

### E. CONFUZII FRECVENTE ȘI CAPCANE

1. **CT introdusă prin *când* vs. Atributivă (AT):**
   - *Am sosit / când s-a dat startul./* → **CT** (termenul regent este un verb: *am sosit când?*).
   - *Îmi amintesc ziua / când ne-am cunoscut./* → **AT** (termenul regent este substantivul *ziua*: *care zi?*).
2. **CT vs. Completivă directă (CD):**
   - *Știu / când vei veni./* → **CD** (termenul regent este verbul tranzitiv *știu*: *ce știu?*).

### `SES-S20-LOC` — S20 — Circumstanțialul de loc

- **tip:** sesiune
- **parent:** `[[CUR-05]]`
- **lessons:** [[LES-S20-LOC-01]], [[LES-S20-LOC-02]]

#### `LES-S20-LOC-01` — Circumstanțialul de loc

- **tip:** lecție
- **parent:** `SES-S20-LOC`
- **status:** `present`
- **source:** [[MOR-007]]

### Conținut extras și normalizat

- **Definiție:** Circumstanțialul de loc (CL), numit și „complement circumstanțial de loc”, este partea secundară de propoziție care arată **locul** unde se desfășoară acțiunea sau unde se află cineva ori ceva, precum și direcția, punctul de plecare sau limita mișcării. Răspunde la întrebările *unde?*, *de unde?*, *până unde?*, *încotro?*

---

### A. CE POATE ARĂTA

1. **Locul propriu-zis:** *Copiii se joacă în curte.* (unde?)
2. **Direcția:** *Barca se îndreaptă spre mal.* (încotro?)
3. **Punctul de plecare:** *Vine din pădure.* (de unde?)
4. **Limita:** *Am mers până la pod.* (până unde?)

---

### B. TERMENI REGENȚI

1. **Verb sau locuțiune verbală:** *Locuiesc la Iași.* / *A luat-o la fugă spre casă.*
2. **Adjectiv:** *Am văzut un sat așezat lângă pădure.*
3. **Interjecție predicativă:** *Hai acasă!*

---

### C. MIJLOACE DE EXPRIMARE

1. **Adverb de loc, cu sau fără prepoziție:** *Stă sus.* / *Vine de departe.*
2. **Locuțiune adverbială de loc:** *De jur împrejur erau flori.* / *L-am căutat peste tot.*
3. **Substantiv la Acuzativ cu prepoziție:** *Merg la școală.*
4. **Substantiv la Genitiv cu prepoziție sau locuțiune prepozițională:** *Avionul zboară deasupra orașului.* / *Mașina s-a oprit în fața casei.*
5. **Pronume la Acuzativ sau la Genitiv, cu prepoziție ori locuțiune prepozițională:** *Mă duc la el.* / *S-a așezat în fața lui.*
6. **Numeral cu prepoziție:** *S-a așezat între cei doi.*
7. **Verb la supin:** *Andrei se întoarce de la pescuit.*
8. **Substantiv la Dativ, fără prepoziție (dativul locativ):** *Stai locului!* Construcția este rară și apare în expresii fixe.
9. **Propoziție circumstanțială de loc:** *Mă duc / unde mi-ai spus./*

---

### D. TOPICĂ ȘI PUNCTUAȚIE

- **După verb**, circumstanțialul de loc strâns legat de el nu se desparte prin virgulă: *Locuiesc la Iași.*
- **La început**, dacă este scurt, stă de obicei fără virgulă: *În curte se joacă doi copii.*
- **Între subiect și predicat** se poate izola, dar cu ambele virgule: *Copiii, în curte, construiau o cazemată.*
- Când al doilea circumstanțial îl precizează pe primul, de regulă se izolează: *Acolo, pe deal, se vede o stână.*

---

### E. CONFUZII FRECVENTE

1. **CL vs. complement prepozițional:** înlocuiește grupul cu *acolo*.
   - *Merg la Ana.* → **CL** (unde merg? *Merg acolo.*)
   - *Mă gândesc la Ana.* → **CP** (la cine mă gândesc? *Acolo* nu se potrivește.)
2. **CL vs. circumstanțial de scop,** după verbe de mișcare:
   - *Au plecat la piață.* → **CL** (unde au plecat?)
   - *Au plecat la scăldat.* → **CS** (cu ce scop? ca să se scalde)
   - *Vin de la scăldat.* → **CL** (de unde vin?)
3. **CL vs. atribut:** caută termenul regent.
   - *Merg la munte.* → **CL** (determină verbul *merg*).
   - *Casa de la munte e veche.* → **AT** (care casă? determină substantivul *casa*).
4. **CL vs. complement direct:**
   - *Urcă pe scări.* → **CL** (pe unde urcă?)
   - *Urcă scările.* → **CD** (ce urcă?)
5. **CL vs. nume predicativ:**
   - *Cheia este în ușă.* → **CL** (*este* = se află, predicat verbal).
   - *Cheia este din fier.* → **nume predicativ** (*este* = verb copulativ; *din fier* arată cum este cheia, nu unde se află).

---

### F. MODEL DE ANALIZĂ

*După ore elevii au mers din curtea școlii până la muzeu.*
- *după ore* = CT (când?);
- *elevii* = subiect;
- *au mers* = predicat verbal;
- *din curtea* = CL (de unde?), substantiv în Acuzativ cu prepoziție, arată punctul de plecare;
- *școlii* = atribut substantival genitival (a cui curte?);
- *până la muzeu* = CL (până unde?), substantiv în Acuzativ cu prepoziție, arată limita.

#### `LES-S20-LOC-02` — Circumstanțiala de loc

- **tip:** lecție
- **parent:** `SES-S20-LOC`
- **status:** `present`
- **source:** [[SIN-001]]

### Conținut extras și normalizat

- **Definiție:** Propoziția circumstanțială de loc (CL) îndeplinește la nivel de frază rolul unui **circumstanțial de loc**, arătând spațiul, orientarea, direcția, punctul de plecare sau limita acțiunii din propoziția regentă. Răspunde la întrebările: *unde?*, *de unde?*, *până unde?*, *încotro?*.

---

### A. NUANȚE SEMANTICE ȘI ORIENTARE SPAȚIALĂ

1. **Locul propriu-zis (locație statică):** *Mă opresc / unde este umbră deasă./*
2. **Punctul de plecare (originea mișcării):** *S-a întors / de unde a plecat dimineață./*
3. **Direcția / orientarea (punctul de sosire):** *A pornit / încotro i-au indicat semnele de marcaj./*
4. **Limita mișcării în spațiu:** *Voi merge pe potecă / până unde se termină pădurea./*

---

### B. TERMENI REGENȚI

1. **Verb sau locuțiune verbală de mișcare sau stare:** *A mers / unde l-au purtat pașii./*
2. **Adjectiv:** *Satul este așezat / unde se întâlnesc două râuri./*
3. **Adverb de loc:** *Apar urme de pași pretutindeni / pe unde au trecut drumeții./*
4. **Interjecție predicativă:** *Hai / unde ne cheamă prietenii!/*

---

### C. ELEMENTE INTRODUCTIVE DE RELAȚIE

- **Adverbe relative de loc (cu sau fără prepoziții):** *unde, de unde, până unde, încotro, pe unde, dinspre unde*;
- **Adverbe nehotărâte compuse:** *oriunde, orincotro, orișiunde*;
  - *Mă simt bine / oriunde mă aflu./*
- **Pronume / adjective pronominale relative precedate de prepoziții spațiale:** *spre cine, la care, lângă cine*;
  - *Mă îndrept / spre cine mi-a făcut semn./*
- **Corelative în regentă:** *acolo, de acolo, într-acolo, până acolo, pretutindeni*:
  - *Unde este voință și pasiune,/ **acolo** se obține performanța.*

---

### D. EXPANSIUNE ȘI CONTRAGERE

- **Expansiune (Circumstanțial de loc → Propoziție Circumstanțială de loc):**
  - *M-am oprit la răscruce. (CL)* → *M-am oprit / unde se bifurcă drumul./ (CL)*
  - *Mă întorc acasă. (CL)* → *Mă întorc / de unde am plecat ieri./ (CL)*
  - *Aleargă spre pădure. (CL)* → *Aleargă / încotro se văd copacii înalți./ (CL)*
- **Contragere (Propoziție Circumstanțială de loc → Circumstanțial de loc):**
  - *Am campat / unde era iarba mai verde./ (CL)* → *Am campat într-o poiană verde. (CL)*
  - *Au mers / până unde se deschidea valea./ (CL)* → *Au mers până la marginea văii. (CL)*

---

### E. TOPICĂ ȘI PUNCTUAȚIE

- **Postpusă regentei:** De regulă nu se desparte prin virgulă când determină nemijlocit verbul regent (*Am mers unde mi-a spus*). Se desparte dacă are rol explicativ sau este izolată.
- **Antepusă regentei:** Se desparte de regulă prin virgulă, mai ales dacă este reluată în regentă prin adverb corelativ (*Unde nu e cap,/ vai de picioare.*).

---

### F. CONFUZII FRECVENTE ȘI CAPCANE

1. **CL introdusă prin *unde* vs. Atributivă (AT):**
   - *Am ajuns / unde ne-am propus./* → **CL** (determină verbul *am ajuns*: *unde am ajuns?*).
   - *Am vizitat muzeul / unde s-a semnat tratatul./* → **AT** (determină substantivul *muzeul*: *care muzeu?*).
2. **CL vs. Propoziție Subiectivă (SB):**
   - *Unde a fost pădure / se înalță acum un cartier./* → Subordonata 1 este **circumstanțială de loc** (arată unde se înalță cartierul). Subiectul regentei este *un cartier*. Nu se decide tipul subordonatei numai după conector.

### `SES-S21-CAU` — S21 — Circumstanțialul de cauză

- **tip:** sesiune
- **parent:** `[[CUR-05]]`
- **lessons:** [[LES-S21-CAU-01]], [[LES-S21-CAU-02]]

#### `LES-S21-CAU-01` — Circumstanțialul de cauză

- **tip:** lecție
- **parent:** `SES-S21-CAU`
- **status:** `present`
- **source:** [[MOR-007]]

### Conținut extras și normalizat

- **Definiție:** Circumstanțialul de cauză (CZ), numit și „complement circumstanțial de cauză”, este partea secundară de propoziție care arată **cauza** sau **motivul** unei acțiuni, al unei stări ori al unei însușiri. Răspunde la întrebările *din ce cauză?*, *din ce motiv?*, *de ce?*, *pentru ce?*

---

### A. TERMENI REGENȚI

1. **Verb sau locuțiune verbală:** *A lipsit din cauza bolii.* / *Și-a ieșit din fire din cauza zgomotului.*
2. **Adjectiv:** *Era palid de spaimă.*

---

### B. MIJLOACE DE EXPRIMARE

1. **Substantiv sau pronume la Genitiv cu locuțiune prepozițională:** *Din pricina poleiului am alunecat.* / *Din cauza lui am întârziat.*
2. **Substantiv la Acuzativ cu prepoziție:** *Plânge de bucurie.* / *A greșit din grabă.* / *L-au lăudat pentru curaj.*
3. **Substantiv sau pronume la Dativ cu prepoziție:** *Mulțumită efortului său a câștigat.* / *Datorită ție am reușit.*
4. **Adjectiv cu prepoziția *de*:** *De bună ce era, toți o iubeau.* (= pentru că era bună)
5. **Verb la infinitiv perfect, cu *pentru*:** *A fost mustrat pentru a fi plecat fără voie.*
6. **Verb la gerunziu:** *Nerepetând zilnic, ia note mici.*
7. **Verb la supin:** *Îl dureau ochii de prea mult citit.*
8. **Locuțiune adverbială de cauză:** *Ploua tare. De aceea am rămas acasă.*
9. **Propoziție circumstanțială de cauză:** *Deoarece a întârziat,/ nu a mai intrat./*

---

### C. „DATORITĂ” SAU „DIN CAUZA”?

- **Regula de caz:** *datorită*, *mulțumită*, *grație* cer **Dativul** (*datorită antrenorului*). *Din cauza*, *din pricina* cer **Genitivul** (*din cauza unui accident*). *Din cauză de* cere **Acuzativul** (*A lipsit din cauză de boală*).
- **Recomandarea de stil:** pentru un rezultat favorabil se preferă *datorită*, *mulțumită*, *grație*: *Datorită antrenorului am câștigat.* Pentru unul nefavorabil se preferă *din cauza*, *din pricina*: *Din cauza ceții am întârziat.*

---

### D. LOCUȚIUNI ADVERBIALE DE CAUZĂ

- *de aceea*, *de asta*, *din această cauză*, *pentru aceea*
- Ele reiau o cauză deja exprimată: *Pentru că ploua,/ de aceea am rămas acasă./*
- *De aceea* și *pentru aceea* pot anunța și un scop. Atunci sunt CS: *De aceea am venit,/ ca să te ajut./*

---

### E. TOPICĂ ȘI PUNCTUAȚIE

- **După verb**, circumstanțialul strâns legat de el nu se desparte prin virgulă: *Tremură de frig.*
- **La început**, dacă este scurt, stă de obicei fără virgulă: *Din cauza ploii am rămas acasă.* Construcția cu gerunziu se desparte de regulă prin virgulă: *Neînvățând lecția, a luat o notă mică.*
- **Între subiect și predicat** se poate izola, dar cu ambele virgule: *Meciul, din cauza ploii, s-a amânat.*

---

### F. CONFUZII FRECVENTE

1. **Cauză vs. scop:** încearcă *fiindcă* și *ca să*.
   - *L-au lăudat pentru curaj.* → **CZ** (fiindcă a fost curajos).
   - *Se antrenează pentru victorie.* → **CS** (ca să obțină victoria).
2. **Cauză vs. complement prepozițional:** încearcă *din cauza*.
   - *Tremură de frig.* → **CZ** (din cauza frigului).
   - *Se teme de frig.* → **CP** (prepoziția *de* este cerută de verb).
3. **Cauză vs. mod:**
   - *A tăcut de teamă.* → **CZ** (din ce cauză?).
   - *A vorbit cu teamă.* → **CM** (cum a vorbit?).
4. **Cauză vs. atribut:**
   - *Plânge de bucurie.* → **CZ**.
   - *Avea lacrimi de bucurie.* → **AT** (ce fel de lacrimi?).

---

### G. MODEL DE ANALIZĂ

*Din cauza ploii Mara a renunțat la plimbare.*
- *din cauza ploii* = CZ (din ce cauză?), substantiv în Genitiv cu locuțiunea prepozițională *din cauza*;
- *Mara* = subiect;
- *a renunțat* = predicat verbal;
- *la plimbare* = CP (la ce a renunțat?), prepoziția *la* este cerută de verb.

#### `LES-S21-CAU-02` — Circumstanțiala de cauză

- **tip:** lecție
- **parent:** `SES-S21-CAU`
- **status:** `present`
- **source:** [[SIN-001]]

### Conținut extras și normalizat

- **Definiție:** Propoziția circumstanțială de cauză (CZ) îndeplinește la nivel de frază rolul unui **circumstanțial de cauză**, arătând cauza, originea sau motivul direct care determină producerea acțiunii, stării sau însușirii din propoziția regentă. Răspunde la întrebările: *din ce cauză?*, *din ce motiv?*, *de ce?*, *pentru ce?*.

---

### A. TRĂSĂTURI SPECIFICE ȘI RAPORTUL CAUZĂ-EFECT

- **Ordinea logică a fenomenelor:** În realitate, **cauza precede efectul**. Acțiunea din subordonata cauzală se petrece anterior sau concomitent cu cea din regentă, funcționând ca declanșator:
  - *A tremurat (efect în regentă) / fiindcă s-a speriat de zgomot (cauză anterioară în subordonată)./*

---

### B. TERMENI REGENȚI

1. **Verb sau locuțiune verbală:** *A întârziat / din cauză că a ratat autobuzul./*
2. **Adjectiv:** *Era palid / fiindcă nu dormise./*
3. **Interjecție predicativă:** *Bravo / că ai reușit!/*

---

### C. ELEMENTE INTRODUCTIVE DE RELAȚIE

- **Conjuncții cauzale specializate:** *deoarece, fiindcă, întrucât, căci*;
- **Locuțiuni conjuncționale cauzale:**
  - *din cauză că, din pricină că, pentru că, din moment ce, de vreme ce, odată ce, pe motiv că, de bine ce*;
- **Adverbe relative cu valoare cauzală:**
  - *cum* (întotdeauna antepus regentei: *Cum nu a învățat,/ nu a promovat testul./*);
  - *unde* (*Unde era obosit,/ a adormit pe loc./*);
- **Conjuncții nespecializate:** *că, de* (*A plâns / că a pierdut./*);
- **Corelative în regentă:** *de aceea, pentru aceea, din această cauză, de aia*.

---

### D. EXPANSIUNE ȘI CONTRAGERE

- **Expansiune (Circumstanțial de cauză → Propoziție Circumstanțială de cauză):**
  - *A lipsit din cauza bolii. (CZ)* → *A lipsit / pentru că a fost bolnav./ (CZ)*
  - *Tremura de frig. (CZ)* → *Tremura / fiindcă era un ger cumplit./ (CZ)*
  - *A pierdut din neatenție. (CZ)* → *A pierdut / din pricină că a fost neatent./ (CZ)*
- **Contragere (Propoziție Circumstanțială de cauză → Circumstanțial de cauză):**
  - *S-a oprit / fiindcă era epuizat./ (CZ)* → *S-a oprit din cauza epuizării. (CZ)*
  - *Pentru că ploua torențial,/ au anulat meciul./ (CZ)* → *Din cauza ploii torențiale au anulat meciul. (CZ)*

---

### E. TOPICĂ ȘI PUNCTUAȚIE

- Cauzala se desparte de regulă prin virgulă de regentă, mai ales când este antepusă sau explicativă. Când exprimă motivul esențial, strâns legat de regentă, poate să nu fie izolată: *Nu a venit pentru că era bolnav*. Exemple cu detașare:
  - *Nu a venit la antrenament,/ **fiindcă** a fost răcit.*
  - ***Deoarece** a nins abundent,/ drumul s-a blocat.*
- **Particularitatea conjuncției *căci*:** În interiorul frazei, propoziția introdusă prin *căci* este de regulă postpusă și precedată de virgulă (*Învață cu tragere de inimă,/ căci își dorește victoria.*). *Căci* poate apărea și la început de enunț, ca legătură explicativă cu enunțul anterior.

---

### F. CONFUZII FRECVENTE ȘI CAPCANE

1. **Circumstanțiala de cauză (CZ) vs. Circumstanțiala de scop (CS):**
   - **Cauza:** arată motivul acțiunii sau al unei afirmații, nu obligatoriu un fapt trecut (*Aleargă / fiindcă a întârziat./* = întârzierea a avut loc deja).
   - **Scopul (privire spre viitor):** arată ce urmărește acțiunea (*Aleargă / ca să prindă autobuzul./* = prinderea autobuzului este o țintă viitoare).
2. ***Cum* cauzal vs. *Cum* modal:**
   - *Cum era frig,/ a pus haina.* (antepus = *fiindcă* → **CZ**).
   - *A procedat / cum a știut.* (postpus = modalitate → **CM**).

### `SES-S21-SCOP` — S21 — Circumstanțialul de scop

- **tip:** sesiune
- **parent:** `[[CUR-05]]`
- **lessons:** [[LES-S21-SCOP-01]], [[LES-S21-SCOP-02]]

#### `LES-S21-SCOP-01` — Circumstanțialul de scop

- **tip:** lecție
- **parent:** `SES-S21-SCOP`
- **status:** `present`
- **source:** [[MOR-007]]

### Conținut extras și normalizat

- **Definiție:** Circumstanțialul de scop (CS), numit și „complement circumstanțial de scop”, este partea secundară de propoziție care arată **scopul** sau **finalitatea** acțiunii. Răspunde la întrebările *cu ce scop?*, *în ce scop?*, *pentru ce?*

---

### A. TERMENI REGENȚI

1. **Verb:** *A plecat la pescuit.*
2. **Locuțiune verbală:** *A luat-o la fugă pentru a prinde trenul.*
3. **Interjecție predicativă:** *Hai la plimbare!*

---

### B. MIJLOACE DE EXPRIMARE

1. **Substantiv la Acuzativ cu prepoziție:** *Muncesc pentru un viitor mai bun.* / *A venit în vizită.* / *Umbla după câștig.*
2. **Substantiv la Genitiv cu locuțiune prepozițională:** *Muncim în scopul promovării.* / *S-au întâlnit în vederea semnării contractului.*
3. **Verb la infinitiv, cu *pentru* sau *spre*:** *Mergem la bibliotecă pentru a studia.* / *S-a oprit spre a se odihni.*
4. **Verb la supin, cu *la* sau *pentru*:** *Bunicii s-au dus la prășit.* / *S-au adunat pentru cosit.*
5. **Adverb sau locuțiune adverbială de scop:** *A venit anume / ca să ne vadă./* / *Pentru aceea te-am chemat,/ ca să-mi răspunzi./*
6. **Propoziție circumstanțială de scop (finală):** *Muncesc / ca să câștig./*

---

### C. ADVERBE ȘI LOCUȚIUNI CARE ANUNȚĂ SCOPUL

- *anume*, *înadins*, *de aceea*, *pentru aceea*
- Stau de obicei în regenta unei propoziții de scop, pe care o anunță.
- *De aceea* și *pentru aceea* pot relua și o cauză. Atunci sunt CZ: *Ploua. De aceea am rămas acasă.*

---

### D. TOPICĂ ȘI PUNCTUAȚIE

- **După verb**, circumstanțialul de scop strâns legat de el nu se desparte prin virgulă: *A venit pentru a ne ajuta.*
- **La început**, dacă este scurt, stă de obicei fără virgulă: *Pentru victorie se antrenează zilnic.* Construcția cu infinitiv, mai dezvoltată, se desparte de regulă: *Pentru a ajunge la timp, am plecat devreme.*
- **Între subiect și predicat** se poate izola, dar cu ambele virgule: *Mihai, pentru a reuși, exersează zilnic.*

---

### E. CONFUZII FRECVENTE

1. **Scop vs. loc:** după verbele de mișcare, prepoziția *la* poate introduce scopul sau locul.
   - *Au plecat la cumpărături.* → **CS** (cu ce scop au plecat? ca să cumpere)
   - *Au plecat la piață.* → **CL** (unde au plecat?)
   - *Au venit de la cumpărături.* → **CL** (de unde au venit?)
2. **Scop vs. cauză:** amândouă pot răspunde la *pentru ce?*. Încearcă *ca să* și *fiindcă*.
   - *A venit pentru a ne ajuta.* → **CS** (ca să ne ajute).
   - *A fost mustrat pentru a fi plecat fără voie.* → **CZ** (fiindcă a plecat).
3. **Scop vs. complement prepozițional:** verifică dacă prepoziția este cerută de verb.
   - *Au plecat la pescuit.* → **CS** (cu ce scop au plecat?)
   - *Au renunțat la pescuit.* → **CP** (la ce au renunțat? *a renunța* cere prepoziția *la*)
4. **Scop vs. atribut:** caută termenul regent.
   - *Economisește pentru excursie.* → **CS** (determină verbul *economisește*).
   - *Banii pentru excursie sunt la mama.* → **AT** (care bani? determină substantivul *banii*).
5. **Scop vs. consecință:**
   - *A plecat devreme pentru a prinde trenul.* → **CS** (ca să prindă trenul).
   - *E prea bătrân pentru a mai călători.* → **circumstanțial consecutiv** (este atât de bătrân, încât nu mai poate călători). Semnul este construcția *prea... pentru a*.

---

### F. MODEL DE ANALIZĂ

*Sâmbătă frații mei au plecat pe lac la pescuit.*
- *sâmbătă* = CT (când?), adverb de timp;
- *frații* = subiect;
- *mei* = atribut adjectival, exprimat prin adjectiv posesiv;
- *au plecat* = predicat verbal;
- *pe lac* = CL (unde?);
- *la pescuit* = CS (cu ce scop?), verb la supin.

#### `LES-S21-SCOP-02` — Circumstanțiala de scop

- **tip:** lecție
- **parent:** `SES-S21-SCOP`
- **status:** `present`
- **source:** [[SIN-001]]

### Conținut extras și normalizat

- **Definiție:** Propoziția circumstanțială de scop (CS / finală) îndeplinește la nivel de frază rolul unui **circumstanțial de scop**, arătând obiectivul, finalitatea sau ținta urmărită prin realizarea acțiunii din propoziția regentă. Răspunde la întrebările: *cu ce scop?*, *în ce scop?*, *pentru ce?*.

---

### A. TRĂSĂTURI SPECIFICE ȘI ORIENTAREA TEMPORALĂ

- Scopul este **prospectiv în raport cu acțiunea regentei**, reprezentând un rezultat urmărit. Cauza exprimă motivul, fără a fi obligatoriu situată în trecut:
  - *Muncim astăzi (prezent) / ca să ne bucurăm de roade mâine (viitor intenționat)./*

---

### B. TERMENI REGENȚI

1. **Verb sau locuțiune verbală:** *A învățat zi și noapte / ca să ia nota zece./*
2. **Interjecție predicativă:** *Hai în casă / ca să nu ne prindă ploaia!/*

---

### C. ELEMENTE INTRODUCTIVE DE RELAȚIE

- **Conjuncții subordonatoare specifice:** *să, ca să, ca... să*;
- **Locuțiuni conjuncționale finale:** *pentru ca să, cu scopul să, în ideea să, cu intenția să*;
- **Conjuncția *de*** (popular: *Du-te / de-l cheamă!/*);
- **Corelative în regentă:** *anume, de aceea, pentru aceea, într-adins*:
  - *A venit devreme **anume** / ca să prindă loc în față./*

---

### D. EXPANSIUNE ȘI CONTRAGERE

- **Expansiune (Circumstanțial de scop → Propoziție Circumstanțială de scop):**
  - *A plecat la pescuit. (CS)* → *A plecat / ca să pescuiască pe lac./ (CS)*
  - *Se antrenează pentru victorie. (CS)* → *Se antrenează / ca să obțină victoria./ (CS)*
  - *A sosit în vizită. (CS)* → *A sosit / ca să ne viziteze./ (CS)*
- **Contragere (Propoziție Circumstanțială de scop → Circumstanțial de scop):**
  - *A ieșit / să facă o plimbare./ (CS)* → *A ieșit la o plimbare. (CS)*
  - *Muncește / pentru ca să asigure traiul familiei./ (CS)* → *Muncește pentru asigurarea traiului familiei. (CS)*

---

### E. TOPICĂ ȘI PUNCTUAȚIE

- **Postpusă regentei și introdusă prin *să*:** De regulă **nu se desparte prin virgulă** dacă determină direct verbul regent (*A venit să mă vadă*).
- **Introdusă prin *ca să*, *pentru ca să*:** Se desparte frecvent prin virgulă, mai ales dacă este mai dezvoltată (*A plecat din timp,/ ca să nu întârzie la conferință.*).
- **Antepusă regentei:** De regulă se desparte prin virgulă (*Ca să înveți bine,/ trebuie să fii consecvent.*). Nu se deduce folosirea virgulei doar din prezența lui *ca să*: *Am venit ca să discutăm* nu cere virgulă.
- **Disjuncția *ca... să*:** Când subiectul sau alt termen este intercalat între *ca* și *să*, propoziția rămâne unitară: *A făcut totul / **ca** prietenii săi **să** fie în siguranță./*

---

### F. CONFUZII FRECVENTE ȘI CAPCANE DE ANALIZĂ

1. **CS vs. Propoziție completivă directă (CD) cu *să*:**
   - *Vreau / să citesc cartea./* → **CD** (*ce vreau?* verbul *a vrea* este tranzitiv).
   - *Am cumpărat cartea / să o citesc./* → **CS** (*cu ce scop am cumpărat-o?*).
2. **CS vs. Propoziție completivă prepozițională (CP) cu *să*:**
   - *Mă gândesc / să plec./* → **CP** (*la ce mă gândesc?*).
   - *Mă grăbesc / să ajung la timp./* → **CS** (*cu ce scop mă grăbesc?*).
3. **Cauză vs. scop:**
   - *A tremurat de frică.* → *pentru că s-a speriat* (CZ = motivul inițial).
   - *A tremurat să se încălzească.* → *ca să se încălzească* (CS = ținta urmărită).

## `CUR-06` — 6. ORTOGRAFIE ȘI PUNCTUAȚIE

- **tip:** unitate de programă
- **parent:** `GRA-ROOT`
- **children:** [[SES-S23]]

### `SES-S23` — S23 — Semne de ortografie. Scrierea cu literă mare

- **tip:** sesiune
- **parent:** `[[CUR-06]]`
- **lessons:** [[LES-S23-01]], [[LES-S23-02]], [[LES-S23-03]], [[LES-S23-04]]

#### `LES-S23-01` — Semne de ortografie

- **tip:** lecție
- **parent:** `SES-S23`
- **status:** `present`
- **source:** [[ORT-001]]

### Conținut extras și normalizat

- **Definiție:** Semnele de ortografie se folosesc la nivelul cuvântului. Ele arată că două elemente se scriu împreună, că un sunet a căzut în vorbire sau că un cuvânt este prescurtat.
- **Care sunt:** cratima, apostroful, punctul de abreviere, bara oblică, linia de pauză (în unele compuse) și blancul.

---

### A. CRATIMA (-)

1. **Leagă cuvinte rostite împreună:** *să-i*, *ne-am*, *s-a*, *dintr-un*, *văzându-l*.
2. **Leagă termenii unor compuse:** *floarea-soarelui*, *locotenent-colonel*, *nord-est*.
3. **Leagă articolul și terminațiile** de sigle și de împrumuturile al căror final se scrie altfel decât se rostește: *SMS-ul*, *CFR-ul*, *site-ul*.
4. **Leagă prefixul *ex-*** („fost”): *ex-ministru*.
5. **Desparte cuvintele în silabe:** *car-te*, *soa-re*.

În *trei-patru zile* (aproximativ trei sau patru), cratima este considerată semn de punctuație.

---

### B. APOSTROFUL (’)

Arată că un sunet, o silabă sau niște cifre lipsesc **accidental**, mai ales în vorbirea familiară:
- *dom’le* (domnule), *domnu’ Trandafir* (domnul), *’neața* (bună dimineața), *anul ’44* (1944).

**Cratimă sau apostrof?** Cratima leagă două cuvinte alăturate: *n-am*, *într-o*. Apostroful nu leagă, ci arată că lipsește ceva: *las’ că vin eu*.

---

### C. PUNCTUL DE ABREVIERE (.)

| Se scrie | Când | Exemple |
| --- | --- | --- |
| cu punct | abrevierea păstrează începutul cuvântului | *pag.*, *str.*, *art.*, *etc.*, *prof.* |
| cu punct după fiecare literă | se prescurtează un grup de cuvinte | *ș.a.m.d.*, *d.p.d.v.*, *a.c.* |
| fără punct | abrevierea păstrează finalul cuvântului | *dl* (domnul), *dna* (doamna) |
| fără punct | simboluri: unități de măsură, puncte cardinale | *km*, *kg*, *N*, *S* |
| fără puncte, de regulă | sigle | *CFR*, *ONU*, *ISJ* |

Excepții: *nr.* (numărul) și *dr.* (doctor) se scriu cu punct, deși păstrează ultima literă a cuvântului *număr*, respectiv *doctor*.

---

### D. BARA OBLICĂ, LINIA DE PAUZĂ, BLANCUL

- **Bara oblică (/)** apare la unități de măsură compuse și în unele abrevieri: *km/h*, *m/s*, *c/val* (contravaloare). Se scrie fără spații.
- **Linia de pauză (–)** leagă termeni dintre care cel puțin unul are deja cratimă: *relațiile ruso – nord-coreene*.
- **Blancul** (spațiul dintre cuvinte) deosebește cuvintele separate de cele scrise legat: *o dată* (o singură dată) / *odată* (cândva); *ce le spui* / *cele două*.

---

### E. CONFUZII FRECVENTE

Testul: desfă grupul sau înlocuiește-l. Dacă găsești două cuvinte rostite legat, scrie cu cratimă.

- *S-a întors.* (el *s-a* întors, eu *m-am* întors) / *casa sa* (= casa lui)
- *Ne-am întâlnit.* (voi *v-ați* întâlnit) / *un neam vechi* (substantiv)
- *I-a dat o carte.* (eu *i-am* dat) / *Ia cartea!* (verbul *a lua*)
- *Să-i spui.* (= să îi) / *frații săi* (= ai lui)
- Greșit: *întradevăr*, *dintro*, *SMSul* / Corect: *într-adevăr*, *dintr-o*, *SMS-ul*

---

### F. EXERCIȚIU REZOLVAT

**Corectează:** *Dl. Pop nea spus că odată sa rătăcit la 2 km. de casă.*

1. *Dl.* → *Dl*: abrevierea păstrează finalul cuvântului.
2. *nea* → *ne-a*: pronume + verb auxiliar (*v-a spus*).
3. *odată* rămâne legat: înseamnă „cândva”.
4. *sa* → *s-a*: pronume + verb auxiliar (*m-am rătăcit*).
5. *km.* → *km*: simbolurile se scriu fără punct.

**Corect:** *Dl Pop ne-a spus că odată s-a rătăcit la 2 km de casă.*

#### `LES-S23-02` — Semnele de punctuație

- **tip:** lecție
- **parent:** `SES-S23`
- **status:** `present`
- **source:** [[ORT-001]]

### Conținut extras și normalizat

- **Definiție:** Semnele de punctuație sunt semne grafice care organizează propoziția, fraza și textul. Ele marchează pauzele, intonația și legăturile dintre părțile enunțului.

---

### A. SEMNELE ȘI ROLUL LOR

| Semnul | Rolul | Exemplu |
| --- | --- | --- |
| Punctul . | încheie un enunț enunțiativ | *Plouă.* |
| Semnul întrebării ? | încheie o întrebare directă | *Vii cu noi?* |
| Semnul exclamării ! | marchează o exclamație, un îndemn, o strigare | *Ce frumos!* |
| Virgula , | separă sau izolează părți ale enunțului | *Ana, vino!* |
| Punctul și virgula ; | desparte unități mai ample | *Ploua mărunt; drumul era pustiu.* |
| Două puncte : | anunță o enumerare, o explicație, vorbirea directă | *Am cumpărat: mere, pere, nuci.* |
| Punctele de suspensie ... | arată o întrerupere sau o ezitare | *Aș vrea să... nu știu.* |
| Ghilimelele „ ” | încadrează un citat, un titlu, un cuvânt ironic | *Am recitit „Luceafărul”.* |
| Linia de dialog — | deschide replica | *— Bună ziua!* |
| Linia de pauză — | izolează o explicație sau un comentariu | *Fratele meu — cel mic — desenează.* |
| Parantezele ( ) | închid o precizare | *Eminescu (1850–1889) a fost poet.* |

---

### B. VIRGULA OBLIGATORIE

1. **Între termeni de același fel, fără *și*, *sau*, *ori*:** *Am mere, pere și nuci.*
2. **La vocativ:** *Maria, vino aici!* / *Vino, Ioana, să vezi!*
3. **La apoziția izolată**, de ambele părți: *Ana, sora mea, a plecat.*
4. **La construcțiile incidente:** *Filmul, cred eu, ți-ar plăcea.*
5. **Înainte de *dar, iar, însă, ci***, la granița dintre termenii legați: *Am citit, dar nu am memorat.*

---

### C. VIRGULA INTERZISĂ

1. **Între subiect și predicat:** Greșit: *Elevii din prima bancă, au răspuns.* / Corect: *Elevii din prima bancă au răspuns.*
2. **Între verb și complementul direct așezat după el:** *Citesc o carte.* De regulă, la fel la completiva directă: *Știu că vii.*
3. **Înainte de *și*, *sau*, *ori* folosite o singură dată:** *L-am chemat și a venit.*

De regulă, virgula poate apărea în aceste locuri numai dacă ține de un element izolat, pus între **două** virgule: *Ana, sora mea, a plecat.* / *Dan, vărul meu, și Ana au venit.*

---

### D. VIRGULA POSIBILĂ

- **Circumstanțialul de la începutul enunțului:** scurt, stă de obicei fără virgulă (*Ieri am plecat.*); mai dezvoltat, se poate despărți (*În ultima zi de vacanță, am mers la mare.*).
- **Circumstanțialul dintre subiect și predicat:** *Maria ieri a plecat.* / *Maria, ieri, a plecat.* Se pun ambele virgule sau niciuna.

---

### E. DIALOGUL, GHILIMELELE ȘI COMBINAREA SEMNELOR

- Vorbele autorului se despart de replică: *— Vin imediat, spuse Dan.* După *?* sau *!* nu se mai pune virgulă: *— Vii? întrebă Dan.*
- **Punctul și ghilimelele:** punctul stă înăuntru când citatul este un enunț întreg, anunțat prin două puncte (*A spus: „Vin mâine.”*), și în afară când ghilimelele închid doar o parte din enunț (*Am recitit „Luceafărul”.*).
- **Linia de interval** (–), mai scurtă, leagă limitele: *2–7 septembrie*.
- Semnele *?* și *!* se pot combina: *Ce ai făcut?!*
- După *?* și *!* nu se mai pune punct. Dacă enunțul se încheie cu o abreviere, se scrie un singur punct: *Am luat caiete, creioane etc.*

---

### F. EXERCIȚIU REZOLVAT

**Pune semnele potrivite:** *Andrei colegul meu a întrebat Mergem la film sau la teatru*

1. *colegul meu* este apoziție → două virgule.
2. Urmează vorbirea directă → două puncte și ghilimele.
3. Replica este o întrebare → semnul întrebării.
4. *sau* apare o singură dată → fără virgulă.

**Corect:** *Andrei, colegul meu, a întrebat: „Mergem la film sau la teatru?”*

#### `LES-S23-03` — Scrierea cuvintelor compuse

- **tip:** lecție
- **parent:** `SES-S23`
- **status:** `present`
- **source:** [[LEX-002]], [[ORT-001]]

### Conținut extras și normalizat

- **Definiție:** Cuvintele compuse sunt formate din două sau mai multe cuvinte care au împreună un singur sens. Ele se scriu **legat**, **cu cratimă** sau **separat**. Forma corectă se verifică în DOOM 3, fiindcă regulile au excepții.

---

### A. SCRIEREA CU CRATIMĂ

1. **Substantive compuse:**
   - doi termeni care denumesc împreună același lucru: *câine-lup*, *bloc-turn*, *redactor-șef*;
   - substantiv și adjectiv, cu sens nou: *bună-credință*, *rea-voință*, *bun-simț*, *vorbă-lungă*;
   - nume de plante și de animale: *floarea-soarelui*, *gura-leului*, *pasărea-paradisului*;
   - nume cu *prim-*: *prim-ministru*, *prim-plan*.
2. **Adjective compuse:** *alb-negru*, *instructiv-educativ*, *anglo-american*, *nou-născut*, *bine-cunoscut* (celebru), *așa-zis*.
3. **Adverbe compuse:** *astă-seară*, *azi-noapte*, *mâine-dimineață*, *încet-încet*.
4. **Punctele cardinale:** *nord-est*, *sud-vest*.
5. **Numeralele cu sens aproximativ:** *trei-patru zile*.

---

### B. SCRIEREA ÎNTR-UN SINGUR CUVÂNT

- **Substantive:** *bunăvoință*, *bunăstare*, *untdelemn*, *dreptunghi*, *scurtmetraj*.
- **Adjective:** *atotputernic*, *binevoitor*, *binevenit*, *clarvăzător*, *cumsecade*.
- **Pronume și adjective pronominale:** *altceva*, *oricine*, *fiecare*, *niciunul*, *vreun*.
- **Numerale:** *doisprezece*, *douăzeci*.
- **Adverbe:** *devreme*, *deseori*, *deloc*, *oricum*, *aseară*, *alaltăieri*, *întotdeauna*.

---

### C. SCRIEREA SEPARATĂ

- **Multe nume de locuri:** *Baia Mare*, *Vatra Dornei*, *Marea Neagră*. Unele au însă cratimă (*Cluj-Napoca*) sau se scriu legat (*Câmpulung*).
- **Numerale formate din mai multe cuvinte:** *douăzeci și unu*, *o sută cinci*.
- **Unele prepoziții compuse și multe locuțiuni:** *de la*, *de pe*, *până la*, *de asemenea*.

---

### D. LEGAT SAU SEPARAT? SENSUL DECIDE

| Compus | Cuvinte separate |
| --- | --- |
| *N-am **niciun** ban.* (zero) | *Nu e **nici un** geniu, **nici un** prost.* (enumerare negativă) |
| *A fost **odată** un rege.* (cândva) | *Am citit **o dată**, nu de două ori.* (o singură dată) |
| ***Altădată**, aici era un lac.* (odinioară) | *Vino **altă dată**.* (cu alt prilej) |
| *S-a întâmplat **demult**.* (odinioară) | *N-a mai venit **de mult**.* (de multă vreme) |
| *un copil **bine-crescut*** (cuviincios) | *un aluat **bine crescut*** (care a crescut bine) |
| *Muncește pentru **bunăstarea** familiei.* (prosperitate) | *Casa e în **bună stare**.* (în condiție bună) |

**Testul:** înlocuiește grupul cu un singur cuvânt. Dacă se poate (*odată* = cândva), ai de regulă un compus. Dacă fiecare cuvânt își păstrează sensul, scrie separat.

---

### E. GREȘELI FRECVENTE

- Greșit: *bună-voință*, *rea voință* / Corect: *bunăvoință*, *rea-voință*
- Greșit: *bunăcredință*, *bunsimț* / Corect: *bună-credință*, *bun-simț*
- Greșit: *astă seară*, *a-seară* / Corect: *astă-seară*, *aseară*
- Greșit: *deasemenea*, *de loc* (= nicidecum) / Corect: *de asemenea*, *deloc*
- Greșit: *prim ministru*, *unt de lemn* / Corect: *prim-ministru*, *untdelemn*

---

### F. EXERCIȚIU REZOLVAT

**Corectează:** *Ieri seară, un tânăr binecrescut ne-a ajutat cu bună-voință și nu a cerut nici un ban.*

1. *ieri seară* → *ieri-seară*: adverb compus, cu cratimă.
2. *binecrescut* → *bine-crescut*: înseamnă „cuviincios”.
3. *bună-voință* → *bunăvoință*: se scrie legat.
4. *nici un* → *niciun*: înseamnă „zero”, nu este o enumerare.

**Corect:** *Ieri-seară, un tânăr bine-crescut ne-a ajutat cu bunăvoință și nu a cerut niciun ban.*

#### `LES-S23-04` — Scrierea cu literă mare

- **tip:** lecție
- **parent:** `SES-S23`
- **status:** `present`
- **source:** [[ORT-001]]

### Conținut extras și normalizat

- **Definiție:** Litera mare (majuscula) marchează începutul unui enunț sau arată că un cuvânt ori un grup de cuvinte este nume propriu.

---

### A. LA ÎNCEPUT DE ENUNȚ

- La începutul textului și după punct, semnul întrebării, semnul exclamării sau puncte de suspensie, **când acestea încheie enunțul**: *A plouat. Acum e soare.*
- La începutul unei replici sau al unui citat care formează un enunț: *Profesorul a spus: „Învățați cu sârguință.”*
- Punctul unei abrevieri nu cere literă mare: *Am luat caiete, pixuri etc. pentru școală.*
- După două puncte care anunță o enumerare se scrie cu literă mică: *Am cumpărat: mere, pere, nuci.*

---

### B. NUMELE PROPRII

| Ce denumesc | Exemple |
| --- | --- |
| persoane, supranume | *Mihai Eminescu*, *Ștefan cel Mare* |
| personaje, divinități | *Făt-Frumos*, *Dumnezeu* |
| locuri | *București*, *Dunărea*, *Marea Neagră*, *Cluj-Napoca* |
| corpuri cerești | *Marte*, *Venus*, *Pământ* (planeta) |
| instituții și organizații | *Academia Română*, *Ministerul Educației*, *Organizația Națiunilor Unite* |
| sărbători | *Crăciun*, *Paște* sau *Paști*, *Anul Nou*, *Florii*, *1 Decembrie*, *1 Mai* |
| epoci și evenimente istorice | *Antichitatea*, *Evul Mediu*, *Primul Război Mondial*, *Marea Unire* |
| titluri de opere | *Amintiri din copilărie*, *O scrisoare pierdută* |

- **În numele de instituții, de locuri și de evenimente**, toate cuvintele importante au literă mare. Prepozițiile, conjuncțiile și *cel, cea* rămân, de regulă, cu literă mică: *Universitatea din București*, *Revoluția de la 1848*.
- **În titlurile de opere**, numai primul cuvânt are literă mare, plus numele proprii din titlu: *Moara cu noroc*, *Enigma Otiliei*.
- **Formulele de politețe adresate unor înalte personalități** au ambele cuvinte cu literă mare: *Excelența Voastră*, *Majestatea Sa*.

---

### C. CE SE SCRIE CU LITERĂ MICĂ

- **Zilele, lunile, anotimpurile:** *luni*, *decembrie*, *vara*.
- **Popoarele, limbile și adjectivele de la nume de locuri:** *un român*, *limba română*, *bucureștean*.
- **Funcțiile și titlurile:** *președintele*, *ministrul*, *domnul Ionescu*. În cereri și scrisori se scrie însă *Doamnă Directoare*.
- **Numele comune de instituții:** *un minister*, *o școală*, *parlamentele europene*.

---

### D. ACELAȘI CUVÂNT, LITERĂ MARE SAU MICĂ

| Cu literă mare | Cu literă mică |
| --- | --- |
| *Țările din **Nord** au ierni lungi.* (zonă geografică) | *Vântul bate dinspre **nord**.* (punct cardinal) |
| *Sărbătorim **1 Decembrie**.* (sărbătoarea) | *Am ajuns pe **1 decembrie**.* (data) |
| ***Pământul** are un satelit natural.* (planeta) | *A săpat **pământul**.* (solul) |
| ***Constituția** României* (legea fundamentală) | *un om cu **constituție** robustă* (structura corpului) |
| *James **Watt*** (inventatorul) | *un bec de zece **wați*** (unitatea de măsură) |

**Testul:** cuvântul numește ceva unic, prin numele său, sau un obiect dintr-o categorie? Numai numele unic se scrie cu literă mare.

---

### E. GREȘELI FRECVENTE

- Greșit: *Luni, 5 Mai* / Corect: *luni, 5 mai* (în interiorul enunțului)
- Greșit: *limba Română* / Corect: *limba română*
- Greșit: *Academia română*, *Marea neagră* / Corect: *Academia Română*, *Marea Neagră*
- Greșit: *crăciun*, *paște* (sărbătorile) / Corect: *Crăciun*, *Paște*

---

### F. EXERCIȚIU REZOLVAT

**Corectează:** *în Decembrie, elevii Români au vizitat muzeul literaturii române și au recitit „Amintiri Din Copilărie”.*

1. *în* → *În*: începutul enunțului.
2. *Decembrie* → *decembrie*: nume de lună.
3. *Români* → *români*: numele popoarelor și adjectivele au literă mică.
4. *muzeul literaturii române* → *Muzeul Literaturii Române*: nume de instituție.
5. *„Amintiri Din Copilărie”* → *„Amintiri din copilărie”*: titlu de operă, numai primul cuvânt.

**Corect:** *În decembrie, elevii români au vizitat Muzeul Literaturii Române și au recitit „Amintiri din copilărie”.*

## `FON-001` — FONETICĂ

- **tip:** discipline
- **parent:** `GRA-ROOT`
- **related:** [[ORT-001]], [[SIL-001]], [[LEX-001]]
- **source:** `teorie-extrasa.txt:4–241`

### Conținut extras și normalizat

- **Definiție:** Fonetica este ramura lingvisticii care studiază sunetele limbii din punct de vedere acustic, fiziologic (articulatoriu) și funcțional.
- **Sunetul:** Unitatea auditivă și articulatorie minimală a limbii, produsă prin vibrația aparatului fonator.
- **Litera:** Semnul grafic care notează în scris un sunet. Alfabetul limbii române cuprinde **31 de litere**. Corespondența dintre litere și sunete depinde de context.

---

### A. CLASIFICAREA SUNETELOR

1. **Vocale (7):** *a*, *e*, *i*, *o*, *u*, *ă*, *î/â*.
   - Se pot rosti fără ajutorul altor sunete și pot forma singure o silabă.
   - Fiecare silabă conține **obligatoriu o singură vocală**. Numărul de silabe dintr-un cuvânt este egal cu numărul de vocale din acel cuvânt.
2. **Semivocale (4):** *e*, *i*, *o*, *u* (în neologisme și *y*).
   - Sunete intermediare care nu pot alcătui singure o silabă; intră obligatoriu în componența diftongilor și triftongilor alături de o vocală.
   - În scrierea limbii române nu există litere speciale pentru semivocale; aceleași litere notează atât vocale, cât și semivocale (ex. *pe-re*: ambele sunt vocale; *ve-nea*: primul *e* este vocală, al doilea *e* este semivocală, *a* este vocală).
3. **Consoane (22):** Sunete care se produc cu blocarea sau îngustarea canalului fonator și se pronunță doar cu ajutorul unei vocale.

---

### B. ACCENTUL ÎN LIMBA ROMÂNĂ

- **Definiție:** Pronunțarea cu o intensitate acustică sporită a unei silabe dintr-un cuvânt (mai precis, a vocalei din acea silabă).
- **Caracterul accentului:** În limba română accentul este **liber**, adică nu este fixat pe o anumită silabă (*pái-spre-ze-ce*, *u-zí-nă*, *în-flă-că-rát*), și **mobil**, adică se poate muta când cuvântul își schimbă forma (*nóră* – *nuróri*).
- **Cuvinte clitice (fără accent propriu):** articolele, prepozițiile, conjuncțiile, formele scurte (clitice) ale pronumelor personale și reflexive, verbele auxiliare scurte.

#### Rolul distinctiv (fonologic) al accentului:
1. **Diferențiază timpul verbului:**
   - *el adúnă* (prezent) vs. *el adunắ* (perfect simplu);
   - *el admíră* (prezent) vs. *el admirắ* (perfect simplu);
   - *el áflă* (prezent) vs. *el aflắ* (perfect simplu).
2. **Diferențiază persoana și timpul verbului:**
   - *tu aúzi* (prezent, pers. a II-a sg.) vs. *el auzí* (perfect simplu, pers. a III-a sg.);
   - *tu iéși* (prezent) vs. *el ieșí* (perfect simplu).
3. **Diferențiază clasa morfologică:**
   - *véselă* (adjectiv) vs. *vesélă* (substantiv: set de vase);
   - *altói* (substantiv) vs. *altoí* (infinitiv);
   - *báră* (substantiv) vs. *barắ* (verb: perfect simplu).
4. **Diferențiază sensul lexical:**
   - *țárină* (ogor, moșie) vs. *țarínă* (soția țarului);
   - *tórturi* (prăjituri festive) vs. *tortúri* (chinuri, suferințe);
   - *cúrele* (tratamente medicale) vs. *curéle* (centuri de piele);
   - *gámele* (serii de tonuri) vs. *gaméle* (vase pentru mâncare).

Observație: Conform normelor academice actuale (DOOM), se accentuează pe prima silabă substantive feminine derivate precum: *dóctoriță*, *férfeniță*, *bívoliță*, *lápoviță*, *prépeliță*, *chécheriță*, *șlíboviță*, *gắrgăriță*, *mắgăriță*.

---

### C. OMOFONELE ȘI OMOGRAFELE

- **Omofone:** Cuvinte sau structuri care se pronunță identic, dar se scriu diferit (adesea unul legat, altul cu cratimă):
  - *neam* (rudă, popor) vs. *ne-am* (pronume + verb auxiliar: *ne-am întâlnit*);
  - *ia* (verbul *a lua*) vs. *i-a* (pronume + verb: *i-a dat*);
  - *tei* (arbore) vs. *te-i* (pronume + verb: *te-i bucura*);
  - *cele* (adjectiv/pronume demonstrativ) vs. *ce le* (pronume relativ + pronume personal);
  - *săi* (adjectiv posesiv: *frații săi*) vs. *să-i* (conjuncție + pronume: *să-i spui*);
  - *cândva* (adverb: odinioară) vs. *când va* (adverb relativ + verb auxiliar: *când va sosi*);
  - *oricând* (adverb) vs. *ori când* (conjuncție + adverb: *ori azi, ori când dorești*).
- **Omografe:** Cuvinte care se scriu identic, dar diferă prin accent și prin sens:
  - *mása* (obiect de mobilier) vs. *masá* (a efectua masaj);
  - *cása* (locuință) vs. *casá* (a anula o hotărâre judecătorească);
  - *háină* (veșmânt) vs. *haínă* (crudă, nemiloasă).

---

### D. GRUPURILE DE SUNETE

#### 1. Diftongul
Grupul de două sunete (o vocală și o semivocală) pronunțate în aceeași silabă:
- **Diftongi ascendenți (urcători):** semivocală + vocală.
  - *soa-re* [o-a], *ploa-ie* [o-a], *iar-bă* [i-a], *deal* [e-a].
- **Diftongi descendenți (coborâtori):** vocală + semivocală.
  - *mai-că* [a-i], *pâi-ne* [â-i], *greu* [e-u], *câi-ne* [â-i], *pui* [u-i].
- **Diftongi de joncțiune (morfologici):** rezultați din rostirea într-o silabă a două cuvinte diferite legate prin cratimă (*să-i*, *i-am*, *ți-a*).

#### 2. Triftongul
Grupul de trei sunete (o vocală și două semivocale) pronunțate în aceeași silabă:
- **Triftongi ascendenți:** semivocală + semivocală + vocală.
  - *a-ri-pioa-ră* [i-o-a], *cre-ioa-ne* [i-o-a].
- **Triftongi centrați:** semivocală + vocală + semivocală.
  - *le-oai-că* [o-a-i], *tră-iau* [i-a-u], *ve-neau* [e-a-u], *lu-poai-că* [o-a-i].
- **Triftongi de joncțiune:** formați prin cratimă între cuvinte diferite (*mi-ai dat*, *i-au spus*, *ți-ai luat*).

#### 3. Hiatul
Întâlnirea a două vocale alăturate care fac parte din silabe diferite:
- **Hiat cu vocale identice:**
  - *a-a:* *con-tra-ar-gu-ment*;
  - *e-e:* *a-le-e*, *li-ce-e*, *fe-e-ri-e*, *i-de-e*;
  - *i-i:* *fi-in-ță*, *ști-in-ță*, *a-mi-i*. Pentru *fiică*, DOOM³ indică *fii-că*, iar Îndreptarul ortografic, ortoepic și de punctuație, ediția a VI-a, admite și *fi-i-că*;
  - *o-o:* *al-co-ol*, *co-o-pe-ra-tiv*, *zo-o-lo-gi-e*;
  - *u-u:* *va-cu-um*, *a-si-du-u*, *a-tu-ul*.
- **Hiat cu vocale diferite:**
  - *u-e:* *a-flu-ent*, *con-flu-en-ță*, *si-lu-e-tă*;
  - *i-e:* *ro-chi-e*, *po-e-zi-e*, *vi-e*;
  - *o-e:* *bo-em*, *po-et*, *co-e-rent*;
  - *e-a:* *a-li-ne-at*, *bo-re-al*, *re-al*;
  - *o-a:* *cro-at*, *pro-to-zo-ar*;
  - *a-e:* *a-er*, *fa-e-ton*, *ma-es-tru*.
- **Hiatul sintactic:** Apare la contactul fonetic dintre două cuvinte distincte în frază (*pe unde*, *de acolo*).

---

### E. CORESPONDENȚA DINTRE SUNET ȘI LITERĂ

În mod uzual, în limba română există o corespondență directă 1:1 între litere și sunete (*car-te* = 5 litere, 5 sunete). Asimetriile apar în următoarele cazuri:

#### 1. Litera *X* (o literă = două sunete)
- Redă grupul de consoane [cs]: *box* [b o c s] (3 litere, 4 sunete), *fix*, *taxă*, *sfinx*.
- Redă grupul de consoane [gz]: *e-xa-men* [e g z a m e n] (6 litere, 7 sunete), *e-xact*, *e-xem-plu*, *e-xo-tic*.

#### 2. Grupurile de litere: *ce*, *ci*, *ge*, *gi*, *che*, *chi*, *ghe*, *ghi*
- **Situația I (Literă ajutătoare):** Când în aceeași silabă există o altă vocală, literele *i* și *e* din grup nu sunt sunete de sine stătătoare, ci doar semne grafice ajutătoare care arată pronunțarea palatală a consoanei precedente:
  - *ceas* [č a s] — 4 litere, 3 sunete (*e* = literă ajutătoare);
  - *cior-bă* [č o r b ă] — 6 litere, 5 sunete (*i* = literă ajutătoare);
  - *geam* [ğ a m] — 4 litere, 3 sunete (*e* = literă ajutătoare);
  - *chior* [k' o r] — 5 litere, 3 sunete (*h, i* = litere ajutătoare);
- **Situația II (Vocală de sine stătătoare):** Când în silabă nu există o altă vocală, *i* și *e* sunt vocale depline:
  - *ce-re* [č e r e] — 4 litere, 4 sunete;
  - *ci-ne* [č i n e] — 4 litere, 4 sunete;
  - *chin* [k' i n] — 4 litere, 3 sunete (*h* = literă ajutătoare, *i* = vocală);
  - *ghem* [g' e m] — 4 litere, 3 sunete (*h* = literă ajutătoare, *e* = vocală);
  - *ghid* [g' i d] — 4 litere, 3 sunete.
- **Situația III (La final de cuvânt):**
  - *maci* [m a č] — 4 litere, 3 sunete (*i* este literă ajutătoare);
  - *dragi* [d r a ğ] — 5 litere, 4 sunete;
  - *ochi* [o k'] — 4 litere, 2 sunete (*h, i* sunt litere ajutătoare);
  - *unghi* [u n g'] — 5 litere, 3 sunete (*h, i* sunt litere ajutătoare).

#### 3. Valorile fonetice ale literei *I*:
1. **Vocală:** Când formează silabă (*vi-ne*, *i-nel*).
2. **Semivocală:** În diftongi și triftongi (*iar-bă*, *pui*, *te-i*).
3. **I scurt (asilabic / afonizat / șoptit):** La finalul cuvintelor, după consoană, marcând doar palatalizarea consoanei precedente (*meri*, *lupi*, *brazi*, *bani*, *pomi*). Nu formează silabă și nu este vocală deplină.
4. **Literă ajutătoare:** În grupurile *ci*, *gi*, *chi*, *ghi* (*meci*, *legi*, *ochi*).

#### 4. Valorile fonetice ale literei *E*:
1. **Vocală:** *re-ce*, *e-lev*.
2. **Semivocală:** *deal*, *sea-ră*.
3. **Valoare dublă [ie] (diftongat):** În formele pronumelui personal (*eu* [i e u], *el* [i e l], *ei* [i e i], *ele* [i e l e]) și ale verbului *a fi* (*este* [i e s t e], *e* [i e], *eram* [i e r a m], *erai*, *era*, *erați*, *erau*).
4. **Literă ajutătoare:** În grupurile *ce*, *ge*, *che*, *ghe* (*ceas*, *geam*, *ghea-ță*).

---

### F. FORMELE DE *I* FINAL (-I, -II, -III)

1. **Substantive și adjective masculine în -i / -ii / -iii:**
   - *Un copil* (singular; *i* este vocală în silaba *pil*) → *Doi copii* (plural nearticulat, doi *i*) → *Copiii sunt veseli* (plural articulat, trei *i*). Numărul literelor nu se confundă cu numărul silabelor.
   - *Propriu* → *Proprii* (nearticulat) → *Propriii săi copii* (articulat, 3 de *i*).
   - *Fru-moși* (1 *i*) → *Fru-mo-șii* (2 *i*, articulat).
2. **Substantive feminine terminate în -ii la Genitiv-Dativ:**
   - Se scriu cu doi *i*: *femeii*, *ploii*, *cheii*, *văii*, *oii*. Ultimul *i* reprezintă articolul hotărât; pronunțarea se verifică pentru fiecare cuvânt, fără a presupune automat un diftong ascendent.
3. **Verbe de conjugarea a IV-a la perfect simplu:**
   - Persoana I singular primește desinența *-i*, alăturată temei în *-i*: *eu venii*, *eu sosii*, *eu fugii* (diftong descendent).
   - Verbele terminate în doi de *i* la infinitiv (*a se sfii*, *a prii*, *a înmii*) primesc trei de *i* la pers. I sg. perfect simplu: *eu mă sfiii*, *eu înmiii*.

---

### G. NORME ORTOGRAFICE ȘI ORTOEPICE (S vs. Z, Pluralul în -X)

1. **Se scrie și se pronunță cu S:**
   - *disertație*, *disident*, *disidență*, *premisă*, *grimasă*, *schismă*, *trăsnet*, *trăsni*, *trăsnaie*, *smochine*, *smântână*, *smarald*, *smalț*, *snop*, *sesiune*.
2. **Se scrie și se pronunță cu Z:**
   - *zmeu*, *zmeură*, *izmă*, *izlaz*, *cazma*, *caznă*, *pizmă*, *gleznă*, *cizmă*, *bezmetic*.
3. **Pluralul cuvintelor terminate în *-x* și *-xt*:**
   - *ortodox* → masc. pl. *ortodocși* / fem. pl. *ortodoxe*;
   - *complex* → masc. pl. *complecși* / fem. pl. *complexe*;
   - *perplex* → masc. pl. *perplecși* / fem. pl. *perplexe*;
   - *convex* → masc. pl. *convecși* / fem. pl. *convexe*;
   - *fix* → masc. pl. *ficși* / fem. pl. *fixe*;
   - *mixt* → masc. pl. *micști* / fem. pl. *mixte*;
   - *limax* → masc. pl. *limacși*;
   - *lax* → masc. pl. *lacși* / fem. pl. *laxe*.

---

## `ORT-001` — Ortografie și punctuație

- **tip:** discipline
- **parent:** `GRA-ROOT`
- **related:** [[FON-001]], [[SIL-001]], [[LEX-001]]
- **source:** `teorie-extrasa.txt:242–298`

### Conținut extras și normalizat

- **Ortografia:** Ansamblul de reguli care stabilesc scrierea corectă a cuvintelor unei limbi conform normelor academice în vigoare.
- **Punctuația:** Sistemul de semne grafice convenționale care marchează în scris pauzele, intonația, ritmul vorbirii și raporturile sintactice dintre propoziții sau părți de propoziție.

---

### A. SEMNELE DE ORTOGRAFIE

Semnele de ortografie se utilizează la nivelul cuvântului (în interiorul acestuia sau între componentele sale).

#### 1. Cratima (liniuța de unire)
Este principalul semn de ortografie și îndeplinește următoarele roluri:
- **Rol fonetic:** Leagă două cuvinte rostite fără pauză în aceeași silabă (elidare vocalică sau pronunție în tempo rapid): *să-i spui*, *i-am dat*, *ne-am dus*, *cine-a venit*.
- **Rol morfologic:**
  - În structura cuvintelor compuse: *câine-lup*, *prim-ministru*, *locotenent-colonel*, *rea-voință*, *sud-est*.
  - Între prefixul *ex-* („fost”) și baza derivată: *ex-ministru*, *ex-președinte*.
  - Atașarea articolului hotărât enclitic sau a desinențelor la substantive neadaptate fonetic sau sigle: *show-ul*, *site-ul*, *SMS-ul*, *QR-ul*.
- **Cratima ca semn de punctuație (excepții):**
  - În repetiții: *încet-încet*, *singur-singurel*.
  - În structura numeralelor aproximative: *șapte-opt elevi*, *zece-cincisprezece zile*.
- **Atenție:** Între limitele unui interval se pune **linia de interval** (–), nu cratima: *traseul București–Ploiești*, *intervalul 8–16*, *2–7 septembrie*.

#### 2. Apostroful
Este **exclusiv semn de ortografie**; marchează absența accidentală a unor sunete, silabe sau a primelor cifre dintr-un an calendaristic:
- *domnu’ Trandafir*, *las’ că știu eu*, *’neața*, *s-a născut în anul ’41*.

#### 3. Punctul ca semn de ortografie
Se folosește în scrierea abrevierilor care nu păstrează ultima literă a cuvântului inițial:
- Abrevieri simple: *pag.* (pagina), *str.* (strada), *art.* (articolul), *etc.* (et cetera), *a.c.* (anul curent), *î.Hr.* (înainte de Hristos), *d.Hr.* (după Hristos). Excepție: *nr.* (numărul) păstrează ultima literă, dar se scrie cu punct.
- Abrevieri compuse, cu punct după fiecare literă: *ș.a.m.d.* (și așa mai departe), *d.p.d.v.* (din punct de vedere). Siglele se scriu de regulă fără puncte: *CFR*, *ISJ*, *MAI*.
- În scrierea datei calendaristice: *22.IX.2026*.

#### 4. Bara oblică (slash)
Este semn de ortografie numai în notații convenționale de unități de măsură și formule tehnico-administrative:
- Unități de măsură compuse: *km/h*, *m/s*, *g/mol*.
- Formule administrative consacrate: *c/val* (= contravaloare), *m/n* (= motonavă).
- În orice alt context (texte juridice: *Legea 550/2020*, intervale *noaptea 6/7*, alternative *profesor/elev*), bara oblică funcționează ca semn de punctuație.

#### 5. Linia de pauză (ca semn de ortografie)
Unește două cuvinte compuse sau un cuvânt simplu și unul compus într-o structură complexă:
- *Relațiile ruso – nord-coreene*;
- *Direcția nord-est—sud-vest*.

#### 6. Blancul (pauza albă dintre cuvinte)
Este considerat semn de ortografie prin faptul că delimitează cuvintele scrise separat de omofonele lor sudate sau legate prin cratimă:
- *o dată* (numeral/substantiv) vs. *odată* (adverb: odinioară, imediat);
- *când va* (adverb + auxiliar) vs. *cândva* (adverb nehotărât);
- *ce le* (pronume relativ + pronume personal) vs. *cele* (articol/pronume demonstrativ);
- *oricine* (pronume nehotărât) vs. *ori cine* (conjuncție + pronume).

---

### B. SEMNELE DE PUNCTUAȚIE

Semnele de punctuație organizează textul la nivel de propoziție, frază și discurs:
1. **Punctul (.):** Marchează sfârșitul unei propoziții enunțiative independente.
2. **Virgula (,):** Marchează pauza scurtă și delimitează părți de propoziție omogene, apoziții, construcții incidente, vocative, interjecții și propoziții subordonate sau coordonate.
3. **Punctul și virgula (;):** Separă unități sintactice ample în cadrul unei fraze complexe, indicând o pauză mai mare decât virgula, dar mai mică decât punctul.
4. **Două puncte (:):** Anunță o vorbire directă, o enumerare, o explicație sau o concluzie.
5. **Semnul întrebării (?):** Marchează finalul unui enunț interogativ direct.
6. **Semnul exclamării (!):** Marchează sfârșitul unui enunț exclamativ, imperativ sau după o interjecție / un vocativ accentuat.
7. **Ghilimelele („ ”):** Încadrează o citare exactă, vorbirea directă sau un cuvânt utilizat cu sens figurat / ironic. Se numără o singură dată ca pereche.
8. **Linia de dialog (—):** Marchează începutul replicii fiecărui personaj într-o conversație directă.
9. **Linia de pauză (—):** Izolează construcțiile incidente sau explicative (ține locul virgulelor) și delimitează componente sintactice puse în contrast.
10. **Parantezele rotunde și drepte ( ), [ ]:** Izolează un adaos explicativ, o precizare suplimentară sau indicațiile de regie. Se numără ca pereche o singură dată.
11. **Punctele de suspensie (...):** Marchează o întrerupere a fluxului vorbirii, o pauză meditativă sau o omisiune voluntară dintr-un citat.

Observație: În mod excepțional, virgula este considerată semn de ortografie în două situații particulare:
1. În locuțiuni adverbiale cu structură binară simetrică: *cu chiu, cu vai*; *de bine, de rău*; *de voie, de nevoie*.
2. Între interjecțiile onomatopeice identice repetate consecutiv: *boc, boc!*; *cioc, cioc!*; *ham, ham!*.

---

## `SIL-001` — Despărțirea în silabe

- **tip:** discipline
- **parent:** `GRA-ROOT`
- **related:** [[FON-001]], [[ORT-001]], [[LEX-002]]
- **source:** `teorie-extrasa.txt:299–375`

### Conținut extras și normalizat

- **Definiție:** Silaba este un sunet sau un grup de sunete pronunțat printr-o singură deschidere a canalului fonator (un singur efort expirator), organizat obligatoriu în jurul **unei singure vocale**.
- **Principiul director (DOOM):** În limba română contemporană, norma academică acordă prioritate **despărțirii fonetice** (după pronunțare), admițând opțional, în cazul cuvintelor compuse sau derivate cu prefixe, și **despărțirea morfologică** (după structura lexicală).

---

### A. DESPĂRȚIREA FONETICĂ (DUPĂ PRONUNȚARE)

Se bazează pe numărul și succesiunea consoanelor situate între două vocale:

#### Regula 1: O singură consoană între două vocale (V - CV)
Consoana trece întotdeauna în silaba următoare:
- *ca-să*, *ma-re*, *pa-tă*, *lu-mă-na-re*, *re-ce*.
- În locul vocalei putem avea un diftong sau triftong: *floa-re*, *vo-ioa-să*, *soa-re-le*.
- Literele *ch*, *gh* urmate de *e* sau *i* notează o singură consoană (ocluzivă palatală) și trec integral în silaba următoare: *u-re-che*, *ve-ghe*.

#### Regula 2: Două consoane între două vocale (VC - CV)
Ruptura silabică se face, de regulă, între cele două consoane (prima consoană rămâne în prima silabă, a doua trece în silaba următoare):
- *car-te*, *mun-te*, *mun-că*, *ar-mă*, *cos-tum*, *ac-tiv*.

**Excepția Regulii 2 (Grupul ocluzivă/fricativă + lichidă):**
Când a doua consoană este **R** sau **L**, iar prima consoană este una dintre următoarele: **B, C, D, F, G, H, P, T, V**, ambele consoane trec împreună în silaba următoare:
- *B + L/R:* *ta-blă*, *o-blig*, *fe-bră*;
- *C + L/R:* *a-cla-ma*, *a-cru*, *so-cru*;
- *D + L/R:* *co-dru*, *a-dre-să*;
- *F + L/R:* *a-fla*, *a-fri-can*;
- *G + L/R:* *a-glo-me-ra*, *ne-gru*;
- *H + L/R:* *si-hlă*, *pe-hli-van*;
- *P + L/R:* *a-plaud*, *a-proa-pe*;
- *T + L/R:* *a-tlet*, *li-tru*, *pa-tru*;
- *V + L/R:* *e-vla-vi-e*, *co-vrig*.

Atenție: Dacă prima consoană nu face parte din această serie (de exemplu este *m*, *n*, *r*, *s*), se aplică regula generală a împărțirii între consoane: *is-lam*, *mier-lă*, *gâr-lă*.

#### Regula 3: Trei consoane între două vocale
- **Cazul general (VC - CCV):** Prima consoană rămâne în silaba precedentă, iar următoarele două consoane trec în silaba următoare:
  - *as-tru*, *cin-ste*, *lin-gvist*, *con-tra*.
- **Excepția Regulii 3 (Grupuri cu repartiție VCC - CV):**
  În anumite grupuri consemnate în DOOM³, despărțirea se face după **a doua consoană**. Exemple:
  - *l-p-t:* *sculp-tor*, *sculp-tu-ră*;
  - *m-p-t:* *simp-tom*, *somp-tu-os*;
  - *m-p-ț:* *pre-emp-ți-u-ne*, *redemp-ți-u-ne*;
  - *n-c-t:* *punc-taj*;
  - *n-c-ț:* *func-ți-e*, *sanc-ți-u-ne*;
  - *n-c-ș:* *sfinc-șii*;
  - *n-d-v:* *sand-vici*;
  - *r-c-t:* *arc-tic*;
  - *r-t-f:* *jert-fă*;
  - *s-t-m:* *ast-ma-tic*.

#### Regula 4: Patru sau cinci consoane între două vocale
Despărțirea se face adesea după prima consoană (*in-struc-ți-e*, *con-struc-tor*). La anumite formații se ține cont și de structură, de exemplu *opt-spre-ze-ce*. Când există dubii, consultă indicația din DOOM³.

---

### B. DESPĂRȚIREA VOCALELOR ALĂTURATE

1. **Două vocale în hiat:** Se despart întotdeauna în silabe diferite:
   - *a-er*, *po-et*, *li-ce-e*, *al-co-ol*, *cro-at*, *va-cu-um*, *fi-in-ță*.
2. **Diftongii și triftongii:** Nu se despart niciodată în interiorul lor, formând o singură silabă cu vocala de bază:
   - *soa-re*, *mai-că*, *le-oai-că*, *ve-neai*, *cre-ioa-ne*.

---

### C. DESPĂRȚIREA MORFOLOGICĂ (DUPĂ STRUCTURA CUVÂNTULUI)

Pentru anumite derivate prefixate și compuse, DOOM³ consemnează atât despărțirea după pronunțare, cât și pe cea după structură. Dicționarul indică variantele admise pentru cuvintele care ridică probleme:
1. **Despărțirea fonetică (recomandată):** *de-spre*, *su-bli-ni-a*, *i-ne-gal*, *al-tun-de-va*.
2. **Despărțirea morfologică (admisă):** *des-pre*, *sub-li-ni-a*, *in-e-gal*, *alt-un-de-va*.

---

### D. REGULI PRIVIND DESPĂRȚIREA LA CAPĂT DE RÂND

1. **Interdicții absolute:**
   - Nu se lasă o singură literă (vocală) la sfârșit de rând sau la începutul rândului următor (ex. *a-ce-ea* se poate despărți doar *ace-ea*, nu *a-ceea*).
   - Nu se despart numele proprii de persoane de prenume sau de inițiale: *M. Eminescu*, *Mihai Eminescu* se scriu pe același rând.
   - Nu se despart abrevierile, siglele și acronimele: *UNESCO*, *CFR*, *ONU*, *km/h*.
   - Nu se separă numeralele de substantivul determinat sau de unitatea de măsură: *10 kg*, *25 de elevi*, *anul 2026*.
   - Nu se despart cuvintele legate prin cratimă dacă prin aceasta s-ar crea ambiguitate ortografică.

---

## `LEX-001` — VOCABULAR

- **tip:** discipline
- **parent:** `GRA-ROOT`
- **related:** [[LEX-002]], [[MOR-001]]
- **source:** `teorie-extrasa.txt:376–495`

### Conținut extras și normalizat

- **Vocabularul (lexicul):** Totalitatea cuvintelor care există și au existat în limba română din trecut până în prezent.
- **Organizarea vocabularului:** Se structurează în două mari compartimente: **vocabularul fundamental** și **masa vocabularului**.

---

### A. VOCABULARUL FUNDAMENTAL (FONDUL PRINCIPAL LEXICAL)

Cuprinde nucleul stabil al limbii (circa 1.500 de cuvinte esențiale, o mică parte din totalul vocabularului), cunoscute și utilizate frecvent de toți vorbitorii nativi.
- **Trăsături distinctive:**
  - Vechime maximă în limbă (în majoritate moștenite din latină sau autohtone);
  - Stabilitate semantică ridicată;
  - Mare putere de derivare, compunere și intrare în expresii / locuțiuni;
  - Caracter polisemantic accentuat.
- **Categorii de noțiuni fundamentale cuprinse:**
  - Părți ale corpului omenesc (*cap*, *ochi*, *mână*, *inimă*, *picior*);
  - Grade de rudenie (*mamă*, *tată*, *fiu*, *fiică*, *frate*, *soră*);
  - Animale domestice și sălbatice comune (*cal*, *vacă*, *câine*, *lup*, *urs*);
  - Plante, arbori, fructe, alimente de bază (*grâu*, *stejar*, *măr*, *pâine*, *apă*, *lapte*, *sare*);
  - Acțiuni umane esențiale (*a fi*, *a avea*, *a mânca*, *a dormi*, *a merge*, *a vedea*, *a face*);
  - Diviziuni ale timpului, anotimpuri, părți ale zilei (*zi*, *noapte*, *an*, *vară*, *iarnă*, *dimineață*);
  - Culori de bază (*alb*, *negru*, *roșu*, *verde*, *galben*);
  - Numeralele de la 1 la 10 și cuvintele gramaticale (pronume, prepoziții, conjuncții).

---

### B. MASA VOCABULARULUI

Reprezintă marea majoritate a cuvintelor limbii (peste 140.000 de termeni) și se află într-o continuă dinamică:

#### 1. Arhaismele (termeni ieșiți din uzul curent):
- **Arhaisme lexicale:** Cuvinte dispărute odată cu realitatea pe care o denumeau (*armaș*, *pârcălab*, *logofăt*, *jitnicer*, *hatman*, *spătar*, *ienicer*, *comis*, *paharnic*, *sâneață*).
- **Arhaisme fonetice:** Forme vechi de pronunție ale unor cuvinte păstrate (*hiclean* pentru *viclean*, *a îmbla* pentru *a umbla*, *samă* pentru *seamă*, *pre* pentru *pe*, *părete* pentru *perete*, *a derege* pentru *a drege*).
- **Arhaisme morfologice:** Forme flexionare vechi (*inime*, *mânuri*, *ruinuri*, *palaturi*, *carii*).
- **Arhaisme sintactice:** Construcții vechi de topică (*Gazeta de Transilvania*, *domn Moldovei*).
- **Arhaisme semantice:** Cuvinte păstrate, dar cu sensul vechi ieșit din uz (*carte* = scrisoare; *prost* = simplu, ordinar; *a certa* = a pedepsi fizic; *limbă* = popor, neam; *moșie* = țară, patrie).

#### 2. Regionalismele (termeni cu circulație geografică limitată):
- **Regionalisme lexicale:** *curechi* (varză), *barabulă / crumpli* (cartof), *harbuz / lubeniță* (pepene), *păpușoi / cucuruz* (porumb), *ai* (usturoi), *bumb* (nasture), *lepedeu* (cearșaf), *omăt* (zăpadă), *tină* (noroi).
- **Regionalisme fonetice:** *chiatră* (piatră), *chișior* (picior), *copchil* (copil), *gioc* (joc), *șinși* (cinci).
- **Regionalisme morfologice:** Forme verbale populare regionale (*o fost*, *o văzut*, *am să viu*, *îi*, *îs*).
- **Regionalisme sintactice:** Tipare specifice graiurilor locale (ex. lipsa acordului în graiurile sudice: *ei vine*, *ei merge*).

#### 3. Neologismele și termenii tehnico-științifici:
- Cuvinte împrumutate recent sau create pe teren românesc din rădăcini internaționale pentru a desemna concepte moderne: *ordinator*, *monitor*, *paradigmă*, *algoritm*, *fotosinteză*, *izotop*, *morfem*.

#### 4. Jargonul:
- Limbaj convențional folosit de anumite grupuri sociale pentru a impresiona sau a se distinge, caracterizat prin abuzul de cuvinte străine neasimilate: *bonjour*, *mon cher*, *darling*, *bye-bye*, *trendy*, *cool*, *party*.

#### 5. Argoul:
- Limbaj codificat, cu caracter secret, utilizat inițial de grupuri delincvente (apoi preluat de elevi și studenți): *pârnaie* (închisoare), *baftă* (noroc), *nașpa* (urât, rău), *mișto* (frumos, bun), *a da țeapă* (a înșela), *profu / diriga* (profesorul / diriginta), *mate / info* (matematică / informatică), *a hali* (a mânca), *curcan / gabor* (polițist).

---

### C. RELAȚIILE SEMANTICE ÎN VOCABULAR

#### 1. Sinonimele
Cuvinte cu formă diferită și sens identic sau foarte apropiat:
- **Sinonime totale:** Identitate semantică deplină (*azot* = *nitrogen*, *stomatologie* = *dentistică*).
- **Sinonime parțiale:** Se suprapun doar la anumite sensuri (*față* = *chip* = *obraz* = *figură*, dar nu și *față de masă*).

#### 2. Antonimele
Cuvinte cu sens diametral opus, aparținând aceleiași părți de vorbire:
- Radicale diferite: *cald* vs. *rece*, *lumină* vs. *întuneric*, *bun* vs. *rău*, *a urca* vs. *a coborî*.
- Formate prin prefixare negativă (*ne-*, *i-*, *in-*, *des-*): *cinstit* vs. *necinstit*, *legal* vs. *ilegal*, *a arma* vs. *a dezarma*.

#### 3. Omonimele
Cuvinte identice ca formă (pronunție și scriere), dar complet diferite ca sens și, de regulă, fără legătură etimologică între ele:
- **Omonime lexicale totale:** Au aceeași clasă morfologică și paradigme identice la singular și plural:
  - *lac* (apă stătătoare) — *lacuri* vs. *lac* (soluție chimică lucioasă) — *lacuri*;
  - *bancă* (instituție financiară) — *bănci* vs. *bancă* (mobilier pentru șezut) — *bănci*;
  - *liliac* (mamifer zburător) — *lilieci* vs. *liliac* (arbust cu flori parfumate) — *lilieci*;
  - *pană* (penaj de pasăre) — *pene* vs. *pană* (defecțiune tehnică) — *pene*.
- **Omonime lexicale parțiale:** Au aceeași formă la singular, dar se diferențiază la plural prin forme distincte cu sensuri diferite:
  - *bandă:* *benzi* (fâșii de hârtie/stradă) vs. *bande* (grupuri de răufăcători);
  - *cot:* *coate* (articulații ale brațului) vs. *coți* (unități vechi de măsură) vs. *coturi* (curburi ale unui râu / drum);
  - *colț:* *colți* (dinți ascuțiți) vs. *colțuri* (unghiuri ale unei încăperi);
  - *car:* *care* (vehicule cu roți) vs. *cari* (insecte dăunătoare lemnului);
  - *elan:* *elani* (animale cervide) vs. *elanuri* (avânturi sufletești).
- **Omonime lexico-gramaticale:** Cuvinte cu aceeași formă exterioară, dar care aparțin unor părți de vorbire complet diferite:
  - *cer* (substantiv: bolta cerească) vs. *cer* (verb: pers. I sg. *a cere*);
  - *de* (prepoziție: *om de onoare*) vs. *de* (conjuncție condițională: *de vine, îl primesc*) vs. *de* (interjecție);
  - *mare* (substantiv: întindere de apă) vs. *mare* (adjectiv: de dimensiuni mari);
  - *vie* (substantiv: plantație de viță-de-vie) vs. *vie* (adjectiv feminin: *apă vie*);
  - *mai* (substantiv: luna a cincea) vs. *mai* (adverb de mod comparativ: *mai bun*) vs. *mai* (substantiv: unealtă de bătut).

#### 4. Paronimele
Cuvinte cu formă sonoră foarte asemănătoare (diferite prin doar unul sau două sunete), dar cu sensuri complet distincte:
- *eminent* (remarcabil, genial) vs. *iminent* (inevitabil, care amenință să se întâmple curând);
- *a enerva* (a irita psihic) vs. *a inerva* (a transmite impulsuri nervoase către un organ);
- *complement* (funcție sintactică) vs. *compliment* (laudă, apreciere măgulitoare);
- *familial* (legat de familie: *climat familial*) vs. *familiar* (cunoscut, comun, fără formalități);
- *solidar* (unit prin sentimente comune) vs. *solitar* (singuratic, izolat);
- *aliniat* (așezat în linie dreaptă) vs. *alineat* (rând retras într-un text scris);
- *a emigra* (a pleca din țara sa pentru a se stabili în alta) vs. *a imigra* (a se stabili într-o țară străină);
- *a apropia* (a micșora distanța) vs. *a apropria* (a-și însuși un bun străin).

#### 5. Cuvintele polisemantice vs. Omonime
- **Cuvântul polisemantic:** Păstrează un nucleu comun de sens de la care s-au dezvoltat sensuri secundare și figurate prin transfer semantic:
  - *ochi:* organul vederii → ochi de geam → ochi de apă → ochi de aragaz → ochi de ou.
  - *masă:* piesă de mobilier → mâncare servită → ospăț, banchet.
- **Diferența cheie:** La omonime cuvintele nu au nicio legătură semantică și provin din etimoane diferite; la polisemantism, este vorba despre același cuvânt polivalent.

#### 6. Pleonasmul
Eroare logică și stilistică constând în alăturarea a două cuvinte sau expresii care repetă inutil aceeași idee:
- *a coborî jos*, *a urca sus*, *a avansa înainte*, *a prefera mai bine*, *babă bătrână*, *protagonist principal*, *hemoragie de sânge*, *în jur de vreo zece*, *scurtă alocuțiune*.

---

## `LEX-002` — Îmbogățirea vocabularului

- **tip:** discipline
- **parent:** `GRA-ROOT`
- **related:** [[LEX-001]], [[MOR-001]], [[ORT-001]]
- **source:** `teorie-extrasa.txt:496–879`

### Conținut extras și normalizat

- **Îmbogățirea vocabularului:** Procesul continuu prin care lexicul unei limbi se dezvoltă cantitativ și calitativ, prin procedee interne (create în interiorul limbii) și externe (împrumutate din alte limbi).

---

### A. DERIVAREA (MIJLOC INTERN)

Procedeu intern de formare a cuvintelor prin adăugarea de afixe (prefixe și sufixe) la o rădăcină sau la un cuvânt de bază:
- **Rădăcina:** Elementul comun, ireductibil ca sens lexical, prezent în toate cuvintele din aceeași familie lexicală (ex. familia cuvântului *verde*: *verz-ișor*, *verz-eală*, *în-verz-it* → rădăcina este *-verz- / -verd-*).
- **Cuvântul de bază:** Unitatea lexicală existentă în limbă care servește ca punct de plecare pentru formarea unui cuvânt nou.

#### 1. Tipuri de derivare după mecanism:
1. **Derivare progresivă:** Adăugarea de sufixe și/sau prefixe la cuvântul de bază.
2. **Derivare regresivă:** Obținerea unui cuvânt nou prin eliminarea unui afix sau a unei desinențe de la sfârșitul unui cuvânt existent:
   - Din nume de fructe spre nume de arbori/arbuști: *mandarină* → *mandarin*, *curmală* → *curmal*, *smochină* → *smochin*;
   - Substantive neutre formate din verbe: *a blestema* → *blestem*, *a suspina* → *suspin*, *a avânta* → *avânt*, *a dejuna* → *dejun*, *a deranja* → *deranj*, *a condensa* → *condens*;
   - Substantive feminine formate din verbe de conjugarea a IV-a: *a păzi* → *pază*, *a bârfi* → *bârfă*, *a clipi* → *clipă*.
3. **Derivare parasintetică:** Adăugarea simultană a unui prefix și a unui sufix la rădăcină (*în- + frunz- + -i* = *a înfrunzi*; *îm- + pădur- + -i* = *a împăduri*; *îm- + bogăț- + -i* = *a îmbogăți*).

#### 2. Clasificarea sufixelor:
- **După valoarea morfologică pe care o imprimă:**
  - **Sufixe substantivale:** *-ar* (*cronicar*), *-are* (*alergare*), *-eală* (*amețeală*), *-eață* (*dulceață*), *-ământ* (*jurământ*), *-ință* (*făgăduință*), *-ism* (*umanism*).
  - **Sufixe adjectivale:** *-iu* (*auriu*, *argintiu*, *plumburiu*), *-esc* (*tineresc*, *prietenesc*), *-os* (*lemnos*), *-tor* (*răcoritor*), *-atec/-atic* (*primăvăratic*).
  - **Sufixe verbale:** *-a* (*a brăzda*), *-i/-î* (*a călători*, *a izvorî*), *-ui* (*a bubui*), *-iza* (*a teroriza*, *a moderniza*), *-ăi* (*a behăi*).
  - **Sufixe adverbiale:** *-ește* (*bărbătește*, *prietenește*), *-iș* (*pieptiș*, *curmeziș*, *pitiș*), *-âș* (*chiorâș*, *târâș*), *-mente* (*realmente*, *moralmente*).
  - **Sufixe diminutivale (după sens):** denumesc obiecte sau însușiri mai mici decât cele de bază (*pătuț*, *scăunel*, *băiețel*, *fetiță*, *albinuță*, *frumușel*, *încetișor*).
  - **Sufixe augmentative (după sens):** denumesc obiecte sau ființe supradimensionate (*căsoaie*, *băiețandru*, *băietan*, *prostoi*, *măturoi*, *iepuroi*, *buboi*, *lungan*).
  - **Sufixe colective:** denumesc grupuri de obiecte sau ființe: *-ime* (*studențime*, *școlărime*, *preoțime*), *-et* (*tineret*, *brădet*, *făget*), *-iș* (*pietriș*, *stufăriș*), *-iște* (*porumbiște*, *miriște*), *-ăraie* (*colbăraie*, *apăraie*).
  - **Sufixe de agent:** indică profesia sau îndeletnicirea: *-ar* (*grădinar*, *zidar*, *strungar*), *-tor* (*scriitor*, *croitor*), *-giu* (*geamgiu*, *macaragiu*), *-ist* (*fotbalist*, *tractorist*), *-or* (*dirijor*, *dresor*).
  - **Sufixe moționale:** formează femininul de la masculin sau invers (*profesor* → *profesoară*, *preot* → *preoteasă*, *tigru* → *tigroaică*, *cioară* → *cioroi*, *rață* → *rățoi*, *gâscă* → *gâscan*).
  - **Sufixe pentru nume de locuitori:** *-ean* (*clujean*, *timișean*, *dornean*, *bistrițean*), *-an* (*băcăuan*), *-ot* (*cairot*, *sofiot*, *tokiot*), *-it* (*moscovit*), *-in* (*florentin*).

#### 3. Clasificarea prefixelor:
- **Prefixe negative / privative:** *ne-* (*neom*, *necinstit*), *in-/im-* (*incert*, *impar*), *i-* (*ilegal*, *ilicit*), *des-/dez-* (*desface*, *dezarma*).
- **Prefixe iterative (arată repetiția):** *re-* (*rescrie*, *reface*), *răs-/răz-* (*răsciti*, *răzgândi*).
- **Prefixe cu sens superlativ / de intensitate:** *arhi-* (*arhiplin*, *arhicunoscut*), *supra-* (*supradimensionat*), *hiper-* (*hipercorect*), *ultra-* (*ultramodern*), *extra-* (*extraordinar*), *prea-* (*preafrumos*), *stră-* (*străvechi*).
- **Prefixe spațiale și temporale:** *ante-* (*antebelic*), *post-* (*postbelic*), *pre-* (*preuniversitar*), *inter-* (*interfață*, *internațional*), *trans-* (*transcarpatic*), *sub-* (*subteran*).
- **Prefixarea multiplă:** *ne-în-frunzit*, *re-îm-pădurit*, *ne-re-în-cărcat*.

Observație: Singurul prefix din limba română care se leagă obligatoriu prin cratimă este prefixul *ex-* cu sensul de „fost”: *ex-director*, *ex-ministru*, *ex-președinte*.

---

### B. COMPUNEREA (MIJLOC INTERN)

Procedeu de formare a cuvintelor prin unirea a două sau mai multe cuvinte distincte:

#### 1. Compunerea prin sudare (contopire):
Elementele componente se scriu într-un singur cuvânt:
- Substantive: *dreptunghi*, *botgros*, *bunăvoință*, *untdelemn*, *lungmetraj*, *Câmpulung*.
- Adjective: *binecuvântat*, *atotputernic*, *clarvăzător*.
- Pronume și numerale: *fiecare*, *niciunul*, *altceva*, *doisprezece*, *treizeci*.
- Adverbe: *oricum*, *altcumva*, *devreme*, *deseori*.
- Verbe: *a binevoi*, *a binecuvânta*.

#### 2. Compunerea prin alăturare (parataxă):
- **Cu cratimă:** *floarea-soarelui*, *gura-leului*, *câine-lup*, *prim-ministru*, *rea-voință*, *bloc-turn*, *locotenent-colonel*, *nord-est*, *după-amiază*, *Făt-Frumos*.
- **Fără cratimă:** *Baia Mare*, *Vatra Dornei*, *Turnu Măgurele*, *Marea Neagră*, *de la*, *de pe*.

#### 3. Compunerea prin abreviere:
- **Din inițiale (sigle):** *CFR*, *ONU*, *NATO*, *IPJ*, *BCE*
- **Din fragmente de cuvinte (acronime):** *TAROM*, *AGERPRES*, *Romgaz*, *Plafar*, *Aprozar*.

#### 4. Compunerea savantă (cu prefixoide și sufixoide):
Elemente de compunere provenite din greacă sau latină, cu sens lexical de sine stătător:
- **Prefixoide:** *tele-* (la distanță: *televiziune*), *bio-* (viață: *biologie*), *geo-* (pământ: *geografie*), *hidro-* (apă: *hidrocentrală*), *aero-* (*aerodrom*), *micro-* (*microscop*), *macro-* (*macroeconomie*).
- **Sufixoide:** *-logie* (studiu), *-fob* (care se teme), *-fil* (iubitor), *-grafie* (scriere), *-tecă* (colecție: *bibliotecă*).

---

### C. CONVERSIUNEA (SCHIMBAREA VALORII GRAMATICALE)

Trecerea unui cuvânt de la o parte de vorbire la alta, dobândind proprietățile morfologice și funcțiile sintactice ale noii clase.

#### I. Substantivizarea (trecerea la clasa substantivului):
1. **Din adjectiv (prin articulare):** *Frumosul* din artă încântă privirea; *Harnicul* are de toate; *leneșul* mai mult aleargă; *albastrul* cerului.
2. **Din verb la participiu:** *Rănitul* a fost transportat la spital; *invitatul* a sosit; *înecatul* a fost salvat.
3. **Din verb la gerunziu (prin desinențe acordate și articulare):** *Suferindul* a adormit; un *intrând* în perete.
4. **Din verb la supin:** *Cititul* cărților îmbogățește mintea; *culesul* viilor; *mersul* pe jos.
5. **Din adverb (prin articulare):** *Aproapele* tău; *binele* făcut nu se uită; *răul* produs; drumul are un *încolo* și un *încoace*.
6. **Din pronume:** *Eul* liric își exprimă trăirile; *sinele* profund; s-a supărat pentru un *nimic*.
7. **Din numeral:** A luat un *zece* la examen; *dublul* sumei; *zecile* de spectatori.
8. **Din interjecție:** *Tic-tacul* ceasornicului; *oful* inimii; *vaiul* celor necăjiți.

#### II. Adjectivizarea (trecerea la clasa adjectivului):
1. **Din verb la participiu:** Fereastră *deschisă*; copil *lăudat*; carte *citită*.
2. **Din verb la gerunziu (gerunziu acordat):** Mână *tremurândă*; steaguri *fluturânde*; răni *sângerânde*.
3. **Din adverb (adjective invariabile):** Haine *gata*; fată *bine*; oameni *astfel*; zi *altfel*.
4. **Din substantiv (nume de culori invariabile):** Rochie *bej*; ochi *maro*; cămăși *crem*; pantaloni *oranj*.
5. **Din pronume:** Toate pronumele (posesive, demonstrative, nehotărâte, negative, relative, interogative, de întărire) devin **adjective pronominale** când determină un substantiv și se acordă cu el: *acest* om, cartea *mea*, *fiecare* elev, *niciun* motiv.

#### III. Adverbializarea (trecerea la clasa adverbului):
1. **Din adjectiv:** Când determină un verb sau un alt adjectiv: Vorbește *frumos*; explică *clar*; scrie *admirabil*; cântă *teribil* de bine.
2. **Din verb la participiu:** Vorbește *răgușit*; explică *deslușit*; merge *împiedicat*; privește *deschis*.
3. **Din substantive de timp (zile, anotimpuri, momente ale zilei):** Când stau pe lângă un verb fără prepoziție și fără atribut: Muncește *ziua*; citește *seara*; *toamna* se numără bobocii; pleacă *dimineața*.
   - Atenție: Dacă au atribut sau prepoziție, rămân substantive: *Toamna aceasta a fost caldă* (substantiv, subiect); *La toamnă mergem la facultate* (substantiv cu prepoziție).
4. **Din substantive cu valoare de superlativ absolut:** *frumoasă foc* (= foarte frumoasă), *prost bâtă*, *beat criță*, *singur cuc*, *ud leoarcă*, *răcit cobză*, *adormit buștean*, *curat lună*, *gol pușcă*, *îndrăgostit lulea*.
5. **Din pronume relativ / interogativ:** *Ce* frumos cântă! (= cât de frumos).

#### IV. Prepoziționalizarea (trecerea la clasa prepoziției):
1. **Din adverbe prin articulare enclitică (cer cazul Genitiv):** *Înaintea* casei, *înapoia* gardului, *împrejurul* curții, *deasupra* mesei, *dedesubtul* cărții, *înăuntrul* clădirii.
   - Observație de topică: Un enunț se poate termina cu un adverb (*Merg înainte*), dar **nu se poate termina niciodată** cu o prepoziție (*Merg înaintea...* necesită obligatoriu un substantiv/pronume în Genitiv).
2. **Din substantive sau din adjective participiale:** *Grație* sprijinului, *mulțumită* efortului, *datorită* profesorului (cer cazul Dativ).

#### V. Conjuncționalizarea:
Adverbele relative (*unde*, *cum*, *când*, *cât*) devin conjuncții subordonatoare când își pierd rolul de circumstanțial:
- *cum* cauzal sau temporal: *Cum a întârziat, nu a mai intrat* (cum = deoarece, conjuncție cauzală); *Cum a sosit, a și plecat* (temporală).
- *unde* cauzal: *Unde nu învățase, a picat testul* (unde = deoarece).
- *când* condițional: *Când aș fi știut, veneam mai devreme* (când = dacă).
- *cât* concesiv: *Cât e muntele de înalt, tot se tocește* (cât = deși).

---

## `MOR-001` — Morfologie — numeralul

- **tip:** discipline
- **parent:** `GRA-ROOT`
- **related:** [[LEX-001]], [[MOR-002]], [[MOR-003]], [[MOR-004]], [[MOR-005]]
- **source:** `teorie-extrasa.txt:880–1079`

### Conținut extras și normalizat

- **Definiție:** Numeralul este partea de vorbire flexibilă care exprimă o cantitate numerică a obiectelor, ordinea numerică a acestora sau repartizarea lor.
- **Valori morfologice fundamentale:**
  1. **Valoare substantivală:** Stă singur în comunicare (înlocuind substantivul numărat sau exprimând numărul abstract). Își asumă funcțiile sintactice ale substantivului (subiect, complement, nume predicativ etc.).
  2. **Valoare adjectivală:** Însoțește un substantiv și se acordă cu acesta în gen și caz. Îndeplinește funcția sintactică de **atribut adjectival**.
  3. **Valoare adverbială:** Determină un verb, un adjectiv sau un adverb, arătând de câte ori sau în ce măsură se realizează o acțiune ori o caracteristică. Îndeplinește funcția de **circumstanțial de mod**.

---

### A. NUMERALUL CARDINAL

Exprimă un număr abstract sau un număr determinat de obiecte:
- **După structură:**
  - **Simple:** *unu*, *doi*, *trei*, *patru*, *cinci*, *șase*, *șapte*, *opt*, *nouă*, *zece*, *sută*, *mie*, *milion*, *miliard*.
  - **Compuse:**
    - De la 11 la 19 (numeral + *-spre-* + *-zece*): *unsprezece*, *doisprezece/douăsprezece*, *treisprezece*, *paisprezece*, *cincisprezece*, *șaisprezece*, *șaptesprezece*, *optsprezece*, *nouăsprezece*;
    - Zecile (numeral + *-zeci*): *douăzeci*, *treizeci*, *patruzeci*, *cincizeci*, *șaizeci*, *șaptezeci*, *optzeci*, *nouăzeci*;
    - Zecile combinate cu unități (legate prin conjuncția *și*): *douăzeci și unu*, *patruzeci și cinci*;
    - Sutele, miile, milioanele compuse: *o sută*, *două sute*, *o mie*, *trei mii*, *două milioane*.
- **Prepoziția *de* la numerale:**
  - De la 1 la 19, numeralul se leagă direct de substantiv (*doi elevi*, *paisprezece cărți*).
  - De la 20 în sus (cu excepția numerelor peste 100 ale căror ultime două cifre sunt 01–19), legătura cu substantivul se realizează obligatoriu prin prepoziția *de*: *douăzeci de elevi*, *o sută de cărți*, dar *o sută paisprezece elevi*.
- **Flexiunea cazuală la cardinal:**
  - Numeralul *unu/una* și *doi/două* au forme distincte de gen: *un băiat / o fată*, *doi băieți / două fete*, *doisprezece băieți / douăsprezece fete*.
  - La Genitiv-Dativ: *unui băiat / unei fete*, *ambilor / ambelor*, *la doi băieți* sau *a doi băieți* (marcare prepozițională analitică).

---

### B. NUMERALUL ORDINAL

Exprimă ordinea sau locul ocupat de un obiect prin numărare într-o serie:
- **Structura numeralului ordinal:**
  - Masculin: articol posesiv *al* + numeral cardinal + articol hotărât *-le-* + particula *-a*: *al doilea*, *al treilea*, *al zecelea*, *al o sutălea*, *al două sutelea*, *al miilea*, *al două miilea*, *al milionulea*, *al două milioanelea*.
  - Feminin: articol posesiv *a* + numeral cardinal + articol hotărât *-a*: *a doua*, *a treia*, *a zecea*, *a o suta*, *a două suta*, *a mia*, *a două mia*, *a milioana*.
- **Forme speciale pentru primul termen:**
  - *primul / prima*, *întâiul / întâia* (au flexiune completă de adjectiv).
- **Valori și funcții sintactice:**
  - Valoare adjectivală: *A promovat al doilea candidat.* (atribut adjectival);
  - Valoare substantivală: *Al doilea a răspuns corect.* (subiect); *I-am dat cartea celui de-al doilea.* (complement indirect).

Observație: Cuvintele care indică sfârșitul seriei numerice (*ultimul*, *ultima*, *cel din urmă*, *cea din urmă*) sunt **adjective** (sau locuțiuni adjectivale), nu numerale.

---

### C. NUMERALUL COLECTIV

Exprimă ideea de însoțire, asociere sau grup:
1. **Forme simple:** *amândoi*, *amândouă*, *ambii*, *ambele*.
   - **Regulă strictă de articulare a substantivului determinat:**
     - După *ambii* și *ambele*, substantivul **nu se mai articulează**: *ambii elevi*, *ambele profesoare*, *ambii copaci*.
     - După *amândoi* și *amândouă*, substantivul **se articulează obligatoriu**: *amândoi colegii*, *amândouă studentele*.
   - **Flexiunea la Genitiv-Dativ:** *ambilor*, *ambelor*, *amândurora*: *Părerea amândurora contează.*
2. **Forme compuse:** *tustrei*, *tuspatru*, *tuscinci*, *toți trei*, *toate patru*, *câteșitrei*.
3. **Funcții sintactice:**
   - Atribut adjectival (valoare adjectivală): *Ambii elevi au promovat examenul.*
   - Subiect (valoare substantivală): *Amândoi au sosit la timp.*
   - Complement direct: *I-am felicitat pe amândoi.*
   - Complement prepozițional: *Mă bazez pe amândoi.*
   - Complement indirect: *Le-am oferit amândurora premii.*
   - Atribut substantival prepozițional / genitival: *Cărțile a tustrei sunt noi.* / *Succesul amândurora ne bucură.*

---

### D. NUMERALUL MULTIPLICATIV

Arată în ce proporție numerică crește o cantitate sau o acțiune:
- **Forme derivate parasintetic (cu prefixul *în- / îm-* și sufixul *-it*):** *întreit*, *împătrit*, *încincit*, *înșesit*, *înzecit*, *însutit*, *înmiit*.
- **Forme neologice:** *dublu*, *triplu*, *cvadruplu*.
- **Valori morfologice:**
  - **Valoare adjectivală:** Când determină un substantiv (*efort dublu*, *câștig întreit*) → atribut adjectival.
  - **Valoare adverbială:** Când determină un verb (*a muncit dublu*, *a plătit înzecit*) → circumstanțial de mod.
  - **Valoare substantivală:** Când este articulat (*Dublul acestei sume reprezintă chiria*) → subiect / nume predicativ.

---

### E. NUMERALUL DISTRIBUTIV

Exprimă repartizarea obiectelor în grupuri egale, fiind format cu adverbul *câte*:
- **Forme:** *câte unu*, *câte una*, *câte doi*, *câte două*, *câte trei*, *câte zece*.
- **Valori și funcții sintactice:**
  - Valoare adjectivală: *Câte doi elevi intră în laborator.* (atribut adjectival).
  - Valoare substantivală: *Câte trei s-au apropiat de catedră.* (subiect); *I-am ascultat pe câte trei.* (complement direct).
  - Valoare adverbială: *Înaintau doi câte doi.* (circumstanțial de mod).

---

### F. NUMERALUL FRACȚIONAR

Denumește o parte, o fracțiune sau un procent dintr-un întreg:
- **Forme:** *o doime*, *o treime*, *o pătrime*, *o cincime*, *o zecime*, *o sutime*, *o miime*; *un sfert*, *o jumătate*, *trei optimi*, *cinci la sută (5%)*.
- **Valoare morfologică:** Are exclusiv comportament și flexiune de **substantiv**: primește determinanți, se declină cazual și se articulează (*O treime din elevi a lipsit*).

---

### G. NUMERALUL ADVERBIAL (DE REPETIȚIE)

Indică de câte ori se realizează o acțiune sau de câte ori o însușire este superioară alteia:
- **Forme:** *o dată*, *de două ori*, *de trei ori*, *de zece ori*, *de o sută de ori*, *de ambele dăți*, *încă o dată*.
- **Funcții sintactice:**
  - **Circumstanțial de mod:** Când determină un verb: *A repetat de două ori.* / *A citit o singură dată.*
  - **Atribut adverbial:** Când determină un substantiv de origine verbală: *Prășitul de două ori a adus o recoltă bogată.*
- **Numeralul ordinal adverbial:** Structuri precum *prima oară*, *a doua oară*, *în primul rând*, *în al doilea rând*.

---

### H. NUMERALUL APROXIMATIV

Exprimă o cantitate numerică aproximativă:
- **Structuri:** *vreo zece*, *la cincizeci de oameni*, *circa douăzeci*, *aproximativ treizeci*, *zece-cincisprezece*.
- **Atenție la pleonasme:** Este interzisă alăturarea a doi indici de aproximare: *în jur de vreo zece* (greșit, pleonasm); *circa aproximativ douăzeci* (greșit). Se spune corect: *în jur de zece* sau *vreo zece*.

---

### I. VALORILE MORFOLOGICE ALE LUI *UN* ȘI *O*

Cuvintele *un* și *o* sunt polivalente morfologic. Se disting prin context astfel:

#### 1. Numeral cardinal
- Când numără strict obiectele în contrast cu alte cifre (*O studentă și doi studenți erau în sală*);
- Când este precedat de adverbe restrictive sau de aproximație: *numai un*, *doar un*, *măcar un*, *cel puțin un*, *încă un*, *un singur*: *Am cumpărat doar un bilet.*
- În proverbe și expresii bazate pe numărare: *Cu o floare nu se face primăvară.*

#### 2. Articol nehotărât
- Când introduce un substantiv nou în discurs, fără a sublinia cantitatea numerică: *Pe alee mergea o studentă.* / *Am zărit un cățel.*

#### 3. Pronume personal (doar forma *o*)
- Forma clitică neaccentuată de feminin Acuzativ: *O ajut pe bunica.*
- Cu valoare neutră (fără funcție sintactică) în expresii și locuțiuni verbale: *a luat-o la sănătoasa*, *a dat-o în bară*, *a sfeclit-o*.

#### 4. Adjectiv pronominal nehotărât
- Când apare în corelație binară cu *altul / alta*: *O studentă citea, alta desena.* / *Într-un loc plouă, în altul e soare.*

#### 5. Verb auxiliar
- Pentru perfectul compus popular: *El o fost la târg.*
- Pentru viitorul popular: *O să merg mâine.*

#### 6. Interjecție (doar forma *O*)
- Fără funcție sintactică, exprimând o trăire sau o adresare directă: *O, ce priveliște încântătoare!*

---

## `MOR-002` — Morfologie — pronumele

- **tip:** discipline
- **parent:** `GRA-ROOT`
- **related:** [[MOR-001]], [[MOR-003]], [[MOR-004]], [[MOR-005]], [[MOR-006]], [[SIN-001]]
- **source:** `teorie-extrasa.txt:1080–1497`

### Conținut extras și normalizat

- **Definiție:** Pronumele este partea de vorbire flexibilă care ține locul unui substantiv într-o comunicare, evitând repetiția supărătoare.
- **Clasificarea pronumelor:**
  - **Pronume cu categoria persoanei:** personal, de politețe, reflexiv, de întărire, posesiv.
  - **Pronume fără categoria persoanei:** demonstrativ, interogativ, relativ, nehotărât, negativ.
- **Trecerea la adjectiv pronominal (prin conversiune):**
  - Când determină un substantiv și se acordă cu acesta în gen, număr și caz, majoritatea pronumelor devin **adjective pronominale** și îndeplinesc funcția sintactică de **atribut adjectival**.
  - **Nu devin niciodată adjective pronominale:** pronumele personal, pronumele reflexiv, pronumele de politețe, pronumele *cine*, *nimeni*, *nimic*, *cel ce*, *ceea ce*, *cineva*, *oricine*.

---

### A. PRONUMELE PERSONAL

Desemnează persoanele care participă direct sau indirect la actul comunicării:

#### 1. Formele flexionare ale pronumelui personal:
- **Cazul Nominativ:**
  - Persoana I: *eu* (sg.), *noi* (pl.);
  - Persoana a II-a: *tu* (sg.), *voi* (pl.);
  - Persoana a III-a: *el / ea* (sg.), *ei / ele* (pl.).
- **Cazul Acuzativ:**
  - Persoana I: forme accentuate *(pe) mine*, *(pe) noi*; forme neaccentuate (clitice): *mă, m-, -mă, -m* (sg.), *ne, ne-, -ne* (pl.);
  - Persoana a II-a: forme accentuate *(pe) tine*, *(pe) voi*; forme neaccentuate: *te, te-, -te* (sg.), *vă, v-, -vă, -v* (pl.);
  - Persoana a III-a: forme accentuate *(pe) el*, *(pe) ea*, *(pe) ei*, *(pe) ele*; forme neaccentuate: *îl, l-, -l* (masc. sg.), *o, -o* (fem. sg.), *îi, i-, -i* (masc. pl.), *le, le-, -le* (fem. pl.).
- **Cazul Dativ:**
  - Persoana I: forme accentuate *mie*, *nouă*; forme neaccentuate: *îmi, mi-, -mi* (sg.), *ne, ni, ne-, -ne* (pl.);
  - Persoana a II-a: forme accentuate *ție*, *vouă*; forme neaccentuate: *îți, ți-, -ți* (sg.), *vă, vi, v-, -vă* (pl.);
  - Persoana a III-a: forme accentuate *lui*, *ei*, *lor*; forme neaccentuate: *îi, i-, -i* (sg. masc./fem.), *le, li, le-, -le* (pl. masc./fem.).
- **Cazul Genitiv:** Are forme doar pentru persoana a III-a: *(al, a, ai, ale) lui*, *(al, a, ai, ale) ei*, *(al, a, ai, ale) lor*. Pentru persoanele I și II se utilizează adjectivele posesive.
- **Cazul Vocativ:** Are forme doar pentru persoana a II-a: *Tu!*, *Voi!*.

#### 2. Pronumele personal de persoana a III-a de tipul *dânsul*:
Formele *dânsul*, *dânsa*, *dânșii*, *dânsele* (G-D: *dânsului*, *dânsei*, *dânșilor*, *dânselor*) sunt considerate în gramatica academică **pronume personale**, nu de politețe.

#### 3. Funcții sintactice:
- **Nominativ:** Subiect (*El a sosit primul*); Nume predicativ (*Câștigătorii sunt ei*).
- **Acuzativ:**
  - Complement direct (*Îi cunosc pe ei*);
  - Complement prepozițional (*Mă bazez pe el*; *Mă gândesc la voi*);
  - Complement de agent (*Lucrarea a fost redactată de către el*);
  - Circumstanțial de loc (*Am mers la el*);
  - Circumstanțial de mod (*Cânți mai frumos decât el*);
  - Circumstanțial de timp (*Am plecat odată cu ei*);
  - Atribut pronominal prepozițional (*Cadoul de la tine mi-a plăcut*).
- **Dativ:**
  - Complement indirect (*Le dau lor cărțile*);
  - Dativ posesiv (echivalent cu un posesiv): *I-am cunoscut fratele*; *Rochia-ți e splendidă*;
  - Dativ etic (fără funcție sintactică, nuanță afectivă): *Mi ți-l prinde și mi ți-l ceartă*;
  - Circumstanțial de mod (*S-a comportat asemenea lui*);
  - Circumstanțial de cauză (*Datorită ție am reușit*).
- **Genitiv:**
  - Atribut pronominal genitival (*Părerea lui contează*);
  - Circumstanțial de cauză (*Din cauza lui am întârziat*);
  - Circumstanțial de loc (*S-a așezat în fața lui*).

---

### B. PRONUMELE PERSONAL DE POLITEȚE (REVERENȚIAL)

Exprimă respectul vorbitorului față de interlocutor sau față de o terță persoană:
- **Forme proprii:**
  - Persoana a II-a singular: *dumneata* (G-D: *dumitale*);
  - Persoana a II-a plural / adresare de politețe: *dumneavoastră* (invariabil cazual);
  - Persoana a III-a: *dumnealui*, *dumneaei*, *dumnealor* (invariabile cazual); *dumneasa* (G-D: *dumisale*) este învechit;
  - Scrise cu literă mică și cu cratimă: *domnia-ta*, *domnia-sa*, *domnia-voastră* (G-D: *domniei-tale*, *domniei-sale*, *domniei-voastre*).
- **Locuțiuni pronominale de politețe:** *Luminăția Sa*, *Măria Sa*, *Majestatea Sa*, *Excelența Sa*, *Sfinția Sa*. Scris *Domnia Sa*, titlul se referă la un domnitor sau la un boier.

---

### C. PRONUMELE ȘI ADJECTIVUL PRONOMINAL DE ÎNTĂRIRE

Subliniază identitatea persoanei la care se referă:
- **Forme flexionare:**
  - Masculin singular: *eu însumi*, *tu însuți*, *el însuși*;
  - Feminin singular: *eu însămi*, *tu însăți*, *ea însăși* (la G-D sg. feminin: *mie însemi*, *ție înseți*, *fetei înseși*);
  - Masculin plural: *noi înșine*, *voi înșivă*, *ei înșiși*;
  - Feminin plural: *noi însene*, *voi însevă*, *ele însele / înseși*.
- **Rol sintactic:** În limba contemporană se folosește aproape exclusiv ca **adjectiv pronominal de întărire** (atribut adjectival), acordându-se în gen, număr și caz cu substantivul sau pronumele determinat (*Profesorul însuși a explicat teorema*; *Fata însăși a recunoscut greșeala*).

---

### D. PRONUMELE ȘI ADJECTIVUL PRONOMINAL POSESIV

Înlocuiește numele posesorului și al obiectului posedat:
- **Forme după posesori și obiecte posedate:**
  - Un singur posesor, un singur obiect: *al meu / a mea*, *al tău / a ta*, *al său / a sa*.
  - Un singur posesor, mai multe obiecte: *ai mei / ale mele*, *ai tăi / ale tale*, *ai săi / ale sale*.
  - Mai mulți posesori, un singur obiect: *al nostru / a noastră*, *al vostru / a voastră*.
  - Mai mulți posesori, mai multe obiecte: *ai noștri / ale noastre*, *ai voștri / ale voastre*.
- **Atenție:** Pentru persoana a III-a cu mai mulți posesori nu există pronume posesiv propriu; se folosește pronumele personal în Genitiv: *al lor*, *a lor*, *ai lor*, *ale lor* (acesta rămâne pronume personal).
- **Conversiunea în adjectiv pronominal posesiv:**
  - Când stă după substantiv, își pierde articolul posesiv din față: *colegul meu*, *cartea mea*, *părinții noștri* (atribut adjectival).
  - Păstrează articolul în trei situații speciale: când este antepus (*al meu copil*), când substantivul are alt atribut (*acest coleg al meu*) sau când substantivul este articulat nehotărât (*un profesor al meu*).
- **Excepție cazuală:** După prepoziții care cer Genitivul (*în fața*, *în spatele*), adjectivul posesiv se acordă formal cu centrul grupului prepozițional la **Acuzativ**: *în fața mea* (*mea* este adjectiv posesiv la cazul Acuzativ, determinat de locuțiunea prepozițională).

---

### E. PRONUMELE ȘI ADJECTIVUL PRONOMINAL DEMONSTRATIV

Indică apropierea, depărtarea, identitatea sau diferențierea obiectului în spațiu, timp sau discurs:
1. **De apropiere:** *acesta*, *aceasta*, *aceștia*, *acestea* (G-D sg: *acestuia*, *acesteia*; G-D pl: *acestora*). Forme populare: *ăsta*, *asta*, *ăștia*, *astea*.
2. **De depărtare:** *acela*, *aceea*, *aceia*, *acelea* (G-D sg: *aceluia*, *aceleia*; G-D pl: *acelora*). Forme populare: *ăla*, *aia*, *ăia*, *alea*.
3. **De identitate:** *același*, *aceeași*, *aceiași*, *aceleași* (G-D sg: *aceluiași*, *aceleiași*; G-D pl: *acelorași*).
4. **De diferențiere:** *celălalt*, *cealaltă*, *ceilalți*, *celelalte* (G-D sg: *celuilalt*, *celeilalte*; G-D pl: *celorlalți*, *celorlalte*).
- **Valoare adjectivală:** Când determină un substantiv devine adjectiv pronominal demonstrativ (postpus: *băiatul acesta*; antepus: *acest băiat*).

---

### F. PRONUMELE ȘI ADJECTIVUL PRONOMINAL NEHOTĂRÂT

Înlocuiește un substantiv fără a da indicații precise asupra identității sau cantității acestuia:
- **Forme simple:** *unul*, *altul*, *tot*, *toată*, *toți*, *toate*, *mult*, *puțin*, *atât*.
- **Forme compuse:** *fiecare*, *oricine*, *orice*, *oricare*, *cineva*, *ceva*, *careva*, *altcineva*, *altceva*, *oarecine*.
- **Locuțiuni pronominale nehotărâte:** *cine știe cine*, *te miri ce*, *nu știu cine*, *nu știu ce*, *câte și mai câte*.
- **Valoare adjectivală:** Când determină un substantiv devine adjectiv pronominal nehotărât (*fiecare elev*, *orice idee*, *mulți spectatori*).
  - Atenție: Pronumele *cineva*, *altcineva*, *oricine* **nu devin niciodată adjective**.

---

### G. PRONUMELE ȘI ADJECTIVUL PRONOMINAL NEGATIV

Apare în enunțuri negative și neagă prezența sau existența obiectului:
- **Forme:**
  - Exclusiv pronume: *nimeni* (referitor la persoane), *nimic* (referitor la lucruri). Nu devin niciodată adjective.
  - Pronume și adjective pronominale: *niciunul*, *niciuna* (pronume) vs. *niciun*, *nicio* (adjective pronominale negative: *niciun elev*, *nicio problemă*).

---

### H. PRONUMELE ȘI ADJECTIVUL PRONOMINAL INTEROGATIV ȘI RELATIV

- **Interogativul:** Înlocuiește substantivul așteptat ca răspuns la o întrebare directă sau indirectă: *cine?*, *ce?*, *care?*, *cât?*, *câtă?*, *câți?*, *câte?*.
  - *Cine* nu devine adjectiv. *Care*, *ce*, *cât* devin adjective interogative când precedă un substantiv (*Care elev a răspuns?*).
- **Relativul:** Are aceleași forme ca cel interogativ (plus compusele *cel ce*, *ceea ce*). Are dublu rol: element de relație (conector subordonator) la nivel de frază și funcție sintactică în propoziția pe care o introduce:
  - *Știu / cine te-a căutat./* (*cine* = pronume relativ, funcție de subiect în subordonată).
  - *Iată cartea / pe care am citit-o./* (*pe care* = complement direct).
- **Acordul încrucișat al pronumelui relativ *care* la Genitiv:**
  În structura *copilul a cărui mamă a venit*, forma pronumelui se acordă în gen și număr cu posesorul precedent (*copilul* → *cărui*), iar articolul posesiv se acordă în gen și număr cu obiectul posedat următor (*mamă* → *a*).

---

### I. PRONUMELE REFLEXIV

Arată că acțiunea verbului se răsfrânge asupra subiectului care o săvârșește:
- **Particularități morfologice:**
  - Are forme proprii **doar pentru persoana a III-a**:
    - Acuzativ: forma accentuată *pe sine*; forme neaccentuate *se, s-, -se, -s-*.
    - Dativ: forma accentuată *sie / sieși*; forme neaccentuate *își, și-, -și*.
  - Pentru persoanele I și II împrumută formele neaccentuate ale pronumelui personal: *mă*, *te*, *ne*, *vă* (Acuzativ); *îmi*, *îți*, *ne*, *vă* (Dativ). Criteriul de recunoaștere: identitatea de persoană și număr cu verbul (*eu mă spăl* = reflexiv; *el mă vede* = personal).
- **Valori sintactice:**
  1. **Cu funcție sintactică (reflexiv obiectiv):**
     - Complement direct: *El se laudă pe sine.*
     - Complement indirect în Dativ: *Își acordă o șansă.* / *Își cumpără cărți.*
     - Dativ posesiv (atribut pronominal): *Și-a pierdut cheile.*
  2. **Fără funcție sintactică (reflexiv parte din verb):**
     - În verbe la diateza reflexivă dinamică, evenimențială, pasivă sau impersonală: *se gândește*, *se înseninează*, *se aude un zgomot*, *se știe că va ploua*.

---

## `MOR-003` — Morfologie — articolul

- **tip:** discipline
- **parent:** `GRA-ROOT`
- **related:** [[MOR-002]], [[MOR-004]], [[MOR-005]], [[LEX-002]]
- **source:** `teorie-extrasa.txt:1498–1585`

### Conținut extras și normalizat

- **Definiție:** Articolul este partea de vorbire flexibilă auxiliară (cuvânt-unealtă) lipsită de autonomie semantică și sintactică, care însoțește un substantiv sau o altă parte de vorbire substantivizată, arătând gradul de individualizare a obiectului denumit.
- **Trăsături distinctive:**
  - Nu îndeplinește singur nicio funcție sintactică; se analizează întotdeauna împreună cu partea de vorbire pe care o însoțește;
  - Nu formează locuțiuni;
  - Este principalul instrument morfologic de realizare a **substantivizării** prin conversiune în limba română.

---

### A. ARTICOLUL HOTĂRÂT

Arată că obiectul denumit este bine cunoscut vorbitorilor, fiind individualizat în mod precis:
- **Articolul hotărât enclitic (alipit la sfârșitul cuvântului):**
  - **Masculin singular:** *-ul* (*omul*, *băiatul*), *-le* (*fratele*, *câinele*);
  - **Masculin plural:** *-i* (*oamenii*, *băieții*, *frații*);
  - **Feminin singular:** *-a* (*casa*, *cartea*, *femeia*);
  - **Feminin plural:** *-le* (*casele*, *cărțile*, *femeile*);
  - **Neutru singular:** *-ul* (*scaunul*, *teatrul*), *-le* (*numele*);
  - **Neutru plural:** *-le* (*scaunele*, *teatrele*);
  - **Genitiv-Dativ singular:** *-lui* (masculin/neutru: *omului*, *scaunului*), *-i* (feminin: *casei*, *mamei*);
  - **Genitiv-Dativ plural:** *-lor* (toate genurile: *oamenilor*, *caselor*, *scaunelor*).
- **Articolul hotărât proclitic (*lui*):**
  - Stă înaintea numelor proprii masculine de persoană la Genitiv-Dativ: *cartea lui Mihai*, *i-am spus lui Andrei*.
  - Înaintea substantivelor feminine nume de persoană neadaptate sau terminate în consoană: *fusta lui Carmen*, *i-am dat lui Lili*.
  - Înaintea numelor lunilor anului: *zilele lui ianuarie*.
  - Înaintea unor substantive de rudenie/apelative cu structură specială: *părerea lui nenea*, *lui tanti*, *lui vodă*.

---

### B. ARTICOLUL NEHOTĂRÂT

Arată că obiectul denumit este prezentat în mod general, fără a fi individualizat precis în raport cu altele din aceeași categorie:
- **Este întotdeauna proclitic (stă în fața substantivului):**
  - **Masculin / Neutru singular:** *un* (N-Ac: *un copil*, *un scaun*), *unui* (G-D: *unui copil*, *unui scaun*);
  - **Feminin singular:** *o* (N-Ac: *o fată*, *o carte*), *unei* (G-D: *unei fete*, *unei cărți*);
  - **Plural (toate genurile):** *niște* (N-Ac: *niște copii*, *niște fete*, *niște scaune*), *unor* (G-D: *unor copii*, *unor fete*, *unor scaune*).
- **Atenție la valorile lui *niște*:**
  - În fața unui substantiv numărabil la plural este **articol nehotărât** (*niște elevi*, *niște cărți*);
  - În fața unui substantiv defectiv de plural (nume de materie/alimente) are valoare de **adjectiv pronominal nehotărât** cu sensul de „puțin/o cantitate de”: *niște brânză*, *niște lapte*, *niște aur*.

---

### C. ARTICOLUL POSESIV (GENITIVAL)

Leagă un substantiv în cazul Genitiv sau un adjectiv posesiv de substantivul regent (obiectul posedat):
- **Forme:**
  - Masculin și neutru singular: *al* (*un coleg al elevului*, *un caiet al elevului*);
  - Feminin singular: *a* (*o carte a elevului*);
  - Masculin plural: *ai* (*niște colegi ai elevului*);
  - Feminin și Neutru plural: *ale* (*niște cărți ale elevului*, *stilouri ale băiatului*);
  - Genitiv-Dativ plural (rar/învechit): *alor* (*alor mei*).
- **Regulă de aur privind acordul:**
  Articolul posesiv **se acordă obligatoriu în gen și număr cu obiectul posedat** (substantivul regent din față), nu cu posesorul:
  - *o carte* (fem. sg.) → *a elevilor* (posesor pl.);
  - *niște pantofi* (masc. pl.) → *ai fetei* (posesor fem. sg.).
- **Apariția articolului posesiv este obligatorie:**
  1. Când între substantivul regent și genitiv se interpune un adjectiv sau alt determinant (*cartea cea nouă a colegului*);
  2. Când regentul este nearticulat sau articulat nehotărât (*carte a elevului*, *o carte a elevului*);
  3. În componența numeralului ordinal (*al doilea*, *a treia*).

---

### D. ARTICOLUL DEMONSTRATIV (ADJECTIVAL)

Face legătura dintre un substantiv regent și un adjectiv determinant sau ajută la substantivizarea acestuia:
- **Forme:**
  - Masculin și neutru singular: *cel* (N-Ac), *celui* (G-D) (*băiatul cel cuminte*, *băiatului celui cuminte*);
  - Feminin singular: *cea* (N-Ac), *celei* (G-D) (*fata cea silitoare*, *fetei celei silitoare*);
  - Masculin plural: *cei* (N-Ac), *celor* (G-D) (*băieții cei harnici*, *băieților celor harnici*);
  - Feminin și Neutru plural: *cele* (N-Ac), *celor* (G-D) (*fetele cele frumoase*, *locurile cele bune*).
- **Contexte de utilizare:**
  1. Leagă un adjectiv sau o locuțiune adjectivală de substantivul determinat: *zâna cea isteață*, *omul cel cu dare de mână*.
  2. Intră în structura gradului superlativ relativ: *cel mai bun*, *cea mai pricepută*, *cei mai puțini*.
  3. Intră în componența unor nume proprii istorice: *Ștefan cel Mare*, *Mircea cel Bătrân*.
  4. Ajută la substantivizarea adjectivelor sau numeralelor: *Cei buni vor învinge.*; *Cea de-a doua a renunțat.*
- **Diferențierea față de pronumele demonstrativ:**
  În *omul cel cu dare de mână*, *cel* leagă substantivul de o locuțiune adjectivală, deci este articol. Când *cel*, *cea*, *cei*, *cele* țin locul unui substantiv (= *acela*, *aceea*, *aceia*, *acelea*) și sunt urmate de o prepoziție sau de pronumele relativ *care*, ele sunt **pronume demonstrative** (formă scurtă):
  - *Cea / care vine / este colega mea./* (*cea* = pronume demonstrativ, subiect);
  - *Cel de acolo este fratele meu.* (*cel* = pronume demonstrativ).

---

## `MOR-004` — Morfologie — adjectivul

- **tip:** discipline
- **parent:** `GRA-ROOT`
- **related:** [[MOR-001]], [[MOR-002]], [[MOR-003]], [[MOR-005]]
- **source:** `teorie-extrasa.txt:1586–1742`

### Conținut extras și normalizat

- **Definiție:** Adjectivul este partea de vorbire flexibilă care exprimă o însușire a unui obiect (ființă, lucru, fenomen) și se acordă în gen, număr și caz cu substantivul sau substitutul acestuia pe care îl determină.

---

### FUNCȚIILE SINTACTICE ALE ADJECTIVULUI

1. **Atribut adjectival:** *Carte frumoasă, cinste cui te-a scris.* (în acord în gen, număr și caz cu substantivul regent).
2. **Nume predicativ:** *Cartea este frumoasă.* (cazul Nominativ, formează predicatul nominal împreună cu verbul copulativ).
3. **Circumstanțial de timp:** *O cunosc de mică.* (= de când era mică)
4. **Circumstanțial de cauză:** *De bună ce era, toți o iubeau.*
5. **Circumstanțial de mod:** *El era mai mult mort decât viu.*
6. **Complement prepozițional:** *Din bun s-a făcut rău.* (Acuzativ cu prepoziție).

---

### CLASIFICAREA ADJECTIVELOR

#### I. După structură:
1. **Simple:** *bun*, *urât*, *mic*, *cald*, *harnic*.
2. **Compuse:**
   - Sudate într-un singur cuvânt: *rozalb*, *neoliberal*, *binecuvântat*, *sociocultural*, *băimărean*, *clarvăzător*, *atotputernic*, *cuminte*.
   - Scrise cu cratimă: *nou-născut*, *propriu-zis*, *româno-american*, *chimico-farmaceutic*, *greco-catolic*, *dulce-acrișor*.
3. **Locuțiuni adjectivale:** grupuri unitare de cuvinte cu valoare de adjectiv:
   - *cu dare de mână* (= generos, bogat)
   - *cu stare* (= înstărit)
   - *cu scaun la cap* (= chibzuit, înțelept)
   - *cu stea în frunte* (= remarcabil, ales)
   - *de seamă* / *de vază* / *de frunte* (= ilustru, important)
   - *de încredere* (= loial, fidel)
   - *de treabă* (= cumsecade)
   - *de geniu* (= genial)
   - *de milioane* / *de zile mari* (= extraordinar)
   - *de invidiat* (= excelent)
   - *de față* (= prezent)
   - *tobă de carte* (= învățat, erudit)
   - *într-o ureche* (= trăsnit, excentric)
   - *din topor* (= bădăran, grosolan)
   - *pestriț la mațe* (= perfid, răutăcios)
   - *numai piele și os* (= foarte slab)
   - *tot unu și unu* (= de elită)
   - *în floarea vârstei* (= tânăr)

---

#### II. După flexiune (terminații și forme flexionare):

Observație: Metodă practică de determinare a formelor și terminațiilor:
1. Alăturați adjectivul la singular pe lângă substantivele *băiat* (masculin) și *fată* (feminin) pentru a afla **numărul de terminații la nominativ singular** (1 sau 2).
2. Puneți adjectivul la plural (*băieți*, *fete*) și numărați câte forme distincte de pronunție/scriere există în total pentru toate cele 4 combinații (masc. sg., fem. sg., masc. pl., fem. pl.) pentru a afla **numărul de forme flexionare**.

##### 1. Adjective variabile:
- **Cu 2 terminații la singular:**
  - **Cu 4 forme flexionare:** *frumos, frumoasă, frumoși, frumoase*; *bun, bună, buni, bune*; *curat, curată, curați, curate*.
  - **Cu 3 forme flexionare:** *mic, mică, mici* (masc./fem. pl. identice); *adânc, adâncă, adânci*; *lung, lungă, lungi*; *larg, largă, largi*; *drag, dragă, dragi*; *auriu, aurie, aurii*; *românesc, românească, românești*.
  - **Cu 2 forme flexionare:** *vechi, veche*; *dibaci, dibace*.
- **Cu 1 terminație la singular (adjective terminate la sg. în *-e*):**
  - **Cu 2 forme flexionare (sg. vs. pl.):** *mare / mari*, *moale / moi*, *fierbinte / fierbinți*, *subțire / subțiri*, *limpede / limpezi*, *tulbure / tulburi*, *tare / tari*, *iute / iuți*, *dulce / dulci*.

##### 2. Adjective invariabile:
Adjective care au o singură formă pentru toate genurile, numerele și cazurile:
- **Neologisme pentru denumirea culorilor:** *bej*, *mov*, *crem*, *havan*, *bleu*, *corai*, *gri*, *acaju* (= mahon), *lila*, *maro*, *kaki*, *roz*, *oliv*, *ecru*, *oranj*, *indigo*, *bleumarin*.
- **Neologisme terminate în *-ce*:** *atroce*, *feroce*, *locvace*, *perspicace*, *eficace*, *sagace*, *vivace*, *motrice*, *propice*.
- **Cuvinte vechi, populare sau împrumuturi:** *ferice*, *coșcogea*, *dihai*, *ditamai*, *sadea*, *leoarcă*, *doldora*, *chic*, *gata*.

---

#### III. După sens și proveniență:
1. **Calificative (propriu-zise):** denumesc trăsături directe (*frumos*, *mic*, *cald*, *inteligent*).
2. **Determinative (provenite prin conversiune din alte părți de vorbire):**
   - **Adjective pronominale:** provenite din pronume prin acord cu substantivul (posesive, demonstrative, de întărire, relative, interogative, nehotărâte, negative);
   - **Adjective participiale:** provenite din verbe la participiu acordate (*pomi înfloriți*, *cămăși spălate*);
   - **Adjective gerunziale (gerunzii acordate):** *cafea aburindă*, *mâini tremurânde*, *răni sângerânde*;
   - **Adjective provenite din adverbe (invariabile):** *așa*, *bine*, *aievea*, *gata*, *asemenea*, *anume*, *altfel* (ex: *om bine*, *haine gata*, *asemenea oameni*);
   - **Adjective provenite din interjecții:** *halal fete*;
   - **Numerale cu valoare adjectivală** (numite și adjective provenite din numerale): cardinale (1–19), ordinale, multiplicative, distributive când însoțesc un substantiv.

---

### GRADELE DE COMPARAȚIE ALE ADJECTIVULUI

1. **Gradul pozitiv:** *bun*, *frumos*.
2. **Gradul comparativ:**
   - **De superioritate:** *mai bun (decât / ca)*
   - **De egalitate:** *la fel de bun*, *tot așa de bun*, *tot atât de bun*, *deopotrivă de bun (ca / precum)*
   - **De inferioritate:** *mai puțin bun (decât / ca)*
3. **Gradul superlativ:**
   - **Relativ:**
     - De superioritate: *cel mai bun*
     - De inferioritate: *cel mai puțin bun*
   - **Absolut:**
     - Mijloc standard: *foarte bun*, *tare bun*, *prea bun*.

#### Mijloace expresive de formare a superlativului absolut:
1. **Repetarea adjectivului:** *frumoasă, frumoasă*;
2. **Repetarea adjectivului cu prepoziția *de* sau la Genitiv plural:** *frumoasa frumoaselor*, *urâta urâtelor*, *prostul proștilor*;
3. **Prelungirea expresivă a unor sunete:** *un borș acruuuu!*;
4. **Substantive folosite cu valoare adverbială intensivă:** *deștept foc*, *prost bâtă*, *slabă scândură*, *beat turtă*, *înghețat bocnă*, *scump foc*, *singur cuc*;
5. **Adverbe și locuțiuni adverbiale legate prin prepoziția *de*:** *grozav de...*, *fantastic de...*, *nespus de...*, *teribil de...*, *extraordinar de...*, *din cale-afară de...*;
6. **Prefixe și prefixoide:** *stră-* (*străvechi*), *supra-* (*supraaglomerat*), *ultra-* (*ultraelegant*), *extra-* (*extrafin*), *arhi-* (*arhiplin*), *hiper-* (*hipercorect*), *prea-* (*preacurat*), *răs-* (*răscopt*);
7. **Sintagme și locuțiuni:** *cu totul și cu totul*, *cât se poate de*.

---

### ADJECTIVE FĂRĂ GRAD DE COMPARAȚIE

Nu pot avea grade de comparație următoarele categorii de adjective:
1. **Adjective care exprimă însușiri absolute prin sensul lor:** *complet*, *mort*, *viu*, *orb*, *mut*, *surd*, *unic*, *etern*, *desăvârșit*, *infinit*, *imens*, *uriaș*, *general*, *esențial*, *perfect*.
2. **Adjective împrumutate din limba latină care reprezintă deja forme de comparativ sau superlativ:**
   - Comparative latinești: *anterior*, *posterior*, *exterior*, *interior*, *superior*, *inferior*, *major*, *minor*.
   - Superlative latinești: *optim*, *maxim*, *minim*, *suprem*, *extrem*.
3. **Adjective din terminologia tehnico-științifică și adjective de relație:** *pătrat*, *triunghiular*, *dreptunghiular*, *aurifer*, *acvatic*, *terestru*, *săptămânal*, *solar*, *gazos*, *lemnos*, *electric*, *acustic*.

---

### CONVERSIUNEA ADJECTIVULUI

1. **Adjectiv → Substantiv:** prin articulare cu articol hotărât sau nehotărât:
   - *Leneșul mult păgubește.*
   - *Un înțelept tace.*
   - *Frumosul din artă ne impresionează.*
2. **Adjectiv → Adverb:** când determină un verb și devine invariabil:
   - *Scrie frumos.* (cum scrie? *frumos* = adverb de mod, circumstanțial de mod).
   - *Cântă clar.*
---

## `MOR-005` — Morfologie — substantivul

- **tip:** discipline
- **parent:** `GRA-ROOT`
- **related:** [[MOR-001]], [[MOR-002]], [[MOR-003]], [[MOR-004]], [[SIN-001]]
- **source:** `teorie-extrasa.txt:1743–1965`

### Conținut extras și normalizat

- **Definiție:** Partea de vorbire flexibilă care denumește obiecte în sens foarte larg: ființe (*om*, *câine*), lucruri (*masă*, *carte*), fenomene ale naturii (*ploaie*, *vânt*), acțiuni (*citire*, *mers*), stări (*somn*, *liniște*), calități și noțiuni abstracte (*frumusețe*, *curaj*, *libertate*).

---

### CLASIFICAREA SUBSTANTIVELOR

#### 1. După alcătuire:
- **Simple:** formate dintr-un singur cuvânt de bază (*copil*, *sat*, *floare*).
- **Compuse:**
  - Sudate într-un singur cuvânt: *untdelemn*, *bunăvoință*, *botgros*, *scurtcircuit*.
  - Cu cratimă: *câine-lup*, *floarea-soarelui*, *locotenent-colonel*, *roșu-închis*.
  - Prin alăturare fără cratimă: *Marea Neagră*, *Turnu Măgurele*, *Baia Mare*.
  - Abrevieri: *CFR*, *ONU*, *TAROM*.

#### 2. După conținut și referință:
- **Comune:** denumesc obiecte de același fel dintr-o clasă (*oraș*, *râu*, *elev*).
- **Proprii:** individualizează un obiect, o persoană sau o localitate (*București*, *Dunărea*, *Mihai*).
  - Unele substantive comune provin din substantive proprii: *volt*, *watt*, *zeplin*, *joben*, *recamier*, *newton*; ex: *Am cumpărat un Eminescu.* / *Am admirat un Grigorescu.*
- **Concrete:** denumesc obiecte perceptibile prin simțuri (*copac*, *apă*, *voce*).
- **Abstracte:** denumesc noțiuni, sentimente, idei (*iubire*, *gând*, *dreptate*).
- **Colective:** au formă de singular și înțeles de plural (*echipă*, *turmă*, *stol*, *roi*, *popor*, *tineret*, *frunziș*, *armată*).

---

### GENUL SUBSTANTIVULUI

1. **Sunt de genul MASCULIN:**
   - Numele bărbaților și al ființelor de sex bărbătesc (*băiat*, *tată*, *leu*);
   - Copacii și pomii fructiferi: *stejar*, *brad*, *măr*, *cireș*, *nuc*, *salcâm*, *fag*;
   - Numele lunilor anului: *ianuarie*, *februarie*, *martie*, *aprilie*, etc.;
   - Notele muzicale: *do*, *re*, *mi*, *fa*, *sol*, *la*, *si*;
   - Literele alfabetului: *a*, *be*, *ce*, etc.;
   - Numele munților: *Carpați*, *Alpi*, *Ceahlău*, *Bucegi*;
   - Monedele: *leu*, *dolar*, *euro*, *franc*, *ban*.

2. **Sunt de genul FEMININ:**
   - Zilele săptămânii (*lunea*, *o miercuri*, *duminica*);
   - Anotimpurile (*o primăvară*, *vara*, *toamna*, *iarna*);
   - Părțile zilei (*dimineața*, *ziua*, *seara*, *noaptea*, *după-amiaza*);
   - Numele de orașe, țări, insule terminate în *-a* (*Roma*, *Viena*, *Londra*, *Franța*, *Creta*; excepție: *Târgoviște* este tot feminin);
   - Senzații și stări sufletești (*teamă*, *frică*, *sete*, *bucurie*, *tristețe*);
   - Nume de funcții / grade militare terminate în *-ă*: *santinelă*, *ordonanță*, *călăuză*.

3. **Sunt de genul NEUTRU:**
   - Nume de orașe, țări, continente care nu se termină în *-a* (*București*, *Paris*, *Berlin*);
   - Numele sporturilor: *fotbal*, *tenis*, *baschet*, *rugby* (excepție: *oina* — feminin);
   - Numele punctelor cardinale: *nord*, *sud*, *est*, *vest*;
   - Orânduiri sociale: *sclavagism*, *feudalism*, *capitalism*;
   - Curente literare și culturale: *romantism*, *clasicism*, *realism*;
   - Simțurile omului: *văzul*, *auzul*, *mirosul*, *gustul*, *pipăitul*;
   - Nume de materii defective de plural: *sânge*, *lapte*, *aur*, *argint*;
   - Numele unor vânturi: *crivăț*, *viscol*, *austru*;
   - Însușiri abstracte defective de plural: *patriotism*, *curaj*, *eroism*;
   - Substantive ce denumesc ființe cu acord neutru: *animal*, *dobitoc*, *mamifer*, *macrou*, *popor*, *norod*, *personaj*.

---

### SUBSTANTIVE MOBILE ȘI EPICENE

#### 1. Substantive mobile:
Formează genul opus prin derivare cu sufixe moționale:
- **Feminine formate de la masculin:**
  - *profesor* → *profesoară*
  - *lup* → *lupoaică*
  - *coleg* → *colegă*
  - *preot* → *preoteasă*
  - *pictor* → *pictoriță*
  - *croitor* → *croitoreasă*
- **Masculine formate de la feminin:**
  - *rață* → *rățoi*
  - *vulpe* → *vulpoi*
  - *vrabie* → *vrăbioi*
  - *curcă* → *curcan*
  - *gâscă* → *gâscan*
  - *broască* → *broscoi*
  - *cioară* → *cioroi*

#### 2. Substantive epicene:
Au o singură formă lexicală și un gen gramatical unic pentru a desemna ambele sexe (diferențierea se face prin determinanții *mascul / femelă*, *bărbat / femeie* sau din context):
- **Animale:** *crocodil*, *elefant*, *rinocer*, *struț*, *viezure*, *păianjen* (masculine); *ciocârlie*, *libelulă*, *știucă*, *furnică*, *albină*, *nevăstuică*, *gazelă*, *panteră* (feminine).
- **Persoane:** *sugar*, *făt*, *părinte*, *rector*, *soldat* (masculine); *victimă*, *călăuză*, *somitate*, *odaliscă*, *rudă*, *persoană* (feminine).

---

### FORMELE DE NUMĂR ALE SUBSTANTIVULUI

#### 1. Substantive cu aceeași formă la singular și plural:
- **Masculine terminate în *-i*:** *un pui / doi pui*, *un unchi / doi unchi*, *un tei / doi tei*, *un arici / doi arici*, *un ardei / doi ardei*, *un baci / doi baci*, *un broscoi / doi broscoi*;
- **Feminine terminate în *-toare*:** *o muncitoare / două muncitoare*, *o lucrătoare / două lucrătoare*, *o învățătoare / două învățătoare*;
- **Neutre terminate în *-e*:** *un nume / două nume*, *un prenume / două prenume*, *un codice / două codice*.

#### 2. Substantive defective de singular (*Pluralia tantum*):
Au formă numai de plural:
- *blugi*, *câlți*, *lapți*, *moaște*, *tăieței*, *spaghete*, *ravioli*, *paste*, *crudități*, *citrice*, *cosmetice*, *rechizite*, *confetti*, *funeralii*, *condoleanțe*, *represalii*, *contrainformații*, *speze*, *tratative*, *devize* (mijloace de plată în valută), *urale*, *grâne*.

#### 3. Substantive defective de plural (*Singularia tantum*):
Au formă numai de singular:
- Noțiuni abstracte și calități: *curaj*, *astm*, *confort*, *haos*, *plictis*, *accept*, *cinste*, *răbdare*, *foame*, *sete*;
- Materii și alimente: *miere*, *griș*, *fasole*, *mazăre*, *aur*, *argint*, *cupru*, *oxigen*;
- Nume proprii de localități și ape: *Buzău*, *Brașov*, *Dunăre*, *Olt*.

#### 4. Substantive feminine neologice terminate în *-ee*:
- **Cu aceeași formă la singular și plural:**
  - *o azalee / două azalee*, *o camee / două camee*, *o cornee / două cornee*, *o orhidee / două orhidee*, *o pigmee / două pigmee*, *o seboree / două seboree*, *o maree / două maree*, *o tranșee / două tranșee*, *o onomatopee / două onomatopee*, *o galinacee / două galinacee*, *o liliacee / două liliacee*, *o graminee / două graminee*.
- **Cu pluralul în *-ei*:**
  - *o alee / două alei*
  - *o idee / două idei*
  - *o epopee / două epopei*
  - *o melopee / două melopei*
  - *o trahee / două trahei*
  - *o diaree / două diarei*
  - *o moschee / două moschei*

#### 5. Substantive cu forme duble:
- **Duble de singular (variante libere):**
  - *corigent / corijent*, *cearceaf / cearșaf*, *vodcă / votcă*, *zi / ziuă*, *urcior / ulcior*, *tumoră / tumoare*, *piuneză / pioneză*, *Isus / Iisus*.
- **Duble de plural cu sensuri diferite:**
  - *corn:* *corni* (arbori) / *coarne* (la animale) / *cornuri* (panificație);
  - *coardă:* *coarde* (*coardele vocale*, *cvartet de coarde*) / *corzi* (*corzi de vioară*, *a băga în corzi*);
  - *arc:* *arcuri* (resorturi; arme de tras cu săgeți) / *arce* (porțiuni de curbă, în geometrie);
  - *ochi:* *ochi* (organul vederii) / *ochiuri* (la plasă, pe lac, ouă prăjite);
  - *element:* *elemente* (componente, chimice) / *elemenți* (la calorifer);
  - *bandă:* *benzi* (fâșii de drum, magnetice) / *bande* (grupuri de răufăcători).
- **Duble de plural ca variante libere (ambele admise):**
  - *copertă:* *coperți / coperte*
  - *râpă:* *râpi / râpe*
  - *nivel* (înălțime, stadiu, treaptă): *niveluri / nivele* (instrumentul se numește *nivelă*, pl. *nivele*)

---

### FUNCȚIILE SINTACTICE ALE SUBSTANTIVULUI PE CAZURI

#### 1. Cazul NOMINATIV:
- **Subiect:** *Bunicul curăță copacii.*
- **Nume predicativ:** *Andrei este colegul meu.*
- **Atribut apozițional:** *Colegul meu, Andrei, învață bine.*

#### 2. Cazul ACUZATIV:
- **Complement direct:** *O ajut pe mama.*
- **Complement prepozițional:** *Mă gândesc la examen.*
- **Complement de agent:** *Mașina este reparată de către mecanic.*
- **Circumstanțial de loc:** *Merg la școală.*
- **Circumstanțial de timp:** *Merg la școală odată cu Maria.*
- **Circumstanțial de mod:** *Scrie mai repede decât colegul.*
- **Circumstanțial de cauză:** *N-am intrat în clasă de rușine.*
- **Circumstanțial de scop:** *Mama face economii pentru casă.*
- **Nume predicativ:** *Pădurea este de fagi.*
- **Atribut substantival prepozițional:** *Pădurea de fagi e tânără.*

#### 3. Cazul GENITIV:
- **Atribut substantival genitival:** *Proprietarii casei au plecat.*
- **Atribut substantival prepozițional:** *Pomul din fața casei a rodit.*
- **Nume predicativ:** *Mama este contra fumatului.*
- **Circumstanțial de loc:** *Mașina s-a oprit în fața casei.*
- **Circumstanțial de timp:** *Am sosit acasă înaintea mamei.*
- **Circumstanțial de cauză:** *Din cauza poleiului am alunecat.*
- **Circumstanțial de scop:** *Muncește în scopul promovării.*
- **Circumstanțial condițional:** *În locul tatălui, eu nu dădeam voie.*
- **Complement prepozițional:** *Câinele s-a năpustit asupra hoțului.*

#### 4. Cazul DATIV:
- **Complement indirect:** *Îi ofer flori mamei.*
- **Circumstanțial de loc (dativul locativ arhaic/popular):** *Stai locului!* / *Așterne-te drumului!*
- **Circumstanțial de mod / concesiv:** *Contrar obiceiului, s-a culcat la amiază.*
- **Atribut substantival prepozițional:** *Reușita grație mamei mă bucură.*
- **Atribut în dativ (dativ adnominal / arhaic, fără prep.):** *Maria este nepoată mătușii mele.* / *Acordarea de premii elevilor.*

#### 5. Cazul VOCATIV:
- În mod tradițional, **nu are funcție sintactică de sine stătătoare** (constituie o adresare / strigare directă);
- **Construcții speciale:**
  - *Bădie Ioane!* (*Bădie* = vocativ fără funcție; *Ioane* = atribut apozițional în vocativ);
  - *Dragă mamă!* (*mamă* = vocativ fără funcție; *dragă* = atribut adjectival în vocativ).

Observație: Subiect în cazurile oblice în cadrul frazei:
Subiectul poate apărea în formă de acuzativ, genitiv sau dativ doar dacă este exprimat prin pronume relative care introduc propoziții subordonate:
- *Îl premiez / pe cine ia premiul I./* (pronume relativ în Acuzativ, subiect în propoziția subordonată)
- *Restituie cartea / cui ți-a împrumutat-o./* (pronume relativ în Dativ, subiect în propoziția subordonată)
- *Hai fiecare pe la casa / cui ne are./* (pronume relativ în Genitiv)

---

### LOCUȚIUNI SUBSTANTIVALE

Grupuri unitare de cuvinte care se comportă ca un singur substantiv:
- *băgare de seamă* (= atenție)
- *punct de vedere* (= opinie)
- *aruncătură de ochi* (= privire scurtă)
- *ținere de minte* (= memorie)
- *nod în papură* (= cusur)
- *foc de paie* (= entuziasm trecător)
- *dare de mână* (= generozitate, belșug)
- *stat de vorbă* (= conversație)
- *tragere de inimă* (= însuflețire, elan)
- *aducere aminte* (= amintire)
- *părere de rău* (= regret) / *părere de bine* (= bucurie)

---

### CONVERSIUNEA SUBSTANTIVULUI

1. **Substantiv temporal → Adverb de timp:**
   Numele de anotimpuri, zile ale săptămânii și părți ale zilei sunt:
   - **Substantive** dacă au funcție de subiect (*Toamna este bogată*), au lângă ele un atribut (*Vara trecută a fost caldă*) sau sunt precedate de o prepoziție (*Pe timpul toamnei*).
   - **Adverbe de timp** dacă determină un verb fără prepoziție și fără atribut: *Toamna se numără bobocii.* (Când se numără? *toamna* = adverb de timp, circumstanțial de timp).

2. **Substantiv → Adverb de mod:**
   - *Doarme buștean.*
   - *Îndrăgostit lulea.*
   - *Sărac ocnă.*
   - *Aleargă glonț.*

3. **Substantivul ca subiect în expresii verbale impersonale:**
   În structurile:
   - *e voie*, *e nevoie*, *e cazul*, *e vorba*, *e timpul*:
     - verbul *a fi* (*e*) = predicat verbal (verb impersonal);
     - substantivul (*voie*, *nevoie*, *cazul*, *vorba*, *timpul*) = subiect.
   - Când urmează o propoziție (*E timpul / să plecăm./*), analiza școlară obișnuită ia expresia întreagă ca regent impersonal al subiectivei.

4. **Distincția Acuzativ de scop vs. loc în structurile cu verb de mișcare:**
   - Circumstanțiale de scop: *Ei au plecat la scăldat / la arat / la vânat / la banchet.* (cu ce scop au plecat?)
   - Circumstanțiale de loc: *Ei vin de la arat / de la semănat / de la nuntă.* (de unde vin?)
---

## `MOR-006` — Morfologie — verbul

- **tip:** discipline
- **parent:** `GRA-ROOT`
- **related:** [[MOR-002]], [[MOR-004]], [[MOR-007]], [[MOR-008]], [[SIN-001]]
- **source:** `teorie-extrasa.txt:1966–2251`

### Conținut extras și normalizat

- **Definiție:** Verbul este partea de vorbire flexibilă care exprimă o acțiune (*a citi*, *a lucra*), o stare (*a sta*, *a dormi*) sau existența (*a fi*, *a exista*).

#### Categoriile gramaticale ale verbului:
1. **Conjugarea**
2. **Diateza**
3. **Modul**
4. **Timpul**
5. **Persoana și numărul**

---

### A. CONJUGAREA VERBELOR

După sufixul infinitivului (terminația de la modul infinitiv), verbele din limba română se împart în patru conjugări:
- **Conjugarea I:** se termină în *-a* (*a lucra*, *a căuta*, *a mânca*, *a cânta*).
- **Conjugarea a II-a:** se termină în *-ea* cu diftong (*a încăpea*, *a tăcea*, *a zăcea*, *a bea*, *a vedea*, *a cădea*).
- **Conjugarea a III-a:** se termină în *-e* scurt neaccentuat (*a zice*, *a spune*, *a cere*, *a merge*, *a face*, *a duce*).
- **Conjugarea a IV-a:** se termină în *-i* sau *-î* (*a citi*, *a iubi*, *a fi*, *a hotărî*, *a coborî*, *a urî*).

---

### B. DIATEZA VERBULUI

Diateza exprimă raportul dintre subiectul gramatical, verbul care exprimă acțiunea și autorul real al acțiunii (subiectul logic / agentul).

#### 1. Diateza activă:
Subiectul gramatical este chiar autorul care realizează acțiunea:
- *Soarele răsare.*
- *Studenții învață pentru examen.*

#### 2. Diateza pasivă:
Subiectul gramatical suportă acțiunea realizată de o altă persoană/entitate (complementul de agent / subiectul logic):
- *Mașina este reparată de către mecanic.* (*mașina* = subiect gramatical; *de către mecanic* = complement de agent).
- Se formează din verbul auxiliar *a fi* (la modul și timpul cerut) + participiul acordat al verbului de conjugat (*reparată*, *reparați*).

Observație: Verbul *a fi* din componența pasivului este verb auxiliar, nu copulativ.
- Doar verbele tranzitive pot forma diateza pasivă. Odată trecute la pasiv, devin intranzitive.

#### 3. Diateza reflexivă:
Subiectul gramatical realizează acțiunea și tot el o suportă (sau participă intens la ea). Verbul este însoțit obligatoriu de un pronume reflexiv (în cazurile Acuzativ sau Dativ) care nu are funcție sintactică de sine stătătoare, ci constituie doar marca diatezei reflexive:
- *Eu mă culc.*
- *Tu te gândești.*
- *El își imaginează o lume mai bună.*

Observație: Când se poate adăuga *pe sine* sau *sieși* ori când pronumele arată posesorul, pronumele reflexiv are funcție sintactică proprie, iar construcția nu mai ține de diateza reflexivă: *Copilul se spală.* (CD), *Își acordă o șansă.* (CI), *Își spală mâinile.* (atribut pronominal).

##### Tipuri de verbe reflexive:
a) **Verbe reflexive impersonale:** urmate în mod regulat de o propoziție subiectivă (SB):
- *se zice că...*, *se aude că...*, *se observă că...*, *se spune că...*, *se cunoaște că...*, *se înțelege că...*, *se știe că...*, *se presupune că...*

b) **Verbe reflexive propriu-zise (inerente):** nu pot exista în limbă fără pronumele reflexiv:
- *a se căi*, *a se sfii*, *a se întâmpla*, *a se cădea*, *a se cuveni*, *a se zvoni*.

c) **Verbe a căror semnificație se schimbă complet prin adăugarea reflexivului:**
- *a se uita* (= a privi) vs. *a uita* (= a nu-și mai aminti);
- *a se juca* (= a participa la un joc) vs. *a juca* (= a interpreta un rol, a paria);
- *a se simți* (= a avea o stare) vs. *a simți* (= a percepe cu simțurile);
- *a se îndrepta* (= a merge într-o direcție) vs. *a îndrepta* (= a corecta ceva);
- *a se duce* (= a merge) vs. *a duce* (= a transporta ceva).

Observație: Verbe reflexiv-pasive:
Au forma reflexivă (cu pronumele *se*), dar sensul este pasiv, permițând subînțelegerea unui complement de agent:
- *Aici se construiește o școală.* (= de către constructori).

---

### C. MODURILE VERBULUI

Modul arată perspectiva vorbitorului asupra realizării acțiunii:
- Reală, sigură: **Indicativ**
- Posibilă, dorită, realizabilă: **Conjunctiv**
- Condiționată sau optativă: **Condițional-optativ**
- Ordonată, cerută imperativ: **Imperativ**

În limba română se disting **moduri personale (predicative)** și **moduri nepersonale (nepredicative)**.

---

### I. MODURI PERSONALE (PREDICATIVE)
Au forme distincte pentru persoană și au rolul sintactic de predicat verbal (sau intră în alcătuirea predicatului nominal).

#### 1. Modul Indicativ:
Singurul mod care cuprinde toate cele trei repere temporale fundamentale (prezent, trecut, viitor):
- **Prezent:** *eu cânt*, *tu cânți*, *el cântă*.
- **Trecut:**
  - *Imperfect:* acțiune trecută și neterminată în desfășurare (*eu citeam*, *tu scriai*).
  - *Perfect compus:* acțiune trecută și încheiată (*am citit*, *ai scris* — format cu auxiliarul *a avea*).
  - *Perfect simplu:* acțiune recent încheiată (*citii*, *făcui*, *mersei*).
  - *Mai-mult-ca-perfectul:* acțiune trecută și terminată înaintea altei acțiuni trecute (*citisem*, *mâncaseși*).
- **Viitor:**
  - *Viitor literar (standard):* format cu auxiliarul *a vrea* (*voi merge*, *vei citi*).
  - *Viitor anterior:* format cu *voi* + auxiliarul *fi* + participiu (*voi fi terminat*).
  - *Viitor popular / colocvial:* *o să merg*, *am să merg*, *oi merge*.

#### 2. Modul Conjunctiv:
Exprimă o acțiune posibilă, virtuală, realizabilă:
- **Prezent:** introdus prin conjuncția *să* (*să plec*, *să înveți*).
- **Perfect:** format cu *să fi* + participiu invariabil (*să fi plecat*, *să fi știut*).

Observație: Valoare imperativă:
Conjunctivul fără conjuncția *să* sau la persoana a III-a poate avea valoare de imperativ:
- *Trăiască libertatea!* (= să trăiască!)

#### 3. Modul Condițional-Optativ:
Exprimă o dorință sau o acțiune dependentă de o condiție:
- **Prezent:** format cu formele scurte ale auxiliarului *a avea* (*aș, ai, ar, am, ați, ar*) + infinitiv (*aș merge*, *ai veni*).
- **Perfect:** format cu auxiliarul *aș, ai, ar...* + *fi* + participiu (*aș fi mers*, *ai fi știut*).

#### 4. Modul Imperativ:
Exprimă un ordin, o poruncă, un îndemn, un sfat sau o rugăminte:
- Are forme doar pentru persoana a II-a:
  - Singular: *Cântă!*, *Scrie!* (negativ: *Nu cânta!*, *Nu scrie!*).
  - Plural: *Cântați!*, *Scrieți!* (negativ: *Nu cântați!*, *Nu scrieți!*).

---

### TABELE DE FORME VERBALE

#### 1. Mai-mult-ca-perfectul:

| Persoana | Conj. I (*A cânta*) | Conj. II (*A bea*) | Conj. III (*A face*) | Conj. IV (*A citi*) |
| --- | --- | --- | --- | --- |
| eu | cântasem | băusem | făcusem | citisem |
| tu | cântaseși | băuseși | făcuseși | citiseși |
| el / ea | cântase | băuse | făcuse | citise |
| noi | cântaserăm | băuserăm | făcuserăm | citiserăm |
| voi | cântaserăți | băuserăți | făcuserăți | citiserăți |
| ei / ele | cântaseră | băuseră | făcuseră | citiseră |

#### 2. Perfectul simplu (forme speciale la conjugarea a III-a):

| Persoana | A coace | A frige | A înfige |
| --- | --- | --- | --- |
| eu | copsei | fripsei | înfipsei |
| tu | copseși | fripseși | înfipseși |
| el / ea | coapse | fripse | înfipse |
| noi | coapserăm | fripserăm | înfipserăm |
| voi | coapserăți | fripserăți | înfipserăți |
| ei / ele | coapseră | fripseră | înfipseră |

#### 3. Formele de Viitor:

| Persoana | Viitor literar | Viitor anterior | Viitor popular |
| --- | --- | --- | --- |
| eu | voi merge | voi fi plecat | o să merg / am să merg / oi merge |
| tu | vei merge | vei fi plecat | o să mergi / ai să mergi / ăi merge |
| el / ea | va merge | va fi plecat | o să meargă / are să meargă / o merge |
| noi | vom merge | vom fi plecat | o să mergem / avem să mergem / om merge |
| voi | veți merge | veți fi plecat | o să mergeți / aveți să mergeți / ăți merge |
| ei / ele | vor merge | vor fi plecat | o să meargă / au să meargă / or merge |

---

### II. MODURI NEPERSONALE (NEPREDICATIVE)

Nu au forme după persoană și nu pot îndeplini singure funcția de predicat verbal în propoziție:

#### 1. Modul Infinitiv:
Numește acțiunea în mod abstract:
- Prezent: *a merge*, *a citi*.
- Perfect: format cu *a fi* + participiu (*a fi citit*, *a fi mers*).

#### 2. Modul Gerunziu:
Arată o acțiune în desfășurare, concomitentă cu acțiunea verbului regent. Se formează cu sufixele *-ând* sau *-ind*:
- *mâncând*, *lucrând*, *citind*, *coborând*.

#### 3. Modul Participiu:
Arată o acțiune terminată și suferită de obiect. Are valoare adjectivală când se acordă cu un substantiv:
- *spălat*, *spălată*, *spălați*, *spălate*; *înflorit*, *înflorită*.

#### 4. Modul Supin:
Numește acțiunea orientată spre un scop sau o destinație. Se formează din participiul invariabil precedat de prepoziții (*de*, *la*, *pentru*, *după*):
- *de arat*, *de semănat*, *la cules*, *pentru învățat*.

---

### FUNCȚII SINTACTICE ALE MODURILOR NEPREDICATIVE

#### Funcțiile Infinitivului:
1. **Subiect:** *A citi este o plăcere.*
2. **Nume predicativ:** *Dorința lui este de a reuși.*
3. **Atribut verbal:** *Dorința de a reuși e mare.*
4. **Complement direct:** *Știe a desena frumos.*
5. **Complement prepozițional:** *M-am săturat de a tot repeta.*
6. **Circumstanțial de timp:** *S-a trezit înainte de a răsări soarele.*
7. **Circumstanțial de mod:** *A plecat fără a saluta.*
8. **Circumstanțial de cauză:** *A fost mustrat pentru a fi plecat fără voie.*
9. **Circumstanțial concesiv:** *Chiar fără a repeta, a luat notă mare.*
10. **Circumstanțial consecutiv:** *E prea bătrân pentru a mai călători.*
11. **Circumstanțial de scop:** *Mergem la bibliotecă pentru a studia.*

#### Funcțiile Gerunziului:
1. **Subiect:** *Se aude tunând.*
2. **Complement direct:** *Aud tunând în depărtare.*
3. **Circumstanțial de mod:** *Vine șchiopătând.*
4. **Circumstanțial de cauză:** *Nerepetând zilnic, ia note mici.*
5. **Circumstanțial de timp:** *Ajungând acasă, am sunat-o pe mama.*
6. **Circumstanțial condițional:** *Muncind cinstit, vei reuși în viață.*
7. **Circumstanțial concesiv:** *Chiar învățând noaptea, tot n-a terminat.*
8. **Atribut verbal:** *O cutie conținând scrisori s-a pierdut.* (sau atribut adjectival dacă e acordat: *mâini tremurânde*).

#### Funcțiile Supinului:
1. **Subiect:** *De învățat e ușor, de aplicat e greu.*
2. **Nume predicativ:** *Cartea este de citit.*
3. **Atribut verbal:** *Uneltele de pescuit sunt pregătite.*
4. **Complement direct:** *Am de rezolvat o problemă.*
5. **Complement prepozițional:** *M-am săturat de așteptat.*
6. **Circumstanțial de scop:** *Bunicii s-au dus la prășit.*
7. **Circumstanțial de loc:** *Andrei se întoarce de la pescuit.*
8. **Circumstanțial consecutiv:** *Ea a slăbit de speriat.*
9. **Circumstanțial de mod:** *E mai ușor de spus decât de făcut.* (numai *decât de făcut*; *de spus* este subiect)

---

### VERBE AUXILIARE ȘI COPULATIVE

#### 1. Verbe auxiliare:
Ajută la formarea modurilor și timpurilor compuse sau a diatezei pasive:
- **A avea:**
  - Perfect compus: *am scris*;
  - Viitor popular: *am să scriu*;
  - Condițional-optativ prezent: *aș scrie*, *ai scrie*;
  - Condițional-optativ perfect: *aș fi scris*.
- **A vrea:**
  - Viitor literar: *vei dansa*;
  - Viitor anterior: *vei fi dansat*;
  - Viitor popular: *oi dansa*, *o să dansez*.
- **A fi:**
  - Diateza pasivă: *Lecția a fost explicată de profesor.*;
  - Conjunctiv perfect: *să fi citit*;
  - Condițional-optativ perfect: *aș fi citit*;
  - Viitor anterior: *voi fi citit*;
  - Infinitiv perfect: *a fi dormit*.

#### 2. Verbe copulative:
Fac legătura între subiect și numele predicativ în alcătuirea predicatului nominal:
- *a fi*, *a deveni* (întotdeauna copulativ), *a ajunge*, *a ieși*, *a se face*, *a părea*, *a rămâne*, *a însemna*, *a se numi*.

#### 3. Verbe neregulate:
Își modifică radicalul în cursul flexiunii: *a fi*, *a avea*, *a vrea*, *a da*, *a lua*, *a mânca*, *a bea*, *a sta*, *a usca*.

#### 4. Verbe defective:
Nu au toate timpurile sau formele flexionare (ex: lipsite de participiu): *a divide*, *a concede*, *a transcende*.

#### 5. Verbe tranzitive vs. intranzitive:
- **Tranzitive:** pot primi un complement direct (răspund la întrebarea *ce?* sau *pe cine?*): *a citi*, *a scrie*, *a învăța*, *a iubi*.
- **Intranzitive:** nu pot primi un complement direct (verbele copulative, cele mai multe verbe de mișcare, verbele reflexive cu pronume în acuzativ): *a merge*, *a veni*, *a sta*, *a deveni*, *a se gândi*.

---

### VALORILE MORFOLOGICE ALE LUI *A FI*

1. **Verb auxiliar:** intră în formarea diatezei pasive (*este ajutat*) sau a timpurilor compuse (*să fi știut*, *aș fi mers*).
2. **Verb copulativ:** formează predicat nominal împreună cu un nume predicativ (*Mihai este elev.*).
3. **Verb predicativ (predicat verbal):** când are sens de sine stătător:
   - A se afla, a exista: *Tata este în grădină.*
   - A proveni, a fi originar din: *El este din Moldova.*
   - A costa: *Cartea este 50 de lei.*
   - A dura: *Spectacolul este de două ore.*
   - A se împlini: *Sunt doi ani de la absolvire.*
   - A călători, a vizita: *Am fost la bunici.*
   - A se întâmpla: *Ce este acolo?*

---

### VALORILE MORFOLOGICE ALE LUI *I / -I*

1. **Verb predicativ personal:** *Tata-i în livadă.* (= este / se află).
2. **Verb predicativ impersonal:** *Ce-i acolo?* (= se întâmplă).
3. **Verb copulativ personal:** *Bunicul-i sănătos.* (= este).
4. **Verb copulativ impersonal:** *Nu-i bine ce faci.*
5. **Pronume personal (Dativ clitic):** *I-am dat o carte Mariei.*
6. **Pronume personal (Acuzativ clitic):** *I-am ajutat la matematică.*
7. **Articol hotărât enclitic:** *Pomii au înflorit.*
8. **Interjecție:** *I! Ce frig este afară!*
9. **Pronume neutru (fără funcție):** *Dă-i cu bere, dă-i cu vin!* / *Zi-i, cobzare!*
---

## `MOR-007` — Morfologie — adverbul

- **tip:** discipline
- **parent:** `GRA-ROOT`
- **related:** [[MOR-006]], [[MOR-008]], [[MOR-009]], [[MOR-010]], [[SIN-001]]
- **source:** `teorie-extrasa.txt:2252–2406`

### Conținut extras și normalizat

- **Definiție:** Adverbul este partea de vorbire neflexibilă care determină un verb (*merge încet*), o locuțiune verbală (*a luat-o la fugă repede*), un adjectiv (*perete perfect drept*), un alt adverb (*merge destul de repede*) sau o interjecție (*hai mai repede*).

---

### CLASIFICAREA ADVERBELOR

#### I. După structură:
1. **Simple:** *așa*, *bine*, *cam*, *ieri*, *mâine*, *azi*, *ba*, *da*, *nu*, *târziu*, *repede*, *sus*, *jos*, *aici*, *acolo*.
2. **Compuse:** *alaltăieri*, *oriunde*, *azi-noapte*, *totuși*, *oricând*, *după-amiază*, *dinadins*, *cândva*, *dinafară*, *astă-noapte*, *nicicând*, *nicăieri*.
3. **Locuțiuni adverbiale:** grupuri unitare de cuvinte cu rol de adverb:
   - *cu toate acestea*, *la pas*, *pe de rost*, *de aceea*, *în veci*, *cu toptanul*, *din când în când*, *în spate*, *în față*, *în jos*, *de jur împrejur*, *fără doar și poate*, *cu grămada*, *la o adică*.

---

#### II. După sens:

##### 1. Adverbe de loc:
- **Simple:** *sus*, *jos*, *aici*, *acolo*, *aproape*, *departe*.
- **Compuse:** *undeva*, *oriunde*, *orișiunde*, *fieunde*, *nicăieri*, *dinafară*, *înlăuntru*, *înainte*, *înapoi*.
- **Locuțiuni:** *din loc în loc*, *la stânga*, *în stânga*, *peste tot*, *în urmă*, *de jur împrejur*.
- Observație: Structurile *nu știu unde*, *te miri unde*, *cine știe unde* au valoare de locuțiuni adverbiale de loc nehotărâte (= *undeva*).

##### 2. Adverbe de timp:
- **Simple:** *acum*, *azi*, *ieri*, *mâine*, *târziu*, *odinioară*.
- **Compuse:** *totdeauna*, *devreme*, *odată*, *cândva*, *niciodată*, *câteodată*, *oricând*, *alaltăieri*.
- **Locuțiuni:** *din când în când*, *la început*, *din vreme în vreme*, *pe urmă*, *de cu seară*, *în veci*, *zi de zi*, *an de an*.
- Observație: Structurile *nu știu când*, *te miri când*, *cine știe când* au valoare de locuțiuni adverbiale de timp nehotărâte (= *cândva*).

##### 3. Adverbe de mod:
- **Simple:** *bine*, *așa*, *repede*, *agale*, *târâș*, *grăpiș*, *chiorâș*, *abia*.
- **Compuse:** *defel*, *deloc*, *totuși*, *cumva*, *oricum*, *fiecum*, *deopotrivă*, *întruna*.
- **Locuțiuni:** *pe furiș*, *de-a valma*, *de prisos*, *pe alese*, *pe de rost*, *cu neputință*, *cu de-a sila*, *de voie, de nevoie*.
- Observație: Structurile *nu știu cum*, *te miri cum*, *cine știe cum* au valoare de locuțiuni adverbiale de mod nehotărâte (= *cumva*).

##### 4. Adverbe și locuțiuni de cauză și scop:
- Nu există adverbe simple propriu-zise de cauză în limba română, ci doar locuțiuni: *de aceea*, *de asta*, *pentru aceea*, *din această cauză*.
- Adverbe de scop: *anume*, *expres*, *dinadins*, *înadins*, *intenționat*.
- Observație: Când se află în regenta unei propoziții cauzale, locuțiunile sunt de cauză (circumstanțial de cauză). Când se află în regenta unei finale, sunt de scop (circumstanțial de scop).

##### 5. Adverbe condiționale:
- Îndeplinesc funcția de circumstanțial condițional: *altfel*, *astfel*, *altminteri*, *în acest caz*.

##### 6. Adverbe concesive:
- Îndeplinesc funcția de circumstanțial concesiv în regenta unei subordonate concesive: *tot*, *totuși*, *cu toate acestea*, *cu toate astea*.

##### 7. Locuțiuni consecutive:
- Formate de la verbe la supin: *de necrezut*, *de neimaginat*, *de neînchipuit*, *de neconceput*, *de nespus*.

---

#### III. După statutul sintactic în propoziție și frază:

##### 1. Adverbe interogative:
Ajută la formularea unei întrebări:
- De loc: *unde?*, *de unde?*, *până unde?*, *încotro?*
- De timp: *când?*, *de când?*, *până când?*, *cât timp?*
- De mod: *cum?*, *cât?*, *în ce fel?*

##### 2. Adverbe relative:
Fac legătura între o propoziție subordonată și regenta ei, având funcție sintactică în propoziția pe care o introduc:
- *Unde ai fost?* (adverb interogativ, circumstanțial de loc) → *Spune-mi / unde ai fost./* (adverb relativ, circumstanțial de loc în subordonată).
- *Când sosește trenul?* (interogativ) → *Știu / când sosește trenul./* (relativ).

##### 3. Semiadverbe (adverbe fără funcție sintactică de sine stătătoare):
Au doar rol de nuanțare sau întărire a altor termeni:
- *nu*, *tocmai*, *numai*, *chiar*, *doar*, *cam*, *taman*, *aproximativ*, *oare*, *totuși*, *decât*, *mai*.

---

### ADVERBE PREDICATIVE ȘI CONVERSIUNI

1. **Adverbe predicative:** urmate de conjuncția *că*, devin predicate verbale și cer o propoziție subiectivă (SB):
   - *Desigur / că vom veni./* (*desigur* = predicat verbal; P2 = subiectivă).
   - *Probabil / că a întârziat./*
   - *Firește / că are dreptate./*
   - *Poate / că va înțelege./*
   - Locuțiuni adverbiale predicative: *fără doar și poate*, *cu siguranță*, *de bună seamă*.

2. **Adverbul *poate*:**
   - Urmat de *că* este **adverb predicativ** cu funcție de predicat verbal, urmat de SB: *Poate / că va ploua./*
   - Urmat de *să* este **verb predicativ tranzitiv** la indicativ, urmat de CD: *Poate / să cânte frumos./*

3. **Adverbe devenite adjective invariabile:**
   Când determină direct un substantiv:
   - *așa*, *asemenea*, *astfel*, *gata*, *bine*, *anume*, *altfel*, *aievea*; ex: *om bine*, *haine gata*, *asemenea oameni*.

4. **Substantive devenite adverbe de mod:**
   Când determină un verb sau adjectiv fără prepoziție:
   - *doarme buștean*, *tace chitic*, *aleargă glonț*, *îndrăgostit lulea*, *sărac ocnă*.

5. **Expresii impersonale (*e frumos*, *e greu*, *e ușor*):**
   - Dacă subordonata este introdusă prin *că* sau *să*, termenul este **adverb**: *E frumos / să ajuți./*
   - Dacă subordonata este introdusă prin *ce* sau *cine*, termenul este **adjectiv** (nume predicativ): *E frumos / ce ai desenat./*

6. **Adverbe relative devenite conjuncții:**
   - *cum* cu sens temporal (*Cum a sosit,/ a mâncat./*) sau cauzal (*Cum nu învățase,/ a tăcut./*);
   - *unde* cu sens cauzal (= deoarece): *Unde nu s-a pregătit,/ a greșit./*;
   - *când* cu sens condițional (= dacă): *Când aș fi știut,/ nu veneam./*;
   - *cât* cu sens concesiv (= deși): *Cât e muntele de înalt,/ tot îl urc./*
---

## `MOR-008` — Morfologie — conjuncția

- **tip:** discipline
- **parent:** `GRA-ROOT`
- **related:** [[MOR-007]], [[MOR-009]], [[SIN-001]]
- **source:** `teorie-extrasa.txt:2407–2554`

### Conținut extras și normalizat

- **Definiție:** Conjuncția este partea de vorbire neflexibilă care leagă două părți de propoziție de același fel (în propoziție) sau două propoziții de același fel ori o propoziție subordonată de regenta ei (în frază).

---

### A. ROLUL SINTACTIC AL CONJUNCȚIILOR

#### 1. În propoziție:
Conjuncțiile coordonatoare pot lega părți de propoziție de același fel (*și*, *nici*, *sau*, *ori*, *fie*, *dar*, *însă*, *ci* etc.):
- Două subiecte: *Alina și Andrei citesc.*
- Două complemente directe: *A scris o nuvelă și un roman.*
- Două atribute: *Pădurea de brazi și de pini e deasă.*
- Două circumstanțiale: *Mergem la munte și la mare.*

#### 2. În frază:
Leagă:
- Două propoziții coordonate: *Copiii desenează / și ascultă muzică./*
- O propoziție subordonată de regenta ei: *Știu / că vei reuși./*
- O parte de propoziție și o subordonată corespunzătoare: *A venit Maria / și cine a mai vrut./*

---

### B. CLASIFICAREA DUPĂ STRUCTURĂ

1. **Simple:** *și*, *dar*, *iar*, *însă*, *ci*, *ca*, *să*, *dacă*, *de*.
2. **Compuse:** *ca să*, *deoarece*, *întrucât*, *fiindcă*, *deși*, *ci și*, *dar și*, *încât*, *ca... să*.
3. **Locuțiuni conjuncționale:**
   - **Terminate în conjuncție:** *pentru că*, *din pricină că*, *din cauză că*, *fără să*, *chiar dacă*, *în caz că*, *măcar că*, *chit că*, *astfel încât*, *așa încât*.
   - **Terminate în pronumele *ce*:** *în timp ce*, *până ce*, *de vreme ce*, *odată ce*, *imediat ce*, *îndată ce*, *pe măsură ce*, *după ce*, *de îndată ce*.
   - **Terminate în adverb:** *ca și cum*, *ca și când*, *după cum*, *de parcă*.

---

### C. CLASIFICAREA DUPĂ ROLUL ÎN FRAZĂ

#### I. CONJUNCȚII COORDONATOARE
Leagă două unități sintactice pe același plan (propoziții principale între ele sau subordonate de același fel între ele).

##### 1. Copulative:
Asociază două acțiuni sau însușiri:
- *și*, *nici*, *precum și*, *cât și*, *nu numai..., dar și...*, *nu numai..., ci și...*.
- Ex: *Ea nu numai că învață, dar și muncește.* / *Nici nu scrie, nici nu citește.*

##### 2. Adversative:
Exprimă o opoziție parțială (acțiunile se opun, dar nu se exclud complet):
- *dar*, *iar*, *însă*, *ci*, *numai că*, *or*, *și* (= *dar*).
- Ex: *Te-am căutat, dar nu erai acasă.* / *A fost atent, numai că n-a înțeles.*
- Observație: Virgula marchează granița dintre termenii coordonați adversativ. *Însă* poate apărea în interiorul propoziției fără izolare: *El însă nu vine*.

##### 3. Disjunctive:
Exprimă o alternativă în care acțiunile se exclud reciproc (doar una este posibilă):
- *sau*, *ori*, *fie*, *ba..., ba...*, *când..., când...*, *aci..., aci...*.
- Ex: *Vii acum sau pleci mai târziu?* / *Fie citești, fie scrii.*

##### 4. Conclusive:
A doua propoziție exprimă o concluzie sau o urmare firească a primei:
- *deci*, *așadar*, *prin urmare*, *în concluzie*, *așa că*, *vasăzică*.
- Ex: *A învățat temeinic, deci a promovat.* / *A plouat, așa că nu mai ieșim.*
- Observație: Propoziția conclusivă se desparte prin virgulă. În interiorul propoziției, *deci* nu se izolează întotdeauna: *Trebuie deci să plecăm.*

---

#### II. CONJUNCȚII SUBORDONATOARE
Leagă o propoziție subordonată de regenta ei.

##### 1. Nespecializate (pot introduce mai multe tipuri de subordonate):
- **CĂ:** *Spune / că vine./* (CD) / *Ideea / că pleacă / mă întristează./* (AT) / *E sigur / că știe./* (SB).
- **SĂ:** *Vreau / să citesc./* (CD) / *Mă tem / să nu întârzii./* (CP) / *E bine / să înveți./* (SB) / *A plecat / să cumpere pâine./* (CS).
- **DACĂ / DE:** *Mă întreabă / dacă vin./* (CD) / *Dacă ai timp,/ vino pe la mine./* (condițională).
- **CA... SĂ:** *A plecat devreme / ca nimeni să nu-l vadă./* (CS).

##### 2. Specializate (introduc un tip specific de subordonată):
- **Temporale:** *până ce*, *după ce*, *în timp ce*, *de îndată ce*, *imediat ce*, *de câte ori*, *ori de câte ori*.
- **Cauzale:** *fiindcă*, *deoarece*, *întrucât*, *pentru că*, *din cauză că*, *din pricină că*, *căci*, *de vreme ce*.
- **Concesive:** *deși*, *cu toate că*, *chiar dacă*, *măcar că*, *chit că*.
- **Consecutive:** *încât*, *astfel încât*, *așa încât*.
- **Condiționale:** *în caz că*, *în caz dacă*.

Observație: Împletirea subordonatei cu regenta:
Apare când un element din subordonată este antepus regentei:
- *Cine ziceai că vine?* (subiectul *cine* al subordonatei este plasat înaintea regentei *ziceai*).
- *Unde sperai să ajungi?*
---

## `MOR-009` — Morfologie — prepoziția

- **tip:** discipline
- **parent:** `GRA-ROOT`
- **related:** [[MOR-005]], [[MOR-002]], [[SIN-001]]
- **source:** `teorie-extrasa.txt:2555–2670`

### Conținut extras și normalizat

- **Definiție:** Prepoziția este partea de vorbire neflexibilă care leagă un atribut sau un complement de cuvântul pe care îl determină (substantiv, pronume, numeral, verb, adjectiv sau adverb).

---

### A. CLASIFICAREA PREPOZIȚIILOR DUPĂ STRUCTURĂ

1. **Simple:** *la*, *pe*, *de*, *cu*, *sub*, *fără*, *spre*, *din*, *către*, *contra*, *a*.
2. **Compuse:**
   - Prin alăturare: *de pe*, *de la*, *de către*, *de sub*, *de lângă*, *pe la*, *pe sub*, *fără de*.
   - Contopite: *dintre*, *dinspre*, *despre*, *înspre*.
   - Cu cratimă (în componența locuțiunilor): *de-a* (*de-a lungul*, *de-a latul*).
3. **Locuțiuni prepoziționale:** grupuri unitare de cuvinte cu valoare de prepoziție:
   - Cu regim de Genitiv: *în fața*, *în spatele*, *în stânga*, *în dreapta*, *la mijlocul*, *în vremea*, *în ciuda*, *în pofida*, *din cauza*, *din pricina*, *în vederea*, *în folosul*, *în afara*, *cu excepția*, *în numele*.
   - Cu regim de Acuzativ: *față de*, *alături de*, *aproape de*, *departe de*, *dincolo de*, *dincoace de*, *înainte de*, *începând cu*, *în jur de*, *conform cu*, *în comparație cu*, *din cauză de*, *cu tot / cu toată*.

---

### B. REGIMUL CAZUAL AL PREPOZIȚIILOR

#### 1. Prepoziții cu cazul ACUZATIV:
Cele mai numeroase prepoziții din limba română cer cazul Acuzativ:
- *pe*, *la*, *cu*, *din*, *în*, *spre*, *către*, *sub*, *peste*, *lângă*, *fără*, *prin*, *pentru*, *după*, *între*, *printre*.
- Toate prepozițiile compuse terminate într-o prepoziție de Acuzativ cer Acuzativul: *de la*, *de pe*, *de către*, *de sub*.

#### 2. Prepoziții cu cazul GENITIV:
- Prepoziții propriu-zise: *asupra*, *deasupra*, *contra*, *împotriva*, *înapoia*, *dinăuntrul*, *îndărătul*, *dedesubtul*.
- Toate locuțiunile prepoziționale terminate într-un substantiv articulat cer Genitivul: *în fața casei*, *în ciuda ploii*, *din cauza poleiului*.

#### 3. Prepoziții cu cazul DATIV:
- Prepoziții neologice și vechi cu sens pozitiv: *grație*, *mulțumită*, *datorită* (+ Dativ fără articol genitival).
- Prepoziții provenite din adverbe: *conform*, *contrar*, *potrivit*, *asemenea*, *aidoma*, *așijderea*.
- Ex: *Datorită muncii a reușit.* / *A acționat contrar așteptărilor.*

---

### C. CONSTRUCȚII ȘI REGULI SPECIALE

1. **Prepoziții de Genitiv cu pronume clitice de Dativ:**
   Când determină forme scurte de pronume personal, prepozițiile de Genitiv se construiesc cu forme de Dativ enclitic:
   - *asupra-mi*, *asupra-ți*, *asupra-i*;
   - *împotrivă-ne*, *deasupra-vă*, *înainte-mi*.
   - Forma cu *-ă* (*asupră-mi*) este învechită; astăzi se scrie *asupra-mi*. La *împotriva* se folosesc ambele: *împotriva-i / împotrivă-i*.

2. **Dubla întrebuințare (loc vs. timp):**
   Aceeași prepoziție sau locuțiune poate exprima spațiul sau timpul în funcție de termenul regent și subordonat:
   - *Mașina s-a oprit înaintea casei.* (circumstanțial de loc).
   - *Am sosit înaintea începerii orei.* (circumstanțial de timp).
   - *Copiii se joacă în jurul mesei.* (loc).
   - *Ne întâlnim în jurul sărbătorilor.* (timp).

3. **Conversiuni prepoziționale:**
   - Prepoziție → Conjuncție: *Învăț până la prânz.* (prepoziție) vs. *Aștept / până vine trenul./* (conjuncție).
   - Prepoziție → Adverb: *Cântărește la 5 kilograme.* (= *circa*, *aproximativ*).
   - Prepoziție → Adjectiv pronominal nehotărât: *Am mâncat la mere...* (= *multe mere*).
---

## `MOR-010` — Morfologie — interjecția

- **tip:** discipline
- **parent:** `GRA-ROOT`
- **related:** [[MOR-006]], [[MOR-007]], [[SIN-001]]
- **source:** `teorie-extrasa.txt:2671–2728`

### Conținut extras și normalizat

- **Definiție:** Interjecția este partea de vorbire neflexibilă care exprimă senzații fizice, stări sufletești, îndemnuri, apeluri sau imită sunete și zgomote din natură (onomatopee).

---

### A. CLASIFICAREA INTERJECȚIILOR

1. **Simple:** *of*, *ah*, *vai*, *hai*, *bre*, *zău*, *uf*, *măi*, *ia*, *aoleu*, *pst*.
2. **Compuse:** *heirup*, *tic-tac*, *hodoronc-tronc*, *ham-ham*, *trosc-pleosc*.
3. **Locuțiuni interjecționale:**
   - *ia te uită*, *Doamne ferește*, *Doamne iartă-mă*, *ei bine*, *drăgăliță-Doamne*, *auzi colo*, *pe naiba*, *nu zău*, *păcatele mele*.

---

### B. FUNCȚII SINTACTICE ALE INTERJECȚIEI

Deși în mod tradițional interjecția este lipsită de funcție sintactică de sine stătătoare, în enunțuri dinamice poate îndeplini:
1. **Predicat verbal:**
   - *Pupăza zbrr! pe o dugheană.*
   - *Hai cu noi la plimbare!*
2. **Nume predicativ:**
   - *E vai de capul lor.*
   - *E jale și of în casa aceea.*
3. **Complement direct:**
   - *Aud tic-tac în ceas.*
4. **Subiect:**
   - *Se auzea cioc-cioc la ușă.*
5. **Circumstanțial de mod:**
   - *Mașina mergea hopa-hopa pe drumul pietruit.*

---

### C. PARTICULARITĂȚI ȘI CONSTRUCȚII SPECIALE

1. **Interjecții predicative ce cer Complement Direct:**
   Interjecțiile *iată*, *iacă*, *uite*, *poftim*, *na* au valoare de predicat verbal și primesc un complement direct:
   - *Iată o mașină frumoasă!* (*o mașină* = complement direct).
   - *Uite-o pe Maria!* (*pe Maria* = complement direct).
   - *Iată / ce am cumpărat./* (urmată de completivă directă).

2. **Interjecții cu desinențe verbale:**
   Formele *haidem!* și *haideți!*, deși conțin desinențe verbale de persoană (*-m*, *-ți*), sunt considerate în gramatica normativă interjecții, nu verbe.

3. **Cuvinte de adresare în enunțuri nominale:**
   Cuvintele *Ajutor!* și *Liniște!* sunt substantive în enunțuri eliptice de predicat, nu interjecții propriu-zise.

4. **Conversiunea interjecției în substantiv:**
   Prin articulare enclitică sau determinare adjectivală:
   - *un hop* → *hopul*;
   - *un of* → *oful lui*;
   - *tic-tacul ceasornicului*;
   - *vaiul celor suferinzi*.
---

## `SIN-001` — Sintaxă — propoziția subiectivă și construcțiile impersonale

- **tip:** discipline
- **parent:** `GRA-ROOT`
- **related:** [[MOR-006]], [[MOR-007]], [[MOR-008]], [[MOR-009]]
- **source:** `teorie-extrasa.txt:2729–2876`

### Conținut extras și normalizat

- **Definiție:** Propoziția subiectivă (SB) este propoziția subordonată care îndeplinește la nivel de frază funcția de subiect al verbului regent.

---

### A. EXPANSIUNEA ȘI CONTRAGEREA SUBIECTULUI

- **Expansiune (Subiect → Propoziție Subiectivă):**
  - *Harnicul are de toate.* (subiect) → *Cine e harnic / are de toate./* (SB)
  - *E bine a repeta.* (subiect infinitival) → *E bine / să repeți./* (SB)
- **Contragere (Propoziție Subiectivă → Subiect):**
  - *Cine întârzie / este penalizat./* (SB) → *Întârziatul este penalizat.* (subiect)

---

### B. ELEMENTE DE RELAȚIE (CONECTORI SUBORDONATORI)

1. **Conjuncții subordonatoare:** *că*, *să*, *ca... să*, *dacă*, *de*.
   - *E sigur / că va veni./*
   - *E bine / să fii pregătit./*
   - *Nu se știe / dacă plouă./*
2. **Pronume și adjective pronominale relative:** *cine*, *ce*, *care*, *ceea ce*, *câți*, *câte*.
   - *Cine muncește / are rezultate./*
   - *Ceea ce s-a spus / este adevărat./*
3. **Pronume și adjective pronominale nehotărâte:** *oricine*, *oricare*, *orice*, *oricâți*, *oricâte*.
   - *Oricine dorește / poate participa./*
4. **Adverbe relative:** *unde*, *când*, *cum*, *cât*, *încotro*.
   - *Nu se știe / unde a plecat./*
   - *Nu e clar / când începe cursul./*

---

### C. ELEMENTE REGENTE ALE PROPOZIȚIEI SUBIECTIVE

Subiectiva poate depinde de un **verb personal** (*Cine muncește / câștigă./*) sau de o **construcție impersonală**. Mai jos sunt prezentate principalele construcții impersonale:

#### 1. Adverbe și locuțiuni adverbiale predicative (urmate de *că* / *să*):
Îndeplinesc funcția de predicat verbal:
- Adverbe: *desigur*, *firește*, *probabil*, *pesemne*, *poate*, *bineînțeles*, *negreșit*.
  - *Desigur / că te voi ajuta./*
  - *Probabil / că a uitat./*
- Locuțiuni adverbiale predicative: *cu siguranță*, *de bună seamă*, *fără doar și poate*.
  - *Fără doar și poate / că a meritat./*

#### 2. Expresii verbale impersonale formate cu verbul *a fi*:
- **A fi + adverb / adjectiv neutru:** *e bine*, *e rău*, *e frumos*, *e urât*, *e ușor*, *e greu*, *e adevărat*, *e sigur*, *e posibil*, *e de dorit*, *e necesar*.
  - *E bine / să fii informat./*
  - *E adevărat / că a sosit./*
- **A fi + substantiv:** *e voie*, *e nevoie*, *e timpul*, *e cazul*, *e păcat*, *e noroc*.
  - *E cazul / să plecăm./*
  - *E păcat / să renunți./*

#### 3. Verbe reflexive impersonale (cu marcă reflexivă pasivă sau impersonală):
- *se zice*, *se aude*, *se știe*, *se cuvine*, *se cade*, *se presupune*, *se întâmplă*, *se zvonește*.
  - *Se cuvine / să mulțumești./*
  - *Se știe / cine a câștigat./*

#### 4. Verbe pasive impersonale:
- *este permis*, *este interzis*, *este dovedit*, *este stabilit*, *este știut*, *este hotărât*.
  - *Este interzis / să fumezi./*
  - *Este dovedit / că Pământul se învârte./*

#### 5. Expresii impersonale cu verb la supin:
- *e de înțeles*, *e de prevăzut*, *e de admirat*, *e de mirare*, *e de necrezut*.
  - *E de admirat / cum a rezolvat problema./*

#### 6. Verbe impersonale cu clitice pronominale:
- **Cu pronume clitic la Dativ:** *îmi convine*, *îmi place*, *îmi displace*, *îmi repugnă*, *îi pasă*.
  - *Îmi convine / să mergem acolo./*
- **Cu pronume clitic la Acuzativ:** *mă doare*, *mă miră*, *mă frapează*, *mă întristează*, *mă bucură*, *mă preocupă*.
  - *Mă miră / că nu a sunat./*

#### 7. Verbe impersonale fără pronume:
- *trebuie*, *merită*, *ajunge*, *rămâne*, *contează*, *reiese*, *rezultă*, *urmează*.
  - *Trebuie / să înveți zilnic./*
  - *Merită / să citești această carte./*
  - *Rămâne / să stabilim detaliile./*

---

### D. TOPICĂ ȘI PUNCTUAȚIE

1. **Subiectiva postpusă regentei:**
   Stă de regulă după regenta impersonală și **nu se desparte niciodată prin virgulă**:
   - *E sigur / că vom reuși./*
   - *Trebuie / să plec./*
2. **Subiectiva antepusă regentei:**
   Când este introdusă prin pronume relative (*cine*, *ce*):
   - În mod normal nu se desparte prin virgulă: *Cine aleargă după doi iepuri / nu prinde niciunul./*
   - **Se desparte obligatoriu prin virgulă** dacă este reluată în regentă printr-un pronume demonstrativ (*acela*, *aceea*):
     - *Cine muncește cinstit,/ acela este apreciat./*
---

## Notă de implementare

Pentru integrarea în aplicație, nodurile de programă pot alimenta meniul și traseul de învățare, iar nodurile de sursă pot alimenta explicația și căutarea. Câmpurile `parent`, `children`, `lessons`, `source` și `status` sunt suficiente pentru a construi ulterior un index sau un grafic interactiv.
