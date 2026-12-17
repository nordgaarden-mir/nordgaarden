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
  FREE_STAY,
  pickDate,
  saveBooking,
} from '@/lib/booking.js'
import '@/components/K_Booking/Komponenter/BookingPanel.css'
import './StayStep.css'
import { useEffect, useMemo, useState } from 'react'

export default function StayStep({ stays, apartmentCount, specialDates, guestLimits, nextHref }) {
  const { booking, setBooking, today, ready } = useBooking()
  const [hint, setHint] = useState('')

  // Optagne datoer hentes fra Supabase (se useAvailability.js).

  const { bookedDates } = useAvailability(apartmentCount)

  // Lister → Set/Map, så det er hurtigt at slå en dato op
  const booked = useMemo(() => new Set(bookedDates), [bookedDates])
  const special = useMemo(() => new Map(specialDates.map((d) => [d.date, d.label])), [specialDates])

  const stay = stays.find((s) => s.id === booking.stayId) ?? null

  function update(changes) {
    setBooking((current) => ({ ...current, ...changes }))
    setHint('')
  }

  // Skift ophold: behold datoerne, hvis de også passer til det nye ophold.
  // Passer de ikke, får gæsten at vide hvorfor.
  function selectStay(newStay) {
    const { arrival, departure } = booking
    let dates = { arrival: null, departure: null }
    let message = ''

    if (arrival && canArrive(newStay, arrival, today ?? arrival, booked)) {
      if (newStay.nights) {
        dates = { arrival, departure: addDays(arrival, newStay.nights) }
        if (departure && departure !== dates.departure) {
          message = `${newStay.title} er ${newStay.nights} nætter, så hjemrejsen er rettet.`
        }
      } else if (departure && canDepart(newStay, arrival, departure, booked)) {
        dates = { arrival, departure }
      } else {
        dates = { arrival, departure: null }
      }
    } else if (arrival) {
      message = `De valgte datoer passer ikke til ${newStay.title}. Vælg nye datoer i kalenderen.`
    }

    const guests = Math.max(booking.guests, newStay.minGuests ?? guestLimits.min)
    update({ stayId: newStay.id, guests, ...dates })
    setHint(message) // efter update, som ellers rydder beskeden
  }

  // Nulstil valgt ophold
  function clearStay() {
    update({
      stayId: null,
      arrival: null,
      departure: null,
    })
  }

  //Husker opholdet man kommer fra og vælger det
  useEffect(() => {
    if (!ready) return
    const id = new URLSearchParams(window.location.search).get('ophold')
    const fromLink = stays.find((s) => s.id === id)
    if (fromLink && fromLink.id !== booking.stayId) selectStay(fromLink)

    if (id) window.history.replaceState(null, '', window.location.pathname)
  }, [ready])

  // Default tekts til brugeren.
  function continueToNext() {
    if (!stay) return setHint('Vælg et ophold i listen for at fortsætte.')
    if (!booking.arrival) return setHint('Vælg en ankomstdato i kalenderen.')
    if (!booking.departure) return setHint('Vælg en hjemrejsedato i kalenderen.')
    saveBooking(booking)
    window.location.href = nextHref
  }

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
              onSelect={() => {
                if (s.id === booking.stayId) {
                  clearStay()
                } else {
                  selectStay(s)
                }
              }}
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
        onPick={(key) => update(pickDate(stay ?? FREE_STAY, booking, key, today, booked))}
        onGuestsChange={(guests) => update({ guests })}
        onContinue={continueToNext}
      />
    </div>
  )
}
