// Trin 1: vælg ophold (venstre) + datoer og antal gæster (højre).
//
// Alt, man vælger, ligger i én state: "booking". Den gemmes i sessionStorage
// hver gang den ændres, så trin 2–4 kan læse den igen.
import { useEffect, useMemo, useState } from 'react'
import StayOption from './StayOption.jsx'
import BookingSidebar from '@/components/K_Booking/Komponenter/BookingSidebar.jsx'
import { addDays, canArrive, canDepart, emptyBooking, loadBooking, pickDate, saveBooking, summaryLines, toKey } from '@/lib/booking.js'
import './StayStep.css'

export default function StayStep({ stays, bookedDates, specialDates, guestLimits, nextHref }) {
  const [booking, setBooking] = useState(emptyBooking)
  const [today, setToday] = useState(null)
  const [hint, setHint] = useState('')

  // Lister → Set/Map, så det er hurtigt at slå en dato op
  const booked = useMemo(() => new Set(bookedDates), [bookedDates])
  const special = useMemo(() => new Map(specialDates.map((d) => [d.date, d.label])), [specialDates])

  // Kun i browseren: dags dato og det, man evt. har valgt før.
  // (Siden bygges på forhånd – så "i dag" ville ellers være den dag, den blev bygget)
  useEffect(() => {
    setToday(toKey(new Date()))
    setBooking(loadBooking())
  }, [])

  // Gem, hver gang bookingen ændres (men først når vi har læst den gemte)
  useEffect(() => {
    if (today) saveBooking(booking)
  }, [booking, today])

  const stay = stays.find((s) => s.id === booking.stayId) ?? null

  function update(changes) {
    setBooking((current) => ({ ...current, ...changes }))
    setHint('')
  }

  // Skift ophold: behold datoerne, hvis de også passer til det nye ophold
  function selectStay(newStay) {
    const { arrival, departure } = booking
    let dates = { arrival: null, departure: null }

    if (arrival && canArrive(newStay, arrival, today ?? arrival, booked)) {
      if (newStay.nights) dates = { arrival, departure: addDays(arrival, newStay.nights) }
      else if (departure && canDepart(newStay, arrival, departure, booked)) dates = { arrival, departure }
      else dates = { arrival, departure: null }
    }

    const guests = Math.max(booking.guests, newStay.minGuests ?? guestLimits.min)
    update({ stayId: newStay.id, guests, ...dates })
  }

  function continueToNext() {
    if (!stay) return setHint('Vælg et ophold i listen for at fortsætte.')
    if (!booking.arrival) return setHint('Vælg en ankomstdato i kalenderen.')
    if (!booking.departure) return setHint('Vælg en hjemrejsedato i kalenderen.')
    saveBooking(booking)
    window.location.href = nextHref
  }

  return (
    <div className="booking-panel">
      <section className="stay-step" aria-labelledby="stay-step-title">
        <h2 id="stay-step-title" className="stay-step__title caps">
          Vælg ophold
        </h2>

        <div className="stay-step__list">
          {stays.map((s, index) => (
            <StayOption
              key={s.id}
              stay={s}
              number={index + 1}
              selected={s.id === booking.stayId}
              onSelect={() => selectStay(s)}
            />
          ))}
        </div>
      </section>

      <BookingSidebar
        stay={stay}
        booking={booking}
        today={today}
        booked={booked}
        special={special}
        guestLimits={guestLimits}
        lines={summaryLines(stay, booking)}
        hint={hint}
        onPick={(key) => update(pickDate(stay, booking, key, today, booked))}
        onGuestsChange={(guests) => update({ guests })}
        onContinue={continueToNext}
      />
    </div>
  )
}
