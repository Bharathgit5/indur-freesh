const testimonials = [
  {
    quote:
      'The tomatoes and spinach are noticeably fresher than what I used to get at the local shop, and it shows up before dinner time every time.',
    name: 'Lakshmi R.',
    area: 'Indur',
  },
  {
    quote:
      'I just message my order on WhatsApp on my way back from work and it is already at home by the time I reach.',
    name: 'Srinivas K.',
    area: 'Nizamabad Road',
  },
  {
    quote:
      'No app, no account, no fuss — exactly what I want for something as everyday as buying vegetables.',
    name: 'Anitha M.',
    area: 'Indur',
  },
]

export default function Testimonials() {
  return (
    <section className="section">
      <div className="section-head">
        <span className="section-eyebrow">From our customers</span>
        <h2 className="section-title">Trusted by homes nearby</h2>
      </div>

      <div className="testimonial-grid">
        {testimonials.map((t) => (
          <div className="testimonial-card" key={t.name}>
            <p className="testimonial-quote">"{t.quote}"</p>
            <div className="testimonial-name">{t.name}</div>
            <div className="testimonial-area">{t.area}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
