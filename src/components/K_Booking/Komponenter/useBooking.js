// Fælles "hook" til alle bookingtrin: henter det, man har valgt i de
// tidligere trin, og gemmer igen, hver gang noget ændres.
//
// today er null, indtil siden kører i browseren. Siden bygges på forhånd,
// så "i dag" og sessionStorage findes først der.
import { useEffect, useState } from 'react'
import { emptyBooking, loadBooking, saveBooking, toKey } from '@/lib/booking.js'

export default function useBooking() {
  const [booking, setBooking] = useState(emptyBooking)
  const [today, setToday] = useState(null)

  useEffect(() => {
    setToday(toKey(new Date()))
    setBooking(loadBooking())
  }, [])

  // Gem – men først når vi har læst det gemte, ellers overskriver vi det
  useEffect(() => {
    if (today) saveBooking(booking)
  }, [booking, today])

  return { booking, setBooking, today, ready: today !== null }
}
