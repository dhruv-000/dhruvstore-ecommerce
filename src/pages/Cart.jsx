import { FiMinus, FiPlus, FiShoppingBag, FiTrash2 } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)

export default function Cart() {
  const { cartItems, cartTotal, clearCart, removeFromCart, updateCartQuantity } = useCart()
  const shippingFee = cartItems.length === 0 || cartTotal > 5000 ? 0 : 299
  const orderTotal = cartTotal + shippingFee

  if (cartItems.length === 0) {
    return (
      <section className="surface-panel rounded-3xl p-8 text-center shadow-soft">
        <div className="mx-auto mb-3 w-fit rounded-full bg-[var(--surface-soft)] p-4 text-[var(--accent)]">
          <FiShoppingBag size={28} />
        </div>
        <h1 className="text-2xl font-extrabold">Your cart is empty</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">Browse products and add your favorites to cart.</p>
        <Link
          to="/"
          className="mt-4 inline-flex rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[var(--accent-strong)]"
        >
          Continue shopping
        </Link>
      </section>
    )
  }

  return (
    <section className="grid gap-6 xl:grid-cols-[1fr_340px]">
      <div className="space-y-4">
        <header className="glass-panel rounded-3xl p-5 shadow-soft">
          <h1 className="font-display text-2xl font-extrabold uppercase tracking-[0.08em]">Cart Summary</h1>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Review your selected items and adjust quantities before checkout.
          </p>
        </header>

        <ul className="space-y-3">
          {cartItems.map((item) => (
            <li key={item.id} className="surface-panel rounded-3xl p-4 shadow-soft">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <Link
                  to={`/product/${encodeURIComponent(item.id)}`}
                  className="w-full max-w-32 rounded-2xl bg-[var(--surface-soft)] p-3"
                >
                  <img src={item.image} alt={item.title} className="h-24 w-full object-contain" />
                </Link>

                <div className="min-w-0 flex-1 space-y-2">
                  <Link
                    to={`/product/${encodeURIComponent(item.id)}`}
                    className="line-clamp-2 text-base font-semibold text-[var(--text)] transition hover:text-[var(--accent)]"
                  >
                    {item.title}
                  </Link>
                  <p className="text-sm text-[var(--muted)]">Unit price: {formatCurrency(item.price)}</p>
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="inline-flex items-center rounded-full border border-[var(--line)] bg-[var(--surface)] p-1">
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                        className="rounded-full p-1 text-[var(--muted)] transition hover:text-[var(--text)]"
                        aria-label="Decrease quantity"
                      >
                        <FiMinus size={14} />
                      </button>
                      <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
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
                      className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] px-3 py-1.5 text-sm font-semibold text-[var(--muted)] transition hover:text-rose-500"
                    >
                      <FiTrash2 size={14} />
                      Remove
                    </button>
                  </div>
                </div>

                <p className="text-lg font-extrabold text-[var(--text)]">
                  {formatCurrency(item.price * item.quantity)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <aside className="glass-panel h-fit rounded-3xl p-5 shadow-soft xl:sticky xl:top-28">
        <h2 className="font-display text-xl font-bold uppercase tracking-[0.08em]">Order Total</h2>
        <div className="mt-4 space-y-2 border-b border-[var(--line)] pb-4">
          <div className="flex items-center justify-between text-sm text-[var(--muted)]">
            <span>Subtotal</span>
            <span className="font-semibold text-[var(--text)]">{formatCurrency(cartTotal)}</span>
          </div>
          <div className="flex items-center justify-between text-sm text-[var(--muted)]">
            <span>Shipping</span>
            <span className="font-semibold text-[var(--text)]">
              {shippingFee === 0 ? 'Free' : formatCurrency(shippingFee)}
            </span>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-sm text-[var(--muted)]">Payable</span>
          <span className="text-2xl font-extrabold">{formatCurrency(orderTotal)}</span>
        </div>

        <button
          type="button"
          className="mt-4 w-full rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[var(--accent-strong)]"
        >
          Checkout
        </button>
        <button
          type="button"
          onClick={clearCart}
          className="mt-2 w-full rounded-xl border border-[var(--line)] px-4 py-2.5 text-sm font-semibold text-[var(--muted)] transition hover:text-[var(--text)]"
        >
          Clear cart
        </button>
      </aside>
    </section>
  )
}
