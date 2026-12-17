// Én lejlighed i trin 2. Kan den ikke vælges (optaget / for lille),
// står grunden under knappen, og knappen er slået fra.
export default function ApartmentOption({ apartment, number, selected, problem, onSelect }) {
  const titleId = `apartment-${apartment.slug}`

  return (
    <article
      className={`apartment-option${selected ? ' apartment-option--selected' : ''}${problem ? ' apartment-option--unavailable' : ''}`}
      aria-labelledby={titleId}
    >
      <h3 id={titleId} className="apartment-option__title caps">
        <span className="apartment-option__number" aria-hidden="true">
          {String(number).padStart(2, '0')}
        </span>
        {apartment.title}
      </h3>

      <img
        className="apartment-option__image"
        src={apartment.image}
        alt={apartment.imageAlt}
        loading="lazy"
      />

      <div className="apartment-option__body">
        <p className="apartment-option__label caps">Lejligheden:</p>
        <ul className="apartment-option__facts">
          <li>Plads til {apartment.capacity} personer</li>
          {apartment.facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>

        <a className="apartment-option__link" href={`/lejligheder/${apartment.slug}`}>
          Læs mere her info her<span className="visually-hidden"> {apartment.title}</span>
        </a>

        <button
          type="button"
          className="booking-choice"
          aria-pressed={selected}
          disabled={problem !== null}
          onClick={onSelect}
        >
          {selected ? 'Valgt ✓' : 'Vælg lejlighed'}
          <span className="visually-hidden">: {apartment.title}</span>
        </button>
        {problem && <p className="apartment-option__problem">{problem}</p>}
      </div>
    </article>
  )
}
