import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { FiHeart, FiShoppingCart, FiStar } from 'react-icons/fi'
import { Link, useParams } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { fetchProducts } from '../data/products.js'

const MotionImage = motion.img

const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)

export default function ProductDetails() {
  const { id } = useParams()
  const { addToCart, toggleWishlist, isWishlisted } = useCart()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    const loadProduct = async () => {
      setLoading(true)

      try {
        const catalog = await fetchProducts()
        const selectedProduct = catalog.find((catalogItem) => catalogItem.id === decodeURIComponent(id))

        if (active) {
          setProduct(selectedProduct || null)
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    loadProduct()
    return () => {
      active = false
    }
  }, [id])

  if (loading) {
    return (
      <div className="surface-panel animate-pulse rounded-3xl p-6 shadow-soft">
        <div className="h-8 w-40 rounded bg-[var(--surface-soft)]" />
        <div className="mt-5 grid gap-6 lg:grid-cols-2">
          <div className="h-96 rounded-3xl bg-[var(--surface-soft)]" />
          <div className="space-y-4">
            <div className="h-6 w-3/4 rounded bg-[var(--surface-soft)]" />
            <div className="h-4 w-full rounded bg-[var(--surface-soft)]" />
            <div className="h-4 w-4/5 rounded bg-[var(--surface-soft)]" />
            <div className="h-12 w-44 rounded-xl bg-[var(--surface-soft)]" />
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="surface-panel rounded-3xl p-8 text-center shadow-soft">
        <h1 className="text-2xl font-extrabold">Product not found</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">
          This product may have been removed or is unavailable right now.
        </p>
        <Link
          to="/"
          className="mt-4 inline-flex rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[var(--accent-strong)]"
        >
          Back to shop
        </Link>
      </div>
    )
  }

  const wishlisted = isWishlisted(product.id)

  return (
    <section className="space-y-5">
      <Link
        to="/"
        className="inline-flex rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--muted)] transition hover:text-[var(--text)]"
      >
        Back to products
      </Link>

      <article className="surface-panel rounded-3xl p-5 shadow-soft sm:p-6">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl bg-[var(--surface-soft)] p-6">
            <MotionImage
              src={product.image}
              alt={product.title}
              className="h-96 w-full object-contain"
              whileHover={{ scale: 1.2 }}
              transition={{ duration: 0.35 }}
            />
          </div>

          <div className="flex flex-col gap-4">
            <span className="w-fit rounded-full bg-[var(--surface-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
              {product.category}
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight">{product.title}</h1>

            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-sm font-semibold text-amber-500">
              <FiStar className="fill-current" />
              {product.rating} / 5
            </div>

            <p className="leading-7 text-[var(--muted)]">{product.description}</p>
            <p className="text-3xl font-extrabold">{formatCurrency(product.price)}</p>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => addToCart(product)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-3 text-sm font-bold text-white transition hover:bg-[var(--accent-strong)]"
              >
                <FiShoppingCart />
                Add to cart
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                className={[
                  'inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-bold transition',
                  wishlisted
                    ? 'border-transparent bg-rose-500 text-white'
                    : 'border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--text)]',
                ].join(' ')}
              >
                <FiHeart className={wishlisted ? 'fill-current' : ''} />
                {wishlisted ? 'Saved to wishlist' : 'Add to wishlist'}
              </button>
            </div>
          </div>
        </div>
      </article>
    </section>
  )
}
