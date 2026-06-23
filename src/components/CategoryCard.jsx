import { Check } from 'lucide-react'

function CategoryCard({ category, selected, onToggle }) {
  return (
    <button
      type="button"
      className={`category-card ${selected ? 'category-card--selected' : ''}`}
      onClick={() => onToggle(category.name)}
      style={{ '--category-tone': category.tone }}
      aria-pressed={selected}
    >
      <img src={category.image} alt="" loading="lazy" />
      <span className="category-card__shade" />
      <span className="category-card__content">
        <span>{category.name}</span>
        {selected && (
          <span className="category-card__check" aria-hidden="true">
            <Check size={18} />
          </span>
        )}
      </span>
    </button>
  )
}

export default CategoryCard
