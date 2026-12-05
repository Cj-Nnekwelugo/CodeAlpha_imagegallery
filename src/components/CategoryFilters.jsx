function CategoryFilters({ categories, activeCategory, onChange, imageCount }) {
  return (
    <div className="filter-row">
      <div className="filter-list" role="group" aria-label="Filter photos by category">
        {categories.map((category) => (
          <button
            className={`filter-button${activeCategory === category ? ' is-active' : ''}`}
            key={category}
            type="button"
            aria-pressed={activeCategory === category}
            onClick={() => onChange(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <p className="image-count" aria-live="polite">
        <span>{String(imageCount).padStart(2, '0')}</span> photographs
      </p>
    </div>
  )
}

export default CategoryFilters
