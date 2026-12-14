// Henter optagne datoer fra Supabase, når bookingsiden åbner, og laver dem
// om til det format, bookingen bruger:
//   apartmentBookings – nætter pr. lejlighed: { 'lejlighed-2': ['2027-01-08', …] }
//   bookedDates       – nætter, hvor ALLE lejligheder er optaget (røde i kalenderen)
//
// apartmentCount: hvor mange lejligheder der er i alt.
import { useEffect, useState } from 'react'
import { addDays } from '@/lib/booking.js'
import { fetchBookedPeriods } from '@/lib/bookingApi.js'

export default function useAvailability(apartmentCount) {
  const [apartmentBookings, setApartmentBookings] = useState({})
  const [bookedDates, setBookedDates] = useState([])
  const [error, setError] = useState(false)

  useEffect(() => {
    fetchBookedPeriods()
      .then((periods) => {
        // 1) Periode → enkelte nætter pr. lejlighed.
        //    Afrejsedagen tæller ikke med – den nat sover man ikke der.
        const perApartment = {}
        for (const { apartment_slug, arrival, departure } of periods) {
          perApartment[apartment_slug] ??= []
          for (let night = arrival; night < departure; night = addDays(night, 1)) {
            perApartment[apartment_slug].push(night)
          }
        }

        // 2) Tæl, hvor mange lejligheder der er optaget hver nat
        const count = {}
        for (const nights of Object.values(perApartment)) {
          for (const night of new Set(nights)) {
            count[night] = (count[night] ?? 0) + 1
          }
        }

        // 3) Er alle lejligheder optaget, er natten "Ikke tilgængelig"
        setApartmentBookings(perApartment)
        setBookedDates(Object.keys(count).filter((night) => count[night] >= apartmentCount))
      })
      .catch(() => setError(true))
  }, [apartmentCount])

  return { apartmentBookings, bookedDates, error }
}
