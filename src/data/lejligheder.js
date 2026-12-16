// Indhold til /lejligheder og /lejligheder/[slug].
// "tags" på hver lejlighed skal matche et "id" i filters – det er sådan
// filtreringen ved, hvilke lejligheder der passer til et filter.

export const filters = [
  { id: 'familie', label: 'Familie' },
  { id: 'dyr', label: 'Udsigt til dyrene' },
  { id: 'sydvendt', label: 'Sydvendt' },
  { id: 'gaardhave', label: 'Udsigt til gårdhaven' },
  { id: 'stueetage', label: 'Stueetage' },
  { id: 'foerste-sal', label: 'Første sal' },
]

// ---------- Fælles for alle lejligheder ----------

// Det, der som udgangspunkt er i en lejlighed (bruges hvis en lejlighed
// ikke har sin egen liste)
const standardFeatures = [
  {
    icon: 'kitchen',
    title: 'Køkken',
    text: 'Fuldt udstyret køkken med de vigtigste ting, du skal bruge for at kunne lave lækker mad.',
  },
  { icon: 'shower', title: 'Badeværelse', text: '1 badeværelse' },
  { icon: 'wifi', title: 'Wi-Fi', text: 'Trådløst wifi' },
  { icon: 'coffee', title: 'Kaffemaskine', text: '1 kaffemaskine til filterkaffe' },
]

export const themeIncluded = [
  { icon: 'house', title: 'Lejlighed', text: 'Vælg en lejlighed til jeres behov' },
  {
    icon: 'basket',
    title: 'Morgenmadskurv',
    text: 'Morgenmadskurv med æg, marmelade og boller fra bondekonen.',
  },
  { icon: 'cup', title: 'Kaffe og kage', text: 'Kaffe- og kagebord ved ankomst' },
  { icon: 'linen', title: 'Sengelinned og håndklæder', text: 'Inkluderet i prisen' },
]

export const addons = [
  {
    icon: 'basket',
    title: 'Velkomstkurv',
    text: 'Vælg den rette velkomstkurv til jeres ophold under booking.',
  },
  {
    icon: 'calendar',
    title: 'Aktiviteter & workshops',
    text: 'Tilmeld eller tilkøb særlige aktiviteter under booking.',
  },
  { icon: 'bike', title: 'Cykler', text: 'Lej op til 2 elcykler under booking.' },
]

// Laver en liste med billedstier: /images/<slug>-1.jpg, -2.jpg …
function imageList(slug, count) {
  return Array.from({ length: count }, (_, i) => ({
    src: `/images/${slug}-${i + 1}.jpg`,
    alt: '', // TODO: beskriv billederne
  }))
}

// ---------- Lejlighederne ----------
// rooms/bathrooms/beds/sofaBeds bruges til tallene øverst på lejlighedens side.
// facts bruges på kortet i oversigten.

export const apartments = [
  {
    slug: 'holoftet-syd-vest',
    title: 'Høloftet syd/vest',
    description:
      'Høloftet syd/vest er den perfekte lejlighed til total afslapning og ro. Nyd udsigten til bondekonens have og de smukke træer, som omkranser Nordgården. Lav mad i det fuldt udstyrede køkken, og slap af i stuen.',
    image: '/Lejligheder/Hoeloftet_sydvest/IMG_7515.JPEG',
    imageAlt: 'Køkken og stue med træbjælker i loftet',
    images: [
      {
        src: '/images/holoftet-syd-vest-1.jpg',
        alt: 'Køkken og stue med træbjælker og store vinduer',
      },
      { src: '/images/holoftet-syd-vest-2.jpg', alt: 'Badeværelse med bruser og håndvask' },
      {
        src: '/images/holoftet-syd-vest-3.jpg',
        alt: 'Soveværelse med to enkeltsenge under skråvæggen',
      },
      ...imageList('holoftet-syd-vest', 8).slice(3), // TODO: billede 4–8
    ],

    capacity: 6,
    rooms: 2,
    bathrooms: 1,
    beds: 5,
    sofaBeds: 1,
    facts: ['Udsigt til marken', '1. sal', '2 værelser', '5 senge'],
    tags: ['familie', 'sydvendt', 'foerste-sal'],
    features: [
      {
        icon: 'kitchen',
        title: 'Køkken',
        text: 'Fuldt udstyret køkken med de vigtigste ting, du skal bruge for at kunne lave lækker mad.',
      },
      { icon: 'bed', title: 'Senge', text: '4 enkeltmandssenge og 1 sovesofa' },
      { icon: 'shower', title: 'Badeværelse', text: '1 badeværelse' },
      { icon: 'wifi', title: 'Wi-Fi', text: 'Trådløst wifi' },
      { icon: 'coffee', title: 'Kaffemaskine', text: '1 kaffemaskine til filterkaffe' },
    ],
  },

  // TODO: Lejlighed 2–6 er pladsholdere – navne, tekster, billeder og tal skal skiftes ud
  {
    slug: 'holoftet-nord-ost',
    title: 'Høloftet nord/øst',
    image: 'Lejligheder/Hoeloftet_NordOest/hoeloftet_nord_living.webp',
    images: imageList('hoeloftet_nord_living', 4),
    capacity: 4,
    rooms: 1,
    bathrooms: 1,
    beds: 3,
    sofaBeds: 0,
    facts: ['Udsigt til dyrene', 'Stueetage', '1 værelse', '3 senge'],
    tags: ['dyr', 'stueetage'],
  },
  {
    slug: 'karlekammeret',
    title: 'Karlekammeret',
    image: '/Lejligheder/Karlekammeret/karlekammeret_living.webp',
    images: imageList('Karlekammeret', 4),
    capacity: 4,
    rooms: 2,
    bathrooms: 1,
    beds: 4,
    sofaBeds: 1,
    facts: ['Udsigt til gårdhaven', 'Stueetage', '2værelser', '4 senge'],
    tags: ['familie', 'gaardhave', 'stueetage'],
  },
  {
    slug: 'kornloftet-nord-vest',
    title: 'Kornloftet nord/vest',
    image: '/Lejligheder/Kornloftet_NordVest/kitchen.webp',
    images: imageList('Kornloftet_NordVest', 4),
    capacity: 2,
    rooms: 1,
    bathrooms: 1,
    beds: 2,
    sofaBeds: 0,
    facts: ['Sydvendt', '1. sal', '2 værelse', '5 senge'],
    tags: ['familie', 'nordvendt', 'foerste-sal'],
  },
  {
    slug: 'kornloftet-syd-vest',
    title: 'Kornloftet syd/vest',
    image: '/Lejligheder/Kornloftet_SydVest/hero_lejlighed.webp',
    images: imageList('Kornloftet_SydVest', 4),
    capacity: 6,
    rooms: 2,
    bathrooms: 1,
    beds: 5,
    sofaBeds: 1,
    facts: ['Udsigt til dyrene', '1. sal', '2 værelser', '5 senge'],
    tags: ['familie', 'dyr', 'foerste-sal'],
  },
  {
    slug: 'vognporten',
    title: 'Vognporten',
    image: '/Lejligheder/Vognporten/vognporten_living.webp',
    images: imageList('Vognporten', 4),
    capacity: 4,
    rooms: 2,
    bathrooms: 1,
    beds: 4,
    sofaBeds: 0,
    facts: ['Udsigt til gårdhaven', 'Stueetage', '2 værelser', '4 senge'],
    tags: ['gaardhave', 'stueetage'],
  },
].map((apartment) => ({
  // Standardværdier for felter, en lejlighed ikke selv har udfyldt
  imageAlt: '',
  description: `${apartment.title} er en af Nordgårdens seks ferielejligheder.`,
  features: standardFeatures,
  ...apartment,
}))

// De to måder at bo i lejlighederne på (accordion under listen)
export const stayTypes = [
  {
    title: 'Ophold i ferielejlighed med eget program',
    text: 'Her kan du helt selv styre og skræddersy det perfekte ophold. Du skal blot vælge en dato, en lejlighed og antal gæster – og så nyde roen ved naturen. Pris fra 1.150,- pr. nat.',
    link: { href: '/booking', label: 'Book ophold' },
  },
  {
    title: 'Ophold i ferielejlighed med program',
    text: 'Vælg et af vores tema-ophold, f.eks. venneophold eller bondegårdsferie, hvor bondekonen har planlagt aktiviteterne for jer.',
    link: { href: '/ophold/almindeligt', label: 'Se tema-ophold' },
  },
]
