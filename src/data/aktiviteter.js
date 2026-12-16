// Data til aktivitetssiden (/aktiviteter).
//
// weeks: én post pr. weekend med aktiviteter, i kronologisk rækkefølge.
// Siden finder selv ud af, hvilke uger der er afholdt, og hvilke der kommer –
// så værten skal bare tilføje nye uger her, og fjerne de helt gamle.
// "year" + "week" er ISO-ugenummeret (det, der står i kalenderen).
//
// price: aktiviteter med pris kan tilkøbes i bookingens trin 3 (Tilkøb),
// hvis man har booket den weekend.
//
// TODO: Uge 48–2 er pladsholdere – skal skrives af værten.

const weekend = (
  friday,
  saturday,
  sunday = 'Tjek ud senest kl. 12, med en afsked fra bondekonen.',
) => [
  { title: 'Fredag: Ankomst', text: friday },
  ...saturday,
  { title: 'Søndag: Afrejse', text: sunday },
]

const image = (name, alt) => ({ src: `/images/aktiviteter/${name}.jpg`, alt })

export const weeks = [
  {
    year: 2026,
    week: 47,
    items: weekend('Kaffe og kage kl. 16 i gården.', [
      {
        title: 'Lørdag: Fodring af dyr',
        text: 'Kl. 10 bliver bondegårdsdyrene fodret. Kom med ud, fodre dyrene og hils på gårdens mange pelsede beboere.',
      },
      {
        title: 'Lørdag: Workshop',
        text: 'Fra "jord til bord" – en workshop om, hvordan man kan gro sin egen have og bruge den i hverdagens madretter.',
        note: 'Kl. 16 – tilmelding påkrævet ved booking',
        price: 200, // pr. person – TODO: rigtig pris
      },
      {
        title: 'Lørdag: Bogklub',
        text: 'Kom ned i selskabslokalet med et glas vin og din yndlingsbog, og del din hobby.',
        note: 'Kl. 20 – tilmelding ikke påkrævet',
      },
    ]),
    back: { src: '/Natur/badebrosommer.webp', alt: 'Kop sort kaffe på en ternet dyne' },
    front: {
      src: '/Stemningsbilleder/Inde/bogpaabord.JPEG',
      alt: 'Kop sort kaffe på en ternet dyne',
    },
  },
  {
    year: 2026,
    week: 48,
    items: weekend('Kaffe og kage kl. 16 i gården.', [
      {
        title: 'Lørdag: Fodring af dyr',
        text: 'Kl. 10 bliver bondegårdsdyrene fodret. Kom med ud og hils på gårdens beboere.',
      },
      {
        title: 'Lørdag: Strikkeværksted',
        text: 'Tag dit strikketøj med, eller lær det fra bunden over en kop te.',
        note: 'Kl. 14 – tilmelding påkrævet ved booking',
        price: 200, // pr. person – TODO: rigtig pris
      },
    ]),
    back: { src: '/Natur/badebrosommer.webp', alt: 'Kop sort kaffe på en ternet dyne' },
    front: {
      src: '/Stemningsbilleder/Inde/bogpaabord.JPEG',
      alt: 'Kop sort kaffe på en ternet dyne',
    },
  },
  {
    year: 2026,
    week: 49,
    items: weekend('Gløgg og æbleskiver kl. 16 i gården.', [
      {
        title: 'Lørdag: Juledekorationer',
        text: 'Vi samler gran, kogler og mos på gården og laver dekorationer i laden.',
        note: 'Kl. 13 – tilmelding påkrævet ved booking',
        price: 200, // pr. person – TODO: rigtig pris
      },
      {
        title: 'Lørdag: Bål og fortællinger',
        text: 'Saml dig om bålet med varm kakao og historier fra gårdens 200 år.',
        note: 'Kl. 19 – tilmelding ikke påkrævet',
      },
    ]),
    back: { src: '/Natur/badebrosommer.webp', alt: 'Kop sort kaffe på en ternet dyne' },
    front: {
      src: '/Stemningsbilleder/Inde/bogpaabord.JPEG',
      alt: 'Kop sort kaffe på en ternet dyne',
    },
  },
  {
    year: 2026,
    week: 50,
    items: weekend('Gløgg og æbleskiver kl. 16 i gården.', [
      {
        title: 'Lørdag: Fodring af dyr',
        text: 'Kl. 10 bliver bondegårdsdyrene fodret. Kom med ud og hils på gårdens beboere.',
      },
      {
        title: 'Lørdag: Julebag',
        text: 'Vi bager brunkager og pebernødder i gårdens store køkken.',
        note: 'Kl. 14 – tilmelding påkrævet ved booking',
        price: 200, // pr. person – TODO: rigtig pris
      },
    ]),
    back: { src: '/Natur/badebrosommer.webp', alt: 'Kop sort kaffe på en ternet dyne' },
    front: {
      src: '/Stemningsbilleder/Inde/bogpaabord.JPEG',
      alt: 'Kop sort kaffe på en ternet dyne',
    },
  },
  {
    year: 2026,
    week: 51,
    items: weekend('Gløgg og æbleskiver kl. 16 i gården.', [
      {
        title: 'Lørdag: Gåtur langs fjorden',
        text: 'En rolig vintertur langs vandet, med termokande og hjemmebag.',
        note: 'Kl. 11 – tilmelding ikke påkrævet',
      },
      {
        title: 'Lørdag: Bogklub',
        text: 'Kom ned i selskabslokalet med et glas vin og din yndlingsbog, og del din hobby.',
        note: 'Kl. 20 – tilmelding ikke påkrævet',
      },
    ]),
    back: { src: '/Natur/badebrosommer.webp', alt: 'Kop sort kaffe på en ternet dyne' },
    front: {
      src: '/Stemningsbilleder/Inde/bogpaabord.JPEG',
      alt: 'Kop sort kaffe på en ternet dyne',
    },
  },
  {
    year: 2026,
    week: 52,
    items: weekend('Juleaften i gården fra kl. 16.', [
      {
        title: 'Lørdag: Fodring af dyr',
        text: 'Dyrene skal også have julemad. Kom med ud kl. 10.',
      },
    ]),
    back: { src: '/Natur/badebrosommer.webp', alt: 'Kop sort kaffe på en ternet dyne' },
    front: {
      src: '/Stemningsbilleder/Inde/bogpaabord.JPEG',
      alt: 'Kop sort kaffe på en ternet dyne',
    },
  },
  {
    year: 2027,
    week: 2,
    items: weekend('Kaffe og kage kl. 16 i gården.', [
      {
        title: 'Lørdag: Workshop',
        text: 'Fra "jord til bord" – vi planlægger årets køkkenhave sammen.',
        note: 'Kl. 13 – tilmelding påkrævet ved booking',
        price: 200, // pr. person – TODO: rigtig pris
      },
    ]),
    back: { src: '/Natur/badebrosommer.webp', alt: 'Kop sort kaffe på en ternet dyne' },
    front: {
      src: '/Stemningsbilleder/Inde/bogpaabord.JPEG',
      alt: 'Kop sort kaffe på en ternet dyne',
    },
  },
]

// Billeder til collagen "Billeder fra tidligere aktiviteter".
// Collagen er tegnet til 8 billeder – flere billeder fortsætter mønstret nedad.
export const collageImages = [
  { src: '/Bondegaard/Dyr/shaunTheSheep_selfie.webp', alt: 'Kop sort kaffe på en ternet dyne' },
  {
    src: '/Stemningsbilleder/Ude/vinterbadning.webp',
    alt: 'Sort får, der spiser hø på en frostklædt mark',
  },
  { src: '/Stemningsbilleder/Ude/bariniarbejde.webp', alt: 'Kop sort kaffe på en ternet dyne' },
  {
    src: '/Stemningsbilleder/Inde/kaffeiskoed.webp',
    alt: 'Sort får, der spiser hø på en frostklædt mark',
  },
  { src: '/Stemningsbilleder/Ude/baer.webp', alt: 'Kop sort kaffe på en ternet dyne' },
  {
    src: '/Bondegaard/Dyr/sheeps_above.webp',
    alt: 'Sort får, der spiser hø på en frostklædt mark',
  },
  { src: '/Natur/badebrosommer.webp', alt: 'Kop sort kaffe på en ternet dyne' },
  {
    src: '/Stemningsbilleder/Ude/ridetur.webp',
    alt: 'Sort får, der spiser hø på en frostklædt mark',
  },
]

// Aktiviteter med en pris kan tilkøbes i bookingen – én liste pr. uge
export const activityWeeks = weeks.map((week) => ({
  year: week.year,
  week: week.week,
  activities: week.items
    .filter((item) => item.price)
    .map((item, index) => ({
      id: `aktivitet-${week.year}-${week.week}-${index}`,
      title: item.title.replace(/^[^:]+: /, ''), // "Lørdag: Workshop" → "Workshop"
      text: item.text,
      note: item.note,
      price: item.price,
    })),
}))
