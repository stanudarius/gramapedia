# Gramapedia

> Clubul de gramatică al Colegiului Național „Gheorghe Lazăr” din București.

[gramapedia.ro](https://gramapedia.ro)

## Despre proiect

Când scriem „să fii” și când scriem „să fi”? Pe Gramapedia găsești regula, o vezi aplicată în exemple și poți exersa cu întrebări pe aceeași temă.

## Ce găsești pe site

- **Dileme** — întrebări despre forme ușor de confundat, cu răspunsuri și exemple.
- **Teorie** — lecții de fonetică, vocabular, morfologie și sintaxă.
- **Grile** — exerciții pe teme, cu verificarea răspunsului pe loc.
- **Conjugare** — cauți un verb la infinitiv sau pornești de la o formă precum „așază”.
- **Dicționar** — consulți definiții din DEX și verifici în DOOM cum se scrie un cuvânt.

## Tehnologii

Next.js · React · TypeScript · Tailwind CSS · Cloudflare Workers

## Pornire locală

Ai nevoie de Node.js 22 sau mai nou. Din directorul proiectului, rulează:

```sh
npm ci
npm run dev
```

Deschide [localhost:3000](http://localhost:3000) în browser.

## Comenzi

| Comandă | Ce face |
| --- | --- |
| `npm run dev` | Pornește site-ul local. |
| `npm run build` | Generează paginile site-ului în `out/`. |
| `npm run lint` | Verifică sursele cu ESLint. |
| `npm test` | Rulează testele rapide, fără să compileze site-ul. |
| `npm run check` | Compilează site-ul și rulează toate verificările din GitHub Actions. |

Înainte de prima rulare a testelor de interfață, instalează Chromium cu `npx playwright install chromium`.

## Structura proiectului

```text
app/                Paginile site-ului și stilurile lor
components/         Componentele interfeței, câte un director pentru fiecare zonă a site-ului
hooks/              Stările păstrate în browser și copierea în clipboard
content/            Dilemele, lecțiile și grilele
lib/content/        Citirea și verificarea conținutului
lib/conjugation/    Tabelele de verbe și conjugarea
lib/dictionary/     Căutarea în dicționar
lib/accounts/       Conturile și accesul la lecțiile plătite
lib/seo/            Metadatele și datele structurate ale paginilor
scripts/            Comenzi pentru întreținerea conținutului
tests/unit/         Testele de conținut, conjugare, dicționar și comenzi
tests/worker/       Testele de redirecționare, conturi și acces
tests/ui/           Testele de interfață
worker.ts           Codul care servește site-ul în Cloudflare
```
