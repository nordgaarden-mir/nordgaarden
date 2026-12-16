// Teksten om ét ophold. Bruges to steder:
// - Forsiden (inde i opholdsvælgeren): med titel og "Læs mere her"
// - Opholdssiden: uden titel og med "Find lejlighed her"
// aria-live gør, at skærmlæsere læser den nye tekst op, når man vælger
// et andet ophold i vælgeren på forsiden.
import TextLink from '@/components/J_Global/Komponenter/Tekst/TextLink.jsx'
import './StayDetail.css'

export default function StayDetail({
  stay,
  showTitle = true,
  linkLabel = 'Læs mere her',
  linkHref = stay.href,
  linkSrText = `om ${stay.title.toLowerCase()}`, // ekstra tekst til skærmlæsere
  tone = 'red', // 'red' på lys baggrund, 'light' på mørk
}) {
  return (
    <div className={`stay-detail stay-detail--${tone}`} aria-live="polite">
      {showTitle && <h3 className="stay-detail__title caps">{stay.title}</h3>}
      <p className="text-lead">{stay.lead}</p>

      {stay.body.map((paragraph) => (
        <p className="text-body" key={paragraph}>
          {paragraph}
        </p>
      ))}

      {stay.priceText && (
        <p className="text-lead">
          {stay.priceText}
          {stay.priceNote && (
            <small className="stay-detail__note">{stay.priceNote}</small>
          )}
        </p>
      )}

      <TextLink href={linkHref} color={tone} srText={linkSrText}>
        {linkLabel}
      </TextLink>
    </div>
  )
}
