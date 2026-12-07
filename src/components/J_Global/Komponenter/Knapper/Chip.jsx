// Pille-knap til React (f.eks. filtre på lejlighedssiden).
// aria-pressed fortæller skærmlæsere, om knappen er slået til eller fra,
// og CSS'en bruger den samme attribut til at farve den rød.
import './Chip.css'

export default function Chip({ children, pressed = false, onClick, variant = 'filter' }) {
  return (
    <button
      type="button"
      className={`chip chip--${variant}`}
      aria-pressed={pressed}
      onClick={onClick}
    >
      {children}
    </button>
  )
}
