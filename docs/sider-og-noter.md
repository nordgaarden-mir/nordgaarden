# Nordgården – sider, ændringer og eksamensnoter

Samlet oversigt over alt, der er bygget. For hver side står der, hvad den indeholder, hvad der er ændret i fælles kode, hvad I skal være opmærksomme på, og hvad der er godt at kunne forklare til eksamen.

---

## 1. Overblik

### Teknik
- **Astro 7** bygger alle sider på forhånd til HTML (`npm run build` giver 18 sider).
- **React 19** bruges kun som "øer" der, hvor noget skal reagere på klik. Det er filterlisten, galleriet, opholdsvælgeren og bookingen.
- **`client:load`** henter JavaScript med det samme. Bruges øverst på siden og til formularer.
- **`client:visible`** henter JavaScript først, når sektionen kommer ind på skærmen.
- **En React-komponent uden `client:`** bliver bare til HTML uden JavaScript. Det gælder f.eks. Accordion og StayDetail.
- **Alias:** `@/` betyder `src/`, f.eks. `@/components/...`.

### Mappestruktur
| Mappe | Indhold |
|---|---|
| `src/pages/` | Én fil pr. side/URL |
| `src/components/A_Header` … `I_Footer` | Komponenter pr. side, nummereret efter sektionernes rækkefølge |
| `src/components/J_Global/` | Fælles komponenter (`Komponenter/`) og sektioner (`Sektioner/`) |
| `src/components/K_Booking/` | Bookingens 4 trin + fælles bookingkomponenter |
| `src/data/` | Alt indhold (tekster, priser, lister) |
| `src/lib/` | Logik uden HTML (booking-regler, datoer, priser) |
| `src/styles/global.css` | Farver, typografi, layout-variabler |

### Datafiler
| Fil | Indhold |
|---|---|
| `forside.js` | Oplevelser, faciliteter, tal, anmeldelser, collage |
| `ophold.js` | **Alle** ophold. Bruges af forside, opholdssider og booking |
| `lejligheder.js` | Lejligheder, filtre, inkluderet/tilkøb, opholdstyper |
| `aktiviteter.js` | Aktivitetsplan pr. uge, collage, aktiviteter der kan tilkøbes |
| `booking.js` | Optagede datoer, særlige datoer, tilkøb, gæstegrænser |
| `faq.js` | FAQ-kategorier og spørgsmål |
| `historie.js` | Om os: "Konceptet bag" og tidslinjen |
| `kontakt.js` | E-mail, telefon, adresse, sociale medier, genveje, partnere |

**Princip:** Teksterne ligger i data og ikke i HTML'en. Komponenterne laver `.map()` over listerne. Det betyder, at listerne senere kan komme fra en database uden at ændre komponenterne.

### Typografi og farver (`global.css`)
- **Farver som variabler:** `--color-main-brown`, `--color-main-green`, `--color-main-blue`, `--color-main-sand`, `--color-contrast-red`, `--color-contrast-green`, `--color-contrast-blue`, `--color-booking`, `--color-grey`.
- **Layout:** `--gutter` (luft i siderne), `--max-width` (1240px) og `--section-space`. `.container` centrerer indholdet, og `.section` giver luft over og under.
- **Tekstklasser:** `text-display`, `text-display-sm`, `text-heading-lg`, `text-heading-sm`, `text-body`, `text-lead`, `text-number` m.fl. Alle bliver mindre på mobil (under 800px).
- **Tilføjet undervejs:**
  - `.text-heading-lg` uden farve. Den arver sektionens farve.
  - `.text-number-xl` (250px): ugenummer og tidslinje-tal.
  - `.text-display-xl` (300px): "FAQ"-bogstaverne.
- **Hjælpeklasser:**
  - `.caps` giver versaler.
  - `.visually-hidden` skjuler tekst for øjet, men skærmlæsere læser den op.

### Git-arbejdsgang
1. Lav en gren pr. side ud fra `forside`: `git switch -c navn`.
2. Commit på grenen.
3. Gå tilbage: `git switch forside` og merge: `git merge navn`. Det var "fast-forward" hver gang, fordi `forside` ikke havde ændret sig imens.
4. Slet grenen: `git branch -d navn`.
5. Til sidst: push `forside` og lav en PR til `main`. Det er gjort med PR #7.

Advarslerne "LF will be replaced by CRLF" handler kun om linjeskift på Windows og kan ignoreres.

---

## 2. Fælles komponenter

| Komponent | Hvad | Props |
|---|---|---|
| `Layout.astro` | Ramme om alle sider | `title`, `headerOverlay`, `back`, `footerTone` |
| `Header.astro` | Logo + burgermenu (`<dialog>`) | `overlay`, `back` (tilbage-link + logo i midten) |
| `BackLink.astro` | "← Tilbage" | `href`, `label`, `eyebrow` |
| `Footer.astro` | Footer | `tone`: `green` / `dark` |
| `PageHero.astro` | Hero til undersider | `title`, `text`, `image` (valgfri), `link` |
| `SectionTitle.astro` | Overskrift | `as` (h1/h2/h3), `variant` (display/display-sm/heading), `tone` |
| `TextLink.astro` | Understreget serif-link | `href`, `color`, `srText` |
| `Button.astro` | Pille-knap/link | `href`, `variant`, `size` (md/lg), `full` |
| `Chip.astro` / `Chip.jsx` | Piller: faner, filtre, dropdown | `variant`, `pressed` |
| `WavyBox.astro` | Boks med bølget kant | `tone`: green/sky/sage |
| `ImageStack.astro` | To overlappende billeder (+ citat) | `back`, `front`, `quote` |
| `Timeline.astro` | Lodret tidslinje med prikker | `items` (title, text, note), `tone`: red/light |
| `Accordion.jsx` | Nummereret fold-ud-liste | `items`, `variant`: default/compact |
| `ImageCard.jsx` | Lejlighedskort (hele kortet er klikbart) | – |
| `StatItem.astro` | Tal der tæller op | – |
| `InfoBlock.astro` | Overskrift + indhold | `title`, `size`, `as` |
| `HostSection.astro` | "Skriv med bondekonen" | `variant`: green/dark |
| `InfoSection.astro` | Info om booking | `tone`: dark/sky, `divider` |
| `StatsSection.astro` | Tal-sektion | `title`, `stats`, `divider` |
| `SplitSection.astro` | Billede + tekst | `reverse`, `decor`, `tone` (dark/sand), `imageRatio` |
| `ActivityPlanSection.astro` (J_Global) | Aktivitetsplan med faner | `plans`, `showNote` |

**Eksamen – adskil HTML-tag og udseende:** `SectionTitle` har både `as` og `variant`. Så kan en `<h2>` godt se stor ud, og en `<h1>` kan se lille ud. Overskriftsniveauet er vigtigt for skærmlæsere og SEO, mens udseendet er design.

---

## 3. Forside (`/`)

### Indhold
Hero, intro, "Skræddersyet ophold", oplevelser, faciliteter (i WavyBox), info, kort, "Skriv med bondekonen", tal ("Book din weekend getaway") og anmeldelser.

### Særlige løsninger
- **Burgermenuen** er et `<dialog>`. Browseren klarer selv Esc-tasten, fokus og den mørke baggrund. Menuen har `max-width: 100%`, så den går fra væg til væg på mobil. Browseren giver ellers `<dialog>` en max-bredde.
- **Opholdsvælgeren (React)** bruger én `activeIndex`-state, som både den nummererede liste og dropdownen bruger.
  - Dropdownen vises kun på mobil og tablet (under 1024px), og billedet går fra væg til væg.
  - Listen vises kun på desktop.
  - Dropdownen er en rigtig `<select>` med `<label>` og `useId`, så den virker med tastatur og skærmlæser.
  - `Number(e.target.value)`: værdien fra en `<select>` er altid tekst.
- **Tallene, der tæller op (StatItem):**
  - **IntersectionObserver** starter animationen, når tallene kommer ind på skærmen.
  - **requestAnimationFrame** tegner animationen.
  - **`prefers-reduced-motion`:** Ingen animation for dem, der har slået animationer fra.
  - **Skærmlæsere** hører det rigtige tal, fordi det animerede tal er `aria-hidden`, og det rigtige står i en skjult tekst.
  - **Kommatal** forstås på dansk.
- **WavyBox:** Den bølgede kant er et SVG-filter (`feTurbulence` + `feDisplacementMap`) på `::before`. Kun baggrunden bliver forvrænget, ikke teksten.

---

## 4. Opholdssider (`/ophold/venneophold`, `/ophold/bondegaardsferie`)

### Indhold
PageHero, opholdet (billeder + tekst + "Se et andet ophold"), "Inkluderet i et ophold" (WavyBox), "Hvornår kan det bookes?" (SplitSection), foreslået aktivitetsplan (faner) og galleri.

### Særlige løsninger
- **`getStaticPaths`:** Én skabelon (`[slug].astro`) giver én side pr. ophold med `page` i `ophold.js`.
- **`/ophold`** sender videre til det første ophold med `Astro.redirect`.
- **Aktivitetsplanens faner** følger ARIA-mønstret for faner: `role="tab"`, `aria-selected`, `aria-controls`, og piletasterne skifter fane. Alle planer ligger i HTML'en, og et lille script skifter, hvilken der er synlig med `hidden`.
- **"Se et andet ophold"** er en `<details>`-dropdown, så den virker uden JavaScript.
- **StayDetail** er en React-komponent uden `client:`. Den bliver til ren HTML.

### Ophold samlet ét sted
- **Alle 6 ophold ligger i én liste i `ophold.js`.** Det er Almindeligt, Venneophold, Outdoor, Parophold, Bondegårdsferie og Digital detox.
- **Hvem henter hvad:**
  - Forsiden henter `themeStays`.
  - Opholdssiderne henter `stayPages`.
  - Bookingen henter `bookingStays`.
- **Nyt ophold** = ét nyt objekt. Det kommer automatisk med på forsiden og i bookingen. Har det `page`, får det sin egen side.
- **Pristeksten regnes ud** af `price`, `nights` og `minGuests`, så den altid passer med prisen.
- **"Inkluderer"-teksterne skal stå præcis ens**, f.eks. "Morgenmadskurv". Bookingens tilkøb tjekker teksten for at se, om noget allerede er med i opholdet.

### Vær opmærksom på
- **Ny adresse:** Bondegårdsferie hedder nu `/ophold/bondegaardsferie`, ikke `familieophold`.
- **Outdoor, Parophold og Digital detox har ingen egen side endnu.** Deres "Læs mere her" går til bookingen.

---

## 5. Lejligheder (`/lejligheder`)

### Indhold
PageHero, filtre + lejlighedskort, accordion med opholdstyper, info-sektion og "Skriv med bondekonen".

### Særlige løsninger
- **Filtre med flere valg:** En lejlighed vises kun, hvis den har **alle** de valgte filtre (`every`). Filterknapperne har `aria-pressed`.
- **Antallet læses op:** "x lejligheder vises" står i en skjult `aria-live`-tekst.
- **Ingen resultater:** Der står en besked og en "Nulstil filtre"-knap.
- **Hele kortet er klikbart:** Linkets `::after` dækker kortet. Kaldes et "stretched link".
- **Mindre data til browseren:** Siden sender kun de felter, kortene bruger, ind i React-øen. Props til en ø bliver sendt med ud til browseren.
- **En skjult `<h2>`** sørger for, at kortenes `<h3>` ligger under en overskrift.

---

## 6. Den enkelte lejlighed (`/lejligheder/[slug]`)

### Indhold
PageHero uden billede, billedgalleri, tal (gæster, værelser, bad, senge, sovesofa), "Hvad er inkluderet?" og "Skriv med bondekonen".

### Galleriet (React)
- **Desktop:** Et stort billede til venstre. Miniaturerne står til højre i en kolonne, der er præcis lige så høj som det store billede. Der er ca. 2½ miniature synlige, så man kan se, at der er flere.
- **Mobil:** En vandret række miniaturer, man swiper.
- **Man skifter billede** ved at klikke på en miniature, med pilene ‹ › eller med piletasterne. Tælleren "3 / 8" viser, hvor man er. Efter det sidste billede starter den forfra.
- **Den aktive miniature** scroller selv ind i midten af listen.

**Eksamen:**
- **`contain: size`** på miniature-listen gør, at kun det store billede bestemmer højden. Listen fylder bare resten ud og scroller.
- **`key={active.src}`** på det store billede får React til at lave et nyt `<img>`, så fade-animationen kører hver gang.
- **`(index + count) % count`** får "næste" efter det sidste billede til at gå tilbage til det første.

### Ændringer i fælles kode
- **PageHero** kan nu bruges uden billede.
- **Button** har fået `size="lg"` og `full`.
- **StatsSection** har fået `divider`.
- **SectionTitle `heading`** bruger `.text-heading-lg` uden farve. Ellers var den usynlig på sand baggrund.
- **Icon** har fået nye ikoner: køkken, seng, bruser og kaffemaskine.

### Vær opmærksom på
- **Tallene er fra det originale design:** 6 gæster, 2 værelser, 1 bad, 5 senge og 1 sovesofa. Annoteringen viste andre tal.
- **"Før booking" og "Ankomst"** stod på engelsk i designet og er oversat.
- **Lejlighed 2–6 er pladsholdere.**

---

## 7. Aktiviteter (`/aktiviteter`)

### Indhold
PageHero, aktivitetsplan med ugevælger ("‹ Uge 47 ›"), "Billeder fra tidligere aktiviteter" (collage) og "Følg os"-boks.

### Ugevælgeren
- **Alle uger ligger i HTML'en** med `hidden`. Pilene skifter, hvilken der vises.
- **Siden starter selv på den rigtige uge.** Scriptet regner ud, hvilke uger der er afholdt, og starter på den nuværende eller næste planlagte uge. Det skal ske i browseren, fordi siden er bygget på forhånd, og "i dag" ændrer sig hver dag.
- **Hver uge viser datoer og status**, f.eks. "20.–22. november 2026 · Afholdt", "Denne uge" eller "Kommende".
- **Teksten nederst skifter med ugen:**
  - Kommende uger: "Tilkøb / tilmeld aktiviteter når du booker".
  - Afholdte uger: et link ned til billederne.
- **Pilene ved første og sidste uge** har `aria-disabled` i stedet for `disabled`, så fokus ikke forsvinder fra knappen.
- **Skærmlæsere** får læst "Uge 48, kommende" op.
- **ISO-ugenummer → mandag:** 4. januar ligger altid i uge 1.

**Eksamen:**
- **`display: contents`:** Ugens tidslinje og billeder opfører sig, som om de lå direkte i sektionens grid. Så kan de placeres i hver sin kolonne med `grid-template-areas`.
- **Collagen:**
  - Den er et grid med 12 kolonner. Hvert billede har en plads (kolonne og række), som er målt fra designet.
  - Er der flere end 8 billeder, starter mønstret forfra længere nede.
  - På mobil står billederne i 2 kolonner.

### Vær opmærksom på
- **Nye uger** tilføjes bare i `weeks` i `aktiviteter.js`. Siden sorterer selv afholdt og kommende.
- **Uge 48 og frem er pladsholdere.**
- **Pilene er mørkerøde på brun baggrund, som i designet.** Kontrasten er under de 3:1, WCAG kræver for knapper.

---

## 8. Booking (`/booking` → `/lejlighed` → `/tilkob` → `/bekraeftelse`)

### Opbygning
| Fil | Rolle |
|---|---|
| `BookingIntro.astro` | "Book dit ophold" + de 4 trin. Tidligere trin er links, og det aktuelle har `aria-current="step"` |
| `StayStep` / `ApartmentStep` / `AddonStep` / `ConfirmStep` | Én React-ø pr. trin |
| `BookingSidebar.jsx` | Den røde boks: kalender, gæster, opsummering, knap. Genbruges i trin 1–3 |
| `Calendar.jsx` | Månedskalender |
| `BookingReceipt.jsx` | Opsummering og kvittering |
| `useBooking.js` | Hook, der henter og gemmer valgene |
| `src/lib/booking.js` | Regler, datoer, priser, gemning |
| `src/lib/bookingApi.js` | **Det eneste sted, hvor en booking forlader browseren** |

### Trin 1 – Ophold
- **Alle 6 ophold** står i listen.
- **Kalenderen følger opholdets regler:**
  - Tema-ophold kan kun starte en fredag og varer 2 nætter. Ét klik vælger fredag til søndag.
  - Ved almindeligt ophold er første klik ankomst og andet klik hjemrejse.
  - Man kan ikke vælge en periode hen over en optaget nat.
  - Sæsoner: Venneophold kan bookes 1. nov. – 31. marts, og Bondegårdsferie kun om sommeren.
- **Farver:** grå er ledig, rød er ikke tilgængelig, mørkegrøn er særlige ophold, og lysegrøn er valgt. Dage, der ikke kan vælges, er overstreget.
- **Personer:** Tema-ophold kræver mindst 2.
- **"Fortsæt"** fortæller, hvad der mangler, f.eks. "Vælg en ankomstdato".

### Trin 2 – Lejlighed
- **En lejlighed kan ikke vælges, hvis den er optaget eller for lille.** Grunden står under den.
- **Datoer og gæster kan stadig rettes.** Passer lejligheden ikke længere, bliver den fravalgt, og man får at vide hvorfor.

### Trin 3 – Tilkøb
- **Kurve, sengelinned, strikkekurv og elcykel** kan tilføjes. Efter "Tilføj" bliver knappen til "− 1 +".
- **Tilkøb, som opholdet allerede inkluderer,** står som "Inkluderet i dit ophold".
- **Aktiviteter fra aktivitetsplanen** i den uge, man har booket, kan tilkøbes. Det gælder dem med "tilmelding påkrævet" og en pris.
- **Rydder op selv:** Ændrer man uge, forsvinder den gamle uges aktiviteter.

### Trin 4 – Bekræftelse
- **Formular:** Oplysninger, adresse, betaling (Kortbetaling eller MobilePay) og købsbetingelser.
- **Browseren tjekker felterne**, fordi de har `required`, `type="email"` og `autocomplete`.
- **Formularen er ukontrolleret:** Felterne læses først ved "Bekræft" med `FormData`.
- **"Tak for din booking"** med kvittering og bookingnummer. Fokus flyttes til overskriften, så skærmlæsere hører beskeden.
- **Når bookingen er gennemført,** slettes kladden. Kvitteringen huskes ved genindlæsning.

### Sådan håndteres data lige nu
- **Valgene** ligger i `sessionStorage` (`nordgaarden-booking`):
  ```js
  { stayId, arrival, departure, guests, apartment, addons: { id: antal } }
  ```
  De huskes, mens fanen er åben, og starter forfra, når den lukkes.
- **Optagede datoer** er eksempellister i `booking.js`: `bookedDates`, `apartmentBookings` og `specialDates`.
- **Intet bliver gemt nogen steder, og datoerne bliver ikke optaget for andre.** `createBooking()` i `bookingApi.js` er en attrap.
- **Datoer gemmes som tekst** `"2026-12-18"`. En booking går fra ankomst og op til, men ikke med, afrejsedagen. Det passer med en database (`daterange '[)'`).

### Når I kobler en database på (f.eks. Supabase)
1. **Hent ledighed, mens siden kører** med en hook, f.eks. `useAvailability()`. Lav dataene om til de samme former som nu, så resten af koden ikke skal ændres.
2. **Regn `bookedDates` ud** som de nætter, hvor alle lejligheder er optaget, i stedet for at have to lister.
3. **Skift indholdet af `createBooking()` ud.** Serveren skal selv:
   - tjekke ledighed igen, fordi to kan booke samtidig (en *exclusion constraint* i Postgres forhindrer dobbeltbooking)
   - regne prisen ud igen, fordi prisen fra browseren kan ændres
   - gemme bookingen som "afventer betaling"
   - sende bekræftelsesmailen
4. **Brug Row Level Security**, så gæster kun kan læse ledighed og oprette bookinger.

**Eksamen:**
- **Reglerne ligger i `lib/booking.js`, ikke i komponenterne.** Kalenderen spørger bare "kan man ankomme her?". Så kan reglerne testes og genbruges.
- **"I dag" og de gemte valg læses først i `useEffect`.** Siden er bygget på forhånd, så serverens "i dag" er dagen, den blev bygget.
- **Én fil, `bookingApi.js`, taler med omverdenen.** Så skal kun den skiftes ud.

### Vær opmærksom på
- **Afvigelser fra designet:**
  - Lejlighederne viser deres egne fakta i stedet for opholdets "Inkluderer".
  - Knappen hedder "Vælg lejlighed".
  - Priser vises på tilkøb.
  - "Tilføj til ophold" er brun for kontrastens skyld.
  - Det andet adressefelt er "By".
- **Pladsholdere:**
  - Priser på tilkøb og aktiviteter.
  - Optagede datoer.
  - "Prisen stiger ved flere gæster" er ikke regnet med.
  - Lejlighedernes pris er 0,-, fordi den er med i opholdets pris.
- **Betaling og mail er ikke rigtige endnu.**

---

## 9. FAQ (`/faq`)

### Indhold
"FAQ"-blok, 5 emne-piller, 5 emner med accordions (18 spørgsmål) og "Skriv med bondekonen".

### Særlige løsninger
- **Pillerne er links** til emnerne (`#ankomst-og-afrejse`), så de virker uden JavaScript.
- **Den røde pille følger med** (scroll-spy med IntersectionObserver).
- **Blød scroll** bruges kun, hvis man ikke har slået animationer fra.
- **"FAQ"-bogstaverne er `aria-hidden`,** og der står en skjult "FAQ –". Ellers ville skærmlæsere læse "F, A, Q".
- **Accordion `variant="compact"`:** Det åbne spørgsmål får rødt nummer og rød streg.

**Eksamen:** Accordion er React, men bruges uden `client:`. `<details>`/`<summary>` klarer åbn og luk, tastatur og skærmlæsere, så siden sender kun ét lille script med (til pillerne).

### Vær opmærksom på
- **Pillerne springer til emnerne i stedet for at filtrere.** Annoteringen siger "filter", men designet viser alle emner med den første pille rød.
- **Alle svar er lorem ipsum** undtagen ét. De står i `faq.js`.

---

## 10. Om os (`/om-nordgaarden`)

### Indhold
PageHero ("Hvem er Nordgården?") med "← TILBAGE", "Konceptet bag" (SplitSection `tone="sand"`), tidslinjen "Nordgårdens historie" og luftfoto i fuld bredde.

### Tidslinjen (StorySection + StoryStep)
- **5 kapitler** med stort rødt tal, en streg til næste kapitel, overskrift og tekst.
- **Man scroller sidelæns:** swipe på mobil, trackpad eller Shift + musehjul på computer, og piletasterne, når tidslinjen har fokus.
- **Røde pile ‹ ›** flytter ét kapitel ad gangen.
- **Første kapitel** starter ud for indholdet ovenover, og det næste kigger frem i højre side.

**Eksamen:**
- **Tidslinjen er en almindelig vandret scroll-boks** med `overflow-x` og `scroll-snap`. Den virker uden JavaScript, og scriptet tilføjer kun pilene.
- **`tabindex="0"`** på boksen gør, at man kan nå den med tastaturet.

### Vær opmærksom på
- **Historien er lorem ipsum** i `historie.js`.
- **Vil I omdøbe siden** til "Nordgårdens historie", skal både menuen og URL'en ændres.

---

## 11. Footer

### Indhold
Logo, "Følg os" (Facebook/Instagram), Genveje, Find os (link til Google Maps), Kontakt os (mailto/tel), Samarbejdspartnere og bundlinje (årstal sættes automatisk, privatlivspolitik og cookies).

### Særlige løsninger
- **`tone="green"`** er standard. **`tone="dark"`** bruges på booking og om os med `<Layout footerTone="dark">`.
- **Overskrifterne er `<h2>`** (`InfoBlock as="h2"`). Footeren starter sit eget afsnit.
- **`<address>` og `<nav aria-label="Genveje">`** gør, at skærmlæsere kan finde dem.
- **Ikonerne er SVG** uden billedfiler. Linkene har skjult tekst: "Facebook (åbner i nyt vindue)".
- **Responsiv:** 3 kolonner på desktop, logo øverst og 2 kolonner på tablet, og én kolonne på mobil.
- **Kontaktoplysninger ligger kun i `kontakt.js`.** Footeren, "Skriv med bondekonen", info-sektionen og "Følg os" bruger alle filen.

### Vær opmærksom på
- **Facebook- og Instagram-links er generiske.**
- **Privatlivspolitik og Cookies** peger på `#`.
- **3 partnere står som tekst** uden link.
- **Nogle genveje har ingen egen side** og peger midlertidigt på aktiviteter, mail eller booking.

---

## 12. Tilgængelighed (gennemgående)

- **Rigtige elementer:**
  - `<button>` til handlinger og `<a>` til links. Det er reglen i `Button.astro`.
  - `<details>` til fold-ud.
  - `<dialog>` til menuen.
  - `<select>` til dropdowns.
- **Synlig fokus-ring** med `:focus-visible` på alle knapper og links.
- **`aria-live`** læser ændringer op: filterantal, billedtæller, uge, valgte datoer og hjælpetekster i bookingen.
- **`aria-pressed`, `aria-current` og `aria-selected`** fortæller, hvad der er valgt.
- **`prefers-reduced-motion`** respekteres for tælleanimation, blød scroll og hover-effekter.
- **Klikområder er mindst 44×44px** på pile-knapper.
- **Kendte kontrastproblemer fra designet:**
  - Røde pile på brun baggrund (aktiviteter).
  - Lys tekst på grøn baggrund (tilkøb – rettet til brun).

---

## 13. Det, der mangler (TODO)

Søg efter `TODO` i `src/` for at finde dem alle (ca. 27).

- **Billeder:** Ingen ligger i `public/images` endnu. Stierne står i datafilerne.
- **Tekster:**
  - Lejlighed 2–6.
  - Outdoor, Parophold og Digital detox.
  - Aktivitetsuger.
  - FAQ-svar.
  - Historien.
  - Alt-tekster til flere billeder.
- **Priser:** Tilkøb, aktiviteter og ekstra gæster.
- **Links:** Sociale medier, partnere, privatlivspolitik, cookies, købsbetingelser.
- **Backend:** Database til bookinger, betaling og mail. Se afsnit 8.
- **Oprydning:** Tomme pladsholderfiler fra komponentopsætningen, der ikke bruges. Det er f.eks. `C_Ophold/01_PageHero`, `D_Lejligheder/01_PageHero`, `E_Lejlighed/03_StatsSection`, `G_Koncept/01_PageHero/PageHero.astro` og `H_Faq/03_HostSection`.
