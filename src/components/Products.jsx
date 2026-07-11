import { useState } from 'react'
import products, { categories } from '../data/products'
import Categories from './Categories'

export default function Products({ cart, onAdd, onIncrease, onDecrease }) {
  const [activeCategory, setActiveCategory] = useState('all')
  const [justAdded, setJustAdded] = useState(null)

  const visible =
    activeCategory === 'all' ? products : products.filter((p) => p.category === activeCategory)

  function handleAdd(product) {
    onAdd(product)
    setJustAdded(product.id)
    setTimeout(() => setJustAdded(null), 700)
  }

  return (
    <section id="shop" className="section">
      <div className="section-head">
        <span className="section-eyebrow">Today's fresh picks</span>
        <h2 className="section-title">Shop by category</h2>
      </div>

      <Categories categories={categories} active={activeCategory} onSelect={setActiveCategory} />

      <div className="product-grid">
        {visible.map((p, i) => {
          const inCart = cart.find((c) => c.id === p.id)
          return (
            <div className="product-card" key={p.id} style={{ animationDelay: `${(i % 8) * 40}ms` }}>
              <div className="product-image">
                <img src={p.image} alt={p.name} loading="lazy" />
              </div>
              <div className="product-body">
                <div className="product-name">{p.name}</div>
                <div className="product-price">
                  ₹<strong>{p.price}</strong> / {p.unit}
                </div>

                {!inCart ? (
                  <button
                    className={`add-btn${justAdded === p.id ? ' added' : ''}`}
                    onClick={() => handleAdd(p)}
                  >
                    {justAdded === p.id ? 'Added ✓' : 'Add to cart'}
                  </button>
                ) : (
                  <div className="qty-controls">
                    <button onClick={() => onDecrease(p.id)} aria-label="Decrease quantity">−</button>
                    <span className="qty-value">{inCart.qty}</span>
                    <button onClick={() => onIncrease(p.id)} aria-label="Increase quantity">+</button>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
