// Opholdsvælger: billede + detaljer + nummereret liste.
// useState husker hvilket ophold der er valgt. Når man klikker i listen,
// ændres activeIndex, og React tegner billede og tekst forfra.
import { useId, useState } from 'react'
import StayDetail from '@/components/J_Global/Komponenter/Kort/StayDetail.jsx'
import NumberList from '@/components/J_Global/Komponenter/Lister/NumberList.jsx'
import './StaySection.css'
import '@/components/J_Global/Komponenter/Knapper/StaySelect.css'

export default function StaySection({
  stays,
  initialIndex = 0,
  listLabel = 'Vælg et ophold at læse om',
}) {
  const [activeIndex, setActiveIndex] = useState(initialIndex)
  const active = stays[activeIndex]

  // useId laver et unikt id, så label og select kan kobles sammen –
  // også hvis komponenten bruges flere gange på samme side
  const selectId = useId()

  return (
    <div className="stay-picker">
      <img className="stay-picker__image" src={active.image} alt={active.imageAlt} loading="lazy" />

      {/* Dropdown (til mobil/tablet). Den bruger SAMME state som listen,
          så de to altid viser det samme valgte ophold. */}
      <div className="stay-select">
        <label className="stay-select__label" htmlFor={selectId}>
          {listLabel}
        </label>

        {/* Ser ud som en række i NumberList: nummer til venstre, titel til højre */}
        <div className="stay-select__field">
          <span className="text-number stay-select__number" aria-hidden="true">
            {String(activeIndex + 1).padStart(2, '0')}
          </span>
          <select
            id={selectId}
            className="stay-select__select caps"
            value={activeIndex}
            // e.target.value er altid tekst ("2"), så vi laver det om til et tal (2)
            onChange={(e) => setActiveIndex(Number(e.target.value))}
          >
            {stays.map((stay, index) => (
              <option key={stay.title} value={index}>
                {stay.title}
              </option>
            ))}
          </select>
        </div>
      </div>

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
