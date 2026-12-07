// Nummereret accordion (01, 02 …) – klik på en række for at folde den ud.
// Bygget med <details>/<summary>: browseren klarer selv åbn/luk,
// tastatur og skærmlæsere, så vi behøver ingen useState.
// Kan også bruges til FAQ-siden.
import './Accordion.css'

export default function Accordion({ items }) {
  return (
    <div className="accordion">
      {items.map((item, index) => (
        <details className="accordion__item" key={item.title}>
          <summary className="accordion__summary">
            <span className="text-number accordion__number">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="accordion__title">{item.title}</span>
            <svg className="accordion__icon" width="14" height="8" viewBox="0 0 14 8" aria-hidden="true">
              <path d="M1 1l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </summary>

          <div className="accordion__content">
            <p className="text-body">{item.text}</p>
            {item.link && (
              <a className="text-link accordion__link" href={item.link.href}>
                {item.link.label}
              </a>
            )}
          </div>
        </details>
      ))}
    </div>
  )
}
