const steps = [
  {
    number: '01',
    title: 'Pick your produce',
    body: 'Browse today\'s fruits and vegetables and add what you need to your cart.',
  },
  {
    number: '02',
    title: 'Share your details',
    body: 'Tell us your name, phone number, and delivery address.',
  },
  {
    number: '03',
    title: 'Confirm on WhatsApp',
    body: 'We\'ll open WhatsApp with your order ready — just hit send to confirm.',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section">
      <div className="section-head">
        <span className="section-eyebrow">Simple by design</span>
        <h2 className="section-title">How ordering works</h2>
      </div>

      <div className="steps-grid">
        {steps.map((s) => (
          <div className="step-card" key={s.number}>
            <div className="step-number">{s.number}</div>
            <h3 className="step-title">{s.title}</h3>
            <p className="step-body">{s.body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
