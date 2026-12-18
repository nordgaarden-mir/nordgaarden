// "Fortsæt"-knappen + beskeden om, hvad der mangler.
// Bruges to steder: i den røde boks (BookingSidebar) og – på mobil – nederst
// i listen med ophold/lejligheder/tilkøb, som i mobildesignet.
//
// Farven følger teksten omkring den (currentColor), så den er lys i den røde
// boks og brun på de lyse baggrunde.
import { useEffect, useRef } from 'react'
import '@/components/J_Global/Komponenter/Tekst/TextLink.css'
import './ContinueButton.css'

export default function ContinueButton({ label = 'Fortsæt', hint, onContinue, className = '' }) {
  return (
    <div className={`continue ${className}`}>
      <button type="button" className="continue__button text-link textlink" onClick={onContinue}>
        {label}
      </button>
      {/* Fortæller, hvad der mangler, hvis man trykker for tidligt */}
      <p className="continue__hint" aria-live="polite">
        {hint}
      </p>
    </div>
  )
}

// Pilen "›" ved trinnet øverst (BookingIntro) er et almindeligt link til næste
// trin. Når siden kører, kobler vi den på "Fortsæt", så man ikke kan springe
// et trin over uden at have valgt noget. (Uden JavaScript virker linket stadig.)
export function useNextLink(onContinue) {
  // ref: så lytteren altid kalder den nyeste udgave af onContinue
  const latest = useRef(onContinue)
  latest.current = onContinue

  useEffect(() => {
    const link = document.querySelector('[data-booking-next]')
    if (!link) return
    const handleClick = (event) => {
      event.preventDefault()
      latest.current()
    }
    link.addEventListener('click', handleClick)
    return () => link.removeEventListener('click', handleClick)
  }, [])
}
