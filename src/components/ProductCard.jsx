import { motion } from 'framer-motion'
import { FiEye, FiHeart, FiShoppingCart, FiStar } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

const MotionArticle = motion.article
const MotionImage = motion.img

const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)

export default function ProductCard({ product, index, onQuickView }) {
  const { addToCart, toggleWishlist, isWishlisted } = useCart()
  const wishlisted = isWishlisted(product.id)
  const isNew = Boolean(product.isNew)

  return (
    <MotionArticle
      className="surface-panel group overflow-hidden rounded-3xl p-3 shadow-soft"
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.2) }}
      whileHover={{ y: -6 }}
    >
      <div className="relative">
        <Link
          to={`/product/${encodeURIComponent(product.id)}`}
          className="block overflow-hidden rounded-2xl bg-[var(--surface-soft)] p-5"
        >
          <MotionImage
            src={product.image}
            alt={product.title}
            className="h-52 w-full object-contain"
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.35 }}
            loading="lazy"
          />
        </Link>

        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          className={[
            'absolute right-3 top-3 rounded-full border p-2 transition',
            wishlisted
              ? 'border-transparent bg-rose-500 text-white'
              : 'border-[var(--line)] bg-white/90 text-slate-600 hover:text-rose-500',
          ].join(' ')}
          aria-label="Toggle wishlist"
        >
          <FiHeart size={16} className={wishlisted ? 'fill-current' : ''} />
        </button>

        {isNew && (
          <span className="absolute left-3 top-3 rounded-full bg-[var(--accent)] px-2.5 py-1 text-xs font-bold text-white">
            New
          </span>
        )}
      </div>

      <div className="space-y-3 px-1 pb-2 pt-4">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-[var(--surface-soft)] px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
            {product.category}
          </span>
          <div className="flex items-center gap-1 text-sm font-semibold text-amber-500">
            <FiStar className="fill-current" size={14} />
            <span>{product.rating}</span>
          </div>
        </div>

        <Link
          to={`/product/${encodeURIComponent(product.id)}`}
          className="line-clamp-2 min-h-12 text-base font-semibold text-[var(--text)] transition group-hover:text-[var(--accent)]"
        >
          {product.title}
        </Link>

        <div className="flex items-center justify-between">
          <p className="text-lg font-extrabold text-[var(--text)]">{formatCurrency(product.price)}</p>
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] px-2.5 py-1 text-xs font-semibold text-[var(--muted)] transition hover:text-[var(--text)]"
          >
            <FiEye size={13} />
            Quick view
          </button>
        </div>

        <button
          type="button"
          onClick={() => addToCart(product)}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[var(--accent-strong)]"
        >
          <FiShoppingCart />
          Add to cart
        </button>
      </div>
    </MotionArticle>
  )
}
