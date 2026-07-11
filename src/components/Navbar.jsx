export default function Navbar({ cartCount, onCartClick, scrolled }) {
  function scrollTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="navbar-inner">
        <div className="logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <span className="logo-mark">🌿</span>
          <div>
            <div className="logo-name">Indur Freesh</div>
            <div className="logo-tag">Farm to door, same day</div>
          </div>
        </div>

        <nav className="nav-links">
          <button onClick={() => scrollTo('shop')}>Shop</button>
          <button onClick={() => scrollTo('how-it-works')}>How it works</button>
          <button onClick={() => scrollTo('why-us')}>Why us</button>
          <button onClick={() => scrollTo('contact')}>Contact</button>
        </nav>

        <button className="cart-btn" onClick={onCartClick}>
          <span className="cart-icon">🧺</span>
          <span>Cart</span>
          {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
        </button>
      </div>
    </header>
  )
}
