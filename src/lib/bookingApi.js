// Det ENESTE sted, hvor en booking forlader browseren.
// Den kalder databasefunktionen create_booking i Supabase, som selv tjekker,
// at lejligheden stadig er ledig (reglen no_overlap).
//
// Begrænsning: prisen (total) regnes i browseren og gemmes, som den er.
// I et rigtigt produkt skulle databasen regne prisen igen.
import { supabase } from '@/lib/supabase.js'

export async function createBooking({ booking, customer, lines, total }) {
  if (!booking.apartment || !booking.arrival || !booking.departure) {
    throw new Error('Bookingen mangler lejlighed eller datoer.')
  }

  const { data, error } = await supabase.rpc('create_booking', {
    p_apartment_slug: booking.apartment,
    p_stay_id: booking.stayId,
    p_arrival: booking.arrival,
    p_departure: booking.departure,
    p_guests: booking.guests,
    p_customer: customer,
    p_lines: lines,
    p_total: total,
  })

  if (error) {
    // 23P01 = reglen no_overlap: nogen nåede at booke de samme datoer
    if (error.code === '23P01') {
      throw new Error(
        'Beklager, lejligheden er netop blevet booket i de valgte datoer. Vælg andre datoer.',
      )
    }
    console.error(error)
    throw new Error('Bookingen kunne ikke gemmes. Prøv igen om lidt.')
  }

  // Samme form som attrappen gav, så resten af koden ikke skal ændres
  return {
    id: data, // bookingnummeret fra databasen, fx NG-4F2A1C
    createdAt: new Date().toISOString(),
    booking,
    customer,
    lines,
    total,
  }
}

export async function fetchBookedPeriods() {
  const { data, error } = await supabase.rpc('booked_periods')

  if (error) {
    console.error(error)
    throw new Error('Kunne ikke hente ledige datoer.')
  }

  return data
}
