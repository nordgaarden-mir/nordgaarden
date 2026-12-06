// Teksten om ét ophold. aria-live gør, at skærmlæsere læser den nye
// tekst op, når man vælger et andet ophold.
export default function StayDetail({ stay }) {
  return (
    <div className="stay-detail" aria-live="polite">
      <h3 className="stay-detail__title caps">{stay.title}</h3>
      <p className="text-lead">{stay.lead}</p>

      {stay.body.map((paragraph) => (
        <p className="text-body" key={paragraph}>
          {paragraph}
        </p>
      ))}

      {stay.price && (
        <p className="text-lead">
          {stay.price}
          {stay.priceNote && (
            <small className="stay-detail__note">{stay.priceNote}</small>
          )}
        </p>
      )}

      <a className="text-link stay-detail__link" href={stay.href}>
        Læs mere her
        <span className="visually-hidden"> om {stay.title.toLowerCase()}</span>
      </a>
    </div>
  )
}
