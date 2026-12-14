export const bookedDates = []

export const specialDates = []

export const guestLimits = { min: 1, max: 8 }

export const apartmentBookings = {}

const basketNote =
  '*Kurven skal bestilles min. 24 timer før ophold og kan ikke tilkøbes efter ankomst'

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
