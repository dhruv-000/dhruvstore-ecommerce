import { AnimatePresence, motion } from 'framer-motion'
import { FiMinus, FiPlus, FiShoppingBag, FiTrash2, FiX } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

const MotionButton = motion.button
const MotionAside = motion.aside

const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)

export default function CartDrawer() {
  const {
    isCartOpen,
    closeCart,
    cartItems,
    cartTotal,
    removeFromCart,
    updateCartQuantity,
    clearCart,
  } = useCart()

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <MotionButton
            type="button"
            className="fixed inset-0 z-40 bg-slate-900/45 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            aria-label="Close cart drawer"
          />

          <MotionAside
            className="surface-panel fixed right-0 top-0 z-50 flex h-screen w-full max-w-md flex-col border-l p-4 shadow-soft sm:p-5"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 230, damping: 24 }}
          >
            <div className="mb-4 flex items-center justify-between border-b border-[var(--line)] pb-3">
              <h3 className="font-display text-lg font-bold uppercase tracking-[0.1em]">Your Cart</h3>
              <button
                type="button"
                onClick={closeCart}
                className="rounded-full border border-[var(--line)] bg-[var(--surface)] p-2 text-[var(--muted)] transition hover:text-[var(--text)]"
                aria-label="Close cart drawer"
              >
                <FiX />
              </button>
            </div>

            {cartItems.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center text-center">
                <div className="mb-3 rounded-full bg-[var(--surface-soft)] p-4 text-[var(--accent)]">
                  <FiShoppingBag size={24} />
                </div>
                <p className="text-lg font-semibold">Your cart is empty</p>
                <p className="mt-1 text-sm text-[var(--muted)]">Add products to start building your order.</p>
                <button
                  type="button"
                  onClick={closeCart}
                  className="mt-4 rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white"
                >
                  Continue shopping
                </button>
              </div>
            ) : (
              <>
                <ul className="flex-1 space-y-3 overflow-y-auto pr-1">
                  {cartItems.map((item) => (
                    <li
                      key={item.id}
                      className="rounded-2xl border border-[var(--line)] bg-[var(--surface-soft)] p-3"
                    >
                      <div className="flex gap-3">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-16 w-16 rounded-xl bg-white p-2 object-contain"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="line-clamp-1 text-sm font-semibold text-[var(--text)]">{item.title}</p>
                          <p className="mt-0.5 text-sm font-bold text-[var(--text)]">
                            {formatCurrency(item.price)}
                          </p>

                          <div className="mt-2 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-full border border-[var(--line)] bg-[var(--surface)] p-1">
                              <button
                                type="button"
                                onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                                className="rounded-full p-1 text-[var(--muted)] transition hover:text-[var(--text)]"
                                aria-label="Decrease quantity"
                              >
                                <FiMinus size={14} />
                              </button>
                              <span className="w-7 text-center text-sm font-semibold">{item.quantity}</span>
                              <button
                                type="button"
                                onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                                className="rounded-full p-1 text-[var(--muted)] transition hover:text-[var(--text)]"
                                aria-label="Increase quantity"
                              >
                                <FiPlus size={14} />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => removeFromCart(item.id)}
                              className="rounded-full p-1 text-[var(--muted)] transition hover:text-rose-500"
                              aria-label="Remove from cart"
                            >
                              <FiTrash2 size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 space-y-3 border-t border-[var(--line)] pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[var(--muted)]">Subtotal</span>
                    <span className="text-lg font-extrabold text-[var(--text)]">
                      {formatCurrency(cartTotal)}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={clearCart}
                      className="rounded-xl border border-[var(--line)] px-3 py-2 text-sm font-semibold text-[var(--muted)] transition hover:text-[var(--text)]"
                    >
                      Clear
                    </button>
                    <Link
                      to="/cart"
                      onClick={closeCart}
                      className="rounded-xl bg-[var(--accent)] px-3 py-2 text-center text-sm font-semibold text-white transition hover:bg-[var(--accent-strong)]"
                    >
                      Open cart
                    </Link>
                  </div>
                </div>
              </>
            )}
          </MotionAside>
        </>
      )}
    </AnimatePresence>
  )
}
