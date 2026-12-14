// Trin 3: tilkøb. To slags:
//  1) Faste tilkøb (kurve, sengelinned, elcykel) fra data/booking.js
//  2) Aktiviteter fra aktivitetsplanen i den uge, man har booket – kun dem
//     med en pris (dem med "tilmelding påkrævet")
//
// Valgene gemmes som booking.addons = { id: antal }.
import { useMemo, useState } from 'react'
import AddonOption from './AddonOption.jsx'
import BookingSidebar from '@/components/K_Booking/Komponenter/BookingSidebar.jsx'
import ContinueButton, { useNextLink } from '@/components/K_Booking/Komponenter/ContinueButton.jsx'
import useBooking from '@/components/K_Booking/Komponenter/useBooking.js'
import useAvailability from '../Komponenter/useAvailability.js'
import {
  apartmentProblem,
  bookingLines,
  pickDate,
  saveBooking,
  weekActivities,
} from '@/lib/booking.js'
import '@/components/K_Booking/Komponenter/BookingPanel.css'
import './AddonStep.css'

export default function AddonStep({
  stays,
  apartments,

  addons,
  activityWeeks,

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

  const activitiesFor = (b) => weekActivities(activityWeeks, b)

  const activities = activitiesFor(booking)
  const allAddons = [...addons, ...activities.list]
  const isIncluded = (addon) =>
    Boolean(
      stay && addon.includedName && stay.included.some((item) => item.label === addon.includedName),
    )

  // Hver ændring rydder op: tilkøb, der ikke findes længere (fx aktiviteter fra
  // en anden uge), fjernes, og antal holdes under max
  function update(changes) {
    const next = { ...booking, ...changes }
    const available = [...addons, ...activitiesFor(next).list]
    const cleaned = {}
    for (const [id, qty] of Object.entries(next.addons ?? {})) {
      const addon = available.find((a) => a.id === id)
      if (addon && qty > 0) cleaned[id] = Math.min(qty, addon.max)
    }

    const problem = apartment && apartmentProblem(apartment, next, apartmentBookings)
    if (problem) {
      setBooking({ ...next, addons: cleaned, apartment: null })
      setHint(
        `${apartment.title} er fravalgt: ${problem.toLowerCase()}. Gå tilbage og vælg en ny lejlighed.`,
      )
    } else {
      setBooking({ ...next, addons: cleaned })
      setHint('')
    }
  }

  function setQty(id, qty) {
    update({ addons: { ...booking.addons, [id]: qty } })
  }

  function continueToNext() {
    if (!booking.departure) return setHint('Vælg datoer i kalenderen.')
    if (!apartment) return setHint('Gå tilbage til 2. Lejlighed og vælg en lejlighed.')
    saveBooking(booking)
    window.location.href = nextHref
  }

  // Pilen "›" øverst gør det samme som Fortsæt
  useNextLink(continueToNext)

  if (ready && (!stay || !booking.departure || !booking.apartment)) {
    return (
      <div className="booking-missing">
        <p className="text-body">Du skal først vælge ophold, datoer og lejlighed.</p>
        <a href={stay && booking.departure ? prevHref : '/booking'}>
          {stay && booking.departure ? 'Gå til 2. Lejlighed' : 'Gå til 1. Ophold'}
        </a>
      </div>
    )
  }

  const renderOption = (addon, number) => (
    <AddonOption
      key={addon.id}
      addon={addon}
      number={number}
      qty={booking.addons?.[addon.id] ?? 0}
      included={isIncluded(addon)}
      onChange={(qty) => setQty(addon.id, qty)}
    />
  )

  return (
    <div className="booking-panel">
      <section className="booking-step booking-step--green" aria-labelledby="step-title">
        <h2 id="step-title" className="booking-step__title caps">
          Vælg tilkøb
        </h2>

        <h3 className="visually-hidden">Kurve og udstyr</h3>
        <div className="addon-grid">
          {addons.map((addon, index) => renderOption(addon, index + 1))}
        </div>

        {activities.list.length > 0 && (
          <>
            <h3 className="booking-step__title caps addon-group-title">
              Aktiviteter i jeres weekend (uge {activities.week})
            </h3>
            <div className="addon-grid">{activities.list.map((a) => renderOption(a, null))}</div>
          </>
        )}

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
        lines={bookingLines(stay, booking, apartment, allAddons)}
        hint={hint}
        continueLabel="Gå til betaling"
        onPick={(key) => update(pickDate(stay, booking, key, today, booked))}
        onGuestsChange={(guests) => update({ guests })}
        onContinue={continueToNext}
      />
    </div>
  )
}
