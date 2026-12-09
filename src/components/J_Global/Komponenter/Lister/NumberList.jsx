// Nummereret liste (01, 02, 03 …) hvor hvert punkt er en knap.
// Komponenten ved ikke selv hvad der er valgt – det får den at vide via
// props (activeIndex), og den siger til forælderen når der klikkes (onSelect).
export default function NumberList({ label, items, activeIndex, onSelect }) {
  return (
    <div className="number-list">
      {label && <p className="number-list__label">{label}</p>}

      <ol className="number-list__items">
        {items.map((item, index) => {
          const isActive = index === activeIndex
          return (
            <li key={item}>
              <button
                type="button"
                className={`number-list__button${isActive ? ' is-active' : ''}`}
                aria-pressed={isActive}
                onClick={() => onSelect(index)}
              >
                <span className="text-number">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="number-list__text caps">{item}</span>
              </button>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
