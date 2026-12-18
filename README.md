# Nordgården – eksamensprojekt (Multimediedesign, 4. semester)

Astro + React · Supabase · Netlify · GitHub · VS Code

## Sitemap

### Webstedets sider

```mermaid
flowchart TD
    HOME["/ – Forside"]

    STAYS["/ophold – videresender til første ophold"]
    STAY["/ophold/[slug] – ét ophold<br/>basisophold, venneophold, outdoor,<br/>ro-til-to, bondegaardsferie, digital-detox"]

    APARTMENTS["/lejligheder – Lejligheder"]
    APARTMENT["/lejligheder/[slug] – én lejlighed"]

    ACTIVITIES["/aktiviteter"]
    ABOUT["/om-nordgaarden"]
    FAQ["/faq"]

    B1["/booking – 1. Ophold og datoer"]
    B2["/booking/lejlighed – 2. Lejlighed"]
    B3["/booking/tilkob – 3. Tilkøb"]
    B4["/booking/bekraeftelse – 4. Bekræftelse"]

    HOME --> STAYS --> STAY
    HOME --> APARTMENTS --> APARTMENT
    HOME --> ACTIVITIES
    HOME --> ABOUT
    HOME --> FAQ

    HOME --> B1
    STAY -- "Book (ophold valgt på forhånd)" --> B1
    APARTMENT --> B1
    B1 --> B2 --> B3 --> B4
```

`/ophold/[slug]` og `/lejligheder/[slug]` er dynamiske ruter. De bygges ud fra `src/data/ophold.js` og `src/data/lejligheder.js`, så der kommer én side pr. ophold og pr. lejlighed.

### Projektstruktur

```mermaid
flowchart TD
    SRC[src/]

    PAGES[src/pages]
    LAYOUTS[src/layouts]
    COMPONENTS[src/components]
    DATA[src/data]
    LIB[src/lib]
    STYLES[src/styles]

    SRC --> PAGES
    SRC --> LAYOUTS
    SRC --> COMPONENTS
    SRC --> DATA
    SRC --> LIB
    SRC --> STYLES

    PAGES --> ROUTES["index, ophold/, lejligheder/, aktiviteter,<br/>om-nordgaarden, faq/, booking/"]
    LAYOUTS --> LAYOUT[Layout.astro]
    DATA --> CONTENT["ophold, lejligheder, aktiviteter,<br/>booking, faq, forside, historie, kontakt"]
    LIB --> LIBFILES["booking.js · bookingApi.js · supabase.js"]
    STYLES --> CSS[global.css]
```

**Mapper:**

- `src/pages/` – én fil pr. side/URL
- `src/layouts/Layout.astro` – fælles `<head>` (titel, beskrivelse, fonte), header og footer
- `src/components/` – alle komponenter, opdelt efter side (se nedenfor)
- `src/data/` – alt indhold: tekster, priser, billeder, ophold, lejligheder, aktiviteter. Indhold rettes her, ikke i komponenterne
- `src/lib/` – logik uden udseende: udregning af priser og datoer (`booking.js`) og forbindelsen til Supabase (`bookingApi.js`, `supabase.js`)
- `src/styles/global.css` – farver, fonte, typografi og layout (`.container`, `.section`)
- `public/` – billeder og andre filer, der vises, som de er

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
- `K_Booking` – de fire bookingtrin og deres fælles dele (kalender, sidebar, kvittering)

## Terminal installationer

```bash
npm install
npm run dev
```

Åbn http://localhost:4321

## Miljøvariabler

Opret en `.env`-fil i roden med disse to navne (værdierne findes i Supabase under Project Settings → API):

```
PUBLIC_SUPABASE_URL=
PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```

`.env` må **aldrig** committes. Brug kun den offentlige nøgle, aldrig `service_role`/secret-nøglen.

## Hvad er sat op

- **Astro 7** bygger alle sider på forhånd til HTML
- **React** bruges kun som "øer", hvor noget skal reagere på klik (booking, gallerier, filtre, opholdsvælger)
- **Supabase** gemmer bookingerne (se "Sådan virker bookingen")
- **Netlify** bygger fra `netlify.toml`. Siden sendes med `X-Robots-Tag: noindex`, så den ikke vises i søgemaskiner (skoleprojekt)
- **Breakpoints:** primært 600 px (mobil), 800 px (typografi) og 1000 px (bookingens sidebar bliver til bjælke). Hele siden har en maks-bredde på 1920 px, indholdet 1240 px

## Sådan virker bookingen

1. **Trin 1–3** (ophold og datoer → lejlighed → tilkøb): valgene gemmes i `sessionStorage`, så de huskes mellem trinene og ved genindlæsning, men forsvinder, når fanen lukkes. Priserne udregnes i `src/lib/booking.js`.
2. **Optagede datoer** hentes fra Supabase (`booked_periods`), så kalenderen kun viser ledige dage.
3. **Trin 4** sender bookingen til Supabase via `src/lib/bookingApi.js`, den eneste fil, hvor en booking forlader browseren. Databasefunktionen `create_booking` tjekker selv, at lejligheden stadig er ledig (reglen `no_overlap`).
4. Bagefter vises "Tak for din booking" med kvitteringen.

**Begrænsning:** prisen regnes i browseren og gemmes, som den er. I et rigtigt produkt skulle databasen regne prisen igen.

## Lighthouse og tilgængelighed

Resultater fra Lighthouse-testen (12 sider): Performance 91–100 · Accessibility 96–100 · Best Practices 96–100 · SEO 54 (lav med vilje pga. `noindex`).

Rettet efter testen:

- **Kontrast:** kalenderdage, titler på det grønne bookingtrin og opholdslisten på forsiden har nu mindst 4,5:1 (eller 3:1 for stor/fed tekst)
- **Overskriftsrækkefølge:** kvitteringen i trin 4 springer ikke længere et niveau over
- **Fonte:** Google Fonts hentes i ét kald med `preconnect` i stedet for tre `@import`
- **Billeder:** hero-billedet hentes først (`fetchpriority="high"`), billeder længere nede venter (`loading="lazy"`)
- **Meta description** på alle sider
- **404-fejl** i konsollen fjernet (gamle billedstier)

## Arbejder videre med

Den fulde liste med detaljer står i [docs/tjekliste.md](docs/tjekliste.md). Samt i dokumentaationsrapporten.

**Prioriteret**

- Aktiviteter: ændr rækkefølgen på "Ugen er afholdt – se billeder fra tidligere aktiviteter"
- Aktiviteter: aktivitetsbillederne i et grid, så de flugter med aktiviteterne
- Forside: "Find vej" ned i footeren med bølgede kanter + "Find vej"-link ved titlen på praktisk information
- Booking: lejlighedsbilleder som galleri med zoom i trin 2 (idé: genbrug `ImageGallery.jsx` i en `<dialog>`)

**Øvrigt**

- Ophold: udvid "Inkluderet", så det også viser, hvad der er i lejlighederne
- Aktiviteter: billede i "Følg os", billederne under ugetallet og en disclaimer om tilmelding
- Lighthouse: konvertér de sidste JPEG/PNG-billeder til webp, og tjek "ens links med forskellige formål" på forsiden

## Arbejdsgang i terminal

```bash
git checkout main && git pull
git checkout -b feature/navn
# ... kod ...
git add . && git commit -m "Hvad du lavede"
git push -u origin feature/navn
```

## Arbejdsgang i branching

```
main --> opret branch
**brug altid forklarende titler, saa alle ved hvad man finder i branchen**
# ... kod ...
*færdig* --> commit med besked
publish branch og merge på github
main --> sync changes
```
