// Indhold til /lejligheder og /lejligheder/[slug].
// "tags" på hver lejlighed skal matche et "id" i filters – det er sådan
// filtreringen ved, hvilke lejligheder der passer til et filter.

export const filters = [
  { id: 'familie', label: 'Familie' },
  { id: '1-2personer', label: '1-2 Personer' },
  { id: '2-3personer', label: '2-3 Personer' },
  { id: '4-6personer', label: '4-6 Personer' },
  { id: '7-8personer', label: '7-8 Personer' },
  { id: 'gaardhave', label: 'Adgang til gårdhaven/terrasse' },
  { id: 'dyr', label: 'Udsigt til dyrene' },
  { id: 'stueetage', label: 'Stueetage' },
  { id: 'foerste-sal', label: 'Første sal' },
  { id: 'østvendt', label: 'Østvendt' },
  { id: 'sydvendt', label: 'Sydvendt' },
  { id: 'nordvendt', label: 'Nordvendt' },
  { id: 'vestvendt', label: 'Vestvendt' },
]

// ---------- Fælles for alle lejligheder ----------

const standardFeatures = [
  {
    icon: 'kitchen',
    title: 'Eget køkken',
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
    alt: '',
  }))
}

// ---------- Lejlighederne ----------

// Lejlighed 1 - done

export const apartments = [
  {
    slug: 'holoftet-syd-øst',
    title: 'Høloftet syd/øst',
    description:
      'Høloftet syd/øst er den perfekte lejlighed til total afslapning og ro. Nyd udsigten til bondekonens have og de smukke træer, som omkranser Nordgården. Lav mad i det fuldt udstyrede køkken, og slap af i stuen.',
    image: '/Lejligheder/Hoeloftet_sydvest/IMG_7515.JPEG',
    imageAlt: 'Køkken og stue med træbjælker i loftet',
    images: [
      {
        src: '/Lejligheder/Hoeloftet_sydvest/IMG_7516.JPEG',
        alt: 'Køkken',
      },
      {
        src: '/Lejligheder/Hoeloftet_sydvest/kitchen_spiserbord_hoe_nord.JPEG',
        alt: 'Spiseområde med spisebord og stole',
      },
      {
        src: '/Lejligheder/Hoeloftet_NordOest/wc_hoeloftet_nord.webp',
        alt: 'Badeværelse med toilet og bruser',
      },
      {
        src: '/Lejligheder/Hoeloftet_sydvest/IMG_7513.JPEG',
        alt: 'Brændeovn',
      },
      {
        src: '/Lejligheder/Hoeloftet_sydvest/IMG_7515.JPEG',
        alt: 'Brændeovn i stuen med sofa og lænestol',
      },
      {
        src: '/Lejligheder/Hoeloftet_sydvest/IMG_5836.JPEG',
        alt: 'Udsigt fra lejligheden til marken og træer',
      },

      ...imageList('holoftet-syd-vest', 5).slice(5),
    ],

    capacity: 6,

    rooms: 2,
    beds: 6,
    bathrooms: 1,
    sofaBeds: 0,
    facts: ['Udsigt til markerne', '1. sal', '2 værelser', '6 senge'],
    tags: [
      'familie',
      'sydvendt',
      'foerste-sal',
      'østvendt',
      '1-2personer',
      '2-3personer',
      '4-6personer',
    ],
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

  // Lejlighed 2 - done
  {
    slug: 'holoftet-nord-ost',
    title: 'Høloftet nord/øst',
    description:
      'Høloftet nord/øst er en rummelig lejlighed til dem som elsker at kunne samles. Nyd udsigten til gårdes bondedyr og de flotte marker. Lav mad i det fuldt udstyrede køkken, og slap af i stuen.',
    image: 'Lejligheder/Hoeloftet_NordOest/hoeloftet_nord_living.webp',
    images: imageList('hoeloftet_nord_living', 4),
    images: [
      {
        src: '/Lejligheder/Hoeloftet_NordOest/IMG_0589.webp',
        alt: 'Køkken og spiseområde med spisebord og stole',
      },
      {
        src: '/Lejligheder/Hoeloftet_NordOest/IMG_0724.webp',
        alt: 'Køkken',
      },
      {
        src: '/Lejligheder/Hoeloftet_NordOest/IMG_0577.webp',
        alt: 'Badeværelse med bruser',
      },
      {
        src: '/Lejligheder/Hoeloftet_NordOest/wc_hoeloftet_nord.webp',
        alt: 'Badeværelse med toilet',
      },
      {
        src: '/Lejligheder/Hoeloftet_NordOest/IMG_0583.webp',
        alt: 'Soveværelse med 2 enkeltsenge og vindue',
      },
      {
        src: '/Lejligheder/Hoeloftet_NordOest/IMG_0730.webp',
        alt: 'Soveværelse med 1 dobbeltseng og 1 enkeltseng og vindue',
      },
      {
        src: '/Lejligheder/Hoeloftet_NordOest/IMG_0725.webp',
        alt: 'Stue med sofa',
      },
      {
        src: '/Lejligheder/Hoeloftet_NordOest/IMG_0592.webp',
        alt: 'Udsigt fra lejligheden til marken og træer',
      },

      ...imageList('holoftet-syd-vest', 5).slice(5), // TODO: billede 4–8
    ],
    capacity: 6,
    rooms: 2,
    beds: 6,
    bathrooms: 1,
    sofaBeds: 0,
    facts: ['Udsigt til dyrene', '1. sal', '2 værelser', '6 senge'],
    tags: [
      'dyr',
      'familie',
      'foerste-sal',
      'nordvendt',
      '1-2personer',
      '2-3personer',
      '4-6personer',
      'nordvendt',
      'østvendt',
    ],
  },

  // Lejlighed 3 - done
  {
    slug: 'karlekammeret',
    title: 'Karlekammeret',
    description:
      'Karlekammeret er den perfekte lejlighed lige ud til gårdspladsen. Den er god til jer der gerne vil være tæt på gårdens ferciliteter og nemt kunne komme ud og nyde området. Nyd udsigten til gårdspladsen eller løbenænderne og slap af ved jere lille terasse. Lav mad i det fuldt udstyrede køkken, og slap af i stuen.',
    image: '/Lejligheder/Karlekammeret/karlekammeret_living.webp',
    images: imageList('Karlekammeret', 4),
    images: [
      {
        src: '/Lejligheder/Karlekammeret/IMG_0773 2.webp',
        alt: 'Køkken og spiseområde med spisebord og stole',
      },
      {
        src: '/Lejligheder/Karlekammeret/IMG_0775 2.webp',
        alt: 'Spiseområde og stue fra køkkenet',
      },
      {
        src: '/Lejligheder/Karlekammeret/IMG_0769 2.webp',
        alt: 'Køkken',
      },
      {
        src: '/Lejligheder/Karlekammeret/IMG_0772 2 (1).webp',
        alt: 'Stue',
      },
      {
        src: '/Lejligheder/Karlekammeret/IMG_0767 2.webp',
        alt: 'Badeværelse med vask og toilet',
      },
      {
        src: '/Lejligheder/Karlekammeret/IMG_0768 2.webp',
        alt: 'Bruser',
      },
      {
        src: '/Lejligheder/Karlekammeret/IMG_0635.webp',
        alt: 'væresle med 1 dobbeltseng og 1 enkeltseng og terrassedør',
      },
      {
        src: '/Lejligheder/Karlekammeret/IMG_0646.webp',
        alt: '1 dobbeltseng med terrassedør og udsigt til gårdhaven',
      },
      {
        src: '/Lejligheder/Karlekammeret/IMG_0640.webp',
        alt: 'skab, seng og baby madras',
      },
      {
        src: '/Lejligheder/Karlekammeret/IMG_0642.webp',
        alt: 'Udsigt til gårdhaven fra lejligheden',
      },
      {
        src: '/Bondegaard/Gaard/gaard_bagside.webp',
        alt: 'Udsigt til gårdhaven fra lejligheden',
      },

      ...imageList('holoftet-syd-vest', 5).slice(5), // TODO: billede 4–8
    ],
    capacity: 8,
    rooms: 2,
    beds: 3,
    bathrooms: 1,
    sofaBeds: 1,
    facts: ['Udsigt til gårdhaven', 'Stueetage', '2 værelser', '4 senge', '1 sovesofa'],
    tags: [
      'familie',
      'gaardhave',
      'stueetage',
      '1-2personer',
      '2-3personer',
      '4-6personer',
      '7-8personer',
      'sydvendt',
      'vestvendt',
    ],
  },

  // Lejlighed 4 - done
  {
    slug: 'kornloftet-nord-vest',
    title: 'Kornloftet nord/vest',
    description:
      'Kornloftet nord/vest er en rummelig og hyggelig lejlighed, med udsigt til gårdens heste og smukke natur. De rumlige værelser og store stue, gør lejligheden til det perfekte opholdssted. Lav mad i det fuldt udstyrede køkken, og slap af i stuen.',
    image: '/Lejligheder/Kornloftet_NordVest/kitchen.webp',
    images: imageList('Kornloftet_NordVest', 4),
    images: [
      {
        src: '/Lejligheder/Kornloftet_NordVest/kornloftet_nord_living2.webp',
        alt: 'Køkken og spiseområde med spisebord og stole',
      },
      {
        src: '/Lejligheder/Kornloftet_NordVest/IMG_0809 2.webp',
        alt: 'Køkken',
      },
      {
        src: '/Lejligheder/Kornloftet_NordVest/kornloftet_nord_living.webp',
        alt: 'Spiseområde og stue fra køkkenet',
      },
      {
        src: '/Lejligheder/Kornloftet_NordVest/IMG_0812 2.webp',
        alt: 'Stue og udsigt',
      },
      {
        src: '/Lejligheder/Kornloftet_NordVest/IMG_0810 2.webp',
        alt: 'Stude med 2 sofaer',
      },
      {
        src: '/Lejligheder/Kornloftet_NordVest/IMG_0686.webp',
        alt: 'Soveværelse med 2 enkeltsenge og vindue',
      },
      {
        src: '/Lejligheder/Kornloftet_NordVest/IMG_0688.webp',
        alt: 'Soveværelse med 2 enkeltsenge og vindue',
      },
      {
        src: '/Lejligheder/Kornloftet_NordVest/IMG_0675.webp',
        alt: 'Badeværelse med toilet',
      },
      {
        src: '/Lejligheder/Kornloftet_NordVest/IMG_0676 (1).webp',
        alt: 'Bruser',
      },
      {
        src: '/Lejligheder/Kornloftet_NordVest/IMG_0807 2.webp',
        alt: 'Bruser',
      },

      ...imageList('holoftet-syd-vest', 5).slice(5), // TODO: billede 4–8
    ],
    capacity: 8,
    rooms: 2,
    bathrooms: 1,
    beds: 4,
    sofaBeds: 1,
    facts: ['Nordvendt', '1. sal', '2 værelser', '4 senge', '1 sovesofa'],
    tags: [
      'familie',
      'nordvendt',
      'foerste-sal',
      '1-2personer',
      '2-3personer',
      '4-6personer',
      '7-8personer',
      'vestvendt',
    ],
  },

  // Lejlighed 5 - done
  {
    slug: 'kornloftet-syd-vest',
    title: 'Kornloftet syd/vest',
    description:
      'Kornloftet syd/vest er en lejlighed med en smuk udsigt til hestene og løbeænderne og bondekonens have, som virkelig fanger Nordgårdens idyl. Med badekar til afslapning og lænestol til læsning, rummer denne lejlighed alt til hygge. Lav mad i det fuldt udstyrede køkken, og slap af i stuen.',
    image: '/Lejligheder/Kornloftet_SydVest/hero_lejlighed.webp',
    images: imageList('Kornloftet_SydVest', 4),
    images: [
      {
        src: '/Lejligheder/Kornloftet_SydVest/IMG_0795 2.webp',
        alt: 'Køkken og spiseområde med spisebord og stole',
      },
      {
        src: '/Lejligheder/Kornloftet_SydVest/IMG_0787 2.webp',
        alt: 'Køkken og spiseområde med spisebord og stole',
      },
      {
        src: '/Lejligheder/Kornloftet_SydVest/IMG_0785 2.webp',
        alt: 'Stueområde',
      },
      {
        src: '/Lejligheder/Kornloftet_SydVest/IMG_0791 2.webp',
        alt: 'Badeværelse med toilet',
      },
      {
        src: '/Lejligheder/Kornloftet_SydVest/IMG_0666.webp',
        alt: 'Soveværelse med 2 enkeltsenge og vindue',
      },
      {
        src: '/Lejligheder/Kornloftet_SydVest/IMG_0667.webp',
        alt: 'Soveværelse med 1 dobbeltseng og 1 enkeltseng og vindue',
      },
      {
        src: '/Lejligheder/Kornloftet_SydVest/IMG_0651.webp',
        alt: 'Badeværelse med badekar og toilet',
      },
      {
        src: '/Lejligheder/Kornloftet_SydVest/IMG_0654.webp',
        alt: 'Udsigt fra lejligheden til marken og træer',
      },
      {
        src: '/Lejligheder/Kornloftet_SydVest/IMG_0800 2.webp',
        alt: 'Soveværelse med 1 dobbeltseng og 1 enkeltseng og vindue',
      },
      {
        src: '/Lejligheder/Kornloftet_SydVest/IMG_0789 2.webp',
        alt: 'Badeværelse med badekar og toilet',
      },
      {
        src: '/Lejligheder/Kornloftet_SydVest/IMG_0661.webp',
        alt: 'Garderobe',
      },

      ...imageList('holoftet-syd-vest', 5).slice(5), // TODO: billede 4–8
    ],
    capacity: 8,
    rooms: 2,
    bathrooms: 1,
    beds: 4,
    sofaBeds: 1,
    facts: ['Udsigt til dyrene', '1. sal', '2 værelser', '4 senge', '1 sovesofa'],
    tags: [
      'familie',
      'dyr',
      'foerste-sal',
      '1 sovesofa',
      '1-2personer',
      '2-3personer',
      '4-6personer',
      '7-8personer',
      'sydvendt',
      'vestvendt',
    ],
  },

  // Lejlighed 6
  {
    slug: 'vognporten',
    title: 'Vognporten',
    description:
      'Vognporten er en stor lejlighed, med massere af karakter. Her har du direkte adgang til dine to små terasser, som ligger i baghaven og på gårdspladsen. Du har udstigning direkte til gårddyrene fra værelserne og du ligger i stueplanen, tæt på gårdens faciliteter. Lav mad i det fuldt udstyrede køkken, og slap af i stuen.',
    image: '/Lejligheder/Vognporten/vognporten_living.webp',
    images: imageList('Vognporten', 4),
    images: [
      {
        src: '/Lejligheder/Vognporten/IMG_0748 2.webp',
        alt: 'Køkken og spiseområde med spisebord og stole',
      },
      {
        src: '/Lejligheder/Vognporten/IMG_0753.webp',
        alt: 'Køkken',
      },
      {
        src: '/Lejligheder/Vognporten/IMG_0746 2.webp',
        alt: 'Badeværelse med bruser',
      },
      {
        src: '/Lejligheder/Vognporten/IMG_0745 2.webp',
        alt: 'Spiseområde',
      },
      {
        src: '/Lejligheder/Vognporten/IMG_0749 2.webp',
        alt: 'Spiseområde',
      },
      {
        src: '/Lejligheder/Vognporten/IMG_0595.webp',
        alt: 'Soveværelse med 2 enkeltsenge og vindue',
      },
      {
        src: '/Lejligheder/Vognporten/IMG_0609.webp',
        alt: 'Soveværelse med 1 dobbeltseng og 1 enkeltseng og vindue',
      },
      {
        src: '/Lejligheder/Vognporten/IMG_0615.webp',
        alt: 'Stue med sofa',
      },
      {
        src: '/Lejligheder/Vognporten/IMG_0738.webp',
        alt: 'Udsigt fra lejligheden til marken og træer',
      },
      {
        src: '/Lejligheder/Vognporten/vognporten_living.webp',
        alt: 'Stue med sofa',
      },
      {
        src: '/Lejligheder/Vognporten/IMG_0758.webp',
        alt: 'Udsigt fra lejligheden til marken og træer',
      },
      {
        src: '/Bondegaard/Gaard/gaard_bagside3.webp',
        alt: 'Udsigt fra lejligheden til marken og træer',
      },
      {
        src: '/Bondegaard/Gaard/gaard_bagside2.webp',
        alt: 'Udsigt fra lejligheden til marken og træer',
      },

      ...imageList('holoftet-syd-vest', 5).slice(5), // TODO: billede 4–8
    ],
    capacity: 7,
    rooms: 3,
    bathrooms: 1,
    beds: 5,
    sofaBeds: 1,
    facts: ['Adgang til gårdhaven', 'Stueetage', '2 værelser', '5 senge', '1 sovesofa'],
    tags: [
      'familie',
      'gaardhave',
      'stueetage',
      '1-2personer',
      '2-3personer',
      '4-6personer',
      '7-8personer',
      'nordvendt',
      'vestvendt',
    ],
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
    link: { href: '/ophold/basisophold', label: 'Se tema-ophold' },
  },
]
