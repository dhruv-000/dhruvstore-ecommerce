import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'
import { Toaster } from 'react-hot-toast'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import CartDrawer from './components/CartDrawer.jsx'
import Navbar from './components/Navbar.jsx'
import Wishlist from './components/Wishlist.jsx'
import Cart from './pages/Cart.jsx'
import Home from './pages/Home.jsx'
import ProductDetails from './pages/ProductDetails.jsx'

const MotionDiv = motion.div

function PageTransition({ children }) {
  return (
    <MotionDiv
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
    >
      {children}
    </MotionDiv>
  )
}

function AnimatedRoutes() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname])

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransition>
              <Home />
            </PageTransition>
          }
        />
        <Route
          path="/product/:id"
          element={
            <PageTransition>
              <ProductDetails />
            </PageTransition>
          }
        />
        <Route
          path="/cart"
          element={
            <PageTransition>
              <Cart />
            </PageTransition>
          }
        />
        <Route
          path="/wishlist"
          element={
            <PageTransition>
              <Wishlist />
            </PageTransition>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  )
}

function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[var(--bg)] text-[var(--text)] transition-colors duration-300">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-20 left-[-5%] h-72 w-72 rounded-full bg-orange-300/35 blur-3xl dark:bg-orange-400/20" />
        <div className="absolute bottom-[-8rem] right-[-4%] h-80 w-80 rounded-full bg-cyan-300/35 blur-3xl dark:bg-cyan-400/25" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.45),transparent_50%)] dark:bg-[radial-gradient(circle_at_top_right,rgba(148,163,184,0.12),transparent_48%)]" />
      </div>

      <Navbar />
      <CartDrawer />

      <main className="mx-auto w-full max-w-7xl px-4 pb-14 pt-6 sm:px-6 lg:px-8">
        <AnimatedRoutes />
      </main>

      <footer className="mx-auto w-full max-w-7xl px-4 pb-8 text-center text-xs font-semibold tracking-wide text-[var(--muted)] sm:px-6 lg:px-8">
        Designed and owned by Dhruv Gosavi
      </footer>

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 1600,
          style: {
            background: '#0f172a',
            color: '#e2e8f0',
            border: '1px solid #334155',
          },
        }}
      />
    </div>
  )
}

export default App
