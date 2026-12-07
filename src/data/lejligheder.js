// Indhold til /lejligheder.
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

// TODO: Kun Høloftet syd/vest er rigtig. Navne, billeder, fakta og tags på
// de andre fem er pladsholdere, indtil vi har de rigtige oplysninger.
export const apartments = [
  {
    slug: 'holoftet-syd-vest',
    title: 'Høloftet syd/vest',
    image: '/images/lejlighed-holoftet.jpg',
    imageAlt: 'Køkken og stue med træbjælker i loftet',
    capacity: 6,
    facts: ['Udsigt til marken', '1. sal', '2 værelser', '5 senge'],
    tags: ['familie', 'sydvendt', 'foerste-sal'],
  },
  {
    slug: 'lejlighed-2',
    title: 'Lejlighed 2',
    image: '/images/lejlighed-2.jpg',
    imageAlt: '',
    capacity: 4,
    facts: ['Udsigt til dyrene', 'Stueetage', '1 værelse', '3 senge'],
    tags: ['dyr', 'stueetage'],
  },
  {
    slug: 'lejlighed-3',
    title: 'Lejlighed 3',
    image: '/images/lejlighed-3.jpg',
    imageAlt: '',
    capacity: 8,
    facts: ['Udsigt til gårdhaven', 'Stueetage', '3 værelser', '7 senge'],
    tags: ['familie', 'gaardhave', 'stueetage'],
  },
  {
    slug: 'lejlighed-4',
    title: 'Lejlighed 4',
    image: '/images/lejlighed-4.jpg',
    imageAlt: '',
    capacity: 2,
    facts: ['Sydvendt', '1. sal', '1 værelse', '2 senge'],
    tags: ['sydvendt', 'foerste-sal'],
  },
  {
    slug: 'lejlighed-5',
    title: 'Lejlighed 5',
    image: '/images/lejlighed-5.jpg',
    imageAlt: '',
    capacity: 6,
    facts: ['Udsigt til dyrene', '1. sal', '2 værelser', '5 senge'],
    tags: ['familie', 'dyr', 'foerste-sal'],
  },
  {
    slug: 'lejlighed-6',
    title: 'Lejlighed 6',
    image: '/images/lejlighed-6.jpg',
    imageAlt: '',
    capacity: 4,
    facts: ['Udsigt til gårdhaven', 'Stueetage', '2 værelser', '4 senge'],
    tags: ['gaardhave', 'stueetage'],
  },
]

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
    link: { href: '/ophold', label: 'Se tema-ophold' },
  },
]
