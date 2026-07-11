export default function Hero() {
  function scrollToShop() {
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero">
      <div className="hero-media">
        <img
          src="https://loremflickr.com/1600/1000/vegetables,market,fresh?lock=200"
          alt="Fresh vegetables and fruits at a local market"
        />
        <div className="hero-overlay" />
      </div>

      <div className="hero-content">
        <span className="hero-eyebrow">Serving Indur and nearby towns</span>
        <h1 className="hero-title">
          Farm-fresh produce,
          <br />
          delivered the same day
        </h1>
        <p className="hero-sub">
          Hand-picked fruits and vegetables straight from local farms —
          ordered in minutes, on your doorstep by evening.
        </p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={scrollToShop}>
            Start shopping
          </button>
          <button
            className="btn-ghost-light"
            onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
          >
            How it works
          </button>
        </div>

        <div className="hero-badges">
          <div className="hero-badge">
            <strong>100%</strong>
            <span>Farm sourced</span>
          </div>
          <div className="hero-badge">
            <strong>Same day</strong>
            <span>Delivery</span>
          </div>
          <div className="hero-badge">
            <strong>No</strong>
            <span>Minimum order</span>
          </div>
        </div>
      </div>
    </section>
  )
}
