// ALLE ophold samlet ét sted. Bruges af:
//   - forsiden (sektionen "Skræddersyet ophold")   → kun tema-ophold
//   - /ophold/<id> (opholdets egen side)            → kun ophold med "page"
//   - bookingen (trin 1 "Vælg ophold")              → alle
//
// Nyt ophold = ét nyt objekt i listen herunder. Så kommer det automatisk med
// på forsiden, i bookingen og – hvis det har "page" – får det sin egen side.
//
// Felter:
//   id          – bruges i URL'en (/ophold/venneophold) og i bookingen
//   theme       – true = tema-ophold med program (vises på forsiden)
//   image       – billedet på forsiden og i bookingen
//   lead, body  – teksten på forsiden
//   summary     – den korte tekst i bookingen
//   included    – "Inkluderer" (ikon + tekst). Teksterne skal stå præcis sådan,
//                 for tilkøb i bookingen tjekker, om fx "Morgenmadskurv" er med.
//   price       – fast pris for hele opholdet (tema-ophold)
//   pricePerNight – pris pr. nat (almindeligt ophold)
//   nights, arrivalDays, season, minGuests – regler for kalenderen i bookingen
//                 (se forklaringen i src/lib/booking.js)
//   page        – indhold, der kun står på opholdets egen side. null = ingen side.
//
// TODO: Outdoor, Parophold og Digital detox: tekster, priser, sæson og egen side.

// Det, de fleste tema-ophold inkluderer
const coffee = { icon: 'cup', label: 'Kaffe og kage ved ankomst' }
const breakfast = { icon: 'basket', label: 'Morgenmadskurv' }
const linen = { icon: 'linen', label: 'Sengelinned og håndklæder' }
const apartment = { icon: 'house', label: 'Lejlighed – vælg under booking' }
const program = { icon: 'calendar', label: 'Aktivitetsprogram' }

// Weekend: ankomst fredag, 2 nætter, mindst 2 personer
const weekend = { nights: 2, arrivalDays: [5], minGuests: 2 }

const allStays = [
  {
    id: 'almindeligt',
    title: 'Almindeligt ophold',
    theme: false,
    image: '/Stemningsbilleder/Inde/sengmgulteppe.webp',
    imageAlt: 'Hovedpude og sengegavl i en af lejlighederne',
    summary:
      'Her kan du helt selv styre og skræddersy det perfekte ophold for dig. Du skal blot vælge en dato, lejlighed og antal gæster – og så nyde roen ved naturen.',
    included: [coffee],
    pricePerNight: 1150,
    priceNote: '*Prisen inkluderer kun lejligheden. Program og tilkøb vælger du selv.',
    nights: null,
    arrivalDays: null,
    season: null,
    minGuests: 1,
    page: {
      quote: 'Trænger du og dine venner til et afbræk med hyggelige stunder og tid til hinanden?',
      images: {
        back: {
          src: '/images/venneophold-bog-farve.jpg',
          alt: 'Åben bog på et bord med et strikket sjal over stoleryggen',
        },
        front: {
          src: '/images/venneophold-bog-sh.jpg',
          alt: 'Åben bog og en kop kaffe i sort-hvid',
        },
      },
      lead: 'Vælg imellem to af vores venneophold, og find de helt rette aktiviteter for dig og din ven.',
      body: [
        'Fordyb jer i noget kreativt, gå en tur i naturen eller sammensæt et program, der passer til jer.',
        'Se de to typer venneophold, vi tilbyder, længere nede på siden.',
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
          image: '/Aktiviter/Efteraar/strik_kaffe.webp',
          imageAlt: 'Entré med bænk, tæppe og gummistøvler',
          items: [
            {
              title: 'Fredag: Ankomst',
              text: 'Velkomst, udlevering af nøglerne til jeres lejlighed og kaffe & kage kl. 16.',
            },
            {
              title: 'Lørdag: Kreativ formiddag',
              text: 'Kl. 10 finder vi de kreative materialer frem. Fordyb jer i et lille projekt med plads til idéer, samtaler og hyggeligt samvær.',
            },
            {
              title: 'Lørdag: Hygge og håndarbejde',
              text: 'Kl. 16 fortsætter vi med håndarbejde og rolige kreative sysler. Nyd en hyggelig stund sammen i jeres eget tempo.',
            },
            {
              title: 'Søndag: Afrejse',
              text: 'Tjek ud senest kl. 12, med en afsked fra bondekonen.',
            },
          ],
        },
      ],
      // TODO: Galleriet er kopieret fra Venneophold – vælg billeder til dette ophold
      gallery: [
        { src: '/images/galleri-kort.jpg', alt: 'Venner spiller kort ved levende lys' },
        { src: '/images/galleri-strik.jpg', alt: 'Strikkepinde i hvidt garn' },
        { src: '/images/galleri-kaffe.jpg', alt: 'Kop kaffe på et ternet tæppe' },
      ],
    },
  },

  {
    id: 'venneophold',
    title: 'Venneophold',
    theme: true,
    image: '/Stemningsbilleder/Inde/aktivspilogvin3.webp',
    imageAlt: 'En åben bog og en kop kaffe på et træbord',
    lead: 'Trænger du og en ven til en lille pause fra den travle hverdag?',
    body: [
      'Måske ville en tur på landet, omgivet af rolige omgivelser, natur, dyr og stilhed være noget for jer.',
      'På et venindeophold er der mulighed for et program, der passer til jer. Måske vil I fordybe jer i noget kreativt eller ud på en vandretur?',
    ],
    summary:
      'Vælg imellem to af vores venneophold, og find de helt rette aktiviteter for dig og din ven.',
    included: [coffee, breakfast, linen, apartment],
    price: 3500,
    priceNote: '*Prisen inkluderer 2 gæster og kan stige ved flere gæster',
    ...weekend,
    season: { from: '11-01', to: '03-31', label: '1. november – 31. marts' },
    page: {
      quote: 'Trænger du og dine venner til et afbræk med hyggelige stunder og tid til hinanden?',
      images: {
        back: {
          src: '/images/venneophold-bog-farve.jpg',
          alt: 'Åben bog på et bord med et strikket sjal over stoleryggen',
        },
        front: {
          src: '/images/venneophold-bog-sh.jpg',
          alt: 'Åben bog og en kop kaffe i sort-hvid',
        },
      },
      lead: 'Vælg imellem to af vores venneophold, og find de helt rette aktiviteter for dig og din ven.',
      body: [
        'Fordyb jer i noget kreativt, gå en tur i naturen eller sammensæt et program, der passer til jer.',
        'Se de to typer venneophold, vi tilbyder, længere nede på siden.',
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
          image: '/Aktiviter/Efteraar/strik_kaffe.webp',
          imageAlt: 'Entré med bænk, tæppe og gummistøvler',
          items: [
            {
              title: 'Fredag: Ankomst',
              text: 'Velkomst, udlevering af nøglerne til jeres lejlighed og kaffe & kage kl. 16.',
            },
            {
              title: 'Lørdag: Kreativ formiddag',
              text: 'Kl. 10 finder vi de kreative materialer frem. Fordyb jer i et lille projekt med plads til idéer, samtaler og hyggeligt samvær.',
            },
            {
              title: 'Lørdag: Hygge og håndarbejde',
              text: 'Kl. 16 fortsætter vi med håndarbejde og rolige kreative sysler. Nyd en hyggelig stund sammen i jeres eget tempo.',
            },
            {
              title: 'Søndag: Afrejse',
              text: 'Tjek ud senest kl. 12, med en afsked fra bondekonen.',
            },
          ],
        },
        {
          // TODO: Rigtig tekst og billede til "Outdoor og hygge"
          name: 'Outdoor og hygge',
          image: '/images/plan-outdoor.jpg',
          imageAlt: 'Sti gennem naturen ved fjorden',
          items: [
            {
              title: 'Fredag: Ankomst',
              text: 'Velkomst, udlevering af nøglerne til jeres lejlighed og kaffe & kage kl. 16.',
            },
            {
              title: 'Lørdag: Vandretur',
              text: 'Kl. 10 går vi en tur langs fjorden og gennem naturen omkring Nordgården.',
            },
            {
              title: 'Lørdag: Bål og aftenhygge',
              text: 'Kl. 18 tænder vi op i bålstedet. Tag en trøje med og nyd aftenen udenfor.',
            },
            {
              title: 'Søndag: Afrejse',
              text: 'Tjek ud senest kl. 12, med en afsked fra bondekonen.',
            },
          ],
        },
      ],
      gallery: [
        { src: '/images/galleri-kort.jpg', alt: 'Venner spiller kort ved levende lys' },
        { src: '/images/galleri-strik.jpg', alt: 'Strikkepinde i hvidt garn' },
        { src: '/images/galleri-kaffe.jpg', alt: 'Kop kaffe på et ternet tæppe' },
      ],
    },
  },

  {
    id: 'outdoor',
    title: 'Outdoor ophold',
    theme: true,
    image: '/Natur/tur på Skuldelev ås.webp',
    imageAlt: 'Sti gennem naturen ved vandet',
    lead: 'Frisk luft, vandreture og bål.',
    body: ['Kom ud i naturen omkring Nordgården og slut dagen af ved bålstedet.'],
    summary:
      'Frisk luft, vandreture langs fjorden og aftener ved bålet. Bondekonen har planlagt weekenden, så I bare skal tage støvlerne på.',
    included: [coffee, breakfast, linen, apartment, program],
    price: 3500,
    priceNote: '*Prisen inkluderer 2 gæster og kan stige ved flere gæster',
    ...weekend,
    season: null,
    page: {
      quote: 'Tag familien under armen og nyd en ferie i bondekonens tegn.',
      images: {
        back: { src: '/images/familie-faar.jpg', alt: 'Et får bliver fodret med hånden' },
        front: { src: '/images/familie-heste.jpg', alt: 'To heste ved hegnet' },
      },
      lead: 'Med et fuldt program skal I ikke forholde jer til andet end indtjekning.',
      body: ['Fodr dyrene, hils på gårdens mange pelsede beboere og nyd roen på landet.'],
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
            {
              title: 'Lørdag: Fodring af dyr',
              text: 'Kl. 10 bliver bondegårdsdyrene fodret. Kom med ud, fodr dyrene og hils på gårdens mange pelsede beboere.',
            },
            {
              title: 'Søndag: Afrejse',
              text: 'Tjek ud senest kl. 12, med en afsked fra bondekonen.',
            },
          ],
        },
      ],
      gallery: [
        { src: '/images/galleri-hund.jpg', alt: 'Gårdens sorte labrador' },
        { src: '/images/galleri-faar.jpg', alt: 'Sort får på marken' },
        { src: '/images/galleri-pejs.jpg', alt: 'Gummistøvler foran pejsen' },
      ],
    },
  },

  {
    id: 'ro-til-to',
    title: 'Ro til to',
    theme: true,
    image: '/Aktiviter/Vinter/gameNight.webp',
    imageAlt: 'To glas vin og levende lys på et bord',
    lead: 'Tid til hinanden – langt fra hverdagen.',
    body: ['En rolig weekend for to med god mad, gåture og hygge.'],
    summary:
      'Tid til hinanden – langt fra hverdagen. En rolig weekend for to med god mad, gåture og hygge.',
    included: [coffee, breakfast, linen, apartment],
    price: 3500,
    priceNote: '',
    ...weekend,
    season: null,
    page: {
      quote: 'Kom en tur ud på landet og ny hinadens selskab i ro og fred.',
      images: {
        back: {
          src: '/images/venneophold-bog-farve.jpg',
          alt: 'Åben bog på et bord med et strikket sjal over stoleryggen',
        },
        front: {
          src: '/images/venneophold-bog-sh.jpg',
          alt: 'Åben bog og en kop kaffe i sort-hvid',
        },
      },
      lead: 'Vælg imellem to af vores venneophold, og find de helt rette aktiviteter for dig og din ven.',
      body: ['Ro til to er et ophold for jer, som vil nyde hinandens selskab og roen på landet.'],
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
          image: '/Aktiviter/Efteraar/strik_kaffe.webp',
          imageAlt: 'Entré med bænk, tæppe og gummistøvler',
          items: [
            {
              title: 'Fredag: Ankomst',
              text: 'Velkomst, udlevering af nøglerne til jeres lejlighed og kaffe & kage kl. 16.',
            },
            {
              title: 'Lørdag: Kreativ formiddag',
              text: 'Kl. 10 finder vi de kreative materialer frem. Fordyb jer i et lille projekt med plads til idéer, samtaler og hyggeligt samvær.',
            },
            {
              title: 'Lørdag: Hygge og håndarbejde',
              text: 'Kl. 16 fortsætter vi med håndarbejde og rolige kreative sysler. Nyd en hyggelig stund sammen i jeres eget tempo.',
            },
            {
              title: 'Søndag: Afrejse',
              text: 'Tjek ud senest kl. 12, med en afsked fra bondekonen.',
            },
          ],
        },
      ],
      // TODO: Galleriet er kopieret fra Venneophold – vælg billeder til dette ophold
      gallery: [
        { src: '/images/galleri-kort.jpg', alt: 'Venner spiller kort ved levende lys' },
        { src: '/images/galleri-strik.jpg', alt: 'Strikkepinde i hvidt garn' },
        { src: '/images/galleri-kaffe.jpg', alt: 'Kop kaffe på et ternet tæppe' },
      ],
    },
  },

  {
    // TODO: Tekster og billeder til bondegårdsferie er et udkast
    id: 'bondegaardsferie',
    title: 'Bondegårdsferie',
    theme: true,
    image: '/images/ophold-bondegaard.jpg',
    imageAlt: 'Et får bliver fodret med hånden',
    lead: 'Tag familien under armen og nyd en ferie i bondekonens tegn.',
    body: [
      'Med et fuldt program skal I ikke forholde jer til andet end indtjekning – resten klarer bondekonen.',
    ],
    summary:
      'Tag familien under armen og nyd en ferie i bondekonens tegn. Med et fuldt program, hvor du ikke skal forholde dig til andet end ind- og udtjekning.',
    included: [breakfast, linen, apartment, program],
    price: 3500,
    priceNote: '*Prisen inkluderer 2 gæster og kan stige ved flere gæster',
    ...weekend,
    season: { from: '06-26', to: '08-09', label: 'sommerferien (26. juni – 9. august)' },
    page: {
      quote: 'Tag familien under armen og nyd en ferie i bondekonens tegn.',
      images: {
        back: { src: '/images/familie-faar.jpg', alt: 'Et får bliver fodret med hånden' },
        front: { src: '/images/familie-heste.jpg', alt: 'To heste ved hegnet' },
      },
      lead: 'Med et fuldt program skal I ikke forholde jer til andet end indtjekning.',
      body: ['Fodr dyrene, hils på gårdens mange pelsede beboere og nyd roen på landet.'],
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
            {
              title: 'Lørdag: Fodring af dyr',
              text: 'Kl. 10 bliver bondegårdsdyrene fodret. Kom med ud, fodr dyrene og hils på gårdens mange pelsede beboere.',
            },
            {
              title: 'Søndag: Afrejse',
              text: 'Tjek ud senest kl. 12, med en afsked fra bondekonen.',
            },
          ],
        },
      ],
      gallery: [
        { src: '/images/galleri-hund.jpg', alt: 'Gårdens sorte labrador' },
        { src: '/images/galleri-faar.jpg', alt: 'Sort får på marken' },
        { src: '/images/galleri-pejs.jpg', alt: 'Gummistøvler foran pejsen' },
      ],
    },
  },

  {
    id: 'digital-detox',
    title: 'Digital detox',
    theme: true,
    image: '/Stemningsbilleder/Inde/bogogstol.webp',
    imageAlt: 'Gummistøvler foran en pejs',
    lead: 'Læg telefonen og find roen på landet.',
    body: ['En weekend uden skærme – med natur, dyr og tid til at være til stede.'],
    summary:
      'Læg telefonen og find roen på landet. En weekend uden skærme – med natur, dyr og tid til at være til stede.',
    included: [coffee, breakfast, linen, apartment],
    price: 3500,
    priceNote: '*Prisen inkluderer 2 gæster og kan stige ved flere gæster',
    ...weekend,
    season: null,
    page: {
      quote: 'Trænger du og dine venner til et afbræk med hyggelige stunder og tid til hinanden?',
      images: {
        back: {
          src: '/images/venneophold-bog-farve.jpg',
          alt: 'Åben bog på et bord med et strikket sjal over stoleryggen',
        },
        front: {
          src: '/images/venneophold-bog-sh.jpg',
          alt: 'Åben bog og en kop kaffe i sort-hvid',
        },
      },
      lead: 'Vælg imellem to af vores venneophold, og find de helt rette aktiviteter for dig og din ven.',
      body: [
        'Fordyb jer i noget kreativt, gå en tur i naturen eller sammensæt et program, der passer til jer.',
        'Se de to typer venneophold, vi tilbyder, længere nede på siden.',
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
          image: '/Aktiviter/Efteraar/strik_kaffe.webp',
          imageAlt: 'Entré med bænk, tæppe og gummistøvler',
          items: [
            {
              title: 'Fredag: Ankomst',
              text: 'Velkomst, udlevering af nøglerne til jeres lejlighed og kaffe & kage kl. 16.',
            },
            {
              title: 'Lørdag: Kreativ formiddag',
              text: 'Kl. 10 finder vi de kreative materialer frem. Fordyb jer i et lille projekt med plads til idéer, samtaler og hyggeligt samvær.',
            },
            {
              title: 'Lørdag: Hygge og håndarbejde',
              text: 'Kl. 16 fortsætter vi med håndarbejde og rolige kreative sysler. Nyd en hyggelig stund sammen i jeres eget tempo.',
            },
            {
              title: 'Søndag: Afrejse',
              text: 'Tjek ud senest kl. 12, med en afsked fra bondekonen.',
            },
          ],
        },
      ],
      // TODO: Galleriet er kopieret fra Venneophold – vælg billeder til dette ophold
      gallery: [
        { src: '/images/galleri-kort.jpg', alt: 'Venner spiller kort ved levende lys' },
        { src: '/images/galleri-strik.jpg', alt: 'Strikkepinde i hvidt garn' },
        { src: '/images/galleri-kaffe.jpg', alt: 'Kop kaffe på et ternet tæppe' },
      ],
    },
  },
]

// "Pris: 3.500,- for 2 nætter, 2 personer" / "Pris: fra 1.150,- pr. nat"
function priceText(stay) {
  if (stay.pricePerNight) return `Pris: fra ${stay.pricePerNight.toLocaleString('da-DK')},- pr. nat`
  return `Pris: ${stay.price.toLocaleString('da-DK')},- for ${stay.nights} nætter, ${stay.minGuests} personer`
}

// Felter, der kan regnes ud, lægges på her – så skal de ikke skrives i hånden
export const stays = allStays.map((stay) => ({
  ...stay,
  priceText: priceText(stay),
  // "Læs mere her" på forsiden: egen side, hvis den findes – ellers bookingen
  href: stay.page ? `/ophold/${stay.id}` : '/booking',
}))

export const themeStays = stays.filter((stay) => stay.theme)
export const stayPages = stays.filter((stay) => stay.page)

// Til bookingen: alt undtagen sidens og forsidens tekster. De sendes med til
// React i browseren, så vi skærer det fra, der ikke bruges.
export const bookingStays = stays.map(({ page, lead, body, href, ...stay }) => stay)
