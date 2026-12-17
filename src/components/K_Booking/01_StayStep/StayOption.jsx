// Ét ophold i listen: nummer, billede, tekst, "Inkluderer" og pris.
// Knappen har aria-pressed, så skærmlæsere hører, om opholdet er valgt.
export default function StayOption({ stay, number, selected, onSelect }) {
  const titleId = `stay-${stay.id}`

  return (
    <article
      className={`stay-option${selected ? ' stay-option--selected' : ''}`}
      aria-labelledby={titleId}
    >
      <p className="stay-option__number" aria-hidden="true">
        {String(number).padStart(2, '0')}
      </p>

      <img className="stay-option__image" src={stay.image} alt={stay.imageAlt} loading="lazy" />

      <div className="stay-option__body">
        <h3 id={titleId} className="stay-option__title caps">
          {stay.title}
        </h3>
        <p className="stay-option__text">{stay.summary}</p>
        <p className="stay-option__label caps">Inkluderer:</p>
        <ul className="stay-option__included">
          {stay.included.map((item) => (
            <li key={item.label}>{item.label}</li>
          ))}
        </ul>

        <p className="stay-option__price">{stay.priceText}</p>
        {stay.priceNote && <p className="stay-option__note">{stay.priceNote}</p>}

        <button type="button" className="booking-choice" aria-pressed={selected} onClick={onSelect}>
          {selected ? 'Valgt ✓' : 'Vælg ophold'}
          <span className="visually-hidden">: {stay.title}</span>
        </button>
      </div>
    </article>
  )
}
