/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'

const CART_STORAGE_KEY = 'ecom_cart_v1'
const WISHLIST_STORAGE_KEY = 'ecom_wishlist_v1'
const THEME_STORAGE_KEY = 'ecom_theme_v1'

const CartContext = createContext(null)

const getStoredValue = (key, fallbackValue) => {
  if (typeof window === 'undefined') {
    return fallbackValue
  }

  try {
    const savedValue = localStorage.getItem(key)
    return savedValue ? JSON.parse(savedValue) : fallbackValue
  } catch {
    return fallbackValue
  }
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => getStoredValue(CART_STORAGE_KEY, []))
  const [wishlistItems, setWishlistItems] = useState(() => getStoredValue(WISHLIST_STORAGE_KEY, []))
  const [darkMode, setDarkMode] = useState(() => getStoredValue(THEME_STORAGE_KEY, false))
  const [isCartOpen, setIsCartOpen] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
    localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(darkMode))
  }, [darkMode])

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems))
  }, [cartItems])

  useEffect(() => {
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistItems))
  }, [wishlistItems])

  const openCart = () => setIsCartOpen(true)
  const closeCart = () => setIsCartOpen(false)

  const addToCart = (product) => {
    setCartItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === product.id)

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        )
      }

      return [...currentItems, { ...product, quantity: 1 }]
    })

    toast.success('Added to cart')
    openCart()
  }

  const removeFromCart = (productId) => {
    setCartItems((currentItems) => currentItems.filter((item) => item.id !== productId))
    toast.success('Removed from cart')
  }

  const updateCartQuantity = (productId, nextQuantity) => {
    if (nextQuantity <= 0) {
      removeFromCart(productId)
      return
    }

    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.id === productId ? { ...item, quantity: nextQuantity } : item,
      ),
    )
  }

  const clearCart = () => {
    setCartItems([])
    toast.success('Cart cleared')
  }

  const toggleWishlist = (product) => {
    setWishlistItems((currentItems) => {
      const exists = currentItems.some((item) => item.id === product.id)

      if (exists) {
        toast.success('Removed from wishlist')
        return currentItems.filter((item) => item.id !== product.id)
      }

      toast.success('Saved to wishlist')
      return [...currentItems, product]
    })
  }

  const isWishlisted = (productId) =>
    wishlistItems.some((wishlistItem) => wishlistItem.id === productId)

  const toggleDarkMode = () => {
    setDarkMode((currentTheme) => !currentTheme)
  }

  const cartCount = useMemo(
    () => cartItems.reduce((total, item) => total + item.quantity, 0),
    [cartItems],
  )

  const cartTotal = useMemo(
    () => cartItems.reduce((total, item) => total + item.price * item.quantity, 0),
    [cartItems],
  )

  const value = {
    cartItems,
    wishlistItems,
    darkMode,
    isCartOpen,
    cartCount,
    cartTotal,
    wishlistCount: wishlistItems.length,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    toggleWishlist,
    isWishlisted,
    toggleDarkMode,
    openCart,
    closeCart,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)

  if (!context) {
    throw new Error('useCart must be used within CartProvider')
  }

  return context
}
