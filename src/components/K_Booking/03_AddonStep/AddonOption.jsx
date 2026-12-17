// Ét tilkøb: billede, titel, tekst, pris og en knap.
// Når det er tilføjet, bliver knappen til "− 1 +", så man kan vælge antal.
import { formatPrice } from '@/lib/booking.js'

export default function AddonOption({ addon, number, qty, included, onChange }) {
  const titleId = `addon-${addon.id}`

  return (
    <article className={`addon${qty > 0 ? ' addon--added' : ''}`} aria-labelledby={titleId}>
      {number && (
        <p className="addon__number" aria-hidden="true">
          {String(number).padStart(2, '0')}
        </p>
      )}
      {addon.image && (
        <img className="addon__image" src={addon.image} alt={addon.imageAlt} loading="lazy" />
      )}

      <h4 id={titleId} className="addon__title">
        {addon.title}
      </h4>
      <p className="addon__text">{addon.text}</p>
      {addon.note && <p className="addon__note">{addon.note}</p>}
      <p className="addon__price">
        {formatPrice(addon.price)}
        {addon.perPerson && ' pr. person'}
        {/* perDay: prisen ganges med antal nætter i kvitteringen (se bookingLines) */}
        {addon.perDay && ' pr. dag'}
      </p>

      {included ? (
        <p className="addon__included">Inkluderet i dit ophold</p>
      ) : qty === 0 ? (
        <button type="button" className="addon__add" onClick={() => onChange(1)}>
          Tilføj til ophold<span className="visually-hidden">: {addon.title}</span>
        </button>
      ) : (
        <div className="addon__stepper" role="group" aria-label={`Antal ${addon.title}`}>
          <button
            type="button"
            onClick={() => onChange(qty - 1)}
            aria-label={qty === 1 ? 'Fjern' : 'Færre'}
          >
            −
          </button>
          <span aria-live="polite">{qty}</span>
          <button
            type="button"
            onClick={() => onChange(qty + 1)}
            disabled={qty >= addon.max}
            aria-label="Flere"
          >
            +
          </button>
        </div>
      )}
    </article>
  )
}
