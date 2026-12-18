// Trin 4: oplysninger, betaling og opsummering → "Tak for din booking".
//
// Formularen er "ukontrolleret": felterne husker selv deres værdi, og vi
// læser dem først, når man trykker "Bekræft" (med FormData). required,
// type="email" osv. gør, at browseren selv tjekker felterne først.
//
// Selve afsendelsen sker i lib/bookingApi.js (createBooking) – det er den
// fil, der skal skiftes ud, når I kobler jeres datahåndtering på.
import { useEffect, useRef, useState } from 'react'
import BookingReceipt from '@/components/K_Booking/Komponenter/BookingReceipt.jsx'
import useBooking from '@/components/K_Booking/Komponenter/useBooking.js'
import { createBooking } from '@/lib/bookingApi.js'
import TextLink from '@/components/J_Global/Komponenter/Tekst/TextLink.jsx'
import {
  bookingLines,
  clearBooking,
  loadReceipt,
  nightsBetween,
  saveReceipt,
  shortDate,
  weekActivities,
} from '@/lib/booking.js'
import '@/components/K_Booking/Komponenter/BookingPanel.css'
import './ConfirmStep.css'

// Ét afrundet felt med label inde i "pillen", som i designet
function Field({ label, name, type = 'text', autoComplete, required = true, ...rest }) {
  return (
    <label className="field">
      <span className="field__label">{label}</span>
      <input
        className="field__input"
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        {...rest}
      />
    </label>
  )
}

function bookingDetails(booking) {
  const nights = nightsBetween(booking.arrival, booking.departure)
  return `${shortDate(booking.arrival)}–${shortDate(booking.departure)} · ${nights} ${nights === 1 ? 'nat' : 'nætter'} · ${booking.guests} ${booking.guests === 1 ? 'person' : 'personer'}`
}

export default function ConfirmStep({ stays, apartments, addons, activityWeeks, illustration }) {
  const { booking, ready } = useBooking()
  const [receipt, setReceipt] = useState(null)
  const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'error'
  const thanksRef = useRef(null)

  useEffect(() => setReceipt(loadReceipt()), [])

  // Når takke-teksten dukker op, flyttes fokus dertil, så skærmlæsere hører den
  useEffect(() => {
    if (status === 'done') thanksRef.current?.focus()
  }, [status])

  const stay = stays.find((s) => s.id === booking.stayId) ?? null
  const apartment = apartments.find((a) => a.slug === booking.apartment) ?? null
  const allAddons = [...addons, ...weekActivities(activityWeeks, booking).list]
  const lines = bookingLines(stay, booking, apartment, allAddons)
  const total = lines.reduce((sum, line) => sum + (line.price ?? 0), 0)
  const complete = stay && booking.arrival && booking.departure && apartment

  async function handleSubmit(event) {
    event.preventDefault()
    const customer = Object.fromEntries(new FormData(event.currentTarget))

    setStatus('sending')
    try {
      const result = await createBooking({ booking, customer, lines, total })
      const newReceipt = { ...result, details: bookingDetails(booking) }
      saveReceipt(newReceipt)
      clearBooking()
      setReceipt(newReceipt)
      setStatus('done')
      window.scrollTo({ top: 0 })
    } catch {
      setStatus('error')
    }
  }

  // ---------- Tak for din booking ----------
  // Vises lige efter betaling – eller hvis man genindlæser siden bagefter
  if (status === 'done' || (ready && receipt && !booking.stayId)) {
    return (
      <div className="confirm confirm--thanks">
        <div className="confirm__thanks-top">
          <h2 className="confirm__heading caps" ref={thanksRef} tabIndex={-1}>
            Tak for din booking
          </h2>
          {/* TODO: Mailen sendes af jeres datahåndtering (se lib/bookingApi.js) */}
          <p className="confirm__subheading">Du har fået tilsendt en mail med al information</p>
        </div>

        <div className="confirm__text">
          <p>
            Nordgården er en familiedrevet gård med seks hyggelige ferielejligheder, landlig charme
            og plads til mange forskellige slags ophold.
          </p>
          <p>
            Her bliver I budt velkommen af Bondekonen på Nordgården. Nogle gæster kommer for at
            opleve livet på gården med dyr og aktiviteter, andre for at nyde roen, naturen og nogle
            hyggelige dage på landet.
          </p>
          <p>
            På Nordgården er stemningen uformel, værtskabet personligt, og der er plads til både
            fælles oplevelser og tid til at være sig selv.
          </p>
        </div>

        <img className="confirm__illustration" src={illustration} alt="" />

        <p className="confirm__subheading">Se hele kvitteringen nedenfor</p>
        <BookingReceipt
          title={`Kvittering · ${receipt.id}`}
          details={receipt.details}
          lines={receipt.lines}
          total={receipt.total}
        />

        <TextLink href="/" color="dark">
          Tilbage til forsiden
        </TextLink>
      </div>
    )
  }

  // ---------- Mangler tidligere trin ----------
  if (ready && !complete) {
    return (
      <div className="booking-missing">
        <p className="text-body">Du skal først vælge ophold, datoer og lejlighed.</p>
        <a href="/booking">Gå til 1. Ophold</a>
      </div>
    )
  }

  // ---------- Formularen ----------
  return (
    <form className="confirm" onSubmit={handleSubmit}>
      <fieldset className="confirm__group">
        <legend className="confirm__legend caps">Oplysninger</legend>
        <div className="confirm__row">
          <Field label="Fornavn" name="firstName" autoComplete="given-name" />
          <Field label="Efternavn" name="lastName" autoComplete="family-name" />
        </div>
        {/* Landekode + telefonnummer på én række */}
        <div className="confirm__row confirm__row--phone">
          <label className="field">
            <span className="field__label">Landekode</span>
            <select
              className="field__input"
              name="phoneCode"
              autoComplete="tel-country-code"
              defaultValue="+45"
            >
              <option value="+45">+45 DK</option>
              <option value="+46">+46 SE</option>
              <option value="+47">+47 NO</option>
              <option value="+49">+49 DE</option>
              <option value="+31">+31 NL</option>
              <option value="+44">+44 UK</option>
            </select>
          </label>
          <Field label="Telefonnummer" name="phone" type="tel" autoComplete="tel-national" />
        </div>
        <Field label="E-mail" name="email" type="email" autoComplete="email" />
      </fieldset>

      <fieldset className="confirm__group">
        <legend className="confirm__legend caps">Adresse</legend>
        <Field label="Land" name="country" autoComplete="country-name" defaultValue="Danmark" />
        <Field label="Adresse" name="address" autoComplete="street-address" />
        <div className="confirm__row">
          <Field label="By" name="city" autoComplete="address-level2" />
          <Field label="Postnummer" name="zip" autoComplete="postal-code" inputMode="numeric" />
        </div>
      </fieldset>

      <fieldset className="confirm__group">
        <legend className="confirm__legend caps">Betaling</legend>
        {/* Radioknapper med samme name: man kan kun vælge én */}
        <label className="choice">
          <input type="radio" name="payment" value="kort" required defaultChecked />
          <span>Kortbetaling</span>
        </label>
        <label className="choice">
          <input type="radio" name="payment" value="mobilepay" />
          <span>MobilePay</span>
        </label>
      </fieldset>

      <label className="confirm__terms">
        <input type="checkbox" name="terms" required />
        <span>Jeg accepterer købsbetingelserne og godkender købet.</span>
      </label>

      <img className="confirm__illustration" src={illustration} alt="" loading="lazy" />

      <BookingReceipt
        title="Opsummering af booking"
        // h2, fordi der ingen overskrift er mellem sidens h1 og kvitteringen
        titleAs="h2"
        details={ready && complete ? bookingDetails(booking) : null}
        lines={lines}
        total={total}
      />

      <button
        type="submit"
        className="confirm__submit"
        disabled={status === 'sending'}
        aria-busy={status === 'sending'}
      >
        {status === 'sending' ? 'Sender booking …' : 'Bekræft oplysninger og betal nu'}
      </button>

      {status === 'error' && (
        <p className="confirm__error" role="alert">
          Bookingen kunne ikke gennemføres. Prøv igen, eller kontakt bondekonen.
        </p>
      )}
    </form>
  )
}
