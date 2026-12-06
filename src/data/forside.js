// Indhold til forsiden.
// Ved at holde teksterne her (og ikke inde i HTML'en) kan komponenterne bare
// .map() over listerne. Senere kan de samme lister komme fra Supabase.

export const contact = {
  email: 'sarah@feriepålandet.dk',
}

// Sektion 03 – Skræddersyet ophold
// TODO: Tekst og pris for Digital detox, Outdoor weekend og Parweekend er pladsholdere
export const stays = [
  {
    title: 'Bondegårdsferie',
    image: '/images/ophold-bondegaard.jpg',
    imageAlt: 'Et får bliver fodret med hånden',
    lead: 'Tag familien under armen og nyd en ferie i bondekonens tegn.',
    body: [
      'Med et fuldt program skal I ikke forholde jer til andet end indtjekning – resten klarer bondekonen.',
    ],
    price: '3.500,- for 2 nætter, 2 personer.*',
    priceNote: '*Prisen inkluderer 2 gæster og kan stige ved flere gæster',
    href: '/ophold/familieophold',
  },
  {
    title: 'Venneophold',
    image: '/images/ophold-venner.jpg',
    imageAlt: 'En åben bog og en kop kaffe på et træbord',
    lead: 'Trænger du og en ven til en lille pause fra den travle hverdag?',
    body: [
      'Måske ville en tur på landet, omgivet af rolige omgivelser, natur, dyr og stilhed være noget for jer.',
      'På et venindeophold er der mulighed for et program, der passer til jer. Måske vil I fordybe jer i noget kreativt eller ud på en vandretur?',
    ],
    price: '3.500,- for 2 nætter, 2 personer.*',
    priceNote: '*Mulighed for ekstra tilkøb',
    href: '/ophold/venneophold',
  },
  {
    title: 'Digital detox',
    image: '/images/ophold-detox.jpg',
    imageAlt: 'Gummistøvler foran en pejs',
    lead: 'Læg telefonen og find roen på landet.',
    body: ['En weekend uden skærme – med natur, dyr og tid til at være til stede.'],
    price: '',
    priceNote: '',
    href: '/ophold',
  },
  {
    title: 'Outdoor weekend',
    image: '/images/ophold-outdoor.jpg',
    imageAlt: 'Sti gennem naturen ved vandet',
    lead: 'Frisk luft, vandreture og bål.',
    body: ['Kom ud i naturen omkring Nordgården og slut dagen af ved bålstedet.'],
    price: '',
    priceNote: '',
    href: '/ophold',
  },
  {
    title: 'Parweekend',
    image: '/images/ophold-par.jpg',
    imageAlt: 'To glas vin og levende lys på et bord',
    lead: 'Tid til hinanden – langt fra hverdagen.',
    body: ['En rolig weekend for to med god mad, gåture og hygge.'],
    price: '',
    priceNote: '',
    href: '/ophold',
  },
]

// Sektion 04 – Oplev mere af landet
export const experiences = [
  {
    title: 'Dagsaktiviteter',
    text: 'Deltag i Nordgårdens daglige drift, eller planlagte workshops.',
    image: '/images/oplev-dagsaktiviteter.jpg',
    imageAlt: 'Nordgårdens hvide stuehus med rødt tag',
    href: '/aktiviteter',
  },
  {
    title: 'Dyr og afslapning',
    text: 'Mød dyrene på Nordgården eller find roen i haven.',
    image: '/images/oplev-dyr.jpg',
    imageAlt: 'En hest i solnedgang',
    href: '/aktiviteter',
  },
  {
    title: 'Natur og vandreture',
    text: 'Gå på opdagelse i naturområderne, der omringer Nordgården.',
    image: '/images/oplev-natur.jpg',
    imageAlt: 'Kyststi med træer ved fjorden',
    href: '/aktiviteter',
  },
]

// Sektion 05 – Faciliteter (icon skal matche et navn i FacilityItem.astro)
export const facilities = [
  { icon: 'bike', label: 'El-cykler' },
  { icon: 'wifi', label: 'Wi-fi' },
  { icon: 'nature', label: 'Smuk natur' },
  { icon: 'shelter', label: 'Shelter overnatning' },
  { icon: 'fishing', label: 'Fiskeområder' },
  { icon: 'pony', label: 'Ponyture' },
  { icon: 'fire', label: 'Bålsted' },
]

// Sektion 09 – Stats
export const stats = [
  { value: '20', label: 'Bondegårdsdyr' },
  { value: '6', label: 'Lejligheder' },
  { value: '45', label: 'Minutter fra KBH' },
  { value: '2,5', label: 'Kilometer fra stranden' },
]

// Sektion 10 – Anmeldelser og billedcollage
// "area" bestemmer hvor i collagen elementet placeres (se ReviewSection.astro)
export const reviews = [
  { area: 'q1', text: 'Perfekt afkobling! Det var SÅ sjovt med alle aktiviteterne.' },
  { area: 'q2', text: 'Mine veninder og jeg kommer HELT KLART igen!' },
  { area: 'q3', text: 'Fantastisk weekend for min mand og jeg! Perfekt måde at afkoble på.' },
]

export const collageImages = [
  { area: 'book', src: '/images/collage-bog.jpg', alt: '' },
  { area: 'cat', src: '/images/collage-kat.jpg', alt: '' },
  { area: 'horses', src: '/images/collage-heste.jpg', alt: '' },
  { area: 'knit', src: '/images/collage-strik.jpg', alt: '' },
  { area: 'coffee', src: '/images/collage-kaffe.jpg', alt: '' },
  { area: 'candles', src: '/images/collage-lys.jpg', alt: '' },
]
