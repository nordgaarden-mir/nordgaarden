// Kontaktoplysninger og links, der bruges flere steder på sitet
// (footer, "Skriv med bondekonen", info-sektionen, aktivitetssiden).
// Ændres de her, ændres de alle steder.

export const contact = {
  email: 'sarah@feriepålandet.dk',
  phone: '+45 22 52 89 21',
  phoneHref: 'tel:+4522528921', // uden mellemrum, så telefonen kan ringe op
  address: ['Strandvejen 3,', '4050 Skibby'],
  mapsHref: 'https://www.google.com/maps/search/?api=1&query=Strandvejen+3,+4050+Skibby',
}

// TODO: Rigtige links til Nordgårdens profiler
export const socials = [
  { label: 'Facebook', icon: 'facebook', href: 'https://www.facebook.com/feriepaanordgaarden/' },
  {
    label: 'Instagram',
    icon: 'instagram',
    href: 'https://www.instagram.com/nordgaardenferiepaalandet/?hl=da/',
  },
]

// Genveje i footeren.
// TODO: Sider til "Særlige åbningsdage", "Større events" og "Firmaer" findes
// ikke endnu – de peger midlertidigt på aktiviteter/mail/booking.
export const shortcuts = [
  { label: 'FAQ', href: '/faq' },
  { label: 'Book ophold', href: '/booking' },
  { label: 'Særlige åbningsdage', href: '/aktiviteter' },
  { label: 'Book til større events', href: `mailto:${contact.email}?subject=Større event` },
  { label: 'Firmaer og konferencer', href: `mailto:${contact.email}?subject=Firmaophold` },
  { label: 'Ferie på helligdage og ferier', href: '/booking' },
]

// Samarbejdspartnere. href: null = vises som tekst, indtil vi har linket.
// TODO: Links til Landsforeningen, Fjordkind-reise og Drømmesteder
export const partners = [
  { label: 'Landsforeningen for landtourisme', href: null },
  { label: 'Visitfjordlandet', href: 'https://www.visitfjordlandet.dk' },
  { label: 'Landreise.de', href: 'https://www.landreise.de' },
  { label: 'Fjordkind-reise', href: null },
  { label: 'Drømmesteder', href: null },
]
