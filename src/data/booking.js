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
    image: '/Tilbudspakker/IMG_0827 2.webp',
    imageAlt: 'Kurv med æg, smør og brød',
    text: 'Tilkøb en morgenmadskurv. Kom ned og hent den hos bondekonen mellem kl. 8:00 og 10:00. Hjemmebagte boller, marmelade og æg fra gården.',
    note: basketNote,
    price: 150,
    perPerson: true,
    max: 5,
    includedName: 'Morgenmadskurv',
  },
  {
    id: 'strikkekurv',
    title: 'Kurv med garn og opskrift',
    image: '/Tilbudspakker/strikkekurv.webp',
    imageAlt: 'Kurv med garn og en opskrift',
    text: 'Tilkøb en kurv med uldgarn fra Nordgårdens egne får. Kurven indeholder garn og opskrift samt strikke/hæklepinde til én person. OPS. Opskriften er til et par sokker. ',
    note: ['*Kurven skal bestilles ved booking'],
    price: 300,
    perPerson: true,
    max: 8,
  },
  {
    id: 'velkomstkurv-roed',
    title: 'Velkomstkurv – Rødvin',
    image: '/Tilbudspakker/IMG_0783.webp',
    imageAlt: 'Kurv med en flaske rødvin og to glas',
    text: 'En velkomstkurv med rødvin, glas og lidt godt til ganen, som står klar i lejligheden.',
    note: basketNote,
    price: 150,
    perPerson: true,
    max: 3,
  },
  {
    id: 'velkomstkurv-hvid',
    title: 'Velkomstkurv – Hvidvin',
    image: '/Tilbudspakker/hvidvin.webp',
    imageAlt: 'Kurv med en flaske hvidvin og to glas',
    text: 'En velkomstkurv med hvidvin, glas og lidt godt til ganen, som står klar i lejligheden.',
    note: basketNote,
    price: 150,
    perPerson: true,
    max: 3,
  },
  {
    id: 'sengelinned',
    title: 'Sengelinned & håndklæder',
    image: '/Tilbudspakker/sengelinned.webp',
    imageAlt: 'Foldet sengetøj på en seng',
    text: 'Sengelinned og håndklæder til én person. Sengene er redt, når I kommer.',
    note: '',
    price: 75,
    perPerson: true,
    max: 8,
    includedName: 'Sengelinned og håndklæder',
  },
  {
    id: 'elcykel',
    title: 'Elcykel',
    image: '/Tilbudspakker/elcykler.webp',
    imageAlt: 'Elcykel ved gårdens lade',
    text: 'Lej en elcykel for hele opholdet og udforsk området omkring fjorden.',
    note: '*Kun 2 cykler til rådighed. ',
    price: 150,
    perPerson: true,
    max: 2,
  },
  {
    id: 'Outdoor-aktivitet',
    title: 'Outdoor aktivitetsplan',
    image: '/Natur/Koholm mosen.webp',
    imageAlt: 'Naturbillede med fjord og skov',
    text: 'Tilføj en outdoor aktivitetsplan til et "venneophold". Vi tilbyder forskellige aktiviteter såsom vandreture, cykler og fisketure.',
    note: '*Hele opholdet for er 2 personer. Tilføjes flere personer vil prisen stige med 150 kr. pr. person.',
    price: 750,
    max: 2,
  },
  {
    id: 'Kreativ-aktivitet',
    title: 'Kreativ aktivitetsplan',
    image: '/Stemningsbilleder/Inde/strikpaagulv.JPEG',
    imageAlt: 'ben med garn og strikkepinde',
    text: 'Tilføj en kreativ aktivitetsplan til et "venneophold". Vi tilbyder forskellige aktiviteter såsom strikke og hækle samt andre kreative aktiviteter.',
    note: '*Hele opholdet for er 2 personer. Tilføjes flere personer vil prisen stige med 150 kr. pr. person.',
    price: 750,
    max: 2,
  },
]
