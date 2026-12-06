function CategoryFilters({ categories, activeCategory, onChange, imageCount }) {
  return (
    <div className="mb-7 flex flex-col gap-5 border-b border-[#dfdfd5] pb-5 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter photos by category">
        {categories.map((category) => (
          <button
            className={`rounded-full border px-4 py-2.5 text-xs font-medium transition-all duration-300 hover:-translate-y-0.5 sm:px-5 sm:text-sm ${
              activeCategory === category
                ? 'border-[#252a21] bg-[#252a21] text-[#e2f0bc] shadow-md shadow-[#252a21]/10'
                : 'border-[#dedfd5] bg-transparent text-[#666a60] hover:border-[#9fa78b] hover:bg-white hover:text-[#252a21]'
            }`}
            key={category}
            type="button"
            aria-pressed={activeCategory === category}
            onClick={() => onChange(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <p className="text-xs tracking-wide text-[#777a71]" aria-live="polite">
        <span className="mr-1 font-semibold tabular-nums text-[#252a21]">{String(imageCount).padStart(2, '0')}</span>
        photographs
      </p>
    </div>
  )
}

export default CategoryFilters
