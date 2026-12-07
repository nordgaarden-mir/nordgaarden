// Det ENESTE sted, hvor en booking forlader browseren.
//
// Lige nu er det en attrap: den venter lidt (som om den talte med en server)
// og giver et bookingnummer tilbage. Intet bliver gemt, og datoerne bliver
// ikke optaget for andre.
//
// TODO: Når I kobler jeres datahåndtering på (fx Supabase), skiftes indholdet
// her ud – resten af bookingen skal ikke ændres. Husk at serveren selv skal:
//   1. tjekke igen, at lejligheden er ledig (to kan trykke "Bekræft" samtidig)
//   2. regne prisen ud igen (prisen fra browseren kan være ændret)
//   3. gemme bookingen som "afventer betaling", indtil betalingen er gennemført
//   4. sende bekræftelsesmailen
//
// Eksempel med Supabase:
//   const { data, error } = await supabase
//     .from('bookings')
//     .insert({ ...booking, ...customer })
//     .select()
//     .single()
//   if (error) throw error
//   return data

export async function createBooking({ booking, customer, lines, total }) {
  await new Promise((resolve) => setTimeout(resolve, 600))

  return {
    id: `NG-${Date.now().toString(36).toUpperCase()}`, // bookingnummer
    createdAt: new Date().toISOString(),
    booking,
    customer,
    lines,
    total,
  }
}
