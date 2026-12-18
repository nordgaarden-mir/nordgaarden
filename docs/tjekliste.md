# Tjekliste – arbejder videre med

Alt, der er lavet, er fjernet fra listen. Det, der står her, er det, vi forventer også at arbejde videre med.
Samme liste står kort i `README.md` under "Arbejder videre med".

---

## Prioriteret

- [ ] **Aktiviteter:** ændr rækkefølgen på "Ugen er afholdt – se billeder fra tidligere aktiviteter" (`ActivityPlanSection.astro`)
- [ ] **Aktiviteter:** aktivitetsbillederne i et grid, så de flugter med aktiviteterne
- [ ] **Forside:** ryk "Find vej" ned til footeren og giv den bølgede kanter
- [ ] **Forside:** "Find vej"-link ved siden af titlen på praktisk information (`InfoSection.astro`, linker til `/#find-vej`) – tages sammen med punktet ovenfor
- [ ] **Booking:** lejlighedsbilleder som galleri med zoom i trin 2. Idé: genbrug `ImageGallery.jsx` fra lejlighedssiden i en `<dialog>`, der åbner, når man klikker på billedet

## Øvrige opgaver

**Ophold**

- [ ] Udvid "Inkluderet", så det også viser, hvad der er i lejlighederne

**Aktiviteter**

- [ ] Billede i "Følg os"-boksen
- [ ] Skift billederne under ugetallet (`back`/`front` i `aktiviteter.js` – alle fire uger bruger samme billede, og alt-teksten passer ikke)
- [ ] Disclaimer: "Aktiviteterne er valgfrie, men nogle kræver tilmelding på forhånd."

---

## Lighthouse – det, der også kunne laves

- [ ] **L2:** Konvertér billederne nedenfor til webp, og ret filendelsen i koden
- [ ] **L8:** Tjek "Ens links med forskellige formål" på forsiden (fx flere "Læs mere her", der fører forskellige steder hen – kan løses med `srText` på `TextLink`)

### L2 – billeder i koden, der ikke er webp

Stierne er relative til `public/`.

| ✓   | Fil (i `public/`)                                                  | Størrelse | Bruges i                                                          |
| --- | ------------------------------------------------------------------ | --------- | ----------------------------------------------------------------- |
| [ ] | `Herobilleder/Hero_forside_croped.jpeg`                            | 1,4 MB    | `B_Forside/01_Hero/Hero.astro`                                    |
| [ ] | `Herobilleder/Hero_omos_croped.jpeg`                               | 1,1 MB    | `pages/om-nordgaarden.astro`, `data/ophold.js`                    |
| [ ] | `Bondegaard/Gaard/Hero_omos_croped_sorthvid.jpeg`                  | 1,1 MB    | `pages/om-nordgaarden.astro`                                      |
| [ ] | `Bondegaard/Gaard/Logo sort uden baggrund.png`                     | 1,6 MB    | `pages/booking/bekraeftelse.astro` – illustration på bekræftelsen |
| [ ] | `Stemningsbilleder/Inde/Kaffekop på metalildsted med brænde 1.png` | 1,6 MB    | `data/ophold.js`                                                  |
| [ ] | `Stemningsbilleder/Inde/nordgården-familie.png`                    | 1,3 MB    | `data/historie.js`                                                |
| [ ] | `Stemningsbilleder/Inde/bogpaabord.JPEG`                           | 1,1 MB    | `data/aktiviteter.js` (7 steder), `data/ophold.js`                |
| [ ] | `Stemningsbilleder/Inde/sengudengejl.JPEG`                         | 0,6 MB    | `data/ophold.js`                                                  |
| [ ] | `Stemningsbilleder/Inde/baggrundeffekt.png`                        | 0,3 MB    | `J_Global/Sektioner/SplitSection.astro` – baggrund bag "decor"    |
| [ ] | `Lejligheder/Hoeloftet_sydvest/IMG_7513.JPEG`                      | 1,0 MB    | `data/lejligheder.js`                                             |
| [ ] | `Lejligheder/Hoeloftet_sydvest/IMG_7515.JPEG`                      | 0,9 MB    | `data/lejligheder.js` (2 steder)                                  |
| [ ] | `Lejligheder/Hoeloftet_sydvest/IMG_7516.JPEG`                      | 1,0 MB    | `data/lejligheder.js`                                             |
| [ ] | `Lejligheder/Hoeloftet_sydvest/kitchen_spiserbord_hoe_nord.JPEG`   | 0,8 MB    | `data/lejligheder.js`                                             |
| [ ] | `Lejligheder/Hoeloftet_sydvest/IMG_5836.JPEG`                      | 0,5 MB    | `data/lejligheder.js`                                             |

---
