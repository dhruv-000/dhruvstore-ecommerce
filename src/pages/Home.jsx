import { motion } from 'framer-motion'
import { useCallback, useEffect, useMemo, useState } from 'react'
import FilterSidebar from '../components/FilterSidebar.jsx'
import Pagination from '../components/Pagination.jsx'
import ProductCard from '../components/ProductCard.jsx'
import ProductModal from '../components/ProductModal.jsx'
import SkeletonCard from '../components/SkeletonCard.jsx'
import { fetchProducts, PRODUCT_CATEGORIES } from '../data/products.js'

const MotionHeader = motion.header
const PAGE_SIZE = 8

const SORT_OPTIONS = [
  { label: 'Newest', value: 'newest' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Rating', value: 'rating' },
]

const inSelectedPriceRange = (price, selectedRange) => {
  if (selectedRange === 'all') {
    return true
  }

  if (selectedRange === '0-1000') {
    return price <= 1000
  }

  if (selectedRange === '1000-5000') {
    return price > 1000 && price <= 5000
  }

  return price > 5000
}

export default function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedPriceRange, setSelectedPriceRange] = useState('all')
  const [ratingOnly, setRatingOnly] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('newest')
  const [currentPage, setCurrentPage] = useState(1)
  const [quickViewProduct, setQuickViewProduct] = useState(null)

  const loadProducts = useCallback(async (force = false) => {
    setLoading(true)
    setErrorMessage('')

    try {
      const catalog = await fetchProducts({ force })
      setProducts(catalog)
    } catch {
      setErrorMessage('Could not load products. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadProducts()
  }, [loadProducts])

  const filteredProducts = useMemo(() => {
    const normalizedSearchTerm = searchTerm.trim().toLowerCase()

    return products.filter((product) => {
      const categoryMatch = selectedCategory === 'All' || product.category === selectedCategory
      const priceMatch = inSelectedPriceRange(product.price, selectedPriceRange)
      const ratingMatch = !ratingOnly || product.rating >= 4
      const searchMatch =
        !normalizedSearchTerm ||
        product.title.toLowerCase().includes(normalizedSearchTerm) ||
        product.category.toLowerCase().includes(normalizedSearchTerm)

      return categoryMatch && priceMatch && ratingMatch && searchMatch
    })
  }, [products, selectedCategory, selectedPriceRange, ratingOnly, searchTerm])

  const sortedProducts = useMemo(() => {
    const sortableProducts = [...filteredProducts]

    switch (sortBy) {
      case 'price-asc':
        sortableProducts.sort((leftProduct, rightProduct) => leftProduct.price - rightProduct.price)
        break
      case 'price-desc':
        sortableProducts.sort((leftProduct, rightProduct) => rightProduct.price - leftProduct.price)
        break
      case 'rating':
        sortableProducts.sort((leftProduct, rightProduct) => rightProduct.rating - leftProduct.rating)
        break
      default:
        sortableProducts.sort(
          (leftProduct, rightProduct) =>
            new Date(rightProduct.createdAt) - new Date(leftProduct.createdAt),
        )
        break
    }

    return sortableProducts
  }, [filteredProducts, sortBy])

  useEffect(() => {
    setCurrentPage(1)
  }, [selectedCategory, selectedPriceRange, ratingOnly, searchTerm, sortBy])

  const totalPages = Math.max(1, Math.ceil(sortedProducts.length / PAGE_SIZE))

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages)
    }
  }, [currentPage, totalPages])

  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * PAGE_SIZE
    return sortedProducts.slice(startIndex, startIndex + PAGE_SIZE)
  }, [sortedProducts, currentPage])

  const clearFilters = () => {
    setSelectedCategory('All')
    setSelectedPriceRange('all')
    setRatingOnly(false)
    setSearchTerm('')
    setSortBy('newest')
  }

  return (
    <section className="space-y-6">
      <MotionHeader
        className="glass-panel rounded-3xl p-6 shadow-soft"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28 }}
      >
        <p className="font-display text-sm uppercase tracking-[0.14em] text-[var(--muted)]">
          Dhruv Gosavi Collection
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Welcome to Dhruv Gosavi&apos;s premium storefront
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[var(--muted)] sm:text-base">
          A personal e-commerce UI by Dhruv Gosavi with modern filters, smooth motion, local cart
          persistence and curated products.
        </p>
      </MotionHeader>

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <FilterSidebar
          categories={PRODUCT_CATEGORIES}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          selectedPriceRange={selectedPriceRange}
          onPriceRangeChange={setSelectedPriceRange}
          ratingOnly={ratingOnly}
          onRatingOnlyChange={setRatingOnly}
          onClear={clearFilters}
        />

        <div className="space-y-5">
          <div className="glass-panel rounded-3xl p-4 shadow-soft sm:p-5">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <label className="w-full md:max-w-md">
                <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
                  Search
                </span>
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search products..."
                  className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--text)] outline-none ring-cyan-400 transition focus:ring-2"
                />
              </label>

              <label className="w-full md:w-56">
                <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
                  Sort by
                </span>
                <select
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value)}
                  className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--text)] outline-none ring-cyan-400 transition focus:ring-2"
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <p className="mt-3 text-sm text-[var(--muted)]">
              {sortedProducts.length} product{sortedProducts.length === 1 ? '' : 's'} found
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: PAGE_SIZE }).map((_, index) => (
                <SkeletonCard key={`skeleton-${index + 1}`} />
              ))}
            </div>
          ) : null}

          {!loading && errorMessage ? (
            <div className="surface-panel rounded-3xl p-8 text-center shadow-soft">
              <p className="text-lg font-semibold text-[var(--text)]">{errorMessage}</p>
              <button
                type="button"
                onClick={() => loadProducts(true)}
                className="mt-4 rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[var(--accent-strong)]"
              >
                Retry
              </button>
            </div>
          ) : null}

          {!loading && !errorMessage && paginatedProducts.length === 0 ? (
            <div className="surface-panel rounded-3xl p-8 text-center shadow-soft">
              <p className="text-lg font-semibold">No products matched your filters.</p>
              <p className="mt-1 text-sm text-[var(--muted)]">Adjust category, price, rating or search query.</p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-4 rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[var(--accent-strong)]"
              >
                Reset filters
              </button>
            </div>
          ) : null}

          {!loading && !errorMessage && paginatedProducts.length > 0 ? (
            <>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
                {paginatedProducts.map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    index={index}
                    onQuickView={setQuickViewProduct}
                  />
                ))}
              </div>

              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </>
          ) : null}
        </div>
      </div>

      <ProductModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </section>
  )
}
