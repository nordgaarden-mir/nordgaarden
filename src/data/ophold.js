// Indhold til opholdssiderne (/ophold/venneophold, /ophold/familieophold).
// Hver genstand i listen bliver til én side via getStaticPaths i
// src/pages/ophold/[slug].astro – så tilføjer man et nyt ophold her,
// får det automatisk sin egen side.

export const stayPages = [
  {
    slug: 'venneophold',
    title: 'Venneophold',
    quote: 'Trænger du og dine venner til et afbræk med hyggelige stunder og tid til hinanden?',
    images: {
      back: { src: '/images/venneophold-bog-farve.jpg', alt: 'Åben bog på et bord med et strikket sjal over stoleryggen' },
      front: { src: '/images/venneophold-bog-sh.jpg', alt: 'Åben bog og en kop kaffe i sort-hvid' },
    },
    lead: 'Vælg imellem to af vores venneophold, og find de helt rette aktiviteter for dig og din ven.',
    body: [
      'Fordyb jer i noget kreativt, gå en tur i naturen eller sammensæt et program, der passer til jer.',
      'Se de to typer venneophold, vi tilbyder, længere nede på siden.',
    ],
    price: 'Pris: 3.500,-',
    priceNote: 'for 2 personer, 1 weekend',
    included: [
      { icon: 'basket', label: 'Morgenmadskurv' },
      { icon: 'linen', label: 'Sengelinned & håndklæder' },
      { icon: 'cup', label: 'Kaffe og kage ved ankomst' },
      { icon: 'house', label: 'Lejlighed – vælg under booking' },
    ],
    booking: {
      title: 'Hvornår kan det bookes?',
      image: '/images/venneophold-stoevler.jpg',
      imageAlt: 'Gummistøvler og et glas hvidvin på en terrasse',
      lead: 'Venneweekender kan bookes fra 1. november til 31. marts og er altid 2 overnatninger for minimum 2 personer.',
      body: [
        'Hvis man vil forlænge eller forkorte sit ophold, kan man lave en forespørgsel hos bondekonen, inden man booker. Ellers er udgangspunktet for denne type ophold en weekend.',
        'Ankomst fredag kl. 15 og udtjek søndag kl. 10.',
      ],
    },
    plans: [
      {
        name: 'Kreativitet og hygge',
        image: '/images/plan-kreativ.jpg',
        imageAlt: 'Entré med bænk, tæppe og gummistøvler',
        items: [
          { title: 'Fredag: Ankomst', text: 'Velkomst, udlevering af nøglerne til jeres lejlighed og kaffe & kage kl. 16.' },
          { title: 'Lørdag: Kreativ formiddag', text: 'Kl. 10 finder vi de kreative materialer frem. Fordyb jer i et lille projekt med plads til idéer, samtaler og hyggeligt samvær.' },
          { title: 'Lørdag: Hygge og håndarbejde', text: 'Kl. 16 fortsætter vi med håndarbejde og rolige kreative sysler. Nyd en hyggelig stund sammen i jeres eget tempo.' },
          { title: 'Søndag: Afrejse', text: 'Tjek ud senest kl. 12, med en afsked fra bondekonen.' },
        ],
      },
      {
        // TODO: Rigtig tekst og billede til "Outdoor og hygge"
        name: 'Outdoor og hygge',
        image: '/images/plan-outdoor.jpg',
        imageAlt: 'Sti gennem naturen ved fjorden',
        items: [
          { title: 'Fredag: Ankomst', text: 'Velkomst, udlevering af nøglerne til jeres lejlighed og kaffe & kage kl. 16.' },
          { title: 'Lørdag: Vandretur', text: 'Kl. 10 går vi en tur langs fjorden og gennem naturen omkring Nordgården.' },
          { title: 'Lørdag: Bål og aftenhygge', text: 'Kl. 18 tænder vi op i bålstedet. Tag en trøje med og nyd aftenen udenfor.' },
          { title: 'Søndag: Afrejse', text: 'Tjek ud senest kl. 12, med en afsked fra bondekonen.' },
        ],
      },
    ],
    gallery: [
      { src: '/images/galleri-kort.jpg', alt: 'Venner spiller kort ved levende lys' },
      { src: '/images/galleri-strik.jpg', alt: 'Strikkepinde i hvidt garn' },
      { src: '/images/galleri-kaffe.jpg', alt: 'Kop kaffe på et ternet tæppe' },
    ],
  },

  {
    // TODO: Tekster og billeder til bondegårdsferie er et udkast
    slug: 'familieophold',
    title: 'Bondegårdsferie',
    quote: 'Tag familien under armen og nyd en ferie i bondekonens tegn.',
    images: {
      back: { src: '/images/familie-faar.jpg', alt: 'Et får bliver fodret med hånden' },
      front: { src: '/images/familie-heste.jpg', alt: 'To heste ved hegnet' },
    },
    lead: 'Med et fuldt program skal I ikke forholde jer til andet end indtjekning.',
    body: ['Fodr dyrene, hils på gårdens mange pelsede beboere og nyd roen på landet.'],
    price: 'Pris: 3.500,-',
    priceNote: 'for 2 personer, 2 nætter',
    included: [
      { icon: 'basket', label: 'Morgenmadskurv' },
      { icon: 'linen', label: 'Sengelinned & håndklæder' },
      { icon: 'house', label: 'Lejlighed – vælg under booking' },
      { icon: 'calendar', label: 'Aktivitetsprogram' },
    ],
    booking: {
      title: 'Hvornår kan det bookes?',
      image: '/images/familie-stald.jpg',
      imageAlt: 'Børn i gummistøvler på gårdspladsen',
      lead: 'Bondegårdsferie kan bookes i sommerferien.',
      body: ['Kontakt bondekonen, hvis I har spørgsmål til datoer eller antal gæster.'],
    },
    plans: [
      {
        name: 'Bondegårdsweekend',
        image: '/images/plan-bondegaard.jpg',
        imageAlt: 'Ponyer der græsser',
        items: [
          { title: 'Fredag: Ankomst', text: 'Kaffe og kage kl. 16 i gården.' },
          { title: 'Lørdag: Fodring af dyr', text: 'Kl. 10 bliver bondegårdsdyrene fodret. Kom med ud, fodr dyrene og hils på gårdens mange pelsede beboere.' },
          { title: 'Søndag: Afrejse', text: 'Tjek ud senest kl. 12, med en afsked fra bondekonen.' },
        ],
      },
    ],
    gallery: [
      { src: '/images/galleri-hund.jpg', alt: 'Gårdens sorte labrador' },
      { src: '/images/galleri-faar.jpg', alt: 'Sort får på marken' },
      { src: '/images/galleri-pejs.jpg', alt: 'Gummistøvler foran pejsen' },
    ],
  },
]
