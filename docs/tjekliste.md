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

## Booking

**Trin 1–3**

- [ ] Gør kalenderen lidt mindre, og ret kalenderknappen
- [ ] Opdatér opholdene efter antal personer
- [ ] Gå direkte videre efter valgt ophold, eller skal man scrolle ned?
- [ ] Man skal kunne fravælge det, man har valgt
- [ ] Billeder til tilkøb mangler
- [ ] Bookingopsummeringen skal være mindre, så man kan følge med
- [ ] Lejlighederne skal passe til antal gæster: tjek at `capacity` og antal senge (`beds` + `sofaBeds`) i `lejligheder.js` stemmer overens, og at filtreringen i trin 2 (`apartmentProblem` i `lib/booking.js`) bruger det rigtige tal
- [ ] Antal af tilkøb skal passe til antal gæster: fx kan man kun vælge 5 morgenmadskurve, så den 6. gæst ikke får mad. Tilkøb pr. person (morgenmad, sengelinned, strikkekurv) skal have `max` = antal gæster, ligesom aktiviteterne allerede har (`weekActivities` i `lib/booking.js`)
- [ ] Tilføj mulighed for køb af slutrengøring
- [ ] Tilføje en billede karrusel til lejlighedsbookingen.

**Trin 4 – Bekræftelse**

- [ ] Landekode på telefonnummer
- [ ] Formularen kan godt være smallere
- [ ] Logo mangler
- [ ] Byt rundt på tekst og kvittering
- [ ] Knap tilbage til forsiden nederst
- [ ] Knapperne skal matche resten af sitet

## Footer - Helt done

- [x] Lav footeren på mobil
