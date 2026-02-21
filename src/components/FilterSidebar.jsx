const PRICE_OPTIONS = [
  { label: 'All prices', value: 'all' },
  { label: '₹0 - ₹1000', value: '0-1000' },
  { label: '₹1000 - ₹5000', value: '1000-5000' },
  { label: '₹5000+', value: '5000+' },
]

export default function FilterSidebar({
  categories,
  selectedCategory,
  onCategoryChange,
  selectedPriceRange,
  onPriceRangeChange,
  ratingOnly,
  onRatingOnlyChange,
  onClear,
}) {
  return (
    <aside className="glass-panel h-fit rounded-3xl p-4 shadow-soft lg:sticky lg:top-28">
      <div className="space-y-6">
        <div>
          <h3 className="font-display text-sm uppercase tracking-[0.12em] text-[var(--muted)]">
            Category
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => onCategoryChange(category)}
                className={[
                  'rounded-full border px-3 py-1.5 text-sm font-semibold transition',
                  selectedCategory === category
                    ? 'border-transparent bg-[var(--accent)] text-white'
                    : 'border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--text)]',
                ].join(' ')}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-display text-sm uppercase tracking-[0.12em] text-[var(--muted)]">
            Price Range
          </h3>
          <div className="mt-3 space-y-2">
            {PRICE_OPTIONS.map((option) => (
              <label
                key={option.value}
                className="flex cursor-pointer items-center gap-3 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2"
              >
                <input
                  type="radio"
                  name="price-range"
                  value={option.value}
                  checked={selectedPriceRange === option.value}
                  onChange={() => onPriceRangeChange(option.value)}
                  className="h-4 w-4 accent-cyan-500"
                />
                <span className="text-sm text-[var(--text)]">{option.label}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-display text-sm uppercase tracking-[0.12em] text-[var(--muted)]">
            Customer Rating
          </h3>
          <label className="mt-3 flex cursor-pointer items-center gap-3 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2">
            <input
              type="checkbox"
              checked={ratingOnly}
              onChange={(event) => onRatingOnlyChange(event.target.checked)}
              className="h-4 w-4 accent-cyan-500"
            />
            <span className="text-sm text-[var(--text)]">4★ &amp; above</span>
          </label>
        </div>

        <button
          type="button"
          onClick={onClear}
          className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--muted)] transition hover:text-[var(--text)]"
        >
          Clear Filters
        </button>
      </div>
    </aside>
  )
}
