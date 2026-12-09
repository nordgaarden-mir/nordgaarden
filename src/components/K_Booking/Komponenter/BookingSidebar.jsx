// Den mørkerøde boks til højre: kalender, valgte datoer, antal gæster,
// opsummering med pris og knappen til næste trin.
// Bruges i trin 1–3, så den får alt udefra som props og har ingen egen state
// (ud over hvilken måned kalenderen viser).
import Calendar from './Calendar.jsx'
import { formatPrice, nightsBetween, shortDate } from '@/lib/booking.js'
import './BookingSidebar.css'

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

  return (
    <aside className="sidebar" aria-labelledby="sidebar-title">
      <h2 id="sidebar-title" className="visually-hidden">
        Datoer og pris
      </h2>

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
          {arrival
            ? departure
              ? `${shortDate(arrival)}/${shortDate(departure)} – ${nights} ${nights === 1 ? 'nat' : 'nætter'}`
              : `${shortDate(arrival)} – vælg hjemrejse`
            : stay
              ? 'Vælg ankomstdato'
              : 'Vælg et ophold'}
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
          <span aria-live="polite">
            {guests} {guests === 1 ? 'person' : 'personer'}
          </span>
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

      <div className="sidebar__summary">
        {lines.length > 0 && (
          <table className="sidebar__lines">
            <caption className="visually-hidden">Din booking</caption>
            <tbody>
              {lines.map((line) => (
                <tr key={line.label}>
                  <td>x{line.qty}</td>
                  <td>{line.label}</td>
                  <td className="sidebar__price">{line.price === null ? '–' : formatPrice(line.price)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <p className="sidebar__total">
          Total: <span>{formatPrice(total)}</span>
        </p>
      </div>

      <div className="sidebar__actions">
        <button type="button" className="sidebar__continue" onClick={onContinue}>
          {continueLabel}
        </button>
        {/* Fortæller, hvad der mangler, hvis man trykker for tidligt */}
        <p className="sidebar__hint" aria-live="polite">
          {hint}
        </p>
      </div>
    </aside>
  )
}
