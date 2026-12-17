# Tjekliste – det, der mangler

Kryds af med `[x]`, når et punkt er lavet og merget ind i `main`.

---

## Gennemgående (alle sider)

- [x] Mobil-redesign generelt ("not good" på alle sider) – del op i konkrete punkter
- [x] Knapper og hover-effekter skal være ens overalt
- [x] Ret farven på chevron-pilene
- [x] Tjek mobilvisning på Netlify (rigtig telefon)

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

- [ ] 🟢 Gør kalenderen lidt mindre, og ret kalenderknappen
- [ ] 🟡 Opdatér opholdene efter antal personer
- [ ] 🟢 Gå direkte videre efter valgt ophold, eller skal man scrolle ned?
- [ ] 🟡 Man skal kunne fravælge det, man har valgt
- [ ] 🟢 Billeder til tilkøb mangler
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

- [ ] 🟢 Landekode på telefonnummer
- [ ] 🟢 Formularen kan godt være smallere
- [x] 🟢 Logo mangler
- [ ] 🟢 Byt rundt på tekst og kvittering
- [ ] 🟢 Knap tilbage til forsiden nederst
- [ ] 🟢 Knapperne skal matche resten af sitet

## Footer - Helt done

- [x] Lav footeren på mobil

---

# Sværhedgradsliste

## Booking

- [ ] 🟡 Desktop: kalenderen folder sig sammen, når man har valgt en dato, så man kan følge kvitteringen – men den kan foldes ud igen
- [x] 🟡 Vælger man "Book" på en opholdsside, skal opholdet allerede være valgt i bookingen (fx `/booking?ophold=venneophold`, som trin 1 læser)
- [ ] 🔴 Lejlighedsbillederne i bookingen som karrusel, med mulighed for at zoome ind
- [ ] 🟢 Lejligheder i bookingen: ret knappen til "Læs mere info"
- [ ] 🟢 Kalenderen: skriv ved specialophold, at de kun kan bookes en hel weekend, 2 nætter – ikke på hverdage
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

- [ ] 🟢 Ret titlen til "Opholdsoversigt" eller "Ophold"
- [ ] 🟢 Ret underteksten til: "Læs om dit valgte ophold her på siden, eller undersøg de andre ophold, vi tilbyder."
- [ ] 🟡 Venneophold: drop de to typer og gør det mere kønsneutralt med fokus på aktivitetssiden
- [ ] 🟢 Gør "Hvornår kan det bookes?" sektion mindre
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
| 9   | Man skal kunne fravælge det, man har valgt                        | Booking     | 🟡      |

### 2. Hurtige gevinster – tekst og CSS

| #   | Opgave                                                      | Side                  | Sværhed |
| --- | ----------------------------------------------------------- | --------------------- | ------- |
| 10  | Weekendtekst ved specialophold i kalenderen                 | Booking               | 🟢      |
| 11  | "Læs mere info"-knap                                        | Booking               | 🟢      |
| 12  | Gør kalenderen mindre, og ret kalenderknappen               | Booking               | 🟢      |
| 13  | Gør bookingopsummeringen mindre                             | Booking               | 🟢      |
| 14  | Gå direkte videre efter valgt ophold (eller scroll)         | Booking               | 🟢      |
| 15  | Billeder til tilkøb                                         | Booking               | 🟢      |
| 16  | Trin 4: landekode på telefonnummer                          | Booking               | 🟢      |
| 17  | Trin 4: smallere formular og logo                           | Booking               | 🟢      |
| 18  | Trin 4: byt tekst og kvittering + knap tilbage til forsiden | Booking               | 🟢      |
| 19  | Trin 4: knapperne skal matche resten af sitet               | Booking               | 🟢      |
| 20  | Titel og undertekst på opholdssiden                         | Ophold                | 🟢      |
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
| 31  | Kalenderen folder sig sammen på desktop             | Booking     | 🟡      |
| 32  | ✅ Køb af slutrengøring                             | Booking     | 🟡      |
| 33  | "Find vej" i footeren med bølgede kanter            | Forside     | 🟡      |
| 34  | Aktivitetsbilleder i grid + flugt med aktiviteterne | Aktiviteter | 🟡      |
| 35  | Billedkarrusel med zoom i bookingen                 | Booking     | 🔴      |
