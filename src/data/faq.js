// Spørgsmål og svar til FAQ-siden (/faq).
// Hver kategori bliver til en pille øverst + en overskrift med en accordion.
// "id" bruges som anker i URL'en: /faq#ankomst-og-afrejse
//
// TODO: Svarene er lorem ipsum – skal skiftes ud med de rigtige.

const lorem = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.'
const loremShort = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'

export const faqCategories = [
  {
    id: 'booking-og-ophold',
    title: 'Booking & ophold',
    questions: [
      { title: 'Hvad er forskellen på vores 2 bondegårdsferier til børnefamilier?', text: lorem },
      { title: 'Kan man kun booke bondegårdsferie som børnefamilie?', text: loremShort },
      {
        title: 'Kan man kun booke et ophold med tema?',
        text: 'Nej, man kan booke lejlighederne hele året rundt, hvor man ikke behøver at vælge et tema.',
      },
      { title: 'Hvornår er betalingsfristerne?', text: lorem },
      { title: 'Skal jeg selv medbringe sengetøj?', text: loremShort },
    ],
  },
  {
    id: 'ankomst-og-afrejse',
    title: 'Ankomst & afrejse',
    questions: [
      { title: 'Hvornår skal jeg tjekke ud?', text: loremShort },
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
