import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'
import { FiHeart, FiShoppingCart, FiX } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

const MotionButton = motion.button
const MotionSection = motion.section
const MotionImage = motion.img

const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)

export default function ProductModal({ product, onClose }) {
  const { addToCart, toggleWishlist, isWishlisted } = useCart()
  const wishlisted = product ? isWishlisted(product.id) : false

  useEffect(() => {
    if (!product) {
      return undefined
    }

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [product, onClose])

  return (
    <AnimatePresence>
      {product && (
        <>
          <MotionButton
            type="button"
            className="fixed inset-0 z-40 bg-slate-900/45 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-label="Close quick view modal"
          />

          <MotionSection
            className="surface-panel fixed left-1/2 top-1/2 z-50 w-[min(760px,92vw)] -translate-x-1/2 -translate-y-1/2 rounded-3xl p-4 shadow-soft sm:p-6"
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 16 }}
            transition={{ duration: 0.25 }}
            aria-modal="true"
            role="dialog"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 rounded-full border border-[var(--line)] bg-[var(--surface)] p-2 text-[var(--muted)] transition hover:text-[var(--text)]"
              aria-label="Close quick view modal"
            >
              <FiX />
            </button>

            <div className="grid gap-5 pt-6 md:grid-cols-2 md:pt-0">
              <div className="overflow-hidden rounded-2xl bg-[var(--surface-soft)] p-4">
                <MotionImage
                  src={product.image}
                  alt={product.title}
                  className="h-64 w-full object-contain"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.35 }}
                />
              </div>

              <div className="space-y-4">
                <span className="rounded-full bg-[var(--surface-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
                  {product.category}
                </span>
                <h3 className="text-xl font-extrabold text-[var(--text)]">{product.title}</h3>
                <p className="text-sm leading-6 text-[var(--muted)]">{product.description}</p>
                <p className="text-2xl font-extrabold text-[var(--text)]">{formatCurrency(product.price)}</p>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => addToCart(product)}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[var(--accent-strong)]"
                  >
                    <FiShoppingCart size={16} />
                    Add to cart
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product)}
                    className={[
                      'inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold transition',
                      wishlisted
                        ? 'border-transparent bg-rose-500 text-white'
                        : 'border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--text)]',
                    ].join(' ')}
                  >
                    <FiHeart size={16} className={wishlisted ? 'fill-current' : ''} />
                    {wishlisted ? 'Saved' : 'Wishlist'}
                  </button>
                </div>

                <Link
                  to={`/product/${encodeURIComponent(product.id)}`}
                  onClick={onClose}
                  className="inline-flex rounded-xl border border-[var(--line)] px-4 py-2 text-sm font-semibold text-[var(--muted)] transition hover:text-[var(--text)]"
                >
                  View details
                </Link>
              </div>
            </div>
          </MotionSection>
        </>
      )}
    </AnimatePresence>
  )
}
