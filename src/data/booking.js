// Data til bookingen (/booking …).
//
// Opholdene ligger i src/data/ophold.js (bookingStays).
//
// bookedDates og specialDates er "nætter" (datoen man sover der fra).
// Senere skal de komme fra databasen – lige nu er de bare eksempler.

// Nætter, hvor alle lejligheder er optaget ("Ikke tilgængelig")
export const bookedDates = [
  '2026-12-11', '2026-12-12',
  '2026-12-24', '2026-12-25', '2026-12-26',
  '2027-01-15', '2027-01-16',
  '2027-02-12', '2027-02-13',
]

// Nætter med et særligt ophold/arrangement ("Særlige ophold")
export const specialDates = [
  { date: '2026-12-31', label: 'Nytårsaften på gården' },
  { date: '2027-01-01', label: 'Nytårsdag på gården' },
]

export const guestLimits = { min: 1, max: 8 }

// Nætter, hvor den enkelte lejlighed er optaget (ud over bookedDates ovenfor)
// TODO: kommer fra databasen
export const apartmentBookings = {
  'holoftet-syd-vest': ['2026-12-18', '2026-12-19'],
  'lejlighed-2': ['2027-01-08', '2027-01-09'],
  'lejlighed-3': ['2026-12-18', '2026-12-19', '2026-12-20'],
}

// Tilkøb i trin 3.
//   max          – hvor mange man højst kan tilføje
//   includedName – hvis opholdet allerede "Inkluderer" denne tekst, kan
//                  tilkøbet ikke vælges (står som "Inkluderet i dit ophold")
// TODO: Rigtige priser
const basketNote = '*Kurven skal bestilles min. 24 timer før ophold og kan ikke tilkøbes efter ankomst'

export const addons = [
  {
    id: 'morgenmadskurv',
    title: 'Morgenmadskurv',
    image: '/images/booking/tilkob-morgenmad.jpg',
    imageAlt: 'Kurv med æg, smør og brød',
    text: 'Tilkøb en morgenmadskurv og kom ned og hent den hos bondekonen mellem kl. 8:00 og 10:00.',
    note: basketNote,
    price: 150,
    max: 5,
    includedName: 'Morgenmadskurv',
  },
  {
    id: 'velkomstkurv-roed',
    title: 'Velkomstkurv – rød',
    image: '/images/booking/tilkob-roed.jpg',
    imageAlt: 'Kurv med en flaske rødvin og to glas',
    text: 'En velkomstkurv med rødvin, glas og lidt godt til ganen, som står klar i lejligheden.',
    note: basketNote,
    price: 150,
    max: 3,
  },
  {
    id: 'velkomstkurv-hvid',
    title: 'Velkomstkurv – hvid',
    image: '/images/booking/tilkob-hvid.jpg',
    imageAlt: 'Kurv med en flaske hvidvin og to glas',
    text: 'En velkomstkurv med hvidvin, glas og lidt godt til ganen, som står klar i lejligheden.',
    note: basketNote,
    price: 150,
    max: 3,
  },
  {
    id: 'sengelinned',
    title: 'Sengelinned & håndklæder',
    image: '/images/booking/tilkob-sengelinned.jpg',
    imageAlt: 'Foldet sengetøj på en seng',
    text: 'Sengelinned og håndklæder til én person. Sengene er redt, når I kommer.',
    note: '',
    price: 75,
    max: 8,
    includedName: 'Sengelinned og håndklæder',
  },
  {
    id: 'strikkekurv',
    title: 'Strikkekurv',
    image: '/images/booking/tilkob-strik.jpg',
    imageAlt: 'Kurv med garn og en opskrift',
    text: 'Tilkøb en strikkekurv med uldgarn fra Nordgårdens egne får. Kurven indeholder garn og opskrift til én person.',
    note: '*Kurven skal bestilles ved booking',
    price: 300,
    max: 8,
  },
  {
    id: 'velkomstkurv-kaffe',
    title: 'Velkomstkurv – kaffe eller te',
    image: '/images/booking/tilkob-kaffe.jpg',
    imageAlt: 'Kurv med kaffe, te og hjemmebag',
    text: 'En velkomstkurv med kaffe eller te og hjemmebag, som står klar i lejligheden.',
    note: basketNote,
    price: 100,
    max: 3,
  },
  {
    id: 'elcykel',
    title: 'Elcykel',
    image: '/images/booking/tilkob-cykel.jpg',
    imageAlt: 'Elcykel ved gårdens lade',
    text: 'Lej en elcykel for hele opholdet og udforsk området omkring fjorden.',
    note: '',
    price: 150,
    max: 2,
  },
]
