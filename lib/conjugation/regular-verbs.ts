/**
 * Verbe verificate a căror flexiune se poate genera din câteva forme de bază.
 *
 * Coloane: infinitiv, prezent 1sg, 2sg, 3sg, conjunctiv 3 (fără „să”), apoi, doar unde forma
 * nu iese după regulă:
 *   p6=prezentul 3pl            preda: p6=predau
 *   imp=tema imperfectului      crește: imp=creșt (creșteam)
 *   part=participiul            merge: part=mers
 *   ps=tema perfectului simplu  coace: ps=cops (copsei)
 *   ps3=aceeași temă la 3sg și la plural, dacă diferă   rade: ps=răs ps3=ras (răsei, rase)
 *   ger=gerunziul               crește: ger=crescând
 *   i2   imperativul 2sg este ca prezentul 2sg: mergi! (altfel este ca 3sg: crește!)
 *   imv=imperativul 2sg, dacă nu seamănă cu niciunul    face: imv=fă
 *   3p   verb folosit doar la persoana a III-a
 */
export const ALTERNATING_VERBS = `
adăuga adaug adaugi adaugă adauge
admira admir admiri admiră admire
adopta adopt adopți adoptă adopte
adora ador adori adoră adore
aduna adun aduni adună adune
afirma afirm afirmi afirmă afirme
afla aflu afli află afle
ajuta ajut ajuți ajută ajute
alerga alerg alergi aleargă alerge
amâna amân amâni amână amâne
anunța anunț anunți anunță anunțe
apăra apăr aperi apără apere
apăsa apăs apeși apasă apese
aplica aplic aplici aplică aplice
aproba aprob aprobi aprobă aprobe
arunca arunc arunci aruncă arunce
asculta ascult asculți ascultă asculte
asista asist asiști asistă asiste
ataca atac ataci atacă atace
accepta accept accepți acceptă accepte
băga bag bagi bagă bage
blestema blestem blestemi blestemă blesteme
boteza botez botezi botează boteze
bucura bucur bucuri bucură bucure
călca calc calci calcă calce
cânta cânt cânți cântă cânte
căpăta capăt capeți capătă capete
câștiga câștig câștigi câștigă câștige
certa cert cerți ceartă certe
chema chem chemi cheamă cheme
clarifica clarific clarifici clarifică clarifice
califica calific califici califică califice
combina combin combini combină combine
comanda comand comanzi comandă comande
compara compar compari compară compare
complica complic complici complică complice
comunica comunic comunici comunică comunice
confirma confirm confirmi confirmă confirme
considera consider consideri consideră considere
consulta consult consulți consultă consulte
consuma consum consumi consumă consume
contesta contest contești contestă conteste
convoca convoc convoci convoacă convoace
critica critic critici critică critice
culca culc culci culcă culce
cumpăra cumpăr cumperi cumpără cumpere
curăța curăț cureți curăță curețe
declara declar declari declară declare
descălța descalț descalți descalță descalțe
descheia deschei deschei descheie descheie
descuia descui descui descuie descuie
descurca descurc descurci descurcă descurce
deștepta deștept deștepți deșteaptă deștepte
determina determin determini determină determine
dezbrăca dezbrac dezbraci dezbracă dezbrace
discuta discut discuți discută discute
domina domin domini domină domine
elimina elimin elimini elimină elimine
evita evit eviți evită evite
exista exist exiști există existe
explica explic explici explică explice
exprima exprim exprimi exprimă exprime
freca frec freci freacă frece
fura fur furi fură fure
gusta gust guști gustă guste
identifica identific identifici identifică identifice
ierta iert ierți iartă ierte
ignora ignor ignori ignoră ignore
implica implic implici implică implice
implora implor implori imploră implore
împăca împac împaci împacă împace
împrumuta împrumut împrumuți împrumută împrumute
încălța încalț încalți încalță încalțe
încerca încerc încerci încearcă încerce
încheia închei închei încheie încheie
încuia încui încui încuie încuie
încurca încurc încurci încurcă încurce
indica indic indici indică indice
îndrepta îndrept îndrepți îndreaptă îndrepte
îngheța îngheț îngheți îngheață înghețe
îngropa îngrop îngropi îngroapă îngroape
îmbrăca îmbrac îmbraci îmbracă îmbrace
înălța înalț înalți înalță înalțe
înjura înjur înjuri înjură înjure
înmuia înmoi înmoi înmoaie înmoaie
înota înot înoți înoată înoate
insista insist insiști insistă insiste
însemna însemn însemni înseamnă însemne
însura însor însori însoară însoare
întârzia întârzii întârzii întârzie întârzie
înțepa înțep înțepi înțeapă înțepe
intra intru intri intră intre
întreba întreb întrebi întreabă întrebe
invita invit inviți invită invite
invoca invoc invoci invocă invoce
evoca evoc evoci evocă evoce
juca joc joci joacă joace
judeca judec judeci judecă judece
jura jur juri jură jure
justifica justific justifici justifică justifice
lăsa las lași lasă lase
lăuda laud lauzi laudă laude
lega leg legi leagă lege
legăna legăn legeni leagănă legene
lepăda lepăd lepezi leapădă lepede
lupta lupt lupți luptă lupte
mângâia mângâi mângâi mângâie mângâie
mărita mărit măriți mărită mărite
măsura măsor măsori măsoară măsoare
merita merit meriți merită merite
mesteca mestec mesteci mestecă mestece
mira mir miri miră mire
mișca mișc miști mișcă miște
modifica modific modifici modifică modifice
muia moi moi moaie moaie
multiplica multiplic multiplici multiplică multiplice
mușca mușc muști mușcă muște
mustra mustru mustri mustră mustre
nega neg negi neagă nege
număra număr numeri numără numere
observa observ observi observă observe
ocupa ocup ocupi ocupă ocupe
ordona ordon ordoni ordonă ordone
oua ou oui ouă ouă 3p
participa particip participi participă participe
pieptăna pieptăn piepteni piaptănă pieptene
pișca pișc piști pișcă piște
plimba plimb plimbi plimbă plimbe
ploua plou ploui plouă plouă 3p
practica practic practici practică practice
prefera prefer preferi preferă prefere
prepara prepar prepari prepară prepare
prezenta prezint prezinți prezintă prezinte
pronunța pronunț pronunți pronunță pronunțe
denunța denunț denunți denunță denunțe
provoca provoc provoci provoacă provoace
publica public publici publică publice
purta port porți poartă poarte
răbda rabd rabzi rabdă rabde
răsturna răstorn răstorni răstoarnă răstoarne
recita recit reciți recită recite
refuza refuz refuzi refuză refuze
renunța renunț renunți renunță renunțe
repara repar repari repară repare
repeta repet repeți repetă repete
respecta respect respecți respectă respecte
respira respir respiri respiră respire
rezista rezist reziști rezistă reziste
rezolva rezolv rezolvi rezolvă rezolve
ridica ridic ridici ridică ridice
ruga rog rogi roagă roage
sacrifica sacrific sacrifici sacrifică sacrifice
săpa sap sapi sapă sape
săruta sărut săruți sărută sărute
saluta salut saluți salută salute
scăpa scap scapi scapă scape
schimba schimb schimbi schimbă schimbe
scuipa scuip scuipi scuipă scuipe
scufunda scufund scufunzi scufundă scufunde
scula scol scoli scoală scoale
scutura scutur scuturi scutură scuture
seca sec seci seacă sece
semăna semăn semeni seamănă semene
separa separ separi separă separe
simplifica simplific simplifici simplifică simplifice
spânzura spânzur spânzuri spânzură spânzure
spera sper speri speră spere
speria sperii sperii sperie sperie
strâmba strâmb strâmbi strâmbă strâmbe
strecura strecor strecori strecoară strecoare
strica stric strici strică strice
striga strig strigi strigă strige
sufla suflu sufli suflă sufle
suna sun suni sună sune
supăra supăr superi supără supere
suporta suport suporți suportă suporte
tăia tai tai taie taie
termina termin termini termină termine
țipa țip țipi țipă țipe
transporta transport transporți transportă transporte
tremura tremur tremuri tremură tremure
turna torn torni toarnă toarne
uita uit uiți uită uite
umbla umblu umbli umblă umble
umfla umflu umfli umflă umfle
urca urc urci urcă urce
urla urlu urli urlă urle
usca usuc usuci usucă usuce
vărsa vărs verși varsă verse
vătăma vatăm vatămi vatămă vatăme
verifica verific verifici verifică verifice
vindeca vindec vindeci vindecă vindece
zgâria zgârii zgârii zgârie zgârie
apărea apar apari apare apară part=apărut i2
dispărea dispar dispari dispare dispară part=dispărut i2
durea dor dori doare doară part=durut ger=durând 3p
încăpea încap încapi încape încapă part=încăput ger=încăpând i2
părea par pari pare pară part=părut ger=părând i2
reapărea reapar reapari reapare reapară part=reapărut i2
scădea scad scazi scade scadă part=scăzut ger=scăzând
ședea șed șezi șade șadă part=șezut ger=șezând i2
zăcea zac zaci zace zacă part=zăcut ger=zăcând i2
ajunge ajung ajungi ajunge ajungă part=ajuns i2
arde ard arzi arde ardă part=ars
ascunde ascund ascunzi ascunde ascundă part=ascuns
așterne aștern așterni așterne aștearnă part=așternut
cerne cern cerni cerne cearnă part=cernut
concepe concep concepi concepe conceapă part=conceput
constrânge constrâng constrângi constrânge constrângă part=constrâns
convinge conving convingi convinge convingă part=convins
corespunde corespund corespunzi corespunde corespundă part=corespuns i2
crește cresc crești crește crească part=crescut imp=creșt ger=crescând
culege culeg culegi culege culeagă part=cules
cunoaște cunosc cunoști cunoaște cunoască part=cunoscut imp=cunoșt ger=cunoscând
curge curg curgi curge curgă part=curs i2
decide decid decizi decide decidă part=decis
depinde depind depinzi depinde depindă part=depins i2
distruge distrug distrugi distruge distrugă part=distrus
exclude exclud excluzi exclude excludă part=exclus
frânge frâng frângi frânge frângă part=frânt ps=frâns
geme gem gemi geme geamă part=gemut i2
împinge împing împingi împinge împingă part=împins
include includ incluzi include includă part=inclus
începe încep începi începe înceapă part=început
înfrânge înfrâng înfrângi înfrânge înfrângă part=înfrânt ps=înfrâns
întinde întind întinzi întinde întindă part=întins
întoarce întorc întorci întoarce întoarcă part=întors imp=întorc ger=întorcând
întrece întrec întreci întrece întreacă part=întrecut
înțelege înțeleg înțelegi înțelege înțeleagă part=înțeles
învinge înving învingi învinge învingă part=învins
linge ling lingi linge lingă part=lins
mulge mulg mulgi mulge mulgă part=muls
ninge ning ningi ninge ningă part=nins 3p
parcurge parcurg parcurgi parcurge parcurgă part=parcurs
paște pasc paști paște pască part=păscut imp=pășt ger=păscând
pătrunde pătrund pătrunzi pătrunde pătrundă part=pătruns
percepe percep percepi percepe perceapă part=perceput
petrece petrec petreci petrece petreacă part=petrecut
pretinde pretind pretinzi pretinde pretindă part=pretins
pricepe pricep pricepi pricepe priceapă part=priceput
rade rad razi rade radă part=ras ps=răs ps3=ras imp=răd ger=răzând i2
recunoaște recunosc recunoști recunoaște recunoască part=recunoscut imp=recunoșt ger=recunoscând
recurge recurg recurgi recurge recurgă part=recurs i2
roade rod rozi roade roadă part=ros imp=rod ger=rozând
sparge sparg spargi sparge spargă part=spart ps=spărs ps3=spars imp=spărg ger=spărgând
stoarce storc storci stoarce stoarcă part=stors imp=storc ger=storcând
strânge strâng strângi strânge strângă part=strâns
suge sug sugi suge sugă part=supt ps=sups
șterge șterg ștergi șterge șteargă part=șters
teme tem temi teme teamă part=temut
toarce torc torci toarce toarcă part=tors imp=torc ger=torcând
tunde tund tunzi tunde tundă part=tuns
ucide ucid ucizi ucide ucidă part=ucis ger=ucigând
umple umplu umpli umple umple part=umplut
unge ung ungi unge ungă part=uns
absolvi absolv absolvi absolvă absolve
ascuți ascut ascuți ascute ascută
conferi confer conferi conferă confere
descoperi descopăr descoperi descoperă descopere
despărți despart desparți desparte despartă
diferi difer diferi diferă difere
doborî dobor dobori doboară doboare
înghesui înghesui înghesui înghesuie înghesuie
înghiți înghit înghiți înghite înghită
împărți împart împarți împarte împartă
minți mint minți minte mintă
mirosi miros miroși miroase miroasă
omorî omor omori omoară omoare
pieri pier pieri piere piară i2
răsări răsar răsari răsare răsară i2
referi refer referi referă refere
repezi reped repezi repede repeadă
sorbi sorb sorbi soarbe soarbă
sprijini sprijin sprijini sprijină sprijine
aloca aloc aloci alocă aloce
circula circul circuli circulă circule
conserva conserv conservi conservă conserve
dezvolta dezvolt dezvolți dezvoltă dezvolte
încânta încânt încânți încântă încânte
inspira inspir inspiri inspiră inspire
îndruma îndrum îndrumi îndrumă îndrume
planifica planific planifici planifică planifice
recomanda recomand recomanzi recomandă recomande
tuna tun tuni tună tune
atribui atribui atribui atribuie atribuie
constitui constitui constitui constituie constituie
contribui contribui contribui contribuie contribuie
dezvălui dezvălui dezvălui dezvăluie dezvăluie
distribui distribui distribui distribuie distribuie
trebui trebuiesc trebuiești trebuie trebuiască p6=trebuie 3p
acorda acord acorzi acordă acorde
ara ar ari ară are
uda ud uzi udă ude
transfera transfer transferi transferă transfere
strănuta strănut strănuți strănută strănute
fluiera fluier fluieri fluieră fluiere
confunda confund confunzi confundă confunde
fulgera fulger fulgeri fulgeră fulgere
muta mut muți mută mute
comporta comport comporți comportă comporte
exporta export exporți exportă exporte
importa import imporți importă importe
înfrunta înfrunt înfrunți înfruntă înfrunte
persista persist persiști persistă persiste
mătura mătur mături mătură măture
murmura murmur murmuri murmură murmure
asigura asigur asiguri asigură asigure
alunga alung alungi alungă alunge
expira expir expiri expiră expire
transpira transpir transpiri transpiră transpire
conspira conspir conspiri conspiră conspire
aspira aspir aspiri aspiră aspire
imita imit imiți imită imite
excita excit exciți excită excite
incita incit inciți incită incite
dilata dilat dilați dilată dilate
constata constat constați constată constate
remarca remarc remarci remarcă remarce
dizolva dizolv dizolvi dizolvă dizolve
rezerva rezerv rezervi rezervă rezerve
replica replic replici replică replice
certifica certific certifici certifică certifice
revoca revoc revoci revocă revoce
răsuna răsun răsuni răsună răsune 3p
consista consist consiști consistă consiste 3p
costa cost coști costă coste 3p
lătra latru latri latră latre 3p
consta constau constai constă constea p6=constau 3p
preda predau predai predă predea p6=predau
reda redau redai redă redea p6=redau
preceda preced precezi precedă preceadă
succeda succed succezi succedă succeadă
căsca casc caști cască caște
dezvăța dezvăț dezveți dezvață dezvețe
îngrășa îngraș îngrași îngrașă îngrașe
înjunghia înjunghii înjunghii înjunghie înjunghie
înfuria înfurii înfurii înfurie înfurie
deochea deochi deochi deoache deoache
tinde tind tinzi tinde tindă part=tins
extinde extind extinzi extinde extindă part=extins
destinde destind destinzi destinde destindă part=destins
țese țes țeși țese țeasă part=țesut
conchide conchid conchizi conchide conchidă part=conchis
discerne discern discerni discerne discearnă part=discernut
decurge decurg decurgi decurge decurgă part=decurs 3p
scurge scurg scurgi scurge scurgă part=scurs
prelinge preling prelingi prelinge prelingă part=prelins 3p
drege dreg dregi drege dreagă part=dres
înfige înfig înfigi înfige înfigă part=înfipt ps=înfips
smulge smulg smulgi smulge smulgă part=smuls
răscoace răscoc răscoci răscoace răscoacă part=răscopt ps=răscops imp=răscoc ger=răscocând
sui sui sui suie suie
vârî vâr vâri vâră vâre
tăbărî tabăr taberi tabără tabere
bubui bubui bubui bubuie bubuie 3p
fâlfâi fâlfâi fâlfâi fâlfâie fâlfâie p6=fâlfâie 3p
mârâi mârâi mârâi mârâie mârâie p6=mârâie 3p
scârțâi scârțâi scârțâi scârțâie scârțâie p6=scârțâie
`;

/** Grupa I cu sufixul -ez: lucrez, lucrezi, lucrează. */
export const EZ_VERBS = `
adapta adresa agrea analiza anula apela aranja arhiva argumenta atenta avansa
calcula cerceta colabora colecta colora comenta completa concentra conecta conversa corecta dansa data decora demonstra deranja desena desemna dicta digitaliza
documenta dura efectua elabora evalua evolua examina exersa experimenta explora exploata
filma finaliza finanța forma formula fuma funcționa ghida imagina înainta înceta încuraja informa instala interpreta inventa investiga lansa
lucra lumina micșora motiva naviga nota ofta onora organiza oscila păstra parca
picta planta prelucra presa proba programa proiecta promova proteja protesta
raporta reacționa realiza rușina semna scana
studia sublinia aprecia suspecta telefona testa traversa trata ura urma utiliza
veghea vibra visa vizita vota
accelera administra anexa boxa cita compensa concura condensa credita debita delibera dispensa edita elibera evada fixa
ilustra invada înregistra întemeia mandata manevra marca opera pensa preleva proceda procrea recompensa recrea relata relaxa
scurta sugera taxa tolera
`;

/** Grupa a IV-a cu sufixul -esc / -ăsc: citesc, citești, citește. */
export const ESC_VERBS = `
aminti bănui birui călători cerși cheltui chinui cinsti ciocăni citi clăti
construi converti croi dărui defini dobândi dori dovedi
feri folosi găsi gândi ghici glumi grăbi greși hoinări hrăni iscăli iubi izbi izbucni izvorî
îmbogăți îmbolnăvi îmbunătăți împlini încălzi încetini înflori îngriji îngrozi înlocui
înnoi însoți întări întâlni întocmi înveseli jigni lămuri lipi lipsi liniști locui lovi lungi
mări mărturisi moșteni mulțumi munci murdări născoci nimeri numi obișnui obosi ocoli ocroti
odihni opri păcăli păcătui pândi părăsi păși păți păzi pedepsi pescui plăti plictisi porni
potrivi povesti prăbuși prăji pregăti prețui primi privi răni răpi răspândi răsplăti rătăci
reuși risipi rosti sărbători servi sfârși sfătui sili slăbi sluji socoti sosi stabili
stăpâni stârni strivi stropi suci șopti târî tipări topi trăi trezi uimi umili uni urmări
vesti viețui vopsi vorbi zâmbi zări zdrobi zidi
amărî instrui investi îmbătrâni întineri înverzi învesti pârî prelungi sfredeli toci trăsni tuși zăvorî
`;

/** Derivate care moștenesc flexiunea unei rădăcini din COMPOUND_ROOTS (irregular-verbs.ts). */
export const DERIVED_VERBS = `
reface desface preface satisface conduce produce reduce introduce traduce deduce induce seduce
readuce reproduce prezice interzice contrazice descrie înscrie prescrie subscrie transcrie rescrie
depune compune dispune expune impune opune propune supune presupune recompune repune suprapune
descompune apune conține obține menține susține reține întreține deține abține aparține prevedea revedea
întrevedea decădea recădea displăcea abate combate dezbate străbate răzbate zbate întrerupe corupe
erupe aprinde cuprinde desprinde surprinde întreprinde deprinde încrede revinde retrage extrage
sustrage atrage contrage distrage realege redeschide descoase preveni deveni reveni interveni
conveni proveni surveni redeveni parveni resimți presimți consimți adormi tresări surâde apleca
permite promite admite omite emite comite transmite remite demite compromite
`;
