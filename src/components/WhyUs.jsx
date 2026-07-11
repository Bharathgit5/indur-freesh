const features = [
  {
    icon: '🌾',
    title: 'Straight from the farm',
    body: 'We buy directly from farms around Indur every morning, so nothing sits in storage before it reaches you.',
  },
  {
    icon: '🔍',
    title: 'Hand-checked quality',
    body: 'Every crate is sorted and checked before packing — if it is not something we would serve at home, it does not go out.',
  },
  {
    icon: '⏱️',
    title: 'Same-day delivery',
    body: 'Order in the morning, and it is at your door by evening. No multi-day waits for something as simple as vegetables.',
  },
  {
    icon: '📱',
    title: 'Simple WhatsApp ordering',
    body: 'No app to install, no account to create. Place your order and confirm it right on WhatsApp.',
  },
]

export default function WhyUs() {
  return (
    <section id="why-us" className="section section-tint">
      <div className="section-head">
        <span className="section-eyebrow">Why Indur Freesh</span>
        <h2 className="section-title">Fresh, honest, and easy to order</h2>
      </div>

      <div className="feature-grid">
        {features.map((f) => (
          <div className="feature-card" key={f.title}>
            <div className="feature-icon">{f.icon}</div>
            <h3 className="feature-title">{f.title}</h3>
            <p className="feature-body">{f.body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
