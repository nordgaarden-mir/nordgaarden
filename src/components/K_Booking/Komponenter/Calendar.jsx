// Månedskalender til bookingen.
// Kalenderen bestemmer ikke selv reglerne – den spørger lib/booking.js,
// om en dag kan vælges, og sender klikket videre med onPick.
import { useState } from 'react'
import {
  FREE_STAY,
  MONTHS,
  addDays,
  canArrive,
  canDepart,
  fromKey,
  longDate,
  toKey,
} from '@/lib/booking.js'
import './Calendar.css'

const WEEKDAYS = ['Man', 'Tir', 'Ons', 'Tor', 'Fre', 'Lør', 'Søn']

export default function Calendar({ stay, dates, today, booked, special, onPick }) {
  // Den måned, der vises – starter på ankomstdatoen, ellers på i dag
  const [month, setMonth] = useState(() => {
    const start = fromKey(dates.arrival ?? today)
    return new Date(start.getFullYear(), start.getMonth(), 1)
  })

  const thisMonth = fromKey(today)
  const isFirstMonth =
    month.getFullYear() === thisMonth.getFullYear() && month.getMonth() === thisMonth.getMonth()

  function changeMonth(step) {
    setMonth(new Date(month.getFullYear(), month.getMonth() + step, 1))
  }

  // 6 uger à 7 dage, startende mandagen før (eller på) den 1. i måneden.
  // getDay() giver 0 for søndag, så "+ 6) % 7" gør mandag til 0.
  const firstKey = toKey(month)
  const startKey = addDays(firstKey, -((month.getDay() + 6) % 7))
  const days = Array.from({ length: 42 }, (_, i) => addDays(startKey, i))

  function describe(key) {
    const inRange =
      dates.arrival && key >= dates.arrival && key <= (dates.departure ?? dates.arrival)
    // Intet ophold valgt endnu → brug det frie ophold uden regler
    const rules = stay ?? FREE_STAY
    const clickable =
      canArrive(rules, key, today, booked) ||
      (dates.arrival && !dates.departure && canDepart(rules, dates.arrival, key, booked))
    // Rækkefølgen er vigtig: "valgt" vinder over alt andet osv.
    let status = 'closed'
    if (inRange) status = 'selected'
    else if (booked.has(key)) status = 'booked'
    else if (key < today) status = 'past'
    else if (special.has(key)) status = 'special'
    else if (clickable) status = 'free'

    return { status, clickable }
  }

  const STATUS_TEXT = {
    selected: 'valgt',
    booked: 'ikke tilgængelig',
    past: 'overstået',
    special: 'særligt ophold',
    free: 'ledig',
    closed: 'kan ikke vælges med dette ophold',
  }

  return (
    <div className="cal">
      <div className="cal__top">
        <button
          type="button"
          className="cal__nav"
          onClick={() => changeMonth(-1)}
          disabled={isFirstMonth}
          aria-label="Forrige måned"
        >
          ‹
        </button>
        <h3 className="cal__month caps" aria-live="polite">
          {MONTHS[month.getMonth()]} {month.getFullYear()}
        </h3>
        <button
          type="button"
          className="cal__nav"
          onClick={() => changeMonth(1)}
          aria-label="Næste måned"
        >
          ›
        </button>
      </div>

      <div className="cal__grid">
        {WEEKDAYS.map((day) => (
          <span key={day} className="cal__weekday" aria-hidden="true">
            {day}
          </span>
        ))}

        {days.map((key) => {
          const dayNumber = key.slice(8)

          if (key.slice(0, 7) !== firstKey.slice(0, 7)) {
            return (
              <span key={key} className="cal__day cal__day--outside" aria-hidden="true">
                {/* {dayNumber} */}
              </span>
            )
          }

          const { status, clickable } = describe(key)
          const specialLabel = special.get(key)

          return (
            <button
              key={key}
              type="button"
              className={`cal__day cal__day--${status}`}
              disabled={!clickable}
              onClick={() => onPick(key)}
              aria-label={`${longDate(key)}, ${STATUS_TEXT[status]}${specialLabel ? ` – ${specialLabel}` : ''}`}
              title={specialLabel}
            >
              {dayNumber}
            </button>
          )
        })}
      </div>

      <ul className="cal__legend" aria-label="Forklaring">
        <li className="cal__legend-item cal__legend-item--free">Ledig</li>
        <li className="cal__legend-item cal__legend-item--booked">Ikke tilgængelig</li>
        <li className="cal__legend-item cal__legend-item--special">Særlige ophold</li>
      </ul>

      {stay?.nights && (
        <p className="cal__note">
          {stay.title} er altid {stay.nights} nætter i weekenden. Kan ikke bookes på hverdage.
        </p>
      )}
    </div>
  )
}
