// Galleri: ét stort billede + en liste med miniaturer, der kan scrolles.
// Klik på en miniature, brug pilene på det store billede eller
// piletasterne på tastaturet for at skifte billede.
//
// Virker med lige så mange billeder, man vil: miniature-listen kan scrolles
// (lodret på desktop, vandret på mobil), og den aktive miniature scrolles
// automatisk ind i synsfeltet.
import { useEffect, useRef, useState } from 'react'
import './ImageGallery.css'

export default function ImageGallery({ images, title }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const listRef = useRef(null)
  const isFirstRender = useRef(true)
  const active = images[activeIndex]
  const count = images.length

  // % count gør, at man kommer tilbage til første billede efter det sidste
  function show(index) {
    setActiveIndex((index + count) % count)
  }

  // Scroll den aktive miniature til midten af listen, når den skifter.
  // (Ikke ved første visning – så ville siden "hoppe".)
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    const list = listRef.current
    const thumb = list?.children[activeIndex]
    if (!list || !thumb) return
    list.scrollTo({
      top: thumb.offsetTop - list.clientHeight / 2 + thumb.clientHeight / 2,
      left: thumb.offsetLeft - list.clientWidth / 2 + thumb.clientWidth / 2,
      behavior: 'smooth',
    })
  }, [activeIndex])

  function handleKeyDown(event) {
    if (event.key === 'ArrowRight') show(activeIndex + 1)
    if (event.key === 'ArrowLeft') show(activeIndex - 1)
  }

  return (
    <div
      className="gallery-viewer"
      role="region"
      aria-label={`Billeder af ${title}`}
      onKeyDown={handleKeyDown}
    >
      <div className="gallery-viewer__main">
        {/* key gør, at React laver et nyt <img>, så fade-animationen kører igen */}
        <img key={active.src} className="gallery-viewer__image" src={active.src} alt={active.alt} />

        {count > 1 && (
          <>
            <button
              type="button"
              className="gallery-viewer__arrow gallery-viewer__arrow--prev"
              onClick={() => show(activeIndex - 1)}
              aria-label="Forrige billede"
            >
              ‹
            </button>
            <button
              type="button"
              className="gallery-viewer__arrow gallery-viewer__arrow--next"
              onClick={() => show(activeIndex + 1)}
              aria-label="Næste billede"
            >
              ›
            </button>
            <p className="gallery-viewer__counter" aria-live="polite">
              {activeIndex + 1} / {count}
            </p>
          </>
        )}
      </div>

      {count > 1 && (
        <ul className="gallery-viewer__thumbs" ref={listRef}>
          {images.map((image, index) => (
            <li key={image.src}>
              <button
                type="button"
                className="gallery-viewer__thumb"
                onClick={() => show(index)}
                aria-label={`Vis billede ${index + 1} af ${count}`}
                aria-current={index === activeIndex}
              >
                <img src={image.src} alt="" loading="lazy" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
