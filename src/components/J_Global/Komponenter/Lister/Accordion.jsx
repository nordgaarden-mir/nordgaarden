// Nummereret accordion (01, 02 …) – klik på en række for at folde den ud.
// Bygget med <details>/<summary>: browseren klarer selv åbn/luk,
// tastatur og skærmlæsere, så vi behøver ingen useState.
//
// variant="default": store titler (lejlighedssiden)
// variant="compact": mindre titler, og det åbne punkt bliver rødt (FAQ-siden)
//
// Uden client:-direktiv bliver den bare til HTML – <details> virker alligevel.
import TextLink from '@/components/J_Global/Komponenter/Tekst/TextLink.jsx'
import './Accordion.css'

export default function Accordion({ items, variant = 'default' }) {
  return (
    <div className={`accordion accordion--${variant}`}>
      {items.map((item, index) => (
        <details className="accordion__item" key={item.title}>
          <summary className="accordion__summary">
            <span className="text-number accordion__number">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="accordion__title">{item.title}</span>
            <svg
              className="accordion__icon"
              width="14"
              height="8"
              viewBox="0 0 14 8"
              aria-hidden="true"
            >
              <path d="M1 1l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </summary>

          <div className="accordion__content">
            {/* STYLING FOR FAQ TEKST opstilling og under*/}
            {item.steps ? (
              // Trappe: ét element pr. linje. --step er linjens nummer og bruges i CSS
              <p className="text-body accordion__steps">
                {item.text
                  .split('\n')
                  .filter((line) => line.trim() !== '')
                  .map((line, lineIndex) => (
                    <span
                      // Nu kan teksten både have en undertitel og have trappe trin
                      className={`accordion__line${line.trim().startsWith('# ') ? ' accordion__heading' : ''}`}
                      style={{ '--step': lineIndex }}
                      key={lineIndex}
                    >
                      {line.trim().replace(/^# /, '')}
                    </span>
                  ))}
              </p>
            ) : (
              <p className="text-body">
                {/* En linje, der starter med "# ", bliver til en lille titel */}
                {item.text
                  .trim()
                  .split('\n')
                  .map((line) => line.trim())
                  .map((line, lineIndex) =>
                    line.startsWith('# ') ? (
                      <strong className="accordion__heading" key={lineIndex}>
                        {line.slice(2)}
                      </strong>
                    ) : (
                      `${line}\n`
                    ),
                  )}
              </p>
            )}

            {/* Link under teksten, f.eks. "Book ophold" (lejlighedssiden) */}
            {item.link && <TextLink href={item.link.href}>{item.link.label}</TextLink>}
          </div>
        </details>
      ))}
    </div>
  )
}
