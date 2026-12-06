// Opholdsvælger: billede + detaljer + nummereret liste.
// useState husker hvilket ophold der er valgt. Når man klikker i listen,
// ændres activeIndex, og React tegner billede og tekst forfra.
import { useState } from 'react'
import StayDetail from '@/components/J_Global/Komponenter/Kort/StayDetail.jsx'
import NumberList from '@/components/J_Global/Komponenter/Lister/NumberList.jsx'
import './StaySection.css'

export default function StaySection({
  stays,
  initialIndex = 0,
  listLabel = 'Vælg et ophold at læse om',
}) {
  const [activeIndex, setActiveIndex] = useState(initialIndex)
  const active = stays[activeIndex]

  return (
    <div className="stay-picker">
      <img
        className="stay-picker__image"
        src={active.image}
        alt={active.imageAlt}
      />

      <StayDetail stay={active} />

      <NumberList
        label={listLabel}
        items={stays.map((stay) => stay.title)}
        activeIndex={activeIndex}
        onSelect={setActiveIndex}
      />
    </div>
  )
}
