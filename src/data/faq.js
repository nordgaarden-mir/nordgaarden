// Spørgsmål og svar til FAQ-siden (/faq).
// Hver kategori bliver til en pille øverst + en overskrift med en accordion.
// "id" bruges som anker i URL'en: /faq#ankomst-og-afrejse
//
// TODO: Svarene er lorem ipsum – skal skiftes ud med de rigtige.

const lorem =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.'
const loremShort = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'

export const faqCategories = [
  {
    id: 'booking-og-ophold',
    title: 'Booking & ophold',
    questions: [
      {
        title: 'Hvad er forskellen på vores 2 bondegårdsferier til børnefamilier?',
        text: `# Bondegårdsferie 
        I vores bondegårdsferie  indgår et særligt tilrettelagt aktivitets program for dagene på gården- bondegårdsferie  udbydes kun i nogle sæsoner. Se nærmere under nedenfor- her står tids intervallerne. Et bondegårdsferie ophold med med dyrerunde er min. 2 nætter 
        
        # Ferielejlighed med eget program
        Med et ophold i ferielejlighed med eget program er man på egen hånd - her står man altså selv for sine aktiviteter. men vi er selvfølgelig behjælpelige med forslag til ture ud i det omkring liggende område.  Det er de voksnes ansvar at børnene kun deltager i de aktiviteter der høre til det ophold man har booket. `,
      },
      {
        title: 'Kan man kun booke bondegårdsferie som børnefamilie?',
        text: `Nej, alle er velkomne. 
        
        Mange af vores gæster er børnefamilier, 
        men I kan lige så vel komme som par, 
        veninder eller en gruppe voksne.
        
        Uden for skoleferierne er her ekstra stille. 

         Er du i tvivl om hvilket ophold der ville passe til 
         dig/jer så kig <a href="/ophold">HER</a> 

         eller kontakt Bondekonen.`,
      },
      {
        title: 'Kan man kun booke et ophold med tema?',
        text: `Nej, man kan booke lejlighederne hele året rundt, 
        hvor man ikke behøver at vælge et tema.`,
      },
      {
        title: 'Hvordan forgår booking i sommerferien og andre ferie perioder?',
        text: `# Sommerferien 
        uge 27-32 vælg 3 eller 6 overnatninger- 
        check in Søndag og Onsdag- 
        check ud lørdag og onsdag
        
        # Efterårsferien 
        2 x 3 overnatninger se mere under booking
        
        # Påskeferien 
        2 x 3 overnatninger se mere under booking
        
        # Juletemaweekender 
        2 overnatninger
        
        # Bondegårdsferie-
         uden for disse perioder kan man frit vælge ankomst dag. 
         
         Man skal dog altid booke min. 2 overnatninger.
         Har man særlige ønsker uden for sæsonen, så kontakt Bondekonen.
         Se kontakt i bunden af siden`,
      },
      {
        title: 'Hvornår er betalingsfristerne?',
        text: `
        # 1. rate - Ved booking betales 30% af hele opholdet.

        # 2. rate - betales/trækkes 2 mdr. inden opholdet.

        Booker man mindre end 2 mdr. før opholdet betales for hele opholdet ved booking. `,
      },
      {
        title: 'Skal jeg selv medbringe sengetøj?',
        text: `Mindre du booker linnedpakke, skal du selv medbringe sengetøj og håndklæder-

`,
      },
    ],
  },
  {
    id: 'ankomst-og-afrejse',
    title: 'Ankomst & afrejse',
    questions: [
      {
        title: 'Hvornår må man ankomme til Nordgården?',
        text: `# Overhold venligst vores ankomst tid fra kl. 15

        Vi er et lille privat overnatningssted og Nordgården er vores hjem og arbejdsplads. 
        Den sparsomme tid mellem ophold bliver brugt på at gøre gården klar til de nye gæstehold. 
        
        Så for at kunne møde jer med et smil på læben, vil vi gerne have ro til at gøre gården og vores lejligheder klar til jer uden forstyrrelser. 
        
        Kommer I for tidligt- så kør evt. en tur ud af vejen til fjorden og hyg jer ved Skuldelev strand.

`,
      },
      {
        title: 'Hvornår skal jeg tjekke ud?',
        text: `Man skal tjekke ud af sin lejlighed senest kl. 10 på afrejse dagen- 

        men man må gerne blive på gården og spise sin frokost i haven eller fællesrummet- 

        gården skal dog senest forlades kl. 12

`,
      },
      {
        title: 'Kan jeg komme til Nordgården med offentligt transport?',
        text: `Du kan sagtens komme til Nordgården uden at have bil. 

        Tag s-tog eller bus til Frederikssund st.-  
        
        herfra tager man bus 318 mod Skibby og står af i Skuldelev ved Kirken. 

        Herfra har du en lille gå tur på 300m til gården.

`,
      },
      {
        title: 'Kan jeg lade min elbil på Nordgården?',
        text: `Vi har endnu ikke selv lade stationer til elbiler.

        Men vores brugs i byen ( 400m fra gården) har 2 lade standere man kan benytte. 

`,
      },
    ],
  },
  {
    id: 'bondegaardsferier',
    title: 'Bondegårdsferier',
    questions: [
      {
        title: 'Hvornår kan man booke bondegårdsferieophold?',
        text: `Du kan booke bondegårdsferie i skolernes ferier samt alle dage i perioden 1. maj til slut August- 
        
        bemærk nogle perioder har særlige intervaller.
        
        ( dog ikke uge 26 her gør vi klar til skolerne sommerferie)
         
        Oktober uge 43 min. 2 nætter.`,
      },
      // { title: 'Hvor gamle skal børnene være for at deltage i aktiviteterne?', text: lorem },
      // { title: 'Hvad sker der, hvis det regner?', text: loremShort },
      {
        title: 'Kan man ride på ponyerne?',
        text: `
        Ja, der kan tilkøbes rideturer efter aftale med bondekonen. 

        Se nederst på siden hvordan du kontakter bondekonen.`,
      },
      {
        title: 'Kan man ride mere end den inkluderede ridetur på bondegårdsferien?',
        text: `# Ja man kan godt booke en tur ud i naturen mod ekstra betaling
- udbuddet er dog begrænset, da vi kun har to islandske heste på gården. Det er muligt at booke ekstra ridning: Mandage, tirsdage, torsdage og fredage.

# Vi har tre tilbud om ekstra ridning 

1) Ud i naturen - øvet rytter ca. 1time. Det er kun muligt for os at have en gæst med på tur af gangen- det er en stille og rolig tur- ikke en tur  med fuld fart på.

2) Trækketur ud i naturen 3 eller 5 km Her kan en flok børn godt dele en tur på skift- turen foregår kun i skridt Her kan vi godt have 2 heste med på tur af gangen 

Kontakt Bondekonen omkring mulighederne. 

`,
      },
    ],
  },
  {
    id: 'ferier-med-eget-program',
    title: 'Ferier med eget program',
    questions: [
      {
        title: 'Hvornår kan man booke ferielejlighed med eget program?',
        text: `Disse ophold kan bookes hele året.`,
      },
      // { title: 'Kan jeg tilkøbe enkelte aktiviteter?', text: lorem },
      // { title: 'Hvor mange nætter skal jeg mindst booke?', text: loremShort },
      // { title: 'Er der rengøring under opholdet?', text: loremShort },
    ],
  },
  {
    id: 'andre-emner',
    title: 'Andre emner',
    questions: [
      {
        title: 'Kan man bestille morgenmad, når man kommer?',
        text: `Morgenmad skal tilkøbes eller bestilles sammen med ophold eller inden man kommer til gården.

`,
      },
      {
        title: 'Må man medbringe sin hund på Nordgården?',
        text: `Det er kun muligt at medbringe hund i en af vores lejligheder(Vognporten) 
        
        Under forudsætning af at den ikke opholder sig i vores have, 
        samt altid er i snor på vores ejendom. 
        
        Den må aldrig efterlades alene i lejligheden. 
        
        Hunde kan kun medbringes efter aftale med Bondekonen. 
        
        Der tillægs et ekstra gebyr for hund.

`,
      },
      {
        title: 'Må man selv gå ind til dyrene på Nordgården?',
        text: `Man må kun gå ind til dyrene på marken, når man er sammen med Bondekonen. 
        
        Den eneste undtagelse er hos kaninerne- 
        dem må man gerne kæle med sammen med en voksen eller alene, 
        hvis man er stor eller erfarne nok- 
        
        det vurdere Bondekonene.`,
      },
    ],
  },
]
