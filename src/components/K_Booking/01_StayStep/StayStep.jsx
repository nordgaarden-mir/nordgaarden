// Trin 1: vælg ophold (venstre) + datoer og antal gæster (højre).
//
// useBooking henter og gemmer valgene i sessionStorage, så trin 2–4 kan
// læse dem igen.
import { useMemo, useState } from 'react'
import StayOption from './StayOption.jsx'
import BookingSidebar from '@/components/K_Booking/Komponenter/BookingSidebar.jsx'
import ContinueButton, { useNextLink } from '@/components/K_Booking/Komponenter/ContinueButton.jsx'
import useBooking from '@/components/K_Booking/Komponenter/useBooking.js'
import useAvailability from '@/components/K_Booking/Komponenter/useAvailability.js'
import {
  addDays,
  bookingLines,
  canArrive,
  canDepart,
  pickDate,
  saveBooking,
} from '@/lib/booking.js'
import '@/components/K_Booking/Komponenter/BookingPanel.css'
import './StayStep.css'

export default function StayStep({ stays, apartmentCount, specialDates, guestLimits, nextHref }) {
  const { booking, setBooking, today } = useBooking()
  const [hint, setHint] = useState('')

  // Optagne datoer hentes fra Supabase (se useAvailability.js).
  // Skal stå FØR useMemo nedenfor, som bruger bookedDates.
  const { bookedDates } = useAvailability(apartmentCount)

  // Lister → Set/Map, så det er hurtigt at slå en dato op
  const booked = useMemo(() => new Set(bookedDates), [bookedDates])
  const special = useMemo(() => new Map(specialDates.map((d) => [d.date, d.label])), [specialDates])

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
      else if (departure && canDepart(newStay, arrival, departure, booked))
        dates = { arrival, departure }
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

  // Pilen "›" øverst gør det samme som Fortsæt
  useNextLink(continueToNext)

  return (
    <div className="booking-panel">
      <section className="booking-step booking-step--blue" aria-labelledby="step-title">
        <h2 id="step-title" className="booking-step__title caps">
          Vælg ophold
        </h2>

        <div className="booking-step__list">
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

        {/* Kun på mobil – på computer sidder knappen i den røde boks */}
        <ContinueButton className="continue--list" hint={hint} onContinue={continueToNext} />
      </section>

      <BookingSidebar
        stay={stay}
        booking={booking}
        today={today}
        booked={booked}
        special={special}
        guestLimits={guestLimits}
        lines={bookingLines(stay, booking)}
        hint={hint}
        onPick={(key) => update(pickDate(stay, booking, key, today, booked))}
        onGuestsChange={(guests) => update({ guests })}
        onContinue={continueToNext}
      />
    </div>
  )
}
