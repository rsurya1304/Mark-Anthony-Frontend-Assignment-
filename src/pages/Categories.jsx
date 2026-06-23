import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import CategoryCard from '../components/CategoryCard'
import { categories } from '../data/categories'
import { useStore } from '../store/useStore'

function Categories() {
  const savedCategories = useStore((state) => state.categories)
  const setCategories = useStore((state) => state.setCategories)
  const [selected, setSelected] = useState(savedCategories)
  const navigate = useNavigate()

  const toggleCategory = (name) => {
    setSelected((current) =>
      current.includes(name)
        ? current.filter((item) => item !== name)
        : [...current, name],
    )
  }

  const handleContinue = () => {
    if (selected.length < 3) return
    setCategories(selected)
    navigate('/dashboard')
  }

  return (
    <main className="categories-page">
      <section className="categories-copy">
        <p className="brand">Super app</p>
        <h1>Choose entertainment categories.</h1>
        <p>Select at least three so the dashboard can personalize your movie discovery.</p>

        <div className="selection-summary" aria-live="polite">
          <span>{selected.length}/3 minimum selected</span>
          {selected.length >= 3 && (
            <strong>
              <Check size={16} />
              Ready
            </strong>
          )}
        </div>

        <div className="chip-list">
          {selected.map((category) => (
            <button
              type="button"
              className="chip chip--button"
              onClick={() => toggleCategory(category)}
              key={category}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      <section className="category-grid" aria-label="Entertainment categories">
        {categories.map((category) => (
          <CategoryCard
            category={category}
            selected={selected.includes(category.name)}
            onToggle={toggleCategory}
            key={category.name}
          />
        ))}
      </section>

      <div className="categories-footer">
        {selected.length < 3 && <p>Pick {3 - selected.length} more category.</p>}
        <button
          type="button"
          className="primary-action"
          disabled={selected.length < 3}
          onClick={handleContinue}
        >
          Continue
          <ArrowRight size={18} />
        </button>
      </div>
    </main>
  )
}

export default Categories
