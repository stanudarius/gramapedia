import type { VerbForms } from './types';

/**
 * Verbe neregulate sau cu alternanțe istorice, câte unul pe rând.
 * Coloanele și opțiunile sunt explicate în regular-verbs.ts.
 */
export const IRREGULAR_VERBS = `
lua iau iei ia ia p6=iau
mânca mănânc mănânci mănâncă mănânce
bea beau bei bea bea part=băut
putea pot poți poate poată part=putut ger=putând i2
veni vin vii vine vină imv=vino
merge merg mergi merge meargă part=mers i2
face fac faci face facă part=făcut imp=făc ger=făcând imv=fă
zice zic zici zice zică part=zis imv=zi
duce duc duci duce ducă part=dus imv=du
vedea văd vezi vede vadă part=văzut ger=văzând i2
cădea cad cazi cade cadă i2
plăcea plac placi place placă
tăcea tac taci tace tacă i2
scoate scot scoți scoate scoată part=scos imp=scot ger=scoțând
coace coc coci coace coacă part=copt ps=cops imp=coc ger=cocând
bate bat bați bate bată part=bătut imp=băt ger=bătând
rupe rup rupi rupe rupă part=rupt ps=rups
rămâne rămân rămâi rămâne rămână part=rămas ps=rămăs ps3=rămas i2
pune pun pui pune pună part=pus
spune spun spui spune spună part=spus
deschide deschid deschizi deschide deschidă part=deschis
închide închid închizi închide închidă part=închis
trimite trimit trimiți trimite trimită part=trimis
râde râd râzi râde râdă part=râs i2
plânge plâng plângi plânge plângă part=plâns i2
atinge ating atingi atinge atingă part=atins
stinge sting stingi stinge stingă part=stins
prinde prind prinzi prinde prindă part=prins
pierde pierd pierzi pierde piardă part=pierdut
cere cer ceri cere ceară
vinde vând vinzi vinde vândă part=vândut ger=vânzând
crede cred crezi crede creadă
așeza așez așezi așază așeze
crea creez creezi creează creeze
apropia apropii apropii apropie apropie
copia copiez copiezi copiază copieze
continua continui continui continuă continue
înșela înșel înșeli înșală înșele
coborî cobor cobori coboară coboare
hotărî hotărăsc hotărăști hotărăște hotărască
urî urăsc urăști urăște urască
muri mor mori moare moară part=mort i2
naște nasc naști naște nască part=născut imp=nășt ger=născând
trage trag tragi trage tragă part=tras ps=trăs ps3=tras imp=trăg ger=trăgând
alege aleg alegi alege aleagă part=ales
fierbe fierb fierbi fierbe fiarbă part=fiert ps=fiers
frige frig frigi frige frigă part=fript ps=frips
coase cos coși coase coasă part=cusut imp=cos ger=cosând
răspunde răspund răspunzi răspunde răspundă part=răspuns
trece trec treci trece treacă i2
aduce aduc aduci aduce aducă part=adus imv=adu
ține țin ții ține țină
dormi dorm dormi doarme doarmă i2
simți simt simți simte simtă
sări sar sari sare sară i2
ieși ies ieși iese iasă i2
auzi aud auzi aude audă i2
fugi fug fugi fuge fugă i2
suferi sufăr suferi suferă sufere
oferi ofer oferi oferă ofere
acoperi acopăr acoperi acoperă acopere
pleca plec pleci pleacă plece
învăța învăț înveți învață învețe
aștepta aștept aștepți așteaptă aștepte
căuta caut cauți caută caute
spăla spăl speli spală spele
arăta arăt arăți arată arate
zbura zbor zbori zboară zboare
`;

/**
 * Rădăcini de la care verbele cu prefix moștenesc flexiunea: face → desface, reface.
 * Fiecare trebuie să fie în tabelul de mai sus sau în FULL_PARADIGMS. Nu adăuga verbe
 * scurte ca „sta” sau „da”: orice verb terminat la fel (exista) ar fi conjugat după ele.
 */
export const COMPOUND_ROOTS = `
duce face zice scrie pune ține vedea cădea plăcea tăcea bate rupe scoate prinde cere crede vinde
râde trece trage alege deschide închide coace fierbe frige coase veni rămâne simți dormi auzi sări
fugi suferi oferi acoperi pleca învăța aștepta căuta spăla arăta zbura
`;

/** Rădăcina din „permite”, „transmite”, „admite”; singură nu există ca verb. */
export const MITE_ROOT = 'mite mit miți mite mită part=mis';

/** Verbe ale căror forme nu se pot deduce din câteva forme de bază. */
export const FULL_PARADIGMS: VerbForms[] = [
  {
    infinitive: 'fi',
    group: 4,
    present: ['sunt', 'ești', 'este', 'suntem', 'sunteți', 'sunt'],
    imperfect: ['eram', 'erai', 'era', 'eram', 'erați', 'erau'],
    perfectSimple: ['fui', 'fuseși', 'fu', 'furăm', 'furăți', 'fură'],
    pluperfect: ['fusesem', 'fuseseși', 'fusese', 'fuseserăm', 'fuseserăți', 'fuseseră'],
    subjunctive: ['fiu', 'fii', 'fie', 'fim', 'fiți', 'fie'],
    imperative: { s2: 'fii', p2: 'fiți' },
    participle: 'fost',
    gerund: 'fiind',
    longInfinitive: 'fire',
  },
  {
    infinitive: 'avea',
    group: 2,
    present: ['am', 'ai', 'are', 'avem', 'aveți', 'au'],
    imperfect: ['aveam', 'aveai', 'avea', 'aveam', 'aveați', 'aveau'],
    perfectSimple: ['avui', 'avuși', 'avu', 'avurăm', 'avurăți', 'avură'],
    pluperfect: ['avusesem', 'avuseseși', 'avusese', 'avuseserăm', 'avuseserăți', 'avuseseră'],
    subjunctive: ['am', 'ai', 'aibă', 'avem', 'aveți', 'aibă'],
    imperative: { s2: 'ai', p2: 'aveți' },
    participle: 'avut',
    gerund: 'având',
    longInfinitive: 'avere',
  },
  {
    infinitive: 'vrea',
    group: 2,
    present: ['vreau', 'vrei', 'vrea', 'vrem', 'vreți', 'vor'],
    imperfect: ['voiam', 'voiai', 'voia', 'voiam', 'voiați', 'voiau'],
    perfectSimple: ['vrui', 'vruși', 'vru', 'vrurăm', 'vrurăți', 'vrură'],
    pluperfect: ['vrusesem', 'vruseseși', 'vrusese', 'vruseserăm', 'vruseserăți', 'vruseseră'],
    subjunctive: ['vreau', 'vrei', 'vrea', 'vrem', 'vreți', 'vrea'],
    imperative: { s2: 'vrei', p2: 'vreți' },
    participle: 'vrut',
    gerund: 'vrând',
    longInfinitive: 'vrere',
  },
  {
    infinitive: 'da',
    group: 1,
    present: ['dau', 'dai', 'dă', 'dăm', 'dați', 'dau'],
    imperfect: ['dădeam', 'dădeai', 'dădea', 'dădeam', 'dădeați', 'dădeau'],
    perfectSimple: ['dădui', 'dăduși', 'dădu', 'dădurăm', 'dădurăți', 'dădură'],
    pluperfect: ['dădusem', 'dăduseși', 'dăduse', 'dăduserăm', 'dăduserăți', 'dăduseră'],
    subjunctive: ['dau', 'dai', 'dea', 'dăm', 'dați', 'dea'],
    imperative: { s2: 'dă', p2: 'dați' },
    participle: 'dat',
    gerund: 'dând',
    longInfinitive: 'dare',
  },
  {
    infinitive: 'sta',
    group: 1,
    present: ['stau', 'stai', 'stă', 'stăm', 'stați', 'stau'],
    imperfect: ['stăteam', 'stăteai', 'stătea', 'stăteam', 'stăteați', 'stăteau'],
    perfectSimple: ['stătui', 'stătuși', 'stătu', 'stăturăm', 'stăturăți', 'stătură'],
    pluperfect: ['stătusem', 'stătuseși', 'stătuse', 'stătuserăm', 'stătuserăți', 'stătuseră'],
    subjunctive: ['stau', 'stai', 'stea', 'stăm', 'stați', 'stea'],
    imperative: { s2: 'stai', p2: 'stați' },
    participle: 'stat',
    gerund: 'stând',
    longInfinitive: 'stare',
  },
  {
    infinitive: 'ști',
    group: 4,
    present: ['știu', 'știi', 'știe', 'știm', 'știți', 'știu'],
    imperfect: ['știam', 'știai', 'știa', 'știam', 'știați', 'știau'],
    perfectSimple: ['știui', 'știuși', 'știu', 'știurăm', 'știurăți', 'știură'],
    pluperfect: ['știusem', 'știuseși', 'știuse', 'știuserăm', 'știuserăți', 'știuseră'],
    subjunctive: ['știu', 'știi', 'știe', 'știm', 'știți', 'știe'],
    imperative: { s2: 'știi', p2: 'știți' },
    participle: 'știut',
    gerund: 'știind',
    longInfinitive: 'știre',
  },
  {
    infinitive: 'scrie',
    group: 3,
    present: ['scriu', 'scrii', 'scrie', 'scriem', 'scrieți', 'scriu'],
    imperfect: ['scriam', 'scriai', 'scria', 'scriam', 'scriați', 'scriau'],
    perfectSimple: ['scrisei', 'scriseși', 'scrise', 'scriserăm', 'scriserăți', 'scriseră'],
    pluperfect: ['scrisesem', 'scriseseși', 'scrisese', 'scriseserăm', 'scriseserăți', 'scriseseră'],
    subjunctive: ['scriu', 'scrii', 'scrie', 'scriem', 'scrieți', 'scrie'],
    imperative: { s2: 'scrie', p2: 'scrieți' },
    participle: 'scris',
    gerund: 'scriind',
    longInfinitive: 'scriere',
  },
];
