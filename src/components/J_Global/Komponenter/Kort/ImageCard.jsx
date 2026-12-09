// Billedkort til en lejlighed: titel og antal personer i midten.
// Når man holder musen over (eller tabber ind på) kortet, kommer
// "Se lejlighed" og fakta-rækken frem.
// Linket strækkes ud over hele kortet med ::after (se CSS), så man kan
// klikke overalt – men der er stadig kun ét link for skærmlæsere.
import './ImageCard.css'

export default function ImageCard({
  title,
  href,
  image,
  imageAlt = '',
  capacity,
  facts = [],
  variant = 'apartment',
}) {
  return (
    <article className={`image-card image-card--${variant}`}>
      <img className="image-card__image" src={image} alt={imageAlt} loading="lazy" />

      <div className="image-card__center">
        <h3 className="image-card__title">{title}</h3>
        {capacity && <p className="text-body">Maks {capacity} pers.</p>}
        <a className="image-card__link text-body" href={href}>
          Se lejlighed<span className="visually-hidden"> {title}</span>
        </a>
      </div>

      {facts.length > 0 && (
        <ul className="image-card__facts text-body">
          {facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      )}
    </article>
  )
}
