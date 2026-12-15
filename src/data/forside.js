// Indhold til forsiden.
// Ved at holde teksterne her (og ikke inde i HTML'en) kan komponenterne bare
// .map() over listerne. Senere kan de samme lister komme fra Supabase.

// Kontaktoplysninger ligger i src/data/kontakt.js

// Sektion 03 – Skræddersyet ophold: opholdene ligger i src/data/ophold.js

// Sektion 04 – Oplev mere af landet
export const experiences = [
  {
    title: 'Dagsaktiviteter',
    text: 'Deltag i Nordgårdens daglige drift, eller planlagte workshops.',
    image: '/Stemningsbilleder/Ude/aeghentningmbarn.webp',
    imageAlt: 'Nordgårdens hvide stuehus med rødt tag',
    href: '/aktiviteter',
  },
  {
    title: 'Dyr og afslapning',
    text: 'Mød dyrene på Nordgården eller find roen i haven.',
    image: '/Bondegaard/Gaard/solopgang_mark_horse.webp',
    imageAlt: 'En hest i solnedgang',
    href: '/aktiviteter',
  },
  {
    title: 'Natur og vandreture',
    text: 'Gå på opdagelse i naturområderne, der omringer Nordgården.',
    image: '/Natur/shelter.webp',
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
  { area: 'book', src: '/Stemningsbilleder/Inde/aktivspilogvin4.webp', alt: '' },
  { area: 'cat', src: '/Stemningsbilleder/Ude/vinterbadning.webp', alt: '' },
  { area: 'horses', src: '/Stemningsbilleder/Inde/fodder1.webp', alt: '' },
  { area: 'knit', src: '/Aktiviter/Sommer/pandekager.webp', alt: '' },
  { area: 'coffee', src: '/Stemningsbilleder/Inde/kaffeiskoed.webp', alt: '' },
  { area: 'candles', src: '/Bondegaard/Dyr/shaunTheSheep_selfie.webp', alt: '' },
]
