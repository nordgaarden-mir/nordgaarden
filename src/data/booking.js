// Data til bookingen (/booking …).
//
// stays: de ophold, man kan vælge i trin 1.
//   nights        – fast antal nætter (tema-ophold). null = man vælger selv.
//   arrivalDays   – hvilke ugedage man kan ankomme (0 = søndag … 5 = fredag).
//                   null = alle dage.
//   season        – hvornår på året opholdet kan bookes ("MM-DD"). Må gerne gå
//                   hen over nytår (fra 11-01 til 03-31). null = hele året.
//   minGuests     – mindste antal personer (standard 1).
//   price         – fast pris for hele opholdet.
//   pricePerNight – pris pr. nat (kun det almindelige ophold).
//
// bookedDates og specialDates er "nætter" (datoen man sover der fra).
// Senere skal de komme fra databasen – lige nu er de bare eksempler.
//
// TODO: Tekster, priser og sæsoner for Outdoor, Par og Digital detox er pladsholdere.
// TODO: Bondegårdsferiens præcise sommerperiode.

const weekend = { nights: 2, arrivalDays: [5], minGuests: 2 } // fredag → søndag, min. 2 personer

export const bookingStays = [
  {
    id: 'almindeligt',
    title: 'Almindeligt ophold',
    image: '/images/booking/almindeligt.jpg',
    imageAlt: 'Hovedpude og sengegavl i en af lejlighederne',
    text: 'Her kan du helt selv styre og skræddersy det perfekte ophold for dig. Du skal blot vælge en dato, lejlighed og antal gæster – og så nyde roen ved naturen.',
    included: ['Kaffe og kage ved ankomst'],
    nights: null,
    arrivalDays: null,
    season: null,
    pricePerNight: 1150,
    priceLabel: 'Pris: fra 1.150,- pr. nat*',
    priceNote: '*Prisen inkluderer kun lejligheden. Program og tilkøb vælger du selv.',
  },
  {
    id: 'venneophold',
    title: 'Venneophold',
    image: '/images/booking/venneophold.jpg',
    imageAlt: 'Kaffe bliver hældt op ved et bord med stearinlys',
    text: 'Vælg imellem to af vores venneophold, og find de helt rette aktiviteter for dig og din ven.',
    included: ['Kaffe og kage ved ankomst', 'Morgenmadskurv', 'Sengelinned og håndklæder', 'Lejlighed'],
    ...weekend,
    season: { from: '11-01', to: '03-31', label: '1. november – 31. marts' },
    price: 3500,
    priceLabel: 'Pris: 3.500,- for 2 nætter, 2 personer*',
    priceNote: '*Prisen inkluderer 2 gæster og kan stige ved flere gæster',
  },
  {
    id: 'outdoor',
    title: 'Outdoor ophold',
    image: '/images/booking/outdoor.jpg',
    imageAlt: 'Sti gennem naturen ved vandet',
    text: 'Frisk luft, vandreture langs fjorden og aftener ved bålet. Bondekonen har planlagt weekenden, så I bare skal tage støvlerne på.',
    included: ['Kaffe og kage ved ankomst', 'Morgenmadskurv', 'Sengelinned og håndklæder', 'Lejlighed', 'Aktivitetsprogram'],
    ...weekend,
    season: null,
    price: 3500,
    priceLabel: 'Pris: 3.500,- for 2 nætter, 2 personer*',
    priceNote: '*Prisen inkluderer 2 gæster og kan stige ved flere gæster',
  },
  {
    id: 'parophold',
    title: 'Parophold',
    image: '/images/booking/parophold.jpg',
    imageAlt: 'To glas vin og levende lys på et bord',
    text: 'Tid til hinanden – langt fra hverdagen. En rolig weekend for to med god mad, gåture og hygge.',
    included: ['Kaffe og kage ved ankomst', 'Morgenmadskurv', 'Sengelinned og håndklæder', 'Lejlighed'],
    ...weekend,
    season: null,
    price: 3500,
    priceLabel: 'Pris: 3.500,- for 2 nætter, 2 personer',
    priceNote: '',
  },
  {
    id: 'bondegaardsferie',
    title: 'Bondegårdsferie med fuld program',
    image: '/images/booking/bondegaardsferie.jpg',
    imageAlt: 'Et sort, krøllet får bliver fodret med hånden',
    text: 'Tag familien under armen og nyd en ferie i bondekonens tegn. Med et fuldt program, hvor du ikke skal forholde dig til andet end ind- og udtjekning.',
    included: ['Morgenmadskurv', 'Sengelinned og håndklæder', 'Lejlighed', 'Aktivitetsprogram'],
    ...weekend,
    season: { from: '06-26', to: '08-09', label: 'sommerferien (26. juni – 9. august)' },
    price: 3500,
    priceLabel: 'Pris: 3.500,- for 2 nætter, 2 personer*',
    priceNote: '*Prisen inkluderer 2 gæster og kan stige ved flere gæster',
  },
  {
    id: 'digital-detox',
    title: 'Digital detox',
    image: '/images/booking/digital-detox.jpg',
    imageAlt: 'Gummistøvler foran en pejs',
    text: 'Læg telefonen og find roen på landet. En weekend uden skærme – med natur, dyr og tid til at være til stede.',
    included: ['Kaffe og kage ved ankomst', 'Morgenmadskurv', 'Sengelinned og håndklæder', 'Lejlighed'],
    ...weekend,
    season: null,
    price: 3500,
    priceLabel: 'Pris: 3.500,- for 2 nætter, 2 personer*',
    priceNote: '*Prisen inkluderer 2 gæster og kan stige ved flere gæster',
  },
]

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
