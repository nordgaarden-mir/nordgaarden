// Alle opholdsinfo samlet
const coffee = { icon: 'cup', label: 'Kaffe og kage ved ankomst' }
const breakfast = { icon: 'basket', label: 'Morgenmadskurv' }
const linen = { icon: 'linen', label: 'Sengelinned og håndklæder' }
const apartment = { icon: 'house', label: 'Lejlighed – vælg under booking' }
const program = { icon: 'calendar', label: 'Aktivitetsprogram' }

const weekend = { nights: 2, arrivalDays: [5], minGuests: 2, extraGuestPrice: 350 }

const allStays = [
  {
    id: 'basisophold',
    title: 'Basisophold',
    theme: false,
    image: '/Stemningsbilleder/Inde/sengmgulteppe.webp',
    imageAlt: 'Seng med broderet pude og natbord med lampe, kaffekop og notesbog',
    lead: 'Basisophold er til dig, der bare skal bruge et sted at være uden for mangeforpligtelser.',
    body: [
      'Trænger du til en tur på landet eller har du planer i de nærlæggende områder?',
      'Med et basisophold, kommer og går du som du vil. Vælg blot den lejlighed der passer til dine behov.',
      'Læs mere her hvis det kunne være noget for dig.',
    ],
    summary:
      'Her kan du helt selv styre og skræddersy det perfekte ophold for dig. Du skal blot vælge en dato, lejlighed og antal gæster – og så nyde roen ved naturen.',
    included: [coffee],
    pricePerNight: 1150,
    priceNote:
      '*Prisen afhænger af den lejlighed, du vælger. Morgenmad, sengelinned og aktiviteter kan tilkøbes.',
    nights: null,
    arrivalDays: null,
    season: null,
    minGuests: 1,
    page: {
      quote: 'Mangler du et sted at slå hovedet fra?',
      images: {
        back: {
          src: '/Stemningsbilleder/Inde/sengudengejl.JPEG',
          alt: 'Soveværelse med redt seng, natbordslampe og et indrammet billede på væggen',
        },
        front: {
          src: '/Stemningsbilleder/Inde/kaffeidyne.webp',
          alt: 'Kop sort kaffe på en ternet dyne',
        },
      },
      lead: 'Med et basisophold kan du helt selv styre og vælge hvad der skal inkluderes i dit ophold. Du skal blot vælge en dato, lejlighed og antal gæster.',
      body: [
        'Nyd roen på landet, gå en tur eller noget helt tredje? Valget er dit. Aktiviteter, morgenmadskurve og meget andet kan tilkøbes ved booking, så du kan skrædersyg dit ophold, præcis som du ønsker det.',
      ],
      booking: {
        title: 'Hvornår kan det bookes?',
        image: '/Stemningsbilleder/Inde/sengidagslys.webp',
        imageAlt: 'Broderet pude på sengen ved et natbord med lampe og kaffekop',
        lead: 'Et basisophold kan bookes hele året rundt og kan være fra 1 nat til flere uger. ',
        body: [
          'Der kan være enkelte perioder, i forbindelse med højtider og ferier hvor "Bondegårdsferie" har fortrinsret. Kontakt bondekonen, hvis du har spørgsmål, eller læs under "praktisk information" på forsiden, hvis du vil vide mere.',
          'Ankomst fredag kl. 15 og udtjek på afrejsedag kl. 10.',
        ],
      },
      plans: [
        {
          name: 'Simpel tidsplan',
          image: '/Herobilleder/Hero_omos_croped.jpeg',
          imageAlt: 'Entré med spejl, træbænk med tæppe og gummistøvler',

          items: [
            {
              title: 'Ankomstdag: Ankomst',
              text: 'Velkomst, udlevering af nøglerne til din lejlighed tidligst kl. 15:00 og en kort rundvisning af Nordgården',
            },
            {
              title: 'Dit ophold: Fri leg',
              text: 'Nyd roen på landet, gå en tur eller noget helt tredje? Kun fantasien sætter grænser og ellers kan aktiviteter mm. tilkøbes når du booker.',
            },

            {
              title: 'Afrejsedag: Afrejse',
              text: 'Udtjekning ud kl. 10:00, aflevering af nøglerne og en afsked fra bondekonen.',
            },
          ],
        },
      ],

      gallery: [
        {
          src: '/Lejligheder/Vognporten/IMG_0748 2.webp',
          alt: 'Spiseplads med træbord under to lamper og vinduer ud mod haven',
        },
        {
          src: '/Stemningsbilleder/Inde/runnyDucks_croped.webp',
          alt: 'Hænder, der hækler med cremefarvet garn',
        },
        {
          src: '/Bondegaard/Gaard/gaard_bagside2.webp',
          alt: 'Stribet kat i græs med visne blade, der kigger op i kameraet',
        },
      ],
    },
  },

  {
    id: 'venneophold',
    title: 'Venneophold',
    theme: true,
    image: '/Stemningsbilleder/Inde/aktivspilogvin3.webp',
    imageAlt: 'Brætspil, vin og tændte stearinlys på et træbord',
    lead: 'Trænger du og en ven til en lille pause fra den travle hverdag?',
    body: [
      'Måske ville en tur på landet, omgivet af rolige omgivelser, natur, dyr og stilhed være noget for jer.',
      'På et venneophold er der mulighed for at deltage i forskellige aktiviteter. Måske I vil fordybe jer i noget kreativt eller ud på en vandretur?',
    ],
    summary: 'En tur på landet kan måske være det perfekte afbræk hverdagen sammen med en ven. ',
    included: [coffee, breakfast, linen, apartment],
    price: 3500,
    priceNote: '*Prisen inkluderer 2 gæster. Ekstra gæster: 350,- pr. person.',
    ...weekend,
    season: { from: '11-01', to: '03-31', label: '1. november – 31. marts' },
    page: {
      quote: 'Trænger du og dine venner til et afbræk med hyggelige stunder og tid til hinanden?',
      images: {
        back: {
          src: '/Aktiviter/Vinter/strik_sokker.webp',
          alt: 'Åben bog og kop kaffe på et træbord med et hvidt sjal over stoleryggen',
        },
        front: {
          src: '/Natur/gummistoevler.webp',
          alt: 'Brætspil, vin og tændte stearinlys på et træbord',
        },
      },
      lead: 'En tur på landet kan måske være det perfekte afbræk hverdagen sammen med en god ven.',
      body: [
        'Fordyb jer sammen i noget kreativt eller kom ud i den nærliggende natur. Slap helt af og nyd hinandens selskab.',
      ],
      booking: {
        title: 'Hvornår kan det bookes?',
        image: '/Stemningsbilleder/Inde/sengidagslys.webp',
        imageAlt: 'Broderet pude på sengen ved et natbord med lampe og kaffekop',
        lead: 'Venneweekender kan bookes fra 1. november til 31. marts og er altid 2 overnatninger for minimum 2 personer.',
        body: [
          'Hvis man vil forlænge eller forkorte sit ophold, kan man lave en forespørgsel hos bondekonen, inden man booker. Ellers er udgangspunktet for denne type ophold en weekend.',
          'Ankomst fredag kl. 15 og udtjek søndag kl. 10.',
        ],
      },
      plans: [
        {
          image: '/Aktiviter/Foraar/llamaWide.webp',
          imageAlt: 'Person i strikket trøje, der strikker med træpinde',
          items: [
            {
              title: 'Fredag: Ankomst',
              text: 'Velkomst, udlevering af nøglerne til jeres lejlighed kl 15. Kaffe og kage kl 16',
            },
            {
              title: 'Lørdag: Kreativ formiddag eller en vandretur til den nærliggende fjord',
              text: 'Kl. 10 finder vi de kreative materialer frem. Eller tag en tur ud i naturen med en planlagt rute og gå en tur langs fjorden.',
            },
            {
              title: 'Lørdag: Hygge og håndarbejde eller en gåtur i byområdet og omegn',
              text: 'Kl. 16 fortsætter vi med håndarbejde og rolige kreative sysler eller tag en tur ud i byområdet og omegn, hvor I kan opleve de lokale seværdigheder.',
            },
            {
              title: 'Søndag: Afrejse',
              text: 'Tjek ud kl 10, med en afsked fra bondekonen.',
            },
          ],
        },
      ],
      gallery: [
        {
          src: '/Stemningsbilleder/Inde/aktivspilogvin2.webp',
          alt: 'Kurv med friske æg i forskellige farver',
        },
        {
          src: '/Aktiviter/Sommer/iceCream.webp',
          alt: 'Fire hænder, der holder hver sin store softice',
        },
        {
          src: '/Bondegaard/Gaard/udsigt_bagside.webp',
          alt: 'Kurv med smør, brød, pølse, syltetøj og æg',
        },
      ],
    },
  },

  {
    id: 'outdoor',
    title: 'Outdoor ophold',
    theme: true,
    image: '/Natur/tur på Skuldelev ås.webp',
    imageAlt: 'Trampesti gennem højt græs langs et hegn',
    lead: 'Frisk luft, vandreture og bål.',
    body: [
      'Kom ud i naturen omkring Nordgården og oplev det mange faciliteter som området tilbyder.',
      'Måske du vil vandre Skuldelev tynd? Eller fiske med dine kammerater? Der er uendelige muligheder, i et naturrigt område som Nordgården.',
    ],
    summary:
      'Frisk luft, vandreture langs fjorden og aftener ved bålet. Bondekonen har planlagt weekenden, så I bare skal tage støvlerne på.',
    included: [coffee, breakfast, linen, apartment],
    price: 3500,
    priceNote: '*Prisen inkluderer 2 gæster. Ekstra gæster: 350,- pr. person.',
    ...weekend,
    season: null,
    page: {
      quote: 'Pak vandreskoene, outdoor geart og fiskestængerne til et ophold tæt på naturen.',
      images: {
        back: { src: '/Natur/sivbred.webp', alt: 'Tagrør ved vandet under en grå himmel' },
        front: { src: '/Natur/gummistoevler.webp', alt: 'Gummistøvler på en grussti' },
      },
      lead: 'Med naturen for døren, tilbyder Nordgården mange muligheder for aktiviteter hvor naturen er i fokus.',
      body: [
        'Styr selv hvordan I vil bruge jeres tid i natuen. Måske en lang gåtur rundt om Skuldelev ås? Eller en fisketur ved fjorden? Valget er jeres!',
        'Bondekonen sørger for at i får en en god morgenmad os friske rene håndklæder og sengetøj, så I kan nyde jeres ophold uden bekymringer.',
      ],
      booking: {
        title: 'Hvornår kan det bookes?',
        image: '/Stemningsbilleder/Inde/sengidagslys.webp',
        imageAlt: 'Broderet pude på sengen ved et natbord med lampe og kaffekop',
        lead: 'Outdoor ophold kan bookes hele året rundt, med forbehold for ændringer i den inkluderet pakke.',
        body: [
          'I sommerperioden kan der være begrænskinger for sengelinnet og håndklæder, grundet andre ophold på Nordgården.',
          'Kontakt bondekonen, hvis I har spørgsmål til datoer eller forbehold.',
        ],
      },
      plans: [
        {
          name: 'outdoor weekend',
          image: '/Natur/shelter.webp',
          imageAlt: 'Shelter med bænke og borde mellem træerne',
          items: [
            { title: 'Fredag: Ankomst', text: 'Kaffe og kage kl. 16 i gården.' },
            {
              title: 'Lørdag: Fodring af dyr',
              text: 'Kl. 10 bliver bondegårdsdyrene fodret. Kom med ud, foder dyrene og hils på gårdens mange dyr.',
            },
            {
              title: 'Lørdag: Vandretur i naturen',
              text: 'Kl. 10 går vi en tur langs fjorden og gennem naturen omkring Nordgården.',
            },
            {
              title: 'Søndag: Afrejse',
              text: 'Tjek ud senest kl. 12, med en afsked fra bondekonen.',
            },
          ],
        },
      ],
      gallery: [
        { src: '/Natur/efteraarsfarver.webp', alt: 'Træer i efterårsfarver omkring en grøn eng' },
        { src: '/Natur/gaavedvandet.webp', alt: 'Gummistøvle på en mudret sti i græsset' },
        { src: '/Natur/møllekrogen 2.webp', alt: 'Grussti langs fjorden en solrig dag' },
      ],
    },
  },

  {
    id: 'ro-til-to',
    title: 'Ro for to',
    theme: true,
    image: '/Aktiviter/Vinter/gameNight.webp',
    imageAlt: 'Brætspil, hvidvin og stearinlys på et bord om aftenen',
    lead: 'Tid til hinanden – langt fra hverdagen.',
    body: [
      'Sæt hverdagen på pause og vælg hinanden for en weekend. Find roen og afslapningen, på en gård hvor I kun skal tage stillig til det I har lyst til.',
      'Brug Nordgårdens som jeres weekend getaway, uden at skulle for langt væk.',
    ],
    summary:
      'Tid til hinanden – langt fra hverdagen. En rolig weekend for to med god mad, gåture og hygge.',
    included: [coffee, breakfast, linen, apartment],
    price: 3500,
    priceNote: '*Prisen inkluderer 2 gæster. Ekstra gæster: 350,- pr. person.',
    ...weekend,
    season: null,
    page: {
      quote: 'Kom en tur ud på landet og ny hinadens selskab i ro og fred.',
      images: {
        back: {
          src: '/Stemningsbilleder/Inde/sengudenkaffekop.webp',
          alt: 'Seng med puder og natbord med lampe',
        },
        front: {
          src: '/Stemningsbilleder/Inde/spilfor2.webp',
          alt: 'To glas hvidvin og stearinlys ved et brætspil',
        },
      },
      lead: 'Vælg imellem to af vores venneophold, og find de helt rette aktiviteter for dig og din ven.',
      body: [
        'Ro til to er et ophold for jer, som vil nyde hinandens selskab og roen på landet. Brug tiden på fordybelse og at I kan bruge tiden ligesom I vil, uden forstyrrelser.',
        'Giv hverdanges fyldepunkter en pause, og brug roen til jer selv.',
      ],
      booking: {
        title: 'Hvornår kan det bookes?',
        image: '/Stemningsbilleder/Inde/sengidagslys.webp',
        imageAlt: 'Broderet pude på sengen ved et natbord med lampe og kaffekop',
        lead: 'Ro til to kan bookes fra 1. november til 31. marts og er altid 2 overnatninger for minimum 2 personer.',
        body: [
          'Hvis man vil forlænge eller forkorte sit ophold, kan man lave en forespørgsel hos bondekonen, inden man booker. Ellers er udgangspunktet for denne type ophold en weekend.',
          'Ankomst fredag kl. 15 og udtjek søndag kl. 10.',
        ],
      },
      plans: [
        {
          name: 'Ro til to weekend',
          image: '/Tilbudspakker/IMG_0792 2.webp',
          imageAlt: 'Kurv med rødvin og to glas på en stribet dyne',
          items: [
            {
              title: 'Fredag: Ankomst',
              text: 'Velkomst, udlevering af nøglerne til jeres lejlighed og kaffe & kage kl. 16.',
            },
            {
              title: 'Fredag: Aftenhygge',
              text: 'Nyd jeres ankomstkurv, i rolige omgivelser. Tag et spil frem, eller sæt en film på i lejligheden. Aften er jeres.',
            },
            {
              title: 'Lørdag: Gåtur til fjorden',
              text: 'Pak en kurv med kaffe og gå en tur ned til fjorden og nyd de smukke udsigter der omkringer Nordgården.',
            },
            {
              title: 'Lørdag: Filmaften',
              text: 'Bondekonen sætter film på i formaslingsstuen og man er velkommen til at være med. Så find dine yndlingssnacks og gør dig klar til filmaften.',
            },
            {
              title: 'Søndag: Afrejse',
              text: 'Tjek ud senest kl. 12, med en afsked fra bondekonen.',
            },
          ],
        },
      ],

      gallery: [
        {
          src: '/Stemningsbilleder/Inde/Kaffekop på metalildsted med brænde 1.png',
          alt: 'Brændeovn med ild og en kop kaffe ved brændet',
        },
        {
          src: '/Tilbudspakker/IMG_0797 2.webp',
          alt: 'Kurv med vin, nøgler og velkomstmappe på køkkenbordet',
        },
        { src: '/Natur/efteraarstrae.webp', alt: 'Træ med gule efterårsblade foran et tegltag' },
      ],
    },
  },

  {
    id: 'bondegaardsferie',
    title: 'Bondegårdsferie',
    theme: true,
    image: '/Bondegaard/Dyr/runnyDucks.webp',
    imageAlt: 'To løbeænder, der går mellem blade ved et drivhus',
    lead: 'Tag familien under armen og nyd en ferie i bondekonens tegn.',
    body: [
      'Med et fuldt program skal I ikke forholde jer til andet end indtjekning – resten klarer bondekonen.',
      'Lær de forskellige gårddyr at kende, lav pandekager over bål og hav en ferie, som er lidt over det normale. Her er der noget for alle i familien.',
    ],
    summary:
      'Tag familien under armen og nyd en ferie i bondekonens tegn. Med et fuldt program, hvor du ikke skal forholde dig til andet end ind- og udtjekning.',
    included: [breakfast, linen, apartment, program],
    price: 3500,
    priceNote: '*Prisen inkluderer 2 gæster. Ekstra gæster: 350,- pr. person.',
    ...weekend,
    season: { from: '06-26', to: '08-09', label: 'sommerferien (26. juni – 9. august)' },
    page: {
      quote: 'Tag familien under armen og nyd en ferie i bondekonens tegn.',
      images: {
        back: {
          src: '/Bondegaard/Gaard/gaard_bagside4.webp',
          alt: 'Gårdens hvide bygning og et stort træ under blå himmel',
        },
        front: {
          src: '/Bondegaard/Dyr/runnyDucks.webp',
          alt: 'To løbeænder, der går mellem blade ved et drivhus',
        },
      },
      lead: 'Med et fuldt program skal I ikke forholde jer til andet end indtjekning.',
      body: ['Fodr dyrene, hils på gårdens mange pelsede beboere og nyd roen på landet.'],
      booking: {
        title: 'Hvornår kan det bookes?',
        image: '/Stemningsbilleder/Inde/sengidagslys.webp',
        imageAlt: 'Broderet pude på sengen ved et natbord med lampe og kaffekop',
        lead: 'Bondegårdsferie kan bookes i sommerferien og udvalgte weekender fra maj til Oktober.',
        body: [
          'Bondegårdsferie er altid 2 overnatninger for minimum 2 personer. Ferien er for alle som vil komme tættere på bondegårdslivet og aktiviteterne svinger fra årstiden.',
        ],
      },
      plans: [
        {
          name: 'Bondegårdsweekend',
          image: '/Aktiviter/Sommer/pandekager.webp',
          imageAlt: 'Barn, der ser på pandekager blive bagt over bål i haven',
          items: [
            { title: 'Fredag: Ankomst', text: 'Kaffe og kage kl. 16 i gården.' },
            {
              title: 'Fredag: Pandekager over bål',
              text: 'kl 20 tænder vi bålet i bondekonens have og laver pandekager over bålet.',
            },
            {
              title: 'Lørdag: Fodring af dyr',
              text: 'Kl. 10 bliver bondegårdsdyrene fodret. Kom med ud, fodr dyrene og hils på gårdens mange dyr.',
            },
            {
              title: 'Lørdag: Fri leg ',
              text: 'Lad børnene slå sig løs omkring på gården, eller besøg nogle af de lokale seværdigheder i området.',
            },
            {
              title: 'Lørdag: Fællesspisning på terrassen',
              text: 'Kl. 19 mødes alle bebore på gården til fællesspisning. Man forberder selv sin mad, og bondekonen søgrer for at der er dækket op til alle.',
            },
            {
              title: 'Søndag: Afrejse',
              text: 'Tjek ud kl. 10, med en afsked fra bondekonen.',
            },
          ],
        },
      ],
      gallery: [
        { src: '/Bondegaard/Dyr/chicken_fodring.webp', alt: 'Høns, der spiser i hønsehuset' },
        {
          src: '/Stemningsbilleder/Ude/ridetur.webp',
          alt: 'Barn rider på en pony, mens en voksen går ved siden af på en landevej',
        },
        {
          src: '/Stemningsbilleder/Inde/tearteubagt.webp',
          alt: 'Ubagt rabarbertærte i en hvid tærteform',
        },
      ],
    },
  },

  {
    id: 'digital-detox',
    title: 'Digital detox',
    theme: true,
    image: '/Stemningsbilleder/Inde/bogogstol.webp',
    imageAlt: 'Åben bog og kop kaffe på et spisebord ved vinduet',
    lead: 'Læg telefonen og find roen på landet.',
    body: [
      'En weekend uden skærme. Med natur, dyr og tid til at være til stede.',
      'Nordgården har gjort det læt at lægge telefonen fra sig. Brug en weekend, væk fra Instagram og Gmails, hvor du får lov til at detoxe fra teknologien i din hverdag.',
    ],
    summary:
      'Læg telefonen og find roen på landet. En weekend uden skærme – med natur, dyr og tid til at være til stede.',
    included: [coffee, breakfast, linen, apartment],
    price: 3500,
    priceNote: '*Prisen inkluderer 2 gæster. Ekstra gæster: 350,- pr. person.',
    ...weekend,
    season: null,
    page: {
      quote: 'Trænger du og dine venner til et afbræk med hyggelige stunder og tid til hinanden?',
      images: {
        back: {
          src: '/Stemningsbilleder/Inde/bogpaabord.JPEG',
          alt: 'Åben bog og kop kaffe på et træbord med et hvidt sjal over stoleryggen',
        },
        front: {
          src: '/Stemningsbilleder/Inde/fodder1.webp',
          alt: 'Fødder i uldsokker på en stribet dyne',
        },
      },
      lead: 'Kom helt ned i gear med et digital detox ophold, hvor I holder fokus på roen og naturen omkring jer.',
      body: [
        'Digital detoc er et ophold hvor I lægger telefonen fra jer, og finder spillet, bøgerne og nærværet frem. I får en boks udleveret til jeres telefoner, så I kan lægge dem væk og nyde jeres ophold.',
        'Tak et kamera med, hvis I vil tage billeder af jeres ophold - ellers er det en weekend uden telefoner.',
      ],
      booking: {
        title: 'Hvornår kan det bookes?',
        image: '/Stemningsbilleder/Inde/sengidagslys.webp',
        imageAlt: 'Broderet pude på sengen ved et natbord med lampe og kaffekop',
        lead: 'Digital detox kan bookes fra 1. november til 31. marts og er altid 2 overnatninger for minimum 2 personer.',
        body: [
          'Hvis man vil forlænge eller forkorte sit ophold, kan man lave en forespørgsel hos bondekonen, inden man booker. Ellers er udgangspunktet for denne type ophold en weekend.',
          'Ankomst fredag kl. 15 og udtjek søndag kl. 10.',
        ],
      },
      plans: [
        {
          name: 'Detox weekend',
          image: '/Bondegaard/Dyr/sheep_hay.webp',
          imageAlt: 'Sort får, der spiser hø på en frostklædt mark',
          items: [
            {
              title: 'Fredag: Ankomst',
              text: 'Velkomst, udlevering af nøglerne til jeres lejlighed og kaffe & kage kl. 16.',
            },
            {
              title: 'Lørdag: Morgenmad til gårddyrene',
              text: 'Kl. 10 bliver gårdens dyr fodret. Kom med ud, og hils på gårdens mange dyr.',
            },
            {
              title: 'Lørdag: Hygge og håndarbejde',
              text: 'Kl. 16 finder vi håndarbejdet frem. Vi mødes i forsamlingslokalet, hvor bondekonen har forberede en hyggelig kreativ aktivitet for alle deltager.',
            },
            {
              title: 'Søndag: Afrejse',
              text: 'Tjek ud senest kl. 12, med en afsked fra bondekonen.',
            },
          ],
        },
      ],

      gallery: [
        {
          src: '/Aktiviter/Efteraar/suduko_strik.webp',
          alt: 'Sudokuhæfte, notesbog og hækletøj på et træbord',
        },
        {
          src: '/Stemningsbilleder/Ude/vinterbadning.webp',
          alt: 'Bænk med håndklæder og en kurv på badebroen ved fjorden',
        },
        {
          src: '/Tilbudspakker/IMG_0817 2.webp',
          alt: 'Morgenmadskurv med ost, brød, pølse, syltetøj og æg',
        },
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
  href: stay.page ? `/ophold/${stay.id}` : `/booking?ophold=${stay.id}`,
}))

export const themeStays = stays.filter((stay) => stay.theme)
export const stayPages = stays.filter((stay) => stay.page)

// Til bookingen: alt undtagen sidens og forsidens tekster. De sendes med til
// React i browseren, så vi skærer det fra, der ikke bruges.
export const bookingStays = stays.map(({ page, lead, body, href, ...stay }) => stay)
