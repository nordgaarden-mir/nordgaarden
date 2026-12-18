# Tjekliste – det, der mangler

Kryds af med `[x]`, når et punkt er lavet og merget ind i `main`.

---

## Gennemgående (alle sider)

- [x] Mobil-redesign generelt ("not good" på alle sider) – del op i konkrete punkter
- [x] Knapper og hover-effekter skal være ens overalt
- [x] Ret farven på chevron-pilene
- [x] Tjek mobilvisning på Netlify (rigtig telefon)
- [x] 🟢 Fjern rammerne på billederne (HostImage + Skræddersyet ophold)

## Forside

**Skræddersyet ophold**

- [x] Billede til Ro til to
- [x] Billede til Bondegårdsferie (peger på `/images/ophold-bondegaard.jpg`, som ikke findes)
- [x] Ret teksten

**Oplev mere på landet**

- [ ] Første billede skal skiftes ud eller redigeres
- [ ] Sidste billede skal skiftes til et mere sommerligt
- [ ] De to sidste billeder skal linke til andre sider/hjemmesider
- [ ] Ret billedstørrelserne

**Book din getaway**

- [x] Tallene skal stå pænt i tablet-størrelse

**Anmeldelser**

- [x] Ret på mobil

**Praktisk information**

- [x] Lav til dropdown på mobil (PR #31)

**Find vej**

- [x] Link til Rejseplanen

## 🛏 Ophold (`/ophold/…`) - Helt done

- [x] "Se et andet ophold" som dropdown magen til forsidens
- [x] Dropdownen er lidt for lille
- [x] Menu og knapper linker direkte til et ophold (ingen redirect)
- [x] Billeder mangler (mange `page`-billeder peger på `/images/…`, som ikke findes)
- [x] Ret teksterne på siden og under hvert tema
- [x] Info-tal på mobil skal stå på én linje
- [x] Aktivitetsplanen skal være mindre – ret farver og aktiviteter
- [x] Ret aktivitetsplanen på mobil
- [x] Ret opholdsbillederne og teksten på mobil
- [x] "Se planlagte aktiviteter her"-knap
- [x] Rette alt tekst på billederende

## Lejlighedsoversigt (`/lejligheder`)

- [x] Alle billeder skal ind
- [x] Titler mangler
- [x] Ret informationen om hver lejlighed i hover-effekten, og tilføj priser
- [x] Måske info under hver lejlighed
- [x] Filter: mangler knappen "Høloftet Nordvest"
- [x] Filter: ret farven
- [x] Filter på mobil: skal ikke scrolle
- [x] Ret teksten under forklaringen af opholdene
- [x] Knappen "Skriv med bondekonen" skal ændres
- [x] Praktisk information som på forsiden

## Enkelt lejlighed (`/lejligheder/…`) - Helt done

- [x] "Tilbage til lejligheder"-knap øverst på siden
- [x] Skriv priser på lejlighederne
- [x] Ret galleriet, også på mobil (størrelsen er forkert)
- [x] Badekar vises i tallene, kun når lejligheden har et

## Aktiviteter

- [x] Slet billederne over ugen på mobil.
- [x] Billeder mangler
- [x] Links til sociale medier
- [x] Ret sektionen "Følg os": medieboksen skal have en anden farve end grøn

## FAQ - Helt done

- [x] Rigtige tekster i stedet for lorem ipsum
- [x] Bredden og centreringen af spørgsmålene
- [x] Fjern understregningen fra tekst, der er klikket på
- [x] Ingen filter valgt, når man kommer ind på siden

## Om os

- [ ] Tekst mangler
- [ ] Sort-hvide billeder
- [ ] Billedet i bunden skal hænge sammen med footeren

## Booking - Stor opgave!

**Trin 1–3**

- [x] 🟢 Gør kalenderen lidt mindre, og ret kalenderknappen
- [x] 🟢 "Fortsæt"-knappen i sidebaren (`ContinueButton`) skal have den rigtige CTA-knapstyling
- [x] 🟡 Opdatér opholdene efter antal personer
- [ ] 🟢 Gå direkte videre efter valgt ophold, eller skal man scrolle ned?
- [x] 🟡 Man skal kunne fravælge det, man har valgt
- [x] 🟢 Billeder til tilkøb mangler
- [ ] 🟢 Bookingopsummeringen skal være mindre, så man kan følge med
- [x] 🟡 Lejlighederne skal passe til antal gæster: tjek at `capacity` og antal senge (`beds` + `sofaBeds`) i `lejligheder.js` stemmer overens, og at filtreringen i trin 2 (`apartmentProblem` i `lib/booking.js`) bruger det rigtige tal
- [x] 🟡 Antal af tilkøb skal passe til antal gæster: fx kan man kun vælge 5 morgenmadskurve, så den 6. gæst ikke får mad. Tilkøb pr. person (morgenmad, sengelinned, strikkekurv) skal have `max` = antal gæster, ligesom aktiviteterne allerede har (`weekActivities` i `lib/booking.js`)
- [x] 🟡 Tilføj mulighed for køb af slutrengøring
- [x] 🟡 Morgenmadskurve koster pr. person pr. dag (`perDay` i `data/booking.js`, ganges med antal nætter i `bookingLines`)
- [x] 🟡 Inkluderede tilkøb (morgenmad, sengelinned) står på kvitteringen: antal = antal gæster, pris 0,- og "inkluderet" i teksten
- [x] 🟢 Børnekurven er ikke længere markeret som inkluderet
- [x] 🟢 Lejligheder uden plads til alle gæster vises ikke i trin 2
- [ ] 🔴 Tilføje en billede karrusel til lejlighedsbookingen (samme punkt som i feedback-runden nedenfor)

**Trin 4 – Bekræftelse**

- [x] 🟢 Landekode på telefonnummer
- [ ] 🟢 Formularen kan godt være smallere
- [x] 🟢 Logo mangler
- [x] ~~🟢 Byt rundt på tekst og kvittering~~ – droppet: tænke-højt-testene viste positiv respons på den nuværende rækkefølge
- [x] 🟢 Knap tilbage til forsiden nederst
- [x] 🟢 Knapperne skal matche resten af sitet

## Footer - Helt done

- [x] Lav footeren på mobil

---

# Sværhedgradsliste

## Booking

- [x] 🟡 Desktop: kalenderen folder sig sammen, når man har valgt en dato, så man kan følge kvitteringen – men den kan foldes ud igen
- [x] 🟡 Vælger man "Book" på en opholdsside, skal opholdet allerede være valgt i bookingen (fx `/booking?ophold=venneophold`, som trin 1 læser)
- [ ] 🔴 Lejlighedsbillederne i bookingen som karrusel, med mulighed for at zoome ind
- [x] 🟢 Lejligheder i bookingen: ret knappen til "Læs mere info"
- [x] 🟢 Kalenderen: skriv ved specialophold, at de kun kan bookes en hel weekend, 2 nætter – ikke på hverdage
- [x] 🟡 Udregn priser for specialophold: grundpris for 2 personer og 2 nætter + pris for ekstra personer

## Forside

- [ ] 🟢 Knap der fører til "Find vej"
- [ ] 🟡 Ryk "Find vej" ned til footeren og giv den bølgede kanter
- [ ] 🟢 Max-bredde på hele siden, så den ikke strækker sig på meget store skærme
- [x] 🟢 Ret stien på tilbageknappen
- [x] 🟢 Ret stien på "Udforsk mere"-knappen
- [x] 🟡 Tjek alle links på hele sitet, og at de fører det rigtige sted hen
- [ ] 🟢 Ret ikonerne
- [ ] 🟢 Praktisk info / bookingvejledning skal have mere luft
- [ ] 🟢 Skræddersyet ophold: filterstregerne skal have farven kontrast-blå

## Lejligheder

- [x] 🟢 Find ud af, hvorfor Høloftet Nord mangler billede på Netlify (tjek at stien starter med `/`, og at store/små bogstaver passer præcis med filnavnet – Netlify skelner, det gør Windows ikke)
- [ ] 🟢 Byt om på rækkefølgen i oversigten, så Høloftet Syd står længere nede
- [ ] 🟢 Filterknappen på mobil er for stor – gør den mindre og giv mere afstand til billederne
- [ ] 🟢 Max-bredde på teksten på mobil, så den er lettere at læse
- [ ] 🟢 Skriv, at der er dyner og puder, men at sengetøj kan tilkøbes i bookingen

## Ophold

- [x] 🟢 Ret titlen til "Opholdsoversigt" eller "Ophold"
- [x] 🟢 Basisophold: ret pris-teksten (`priceNote`), så den siger, at prisen afhænger af lejligheden – ikke "inkluderer 2 gæster"
- [ ] 🟢 Basisophold: skal "Kaffe og kage ved ankomst" stadig være inkluderet (`included: [coffee]`), når opholdet ikke skal indeholde noget?
- [x] 🟢 Ret underteksten til: "Læs om dit valgte ophold her på siden, eller undersøg de andre ophold, vi tilbyder."
- [x] 🟡 Venneophold: drop de to typer og gør det mere kønsneutralt med fokus på aktivitetssiden
- [x] 🟢 Gør "Hvornår kan det bookes?" sektion mindre
- [ ] 🟢 Udvid "Inkluderet", så det også viser, hvad der er i lejlighederne

## Aktiviteter

- [ ] 🟡 Billederne i et grid
- [ ] 🟢 Billede i "Følg os"-boksen
- [ ] 🟢 Skift billederne under ugetallet (`back`/`front` i `aktiviteter.js`)
- [ ] 🟢 Disclaimer: "Aktiviteterne er valgfrie, men nogle kræver tilmelding på forhånd."
- [ ] 🟡 Aktiviteterne skal flugte bedre med billederne

## Om os

- [ ] 🟢 Billeder skal gøre sort/hvid, inden de sættes ind.
- [x] 🟢 Billeder mangler (`/images/…`-stier i `historie.js` og `om-nordgaarden.astro`)

---

# Prioriteringsliste

Rækkefølgen er: først det, der er i stykker eller giver forkerte oplysninger, så de hurtige gevinster, og til sidst de store opgaver.

### 1. Fejl – skal rettes først

| #   | Opgave                                                            | Side        | Sværhed |
| --- | ----------------------------------------------------------------- | ----------- | ------- |
| 1   | ✅ Høloftet Nord mangler billede på Netlify                       | Lejligheder | 🟢      |
| 2   | ✅ Ret stien på tilbageknappen og "Udforsk mere"                  | Forside     | 🟢      |
| 3   | ✅ Tjek alle links på sitet                                       | Alle        | 🟡      |
| 4   | ✅ Udregn priser for specialophold (ekstra personer)              | Booking     | 🟡      |
| 5   | ✅ Ophold er valgt på forhånd, når man kommer fra en opholdsside  | Booking     | 🟡      |
| 6   | ✅ Lejlighederne skal passe til antal gæster (`capacity` / senge) | Booking     | 🟡      |
| 7   | ✅ Antal tilkøb pr. person må højst være antal gæster             | Booking     | 🟡      |
| 8   | ✅ Opdatér opholdene efter antal personer                         | Booking     | 🟡      |
| 9   | ✅ Man skal kunne fravælge det, man har valgt                     | Booking     | 🟡      |

### 2. Hurtige gevinster – tekst og CSS

| #   | Opgave                                                      | Side                  | Sværhed |
| --- | ----------------------------------------------------------- | --------------------- | ------- |
| 10  | ✅ Weekendtekst ved specialophold i kalenderen                 | Booking               | 🟢      |
| 11  | ✅ "Læs mere info"-knap                                     | Booking               | 🟢      |
| 12  | ✅ Gør kalenderen mindre, og ret kalenderknappen - dropdown    | Booking               | 🟢      |
| 13  | Gør bookingopsummeringen mindre                             | Booking               | 🟢      |
| 15  | ✅ Billeder til tilkøb                                      | Booking               | 🟢      |
| 16  | ✅ Trin 4: landekode på telefonnummer                          | Booking               | 🟢      |
| 17  | Trin 4: smallere formular og logo                           | Booking               | 🟢      |
| 18  | ✅ Trin 4: ~~byt tekst og kvittering~~ (droppet) + knap tilbage til forsiden | Booking               | 🟢      |
| 19  | ✅ Trin 4: knapperne skal matche resten af sitet               | Booking               | 🟢      |
| 20  | ✅ Titel og undertekst på opholdssiden                      | Ophold                | 🟢      |
| 21  | ✅ Gør "Hvornår kan det bookes?" mindre                     | Ophold                | 🟢      |
| 22  | Dyner/puder-tekst og sengetøj som tilkøb                    | Lejligheder           | 🟢      |
| 23  | Aktivitets-disclaimer                                       | Aktiviteter           | 🟢      |
| 24  | Max-bredde på hele siden + tekst på mobil                   | Forside / Lejligheder | 🟢      |
| 25  | Filterknap på mobil + rækkefølge i oversigten               | Lejligheder           | 🟢      |
| 26  | Farve på filterstreger, ikoner, luft i praktisk info        | Forside               | 🟢      |
| 27  | Knap til "Find vej"                                         | Forside               | 🟢      |
| 28  | Billeder: om os, ugetal, "Følg os"                          | Om os / Aktiviteter   | 🟢      |
| 29  | Udvid "Inkluderet"                                          | Ophold                | 🟢      |

### 3. Større opgaver

| #   | Opgave                                              | Side        | Sværhed |
| --- | --------------------------------------------------- | ----------- | ------- |
| 30  | ✅ Beslut og omskriv venneophold                    | Ophold      | 🟡      |
| 31  | ✅ Kalenderen folder sig sammen på desktop             | Booking     | 🟡      |
| 32  | ✅ Køb af slutrengøring                             | Booking     | 🟡      |
| 33  | "Find vej" i footeren med bølgede kanter            | Forside     | 🟡      |
| 34  | Aktivitetsbilleder i grid + flugt med aktiviteterne | Aktiviteter | 🟡      |
| 35  | Billedkarrusel med zoom i bookingen                 | Booking     | 🔴      |

---

# Lighthouse – optimering

Fra Lighthouse-testen (12 sider). Scorer: Performance 91–100, Accessibility 96–100, Best Practices 96–100, SEO 54.

> **SEO 54 skal ikke rettes:** den skyldes `X-Robots-Tag: noindex` i `netlify.toml`, som vi bevidst har sat, fordi det er et skoleprojekt.

| #   | Opgave                                                                                                                                                                                                                                                                                 | Hvor                                                                         | Sværhed |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ------- |
| L1  | Nedskalér og komprimér store billeder (maks. ca. 2000 px bred, webp ca. 80 %). Mange er 1–2 MB og 5000+ px brede, men vises i ca. 700 px                                                                                                                                               | Vognporten-galleri, forside, lejligheder, aktiviteter, booking, `sarah.webp` | 🟡      |
| L2  | Konvertér de billeder, der ikke er webp, til webp (se listen nedenfor) og ret stien i koden                                                                                                                                                                                            | `public/`                                                                    | 🟢      |
| L3  | ✅ Ret 404-fejl i konsollen: `illustration-dyr.svg`, `om-familien.jpg`, `om-gaarden.jpg`, `hoeloftet_nord_living.webp`. De er allerede fjernet/rettet lokalt, så det kræver sandsynligvis bare et nyt deploy. Slet også de dobbelte `images: imageList(...)`-linjer i `lejligheder.js` | Bekræftelse, Om os, Lejligheder                                              | 🟢      |
| L4  | ✅ Tilføj `<meta name="description">` via en `description`-prop i `Layout.astro`, så hver side får sin egen tekst                                                                                                                                                                      | Alle sider                                                                   | 🟢      |
| L5  | ✅ Google Fonts blokerer indlæsningen (ca. 0,5 sek.): tilføj `preconnect` til `fonts.googleapis.com` og `fonts.gstatic.com`, og saml de tre font-links til ét                                                                                                                          | `Layout.astro`                                                               | 🟢      |
| L6  | ✅ Kontrast: kalenderdage (`.cal__day--outside`, `.cal__day--free`)                                                                                                                                                                                                                    | Booking trin 1–3                                                             | 🟢      |
| L7  | ✅ Kontrast på grønt trin: `#step-title`, `.addon__title`, `.addon__included`                                                                                                                                                                                                          | Booking – tilkøb                                                             | 🟢      |
| L8  | ✅ Kontrast på forsiden: opholdslisten i "Skræddersyet ophold" var sand på blå (1,4) – nu rød (5,5). "Ens links med forskellige formål" mangler stadig at blive tjekket                                                                                                                | Forside                                                                      | 🟢      |
| L9  | ✅ Overskriftsrækkefølge: `h3.receipt__title` springer et niveau over, så den skal være `h2`                                                                                                                                                                                           | Bekræftelse                                                                  | 🟢      |
| L10 | ✅ `fetchpriority="high"` på hero-billedet, `loading="lazy"` på billeder længere nede, og `width`/`height` på billeder for at undgå, at siden hopper (CLS)                                                                                                                             | `PageHero`, billedkomponenter                                                | 🟢      |

### L2 – billeder i koden, der ikke er webp

Husk at rette filendelsen i koden til `.webp`, når et billede er konverteret. Stierne er relative til `public/`.

| ✓   | Fil (i `public/`)                                                  | Størrelse | Bruges i                                                                       |
| --- | ------------------------------------------------------------------ | --------- | ------------------------------------------------------------------------------ |
| [ ] | `Herobilleder/Hero_forside_croped.jpeg`                            | 1,4 MB    | `B_Forside/01_Hero/Hero.astro` (linje 9)                                       |
| [ ] | `Herobilleder/Hero_omos_croped.jpeg`                               | 1,1 MB    | `pages/om-nordgaarden.astro` (18), `data/ophold.js` (61)                       |
| [ ] | `Bondegaard/Gaard/Hero_omos_croped_sorthvid.jpeg`                  | 1,1 MB    | `pages/om-nordgaarden.astro` (41)                                              |
| [ ] | `Bondegaard/Gaard/Logo sort uden baggrund.png`                     | 1,6 MB    | `pages/booking/bekraeftelse.astro` (24) – illustration på bekræftelsen         |
| [ ] | `Stemningsbilleder/Inde/Kaffekop på metalildsted med brænde 1.png` | 1,6 MB    | `data/ophold.js` (329)                                                         |
| [ ] | `Stemningsbilleder/Inde/nordgården-familie.png`                    | 1,3 MB    | `data/historie.js` (3)                                                         |
| [ ] | `Stemningsbilleder/Inde/bogpaabord.JPEG`                           | 1,1 MB    | `data/aktiviteter.js` (48, 69, 91, 112, 133, 148, 165), `data/ophold.js` (448) |
| [ ] | `Stemningsbilleder/Inde/sengudengejl.JPEG`                         | 0,6 MB    | `data/ophold.js` (36)                                                          |
| [ ] | `Stemningsbilleder/Inde/baggrundeffekt.png`                        | 0,3 MB    | `J_Global/Sektioner/SplitSection.astro` (77) – baggrund bag "decor"            |
| [ ] | `Lejligheder/Hoeloftet_sydvest/IMG_7513.JPEG`                      | 1,0 MB    | `data/lejligheder.js` (436)                                                    |
| [ ] | `Lejligheder/Hoeloftet_sydvest/IMG_7515.JPEG`                      | 0,9 MB    | `data/lejligheder.js` (420, 440)                                               |
| [ ] | `Lejligheder/Hoeloftet_sydvest/IMG_7516.JPEG`                      | 1,0 MB    | `data/lejligheder.js` (424)                                                    |
| [ ] | `Lejligheder/Hoeloftet_sydvest/kitchen_spiserbord_hoe_nord.JPEG`   | 0,8 MB    | `data/lejligheder.js` (428)                                                    |
| [ ] | `Lejligheder/Hoeloftet_sydvest/IMG_5836.JPEG`                      | 0,5 MB    | `data/lejligheder.js` (444)                                                    |
