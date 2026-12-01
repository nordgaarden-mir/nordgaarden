# Nordgården – eksamensprojekt (Multimediedesign, 4. semester)

Astro + React · Supabase · Netlify · GitHub · VS Code

## Sitemap

### Webstedets sider

```mermaid
flowchart TD
    HOME["/ – Forside"]

    STAY["/ophold – Ophold & tilbud"]
    STAY_VEN["/ophold/venneophold"]
    STAY_FAMILY["/ophold/familieophold"]

    APARTMENTS["/lejligheder"]
    APARTMENT["/lejligheder/[slug]"]

    ACTIVITIES["/aktiviteter"]
    ABOUT["/om-nordgaarden"]
    FAQ["/faq"]

    HOME --> STAY
    STAY --> STAY_VEN
    STAY --> STAY_FAMILY

    HOME --> APARTMENTS
    APARTMENTS --> APARTMENT

    HOME --> ACTIVITIES
    HOME --> ABOUT
    HOME --> FAQ

    STAY -. planlagt .-> APARTMENTS
    APARTMENTS -. planlagt .-> ACTIVITIES
```

**Status indtil videre:**

- ✅ Projekt er sat op med Astro og React
- ✅ Header, footer og global layout er oprettet
- ✅ Forside (`/`) findes som Astro-side
- 🚧 De øvrige ruter er planlagt og følger menuens links
- 🚧 Lejligheds-, opholds- og aktivitetsindhold skal kobles til Supabase

Når dynamic routes som `/ophold/[slug]` og `/lejligheder/[slug]` oprettes, viser de individuelle ophold eller lejligheder baseret på URL'ens slug.

### Projektstruktur

```mermaid
flowchart TD
    SRC[src/]

    PAGES[src/pages]
    LAYOUTS[src/layouts]
    COMPONENTS[src/components]
    LIB[src/lib]
    STYLES[src/styles]

    SRC --> PAGES
    SRC --> LAYOUTS
    SRC --> COMPONENTS
    SRC --> LIB
    SRC --> STYLES

    PAGES --> INDEX["index.astro – /"]
    PAGES -. fremtidige sider .-> ROUTES["ophold/, lejligheder/, aktiviteter/, faq/"]

    LAYOUTS --> LAYOUT[Layout.astro]

    COMPONENTS --> HEADER[A_Header]
    COMPONENTS --> HOME[B_Forside]
    COMPONENTS --> STAY[C_Ophold]
    COMPONENTS --> APARTMENTS[D_Lejligheder]
    COMPONENTS --> APARTMENT[E_Lejlighed]
    COMPONENTS --> ACTIVITIES[F_Aktiviteter]
    COMPONENTS --> CONCEPT[G_Koncept]
    COMPONENTS --> FAQCOMP[H_Faq]
    COMPONENTS --> FOOTER[I_Footer]
    COMPONENTS --> GLOBAL[J_Global]

    LIB --> SUPABASE[supabase.js]
    STYLES --> CSS[global.css]
```

**Komponentområder:**

- `A_Header` – header og navigation på alle sider
- `B_Forside` – sektioner specifikt til forsiden
- `C_Ophold` – opholdssider, bygger primært på globale komponenter
- `D_Lejligheder` – oversigt over lejligheder
- `E_Lejlighed` – en enkelt lejligheds side
- `F_Aktiviteter` – aktivitetssiden
- `G_Koncept` – fortælling/konceptsektioner
- `H_Faq` – FAQ-siden
- `I_Footer` – footer på alle sider
- `J_Global` – genbrugelige sektioner, knapper, kort, tekst og billeder

## Kom i gang

```bash
npm install
npm run dev
```
Åbn http://localhost:4321

## Hvad er sat op

- **Astro** med **React** slået til (`astro.config.mjs`)
- **Supabase**-forbindelse klar i `src/lib/supabase.js` – nøglerne skal i `.env` (kopiér `.env.example`)
- **Netlify** bygger fra `netlify.toml`
- Én side (`src/pages/index.astro`) og ét layout (`src/layouts/Layout.astro`)
- Globale header- og footerkomponenter
- Responsive breakpoints: mobil under 768 px, tablet 768–1023 px og desktop fra 1024 px

## Sådan bruger man komponenterne

- Nye sider: læg en `.astro`-fil i `src/pages/` – filnavnet bliver URL'en.
- Komponenter: `.astro` til indhold, `.jsx` (React) til det, der skal reagere på klik/input.
- En React-komponent skal have et `client:`-direktiv for at virke interaktivt i en Astro-side, fx `<MinKomponent client:load />`.

## Arbejdsgang

```bash
git checkout main && git pull
git checkout -b feature/navn
# ... kod ...
git add . && git commit -m "Hvad du lavede"
git push -u origin feature/navn
```

Opret pull request på GitHub → en anden gennemgår → merge.


