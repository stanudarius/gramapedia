# Gramapedia

> Platformă educațională de gramatică română pentru elevi, construită ca site static și optimizată pentru căutare.

**Site:** https://gramapedia.ro

## Despre proiect

Gramapedia este site-ul static al clubului de gramatică **Gramapedia** (Colegiul Național „Gheorghe Lazăr”, București). Proiectul pune accent pe explicații clare, pagini rapide și infrastructură SEO verificabilă.

Aplicația este construită cu Next.js App Router, export static complet și este găzduită pe Cloudflare Workers Static Assets.

## Principii

- **Conținut verificat** — propunerile noi sunt salvate în content/pending-review/ și verificate de un profesor sau membru al clubului înainte de publicare.
- **SEO ca infrastructură** — meta taguri, URL-uri canonice, Open Graph și scheme JSON-LD sunt validate automat.
- **Conținut structurat** — dilemele și relațiile dintre ele sunt păstrate ca date, nu hardcodate în pagini individuale.
- **Reproductibilitate** — build-ul, verificările și publicarea sunt documentate și executabile din CLI.

## Dezvoltare locală

Necesită Node.js 22 sau mai nou, inclusiv pentru build și Wrangler.

    npm ci
    npm run dev

## Verificare și build

    npm run typecheck
    npm run lint
    npm run build
    npm run seo:validate

## Publicare

Proiectul folosește Cloudflare Workers Static Assets prin wrangler.jsonc.

Variabilele de producție:

    NEXT_PUBLIC_SITE_URL=https://gramapedia.ro
    NEXT_PUBLIC_CF_BEACON_TOKEN=...
    NEXT_PUBLIC_GA_ID=...

NEXT_PUBLIC_CF_BEACON_TOKEN și NEXT_PUBLIC_GA_ID sunt opționale; NEXT_PUBLIC_SITE_URL este necesară pentru build.

Deploy:

    npm run build
    npx wrangler deploy --config wrangler.jsonc

## CLI

### Calitate și SEO

| Comandă | Scop |
| --- | --- |
| npm run seo:validate | Validează title, meta description, canonical, H1, Open Graph și JSON-LD |
| npm run typecheck | Verifică tipurile TypeScript |
| npm run lint | Verifică regulile ESLint |
| npm run build | Generează exportul static |
| npm run seo:report | Generează raportul de pagini aflate în striking distance |

### Raport Google Search Console

Comanda citește performanța căutărilor web pentru proprietatea de domeniu `sc-domain:gramapedia.ro`. Activează Search Console API în proiectul Google Cloud și folosește un cont cu acces la proprietate. Pentru autentificare locală, configurează Application Default Credentials cu un client OAuth de tip Desktop și permisiunea de citire.

    gcloud auth application-default login --client-id-file=/cale/client-oauth.json --scopes=https://www.googleapis.com/auth/webmasters.readonly
    npm run seo:report -- --live

Poți folosi și un token OAuth prin variabila de mediu `GSC_ACCESS_TOKEN`. Raportul acoperă implicit 28 de zile și se încheie cu trei zile în urmă. Pentru un alt interval, adaugă `--start YYYY-MM-DD --end YYYY-MM-DD`. Rezultatele sunt salvate local în `reports/striking-distance-report.md`.

`npm run seo:report -- --data export.csv` citește un export local. Comanda fără argumente salvează datele simulate separat, în `reports/striking-distance-demo.md`. Exporturile CSV pot folosi antete în română sau engleză.

### Aprobare conținut

Conținutul nou trece prin fluxul:

pending-review → verificare umană → content/dilemmas/

| Comandă | Scop |
| --- | --- |
| npm run dilemma:pending | Listează propunerile care așteaptă verificarea |
| npm run dilemma:add | Creează o propunere nouă |
| npm run dilemma:approve | Mută local un draft aprobat și actualizează indexul |
| npm run data:migrate | Regenerează indexul JSON din Markdown |

`dilemma:add` și `dilemma:approve` refuză suprascrierea. `npm run data:migrate -- --check` verifică dacă indexul corespunde fișierelor Markdown, fără să scrie nimic.

### Analiză și mentenanță

| Comandă | Scop |
| --- | --- |
| npm run data:gap | Compară lista de propuneri cu dilemele publicate |
| npm run data:diff | Compară perechile simple din ghidul dexonline cu baza locală |
| npm run exam:review | Verifică acoperirea temelor de examen |

Rapoartele se generează în `reports/`. `data:diff -- --offline` folosește lista locală. `data:gap -- --draft-missing` și `data:diff -- --draft-new` creează doar drafturi din lista locală cu explicații. `exam:review -- --tag-cards` actualizează etichetele numai la cerere, iar `--exam-date YYYY-MM-DD` adaugă data furnizată în raport.

## Deployment

Site-ul de producție este disponibil la https://gramapedia.ro.

## Verificare înainte de publicare

Instalează browserul folosit de testele UI după instalarea dependențelor:

    npx playwright install chromium

Rulează toate verificările locale:

    npm run check

Comanda execută lint, testele deterministe, build-ul, validarea SEO și testele UI.
Testele UI pornesc automat exportul static pe portul local 8766.
Pentru Chrome instalat local, se poate folosi `PLAYWRIGHT_CHANNEL=chrome npm run check`.

Testele care consultă serviciul extern Dexonline se rulează separat:

    npm run test:dictionary:live

Stilurile sunt organizate în `app/styles/`. Ordinea importurilor din
`app/globals.css` păstrează cascada existentă. Tipurile conținutului sunt în
`lib/content-types.ts`, iar validarea comună pentru încărcare și publicare
este în `lib/content-validation.mjs`.

`npm run test:hosting` verifică exportul existent în runtime-ul local Cloudflare:
legătura ASSETS, răspunsurile 404, redirecționările permanente și canonicalele.
Este inclus în `npm run check`, după build. Selecțiile tematice de grile sunt
în `lib/quiz-topics.ts`; ID-urile sunt validate prin testele de conținut.

Băncile identice de grile au o singură pagină. `postbuild` generează redirecționări
301 în `out/_redirects`, păstrând integral selecția de întrebări; lecțiile și sitemapul
folosesc destinația comună. Selecțiile revizuite din `lib/quiz-topics.ts` rămân separate.
