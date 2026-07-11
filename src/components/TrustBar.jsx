const stats = [
  { icon: '🌱', label: 'Sourced daily from local farms' },
  { icon: '🚚', label: 'Delivered same day, on time' },
  { icon: '✅', label: 'Quality checked before packing' },
  { icon: '💬', label: 'Order and confirm on WhatsApp' },
]

export default function TrustBar() {
  return (
    <div className="trust-bar">
      {stats.map((s) => (
        <div className="trust-item" key={s.label}>
          <span className="trust-icon">{s.icon}</span>
          <span>{s.label}</span>
        </div>
      ))}
    </div>
  )
}
