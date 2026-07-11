import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustBar from './components/TrustBar'
import Products from './components/Products'
import WhyUs from './components/WhyUs'
import HowItWorks from './components/HowItWorks'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import OrderModal from './components/OrderModal'
import WhatsAppFloat from './components/WhatsAppFloat'

export default function App() {
  const [cart, setCart] = useState([])
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0)
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0)

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function addToCart(product) {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) => (item.id === product.id ? { ...item, qty: item.qty + 1 } : item))
      }
      return [...prev, { ...product, qty: 1 }]
    })
  }

  function increaseQty(id) {
    setCart((prev) => prev.map((item) => (item.id === id ? { ...item, qty: item.qty + 1 } : item)))
  }

  function decreaseQty(id) {
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: item.qty - 1 } : item)).filter((item) => item.qty > 0)
    )
  }

  function removeFromCart(id) {
    setCart((prev) => prev.filter((item) => item.id !== id))
  }

  function handleOrderPlaced() {
    setCart([])
  }

  return (
    <div className="app">
      <Navbar cartCount={cartCount} onCartClick={() => setDrawerOpen(true)} scrolled={scrolled} />

      <Hero />
      <TrustBar />

      <Products cart={cart} onAdd={addToCart} onIncrease={increaseQty} onDecrease={decreaseQty} />

      <WhyUs />
      <HowItWorks />
      <Testimonials />
      <Footer />

      <CartDrawer
        open={drawerOpen}
        cart={cart}
        onClose={() => setDrawerOpen(false)}
        onIncrease={increaseQty}
        onDecrease={decreaseQty}
        onRemove={removeFromCart}
        onCheckout={() => {
          setDrawerOpen(false)
          setModalOpen(true)
        }}
      />

      <OrderModal
        open={modalOpen}
        cart={cart}
        total={total}
        onClose={() => setModalOpen(false)}
        onOrderPlaced={handleOrderPlaced}
      />

      <WhatsAppFloat />
    </div>
  )
}
