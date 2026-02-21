import { motion } from 'framer-motion'
import { FiHeart, FiShoppingCart } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

const MotionArticle = motion.article

const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)

export default function Wishlist() {
  const { wishlistItems, addToCart, toggleWishlist } = useCart()

  return (
    <section className="space-y-6">
      <header className="glass-panel rounded-3xl p-6 shadow-soft">
        <h1 className="font-display text-2xl font-extrabold uppercase tracking-[0.1em]">Wishlist</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Keep track of products you love and add them to your cart any time.
        </p>
      </header>

      {wishlistItems.length === 0 ? (
        <div className="surface-panel rounded-3xl p-8 text-center shadow-soft">
          <p className="text-lg font-semibold text-[var(--text)]">No saved products yet</p>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Tap the heart icon on any product card to save it here.
          </p>
          <Link
            to="/"
            className="mt-4 inline-flex rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[var(--accent-strong)]"
          >
            Browse products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {wishlistItems.map((item, index) => (
            <MotionArticle
              key={item.id}
              className="surface-panel overflow-hidden rounded-3xl p-3 shadow-soft"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: Math.min(index * 0.03, 0.15) }}
            >
              <Link
                to={`/product/${encodeURIComponent(item.id)}`}
                className="block rounded-2xl bg-[var(--surface-soft)] p-4"
              >
                <img src={item.image} alt={item.title} className="h-44 w-full object-contain" />
              </Link>
              <div className="space-y-3 px-1 pb-2 pt-4">
                <p className="line-clamp-2 min-h-12 text-base font-semibold text-[var(--text)]">{item.title}</p>
                <p className="text-lg font-extrabold text-[var(--text)]">{formatCurrency(item.price)}</p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => addToCart(item)}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-3 py-2 text-sm font-semibold text-white transition hover:bg-[var(--accent-strong)]"
                  >
                    <FiShoppingCart size={14} />
                    Add
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(item)}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--line)] px-3 py-2 text-sm font-semibold text-[var(--muted)] transition hover:text-rose-500"
                  >
                    <FiHeart size={14} />
                    Remove
                  </button>
                </div>
              </div>
            </MotionArticle>
          ))}
        </div>
      )}
    </section>
  )
}
