// Logik til bookingen – ingen React her, kun almindelige funktioner.
// Så kan alle trin (ophold, lejlighed, tilkøb, bekræftelse) bruge dem.
//
// Datoer gemmes som tekst "2026-11-24" (en "key"). Det er nemt at gemme,
// sammenligne ("2026-11-24" < "2026-11-26") og slå op i lister.

/* ---------------- Datoer ---------------- */

const pad = (n) => String(n).padStart(2, '0')

export const toKey = (date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`

// new Date(år, måned, dag) giver lokal midnat – ingen tidszone-overraskelser
export function fromKey(key) {
  const [year, month, day] = key.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export function addDays(key, days) {
  const date = fromKey(key)
  date.setDate(date.getDate() + days)
  return toKey(date)
}

export function nightsBetween(from, to) {
  return Math.round((fromKey(to) - fromKey(from)) / (24 * 60 * 60 * 1000))
}

// datoformat til bookingen
export function shortDate(key) {
  const [year, month, day] = key.split('-')
  return `${day}.${month}.${year.slice(2)}`
}

// "2026-11-24" → "24.11" (uden år – til den smalle bjælke på mobil)
export function dayMonth(key) {
  const [, month, day] = key.split('-')
  return `${day}.${month}`
}

export const MONTHS = [
  'januar',
  'februar',
  'marts',
  'april',
  'maj',
  'juni',
  'juli',
  'august',
  'september',
  'oktober',
  'november',
  'december',
]

// "24. november 2026" – til skærmlæsere
export function longDate(key) {
  const date = fromKey(key)
  return `${date.getDate()}. ${MONTHS[date.getMonth()]} ${date.getFullYear()}`
}

// ISO-ugenummer (det i kalenderen) for en dato: { year, week }.
// Tricket: torsdagen i samme uge ligger altid i det rigtige år.
export function isoWeek(key) {
  const thursday = fromKey(key)
  thursday.setDate(thursday.getDate() - ((thursday.getDay() + 6) % 7) + 3)
  const jan1 = new Date(thursday.getFullYear(), 0, 1)
  const dayOfYear = Math.round((thursday - jan1) / (24 * 60 * 60 * 1000))
  return { year: thursday.getFullYear(), week: Math.floor(dayOfYear / 7) + 1 }
}

/* ---------------- Regler ---------------- */

// Bruges, før man har valgt et ophold: ingen faste nætter, ankomstdage eller
// sæson – man kan vælge alle ledige datoer. Når et ophold vælges, tjekker
// selectStay (StayStep.jsx), om datoerne passer til det.
export const FREE_STAY = {}

// Ligger datoen i opholdets sæson? Sæsonen kan gå hen over nytår (11-01 → 03-31)
function inSeason(stay, key) {
  if (!stay.season) return true
  const monthDay = key.slice(5) // "11-24"
  const { from, to } = stay.season
  return from <= to ? monthDay >= from && monthDay <= to : monthDay >= from || monthDay <= to
}

// Er alle nætterne fra "from" (incl.) til "to" (excl.) ledige?
function nightsAreFree(from, to, booked) {
  for (let key = from; key < to; key = addDays(key, 1)) {
    if (booked.has(key)) return false
  }
  return true
}

// Kan man ankomme på denne dag med det valgte ophold?
export function canArrive(stay, key, today, booked) {
  if (key < today) return false
  if (stay.arrivalDays && !stay.arrivalDays.includes(fromKey(key).getDay())) return false
  if (!inSeason(stay, key)) return false
  const nights = stay.nights ?? 1
  return nightsAreFree(key, addDays(key, nights), booked)
}

// Kan man rejse hjem denne dag? (kun ophold, hvor man selv vælger nætter)
export function canDepart(stay, arrival, key, booked) {
  return !stay.nights && key > arrival && nightsAreFree(arrival, key, booked)
}

// Hvad sker der, når man klikker på en dato? Returnerer de nye datoer.
//  - Tema-ophold: klik = ankomst, og hjemrejsen sættes automatisk.
//  - Basisophold: første klik = ankomst, andet klik = hjemrejse.
export function pickDate(stay, dates, key, today, booked) {
  const { arrival, departure } = dates

  if (stay.nights) {
    return { arrival: key, departure: addDays(key, stay.nights) }
  }
  if (arrival && !departure && canDepart(stay, arrival, key, booked)) {
    return { arrival, departure: key }
  }
  if (canArrive(stay, key, today, booked)) {
    return { arrival: key, departure: null }
  }
  return dates
}

/* ---------------- Pris ---------------- */

export function formatPrice(amount) {
  return `${amount.toLocaleString('da-DK')},-`
}

// Er tilkøbet allerede med i opholdet? (fx morgenmad og sengelinned i tema-ophold)
// addon.includedName skal stå præcis sådan i opholdets "included" i ophold.js.
// Bruges både af tilkøbssiden (AddonStep) og af kvitteringen (bookingLines).
export function isIncluded(stay, addon) {
  return Boolean(
    stay && addon.includedName && stay.included?.some((item) => item.label === addon.includedName),
  )
}

// Linjerne i opsummeringen: { qty, label, price }
// Hvert trin lægger sin del til: ophold → lejlighed → tilkøb (trin 3)
export function bookingLines(stay, booking, apartment = null, addons = []) {
  if (!stay) return []
  const lines = []

  const { arrival, departure } = booking
  const nights = stay.nights ?? (arrival && departure ? nightsBetween(arrival, departure) : 0)

  if (stay.nights) {
    lines.push({ qty: 1, label: stay.title, price: stay.price })
    const extraGuests = Math.max(0, booking.guests - stay.minGuests)
    if (extraGuests > 0 && stay.extraGuestPrice) {
      lines.push({
        qty: extraGuests,
        label: 'Ekstra gæster',
        price: extraGuests * stay.extraGuestPrice,
      })
    }
  } else {
    lines.push(
      nights === 0
        ? { qty: 1, label: stay.title, price: null }
        : { qty: nights, label: `${stay.title} (nætter)`, price: nights * stay.pricePerNight },
    )
  }

  if (apartment) lines.push({ qty: 1, label: `${apartment.title} (inkluderet)`, price: 0 })

  // Tilkøb: booking.addons er { id: antal }, f.eks. { 'velkomstkurv-roed': 1 }.
  // Inkluderede tilkøb står også på kvitteringen: én pr. gæst, til 0 kr.
  for (const addon of addons) {
    const included = isIncluded(stay, addon)
    const qty = included ? booking.guests : (booking.addons?.[addon.id] ?? 0)

    if (qty > 0) {
      // Tilkøb pr. dag (morgenmad) ganges med antal nætter
      const days = addon.perDay ? nights : 1

      // Ekstra oplysninger i parentesen, fx "(2 nætter, inkluderet i ophold)"
      const details = []
      if (addon.perDay) details.push(`${days} ${days === 1 ? 'nat' : 'nætter'}`)
      if (included) details.push('inkluderet')

      lines.push({
        qty,
        label: details.length > 0 ? `${addon.title} (${details.join(', ')})` : addon.title,
        price: included ? 0 : qty * addon.price * days,
      })
    }
  }
  return lines
}

// Aktiviteterne i den uge, man ankommer – kan tilkøbes (max = antal gæster)
export function weekActivities(activityWeeks, booking) {
  if (!booking.arrival) return { week: null, list: [] }
  const { year, week } = isoWeek(booking.arrival)
  const found = activityWeeks.find((w) => w.year === year && w.week === week)
  return {
    week,
    list: (found?.activities ?? []).map((a) => ({ ...a, max: booking.guests, perPerson: true })),
  }
}

/* ---------------- Lejligheder ---------------- */

// Er lejligheden ledig alle nætter i perioden – og er der plads til alle?
// Returnerer null, hvis den kan vælges, ellers en forklaring.
export function apartmentProblem(apartment, booking, apartmentBookings) {
  if (apartment.capacity < booking.guests) return `Plads til maks ${apartment.capacity} personer`
  const taken = new Set(apartmentBookings[apartment.slug] ?? [])
  if (
    booking.arrival &&
    booking.departure &&
    !nightsAreFree(booking.arrival, booking.departure, taken)
  ) {
    return 'Optaget i de valgte datoer'
  }
  return null
}

/* ---------------- Tilbageknap som gemmer stien, ligesom en browser ---------------- */

const STORAGE_KEY = 'nordgaarden-booking'

export const emptyBooking = {
  stayId: null,
  arrival: null,
  departure: null,
  guests: 2,
  apartment: null,
  addons: {},
}

export function loadBooking() {
  try {
    return { ...emptyBooking, ...JSON.parse(sessionStorage.getItem(STORAGE_KEY)) }
  } catch {
    return emptyBooking // f.eks. hvis sessionStorage er slået fra
  }
}

export function saveBooking(booking) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(booking))
  } catch {
    // Kan ikke gemmes – bookingen virker stadig på denne side
  }
}

// Når bookingen er gennemført, starter næste booking forfra
export function clearBooking() {
  try {
    sessionStorage.removeItem(STORAGE_KEY)
  } catch {
    // ignorer
  }
}

// Kvitteringen gemmes, så "Tak for din booking" stadig vises, hvis man
// genindlæser siden
const RECEIPT_KEY = 'nordgaarden-kvittering'

export function saveReceipt(receipt) {
  try {
    sessionStorage.setItem(RECEIPT_KEY, JSON.stringify(receipt))
  } catch {
    // ignorer
  }
}

export function loadReceipt() {
  try {
    return JSON.parse(sessionStorage.getItem(RECEIPT_KEY))
  } catch {
    return null
  }
}
