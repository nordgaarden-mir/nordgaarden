// Trin 2: vælg lejlighed. Kalender og opsummering er de samme som i trin 1,
// så man stadig kan rette datoer og antal gæster her.
//
// En lejlighed kan ikke vælges, hvis den er optaget i de valgte nætter, eller
// hvis der ikke er plads til alle gæsterne (apartmentProblem i lib/booking.js).
import { useMemo, useState } from 'react'
import ApartmentOption from './ApartmentOption.jsx'
import BookingSidebar from '@/components/K_Booking/Komponenter/BookingSidebar.jsx'
import ContinueButton, { useNextLink } from '@/components/K_Booking/Komponenter/ContinueButton.jsx'
import useBooking from '@/components/K_Booking/Komponenter/useBooking.js'
import useAvailability from '@/components/K_Booking/Komponenter/useAvailability.js'
import { apartmentProblem, bookingLines, pickDate, saveBooking } from '@/lib/booking.js'
import '@/components/K_Booking/Komponenter/BookingPanel.css'
import './ApartmentStep.css'

export default function ApartmentStep({
  stays,
  apartments,

  specialDates,
  guestLimits,
  prevHref,
  nextHref,
}) {
  const { booking, setBooking, today, ready } = useBooking()
  const [hint, setHint] = useState('')

  // Optagne datoer hentes fra Supabase (se useAvailability.js).
  // Skal stå FØR useMemo nedenfor, som bruger bookedDates.
  const { bookedDates, apartmentBookings } = useAvailability(apartments.length)

  const booked = useMemo(() => new Set(bookedDates), [bookedDates])
  const special = useMemo(() => new Map(specialDates.map((d) => [d.date, d.label])), [specialDates])

  const stay = stays.find((s) => s.id === booking.stayId) ?? null
  const apartment = apartments.find((a) => a.slug === booking.apartment) ?? null

  // Ændrer man datoer eller gæster, så den valgte lejlighed ikke længere passer,
  // bliver den fravalgt – og man får at vide hvorfor
  function update(changes) {
    const next = { ...booking, ...changes }
    const current = apartments.find((a) => a.slug === next.apartment)
    const problem = current && apartmentProblem(current, next, apartmentBookings)

    if (problem) {
      setBooking({ ...next, apartment: null })
      setHint(`${current.title} er fravalgt: ${problem.toLowerCase()}.`)
    } else {
      setBooking(next)
      setHint('')
    }
  }

  // Nulstil valgt lejlighed
  function clearApartment() {
    update({
      apartment: null,
    })
  }

  function continueToNext() {
    if (!booking.departure) return setHint('Vælg datoer i kalenderen.')
    if (!apartment) return setHint('Vælg en lejlighed i listen for at fortsætte.')
    saveBooking(booking)
    window.location.href = nextHref
  }

  useNextLink(continueToNext)

  if (ready && (!stay || !booking.arrival || !booking.departure)) {
    return (
      <div className="booking-missing">
        <p className="text-body">Du skal først vælge et ophold og datoer.</p>
        <a href={prevHref}>Gå til 1. Ophold</a>
      </div>
    )
  }

  const roomyApartments = apartments.filter((a) => a.capacity >= booking.guests)
  return (
    <div className="booking-panel">
      <section className="booking-step booking-step--sand" aria-labelledby="step-title">
        <h2 id="step-title" className="booking-step__title caps">
          Vælg lejlighed
        </h2>

        <div className="booking-step__list">
          {roomyApartments.map((a, index) => (
            <ApartmentOption
              key={a.slug}
              apartment={a}
              number={index + 1}
              selected={a.slug === booking.apartment}
              problem={apartmentProblem(a, booking, apartmentBookings)}
              onSelect={() => {
                if (a.slug === booking.apartment) {
                  clearApartment()
                } else {
                  update({ apartment: a.slug })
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
        lines={bookingLines(stay, booking, apartment)}
        hint={hint}
        onPick={(key) => update(pickDate(stay, booking, key, today, booked))}
        onGuestsChange={(guests) => update({ guests })}
        onContinue={continueToNext}
      />
    </div>
  )
}
