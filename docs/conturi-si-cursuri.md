# Conturile Gramapedia și primul curs cu plată

## Ce poate face un cursant astăzi

Cu serviciile de cont configurate, cursantul poate crea un cont, se poate conecta și își poate închide sesiunea de pe dispozitivul curent. Cu serviciul de lecții configurat, aplicația poate livra textul unei lecții celui care are deja permisiunea potrivită. Aici se oprește traseul implementat. Cursantul nu are încă de unde să cumpere un curs sau să regăsească o achiziție după ce se conectează din nou.

Auditul din 5 decembrie 2026 acoperă codul, configurația din proiect și testele locale. Configurația din Git nu declară baza de conturi sau spațiul privat pentru lecții. Setările efective din contul Cloudflare și dintr-un serviciu de plăți nu au fost verificate.

## Contul cursantului

Pagina `/cont/` trimite cursantul la furnizorul de identitate pentru înscriere sau conectare. La întoarcere, Gramapedia verifică răspunsul semnat și creează profilul în D1. La vizitele următoare îl recunoaște după furnizor și după identificatorul stabil primit de la acesta. Astfel, o schimbare a adresei de e-mail la același furnizor păstrează contul. Gramapedia salvează adresa numai dacă furnizorul a confirmat-o.

Browserul primește un cookie de sesiune valabil opt ore. Baza de date păstrează doar amprenta criptografică a valorii din cookie. Deconectarea închide sesiunea curentă în D1 și șterge cookie-urile locale. Furnizorul poate păstra propria sesiune, un detaliu important pe un calculator folosit de mai mulți elevi. Logica se găsește în [autentificare](../lib/accounts/accounts.ts), [sesiuni](../lib/accounts/account-sessions.ts) și [schema bazei de date](../migrations/accounts/0001_accounts.sql).

### Configurarea unui mediu de test

| Setare în Worker | Ce trebuie completat |
| --- | --- |
| `ACCOUNTS` | Baza D1 pentru conturi și sesiuni. Setează `migrations_dir` la `migrations/accounts` și aplică migrarea în baza aleasă. |
| `ACCOUNT_ORIGIN` | Adresa HTTPS exactă a site-ului, fără bara finală. |
| `OIDC_ISSUER` și `OIDC_CLIENT_ID` | Adresa HTTPS a furnizorului OpenID Connect și identificatorul aplicației înregistrate la acesta. |
| `OIDC_CLIENT_SECRET` | Secretul aplicației web, păstrat în Cloudflare. Metoda de autentificare folosită este `client_secret_post`. |
| `ACCOUNT_FLOW_KEY` | Cheie secretă de 32 de octeți aleatorii, în format base64url. Protejează datele temporare folosite la conectare. |

Înregistrează la furnizor adresa exactă la care revine browserul după autentificare. Pentru domeniul principal este `https://gramapedia.ro/api/cont/callback/`. Furnizorul trebuie să publice cheile de verificare și să accepte Authorization Code cu PKCE S256. Butonul „Creează un cont” folosește `prompt=create`. Înainte de lansare, verifică înscrierea, confirmarea adresei, recuperarea contului și schimbarea utilizatorului cu furnizorul ales, inclusiv de pe telefon. Testele din proiect folosesc un furnizor simulat.

## Cine poate citi o lecție

Workerul primește cererea `GET /api/cursuri/<curs>/lectii/<lectie>/` și verifică permisiunea înainte să citească fișierul `<curs>/lectii/<lectie>.md` din R2. Trimite textul ca `text/plain` și cere browserului și serviciilor intermediare să nu păstreze răspunsul în cache. O lecție pusă în `public/` sau inclusă în exportul static devine publică. Spațiul R2 destinat cursurilor trebuie să aibă accesul public dezactivat atât pe subdomeniul `r2.dev`, cât și pe orice domeniu asociat. [Codul care servește lecția](../lib/accounts/course-lessons.ts) · [Accesul public în R2](https://developers.cloudflare.com/r2/buckets/public-buckets/).

Workerul are nevoie de legătura R2 `COURSE_CONTENT`, de numele emitentului în `PAID_ACCESS_ISSUER` și de cheia publică ES256 în format PEM/SPKI în `PAID_ACCESS_PUBLIC_KEY`. Contractul existent prevede un cookie `__Host-gramapedia-access`, cu atributele `Secure; HttpOnly; SameSite=Lax; Path=/`. Dovada semnată include tipul `gramapedia-access+jwt`, audiența `gramapedia-paid-content`, emitentul, ID-ul contului în `sub`, momentul emiterii și expirării și lista `grants`. Lecția cere permisiunea `course:<curs>`. Codul recunoaște și formatul `feature:<nume>`, dar nicio funcție cu plată nu îl folosește în prezent. [Verificarea semnăturii și a permisiunilor](../lib/accounts/paid-access.ts).

## Ce împiedică prima vânzare

| Prioritate | Constatare | Ce înseamnă pentru cursant |
| --- | --- | --- |
| Înainte de încasări | Schema D1 conține doar conturi și sesiuni. Lipsesc comenzile, plățile și evidența drepturilor de acces. | După o plată, site-ul nu ar putea stabili ce curs a cumpărat elevul, nici dacă i s-au restituit banii. |
| Înainte de încasări | Când lipsește legătura `ACCOUNTS`, dar R2 și verificarea semnăturii sunt configurate, ruta acceptă o permisiune validă fără sesiune. Acest mod are propriul test. | Pentru vânzarea pe cont, ruta ar trebui să se închidă dacă baza lipsește. Cu baza prezentă, codul verifică deja că sesiunea și permisiunea aparțin aceleiași persoane. |
| Înainte de încasări | Codul verifică o dovadă emisă în ultimele 15 minute. În aplicație lipsește serviciul care o emite sau o reînnoiește. Deconectarea și o nouă conectare șterg cookie-ul de acces. | Cursantul are nevoie de acces și a doua zi, de pe alt dispozitiv. După o rambursare, o dovadă deja emisă poate rămâne valabilă până la expirare, în limita celor 15 minute. |
| Înainte de încasări | Există o adresă care livrează Markdown. Lipsesc catalogul, cuprinsul, pagina de lectură și lista cursurilor cumpărate. | Un răspuns corect al serverului nu este suficient pentru ca elevul să găsească prima lecție sau să treacă la următoarea. |
| Înainte de deschiderea conturilor | Erorile de conectare primesc un mesaj general. Două înscrieri sau conectări pornite în file diferite folosesc același cookie temporar, iar a doua încercare o poate întrerupe pe prima. | Verifică revenirea după anulare, conexiune întreruptă și folosirea mai multor file. Pregătește mesaje de reluare și o cale de diagnostic pentru echipă, fără a înregistra coduri de autentificare sau cookie-uri. |

Testele verifică păstrarea identității la reconectare, ignorarea unui e-mail neconfirmat, închiderea sesiunii și refuzul unei permisiuni emise pentru alt cont. Pentru lecții verifică și respingerea unei dovezi expirate sau semnate cu altă cheie, înainte de citirea fișierului. Ele folosesc identități, chei și lecții de test. [Teste pentru conturi](../tests/worker/accounts.test.mjs) · [Teste pentru lecții și găzduire](../tests/worker/paid-access.test.mjs).

## În ce ordine aș pregăti primul curs

Ipoteza de lucru este un curs cumpărat printr-o singură plată. Durata accesului, prețul și furnizorii rămân de ales.

1. **Pregătește cursul și contul de test.** Stabilește titlul, descrierea, prețul, moneda, durata accesului și ordinea lecțiilor. Dă fiecărui curs un identificator stabil. Publică prezentarea și, dacă dorești, o lecție de probă. Păstrează separat materialele cumpărate, inclusiv fișierele atașate. Configurează un furnizor real de identitate, D1 și R2 într-un mediu de test.
2. **Ține evidența cumpărăturilor.** Leagă fiecare comandă de ID-ul contului Gramapedia și de curs. Păstrează suma și moneda de la momentul comenzii, referința plății și starea ei. Înregistrează separat dreptul de acces, cu data acordării și, după caz, data expirării sau a retragerii. Această evidență permite refacerea accesului când cursantul schimbă dispozitivul.
3. **Leagă plata de comandă.** După conectare, serverul stabilește prețul din catalog și deschide pagina de plată a procesatorului. La confirmarea transmisă direct de procesator, verifică semnătura, comanda, suma, moneda și starea plății. Salvează identificatorul notificării și acordă accesul o singură dată, inclusiv dacă notificarea sosește de două ori. Pagina pe care revine cumpărătorul afișează starea comenzii, chiar dacă procesatorul confirmă plata mai târziu. Un exemplu de astfel de integrare se găsește în [documentația Stripe despre confirmarea comenzilor](https://docs.stripe.com/checkout/fulfillment) și [notificările de plată](https://docs.stripe.com/webhooks).
4. **Deschide lecțiile din „Cursurile mele”.** Pentru prima versiune aș verifica sesiunea și dreptul de acces direct în D1 la fiecare cerere de lecție. Workerul consultă deja D1 pentru sesiune. Aceeași bază poate decide imediat și accesul după cumpărare, expirare sau rambursare. Această variantă presupune adaptarea rutei actuale și elimină nevoia de a opera un emitent separat pentru dovezile de 15 minute. Construiește apoi cuprinsul și pagina de lectură pentru telefon și calculator. Păstrarea progresului poate veni după prima vânzare.
5. **Pregătește rambursările și asistența.** Leagă rambursarea de comanda inițială și aplică regula de acces aleasă pentru rambursări integrale, parțiale și plăți contestate. O notificare de plată întârziată trebuie să păstreze decizia deja luată asupra unei rambursări. Echipa trebuie să poată găsi comanda după număr și să vadă dacă plata apare și la procesator. Orice corecție manuală trebuie consemnată. Stabilește cine răspunde cumpărătorului, ce documente primește și cum poate cere ajutor, ștergerea contului sau restituirea banilor. Clarifică separat condițiile de vânzare și facturarea aplicabile înainte de încasări.

Înainte de lansare, fă o probă de restaurare a evidenței comenzilor și setează o alertă pentru plățile confirmate care au rămas fără acces acordat. Configurația Cloudflare din proiect activează jurnalele de cereri. Verifică în mediul de test ce se păstrează din adresa de întoarcere după autentificare și cine poate consulta acele date. [Configurația Workerului](../wrangler.jsonc).

### Proba de lansare

În mediul de test al procesatorului, parcurge o cumpărare de pe telefon cu două conturi diferite. Primul cumpără și poate citi cursul inclusiv după deconectare și reconectare pe alt dispozitiv. Al doilea primește un refuz când deschide direct aceeași lecție. Închide și fereastra de plată imediat după confirmare și verifică dacă primul cont primește totuși acces.

Repetă proba cu o plată refuzată, una în așteptare și o notificare duplicată. Verifică dacă o plată confirmată acordă o singură înscriere, dacă o rambursare retrage accesul potrivit politicii alese și dacă echipa poate identifica fiecare caz după numărul comenzii. Dezactivează legătura cu D1 în mediul de test și verifică dacă lecția rămâne privată. Acestea sunt criteriile propuse pentru lansare.
