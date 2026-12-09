// Filtre + lejlighedskort + accordion med opholdstyper.
// React, fordi listen skal ændre sig, når man klikker på et filter.
//
// activeFilters er en liste med id'er på de valgte filtre, f.eks. ['familie', 'sydvendt'].
// En lejlighed vises kun, hvis den har ALLE de valgte filtre i sine tags.
import { useId, useState } from 'react'
import Chip from '@/components/J_Global/Komponenter/Knapper/Chip.jsx'
import ImageCard from '@/components/J_Global/Komponenter/Kort/ImageCard.jsx'
import Accordion from '@/components/J_Global/Komponenter/Lister/Accordion.jsx'
import './ApartmentListSection.css'

export default function ApartmentListSection({ apartments, filters, stayTypes }) {
  const [activeFilters, setActiveFilters] = useState([])
  const labelId = useId()

  // Klik på et filter: fjern det, hvis det er valgt – ellers tilføj det
  function toggleFilter(id) {
    setActiveFilters((current) =>
      current.includes(id) ? current.filter((f) => f !== id) : [...current, id]
    )
  }

  const visibleApartments = apartments.filter((apartment) =>
    activeFilters.every((filter) => apartment.tags.includes(filter))
  )

  return (
    <section className="apartments section">
      <div className="container apartments__inner">
        {/* Usynlig overskrift, så kortenes h3 ligger under en h2 */}
        <h2 className="visually-hidden">Lejligheder</h2>

        <div className="apartments__filter">
          <p className="apartments__filter-label caps" id={labelId}>
            Filter
          </p>
          <div className="apartments__chips" role="group" aria-labelledby={labelId}>
            {filters.map((filter) => (
              <Chip
                key={filter.id}
                pressed={activeFilters.includes(filter.id)}
                onClick={() => toggleFilter(filter.id)}
              >
                {filter.label}
              </Chip>
            ))}
          </div>
        </div>

        {/* Læses op af skærmlæsere, når antallet ændrer sig */}
        <p className="visually-hidden" aria-live="polite">
          {visibleApartments.length} lejligheder vises
        </p>

        {visibleApartments.length > 0 ? (
          <div className="apartments__grid">
            {visibleApartments.map((apartment) => (
              <ImageCard
                key={apartment.slug}
                href={`/lejligheder/${apartment.slug}`}
                title={apartment.title}
                image={apartment.image}
                imageAlt={apartment.imageAlt}
                capacity={apartment.capacity}
                facts={apartment.facts}
              />
            ))}
          </div>
        ) : (
          <div className="apartments__empty">
            <p className="text-body">Ingen lejligheder passer til alle de valgte filtre.</p>
            <button
              type="button"
              className="chip chip--filter"
              onClick={() => setActiveFilters([])}
            >
              Nulstil filtre
            </button>
          </div>
        )}

        <Accordion items={stayTypes} />
      </div>
    </section>
  )
}
