// Den mørkerøde boks: kalender, valgte datoer, antal gæster,
// opsummering med pris og knappen til næste trin.
// Bruges i trin 1–3, så den får alt udefra som props.
//
// Computer: boksen står til højre for listen, og alt er synligt.
// Mobil (under 1000px): boksen bliver en smal bjælke øverst, der følger med,
// når man scroller – med to "skuffer", man kan folde ud:
//   KALENDER ⌄  24.11 – 26.11 · 2 nætter   → kalender og antal personer
//   TOTAL ⌄     4.050,-                    → "Din booking" og knappen videre
// Det er de samme elementer begge steder – CSS'en bestemmer, om skufferne
// er lukkede (se BookingSidebar.css).
import { useEffect, useState } from 'react'
import Calendar from './Calendar.jsx'
import ContinueButton from './ContinueButton.jsx'
import { dayMonth, formatPrice, nightsBetween, shortDate } from '@/lib/booking.js'
import './BookingSidebar.css'

const plural = (count, one, many) => `${count} ${count === 1 ? one : many}`

// Lille pil til knapperne i bjælken. Den vender op, når skuffen er åben.
function Chevron() {
  return (
    <svg className="sidebar__chevron" viewBox="0 0 12 8" width="12" height="8" aria-hidden="true">
      <path d="M1 1.5 6 6.5 11 1.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  )
}

export default function BookingSidebar({
  stay,
  booking,
  today,
  booked,
  special,
  guestLimits,
  lines,
  hint,
  continueLabel = 'Fortsæt',
  onPick,
  onGuestsChange,
  onContinue,
}) {
  const { arrival, departure, guests } = booking
  const nights = arrival && departure ? nightsBetween(arrival, departure) : 0
  const total = lines.reduce((sum, line) => sum + (line.price ?? 0), 0)
  const minGuests = stay?.minGuests ?? guestLimits.min

  // Hvilken skuffe er åben på mobil: 'calendar', 'total' eller null.
  // Kun én ad gangen – åbner man den ene, lukker den anden.
  const [open, setOpen] = useState(null)
  const toggle = (panel) => setOpen((current) => (current === panel ? null : panel))

  // Esc lukker skuffen
  useEffect(() => {
    if (!open) return
    const onKey = (event) => event.key === 'Escape' && setOpen(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // Er vi på computer? Matcher grænsen i BookingSidebar.css (mobil = max 1000px)
  const [isDesktop, setIsDesktop] = useState(false)
  useEffect(() => {
    const query = window.matchMedia('(min-width: 1001px)')
    const update = () => setIsDesktop(query.matches)
    update()
    query.addEventListener('change', update) // hvis vinduet ændrer størrelse
    return () => query.removeEventListener('change', update)
  }, [])

  // Computer: kalenderen er foldet ud, indtil begge datoer er valgt
  const [calendarCollapsed, setCalendarCollapsed] = useState(false)
  useEffect(() => {
    if (departure) setCalendarCollapsed(true)
  }, [departure])

  // Knappen styrer skuffen på mobil og sammenfoldningen på computer
  const calendarExpanded = isDesktop ? !calendarCollapsed : open === 'calendar'
  const toggleCalendar = () => (isDesktop ? setCalendarCollapsed((c) => !c) : toggle('calendar'))

  // Den lange tekst (i kalender-skuffen og på computer)
  const datesText = arrival
    ? departure
      ? `${shortDate(arrival)}/${shortDate(departure)} – ${plural(nights, 'nat', 'nætter')}`
      : `${shortDate(arrival)} – vælg hjemrejse`
    : 'Vælg ankomstdato' // man kan vælge datoer, før man har valgt et ophold

  // Den korte tekst i bjælken på mobil
  const barText = arrival
    ? departure
      ? `${dayMonth(arrival)} – ${dayMonth(departure)} · ${plural(nights, 'nat', 'nætter')}`
      : `${dayMonth(arrival)} – vælg hjemrejse`
    : 'Vælg datoer'

  return (
    <aside className={`sidebar${open ? ' sidebar--open' : ''}`} aria-labelledby="sidebar-title">
      <h2 id="sidebar-title" className="visually-hidden">
        Datoer og pris
      </h2>

      {/* Mørk baggrund bag en åben skuffe – klik på den lukker skuffen */}
      {open && (
        <div className="sidebar__backdrop" aria-hidden="true" onClick={() => setOpen(null)} />
      )}

      <div className="sidebar__sheet">
        {/* ---------- Skuffe 1: kalender ---------- */}
        {/* --calendar: denne bjælke vises også på computer (se BookingSidebar.css) */}
        <div className="sidebar__bar sidebar__bar--calendar">
          <button
            type="button"
            className="sidebar__toggle caps"
            aria-expanded={calendarExpanded}
            aria-controls="sidebar-calendar"
            onClick={toggleCalendar}
          >
            Kalender <Chevron />
          </button>
          <span className="sidebar__bar-value">{barText}</span>
        </div>

        {/* is-open = åben skuffe på mobil, is-collapsed = sammenfoldet på computer */}
        <div
          id="sidebar-calendar"
          className={`sidebar__panel${open === 'calendar' ? ' is-open' : ''}${calendarCollapsed ? ' is-collapsed' : ''}`}
        >
          {/* Kalenderen vises først, når vi kender dags dato i browseren */}
          {today ? (
            <Calendar
              stay={stay}
              dates={booking}
              today={today}
              booked={booked}
              special={special}
              onPick={onPick}
            />
          ) : (
            <div className="sidebar__calendar-placeholder" />
          )}

          {stay?.season && (
            <p className="sidebar__season">
              {stay.title} kan bookes i {stay.season.label}.
            </p>
          )}

          <div className="sidebar__choice">
            <p className="sidebar__dates" aria-live="polite">
              {datesText}
            </p>

            <div className="sidebar__guests" role="group" aria-label="Antal personer">
              <button
                type="button"
                onClick={() => onGuestsChange(guests - 1)}
                disabled={guests <= minGuests}
                aria-label="Færre personer"
              >
                −
              </button>
              <span aria-live="polite">{plural(guests, 'person', 'personer')}</span>
              <button
                type="button"
                onClick={() => onGuestsChange(guests + 1)}
                disabled={guests >= guestLimits.max}
                aria-label="Flere personer"
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* ---------- Skuffe 2: total ---------- */}
        <div className="sidebar__bar">
          <button
            type="button"
            className="sidebar__toggle caps"
            aria-expanded={open === 'total'}
            aria-controls="sidebar-total"
            onClick={() => toggle('total')}
          >
            Total <Chevron />
          </button>
          <span className="sidebar__bar-value sidebar__bar-value--price">{formatPrice(total)}</span>
        </div>

        <div id="sidebar-total" className={`sidebar__panel${open === 'total' ? ' is-open' : ''}`}>
          {/* Kun på mobil: overskrift og datoer øverst i skuffen */}
          <div className="sidebar__overview">
            <p className="sidebar__overview-title caps">Din booking</p>
            <p>
              {datesText} · {plural(guests, 'person', 'personer')}
            </p>
          </div>

          <div className="sidebar__summary">
            {lines.length > 0 && (
              <table className="sidebar__lines">
                <caption className="visually-hidden">Din booking</caption>
                <tbody>
                  {lines.map((line) => (
                    <tr key={line.label}>
                      <td>x{line.qty}</td>
                      <td>{line.label}</td>
                      <td className="sidebar__price">
                        {line.price === null ? '–' : formatPrice(line.price)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            <p className="sidebar__total">
              Total: <span>{formatPrice(total)}</span>
            </p>
          </div>

          <ContinueButton label={continueLabel} hint={hint} onContinue={onContinue} />
        </div>
      </div>
    </aside>
  )
}
