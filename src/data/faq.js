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
      { title: 'Kan man kun booke bondegårdsferie som børnefamilie?', text: loremShort },
      {
        title: 'Kan man kun booke et ophold med tema?',
        text: 'Nej, man kan booke lejlighederne hele året rundt, hvor man ikke behøver at vælge et tema.',
      },
      {
        title: 'Hvornår er betalingsfristerne?',
        steps: true,
        // steps er styling for text som trin i punktform
        text: `1. rate - Ved booking betales 30% af hele opholdet.
        2. rate - betales/trækkes 2 mdr. inden opholdet.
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
        title: 'Hvornår skal jeg tjekke ud?',
        text: `Man skal tjekke ud af sin lejlighed senest kl. 10 på afrejse dagen- men man må gerne blive på gården og spise sin frokost i haven eller fællesrummet- gården skal dog senest forlades kl. 12

`,
      },
      { title: 'Kan jeg komme til Nordgården med offentligt transport?', text: lorem },
      { title: 'Kan jeg lade min elbil på Nordgården?', text: loremShort },
    ],
  },
  {
    id: 'bondegaardsferier',
    title: 'Bondegårdsferier',
    questions: [
      { title: 'Hvor gamle skal børnene være for at deltage i aktiviteterne?', text: lorem },
      { title: 'Hvad sker der, hvis det regner?', text: loremShort },
      { title: 'Kan man ride på ponyerne?', text: loremShort },
    ],
  },
  {
    id: 'ferier-med-eget-program',
    title: 'Ferier med eget program',
    questions: [
      { title: 'Kan jeg tilkøbe enkelte aktiviteter?', text: lorem },
      { title: 'Hvor mange nætter skal jeg mindst booke?', text: loremShort },
      { title: 'Er der rengøring under opholdet?', text: loremShort },
    ],
  },
  {
    id: 'andre-emner',
    title: 'Andre emner',
    questions: [
      { title: 'Kan man bestille morgenmad, når man kommer?', text: loremShort },
      { title: 'Må man medbringe sin hund på Nordgården?', text: lorem },
      { title: 'Må man selv gå ind til dyrene på Nordgården?', text: loremShort },
      { title: 'Kan man ride mere end den inkluderede ridetur på bondegårdsferien?', text: lorem },
    ],
  },
]
