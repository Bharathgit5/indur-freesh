import { useState } from 'react'
import { GOOGLE_SCRIPT_URL, WHATSAPP_NUMBER } from '../config'

export default function OrderModal({ open, cart, total, onClose, onOrderPlaced }) {
  const [form, setForm] = useState({ name: '', phone: '', address: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null) // null | 'loading' | 'success' | 'error'

  if (!open) return null

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function validate() {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Please enter your name'
    if (!form.phone.trim()) {
      errs.phone = 'Please enter your phone number'
    } else if (!/^\d{10}$/.test(form.phone.trim())) {
      errs.phone = 'Enter a valid 10-digit phone number'
    }
    if (!form.address.trim()) errs.address = 'Please enter your delivery address'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  function buildOrderText() {
    const lines = cart.map(
      (item) => `${item.name} x${item.qty} (${item.unit}) - ₹${item.price * item.qty}`
    )
    return [
      `*New Order - Indur Freesh*`,
      ``,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Address: ${form.address}`,
      ``,
      `Items:`,
      ...lines,
      ``,
      `Total: ₹${total}`,
    ].join('\n')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return

    setStatus('loading')

    const orderData = {
      name: form.name,
      phone: form.phone,
      address: form.address,
      items: cart.map((item) => ({
        name: item.name,
        qty: item.qty,
        unit: item.unit,
        price: item.price,
        lineTotal: item.price * item.qty,
      })),
      total,
      timestamp: new Date().toISOString(),
    }

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(orderData),
      })

      setStatus('success')

      const message = encodeURIComponent(buildOrderText())
      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`
      window.open(waUrl, '_blank')

      onOrderPlaced()
    } catch (err) {
      console.error('Order submission failed:', err)
      setStatus('error')
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        {status === 'success' ? (
          <div className="empty-state">
            <svg className="success-check" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
              <circle cx="40" cy="40" r="34" />
              <path d="M24 41 L35 52 L57 28" />
            </svg>
            <h3 style={{ marginTop: 10 }}>Order placed!</h3>
            <p style={{ color: 'var(--ink-soft)', fontSize: 14 }}>
              We've opened WhatsApp so you can confirm the details with us.
            </p>
            <button className="btn-primary" onClick={onClose}>
              Done
            </button>
          </div>
        ) : (
          <>
            <div className="modal-head">
              <h3>Delivery details</h3>
              <button className="drawer-close" onClick={onClose} aria-label="Close">✕</button>
            </div>

            {status === 'error' && (
              <div className="status-banner error">
                Something went wrong sending your order. Please check your Google
                Script URL and try again.
              </div>
            )}

            <div className="order-summary-line">
              {cart.length} item{cart.length !== 1 ? 's' : ''} · Total ₹{total}
            </div>

            <form onSubmit={handleSubmit}>
              <div className="field">
                <label htmlFor="name">Full name</label>
                <input id="name" name="name" type="text" value={form.name} onChange={handleChange} placeholder="e.g. Priya Sharma" />
                {errors.name && <div className="field-error">{errors.name}</div>}
              </div>

              <div className="field">
                <label htmlFor="phone">Phone number</label>
                <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="e.g. 9876543210" />
                {errors.phone && <div className="field-error">{errors.phone}</div>}
              </div>

              <div className="field">
                <label htmlFor="address">Delivery address</label>
                <textarea id="address" name="address" rows={3} value={form.address} onChange={handleChange} placeholder="House no, street, area, landmark" />
                {errors.address && <div className="field-error">{errors.address}</div>}
              </div>

              <button type="submit" className="btn-primary full" disabled={status === 'loading'}>
                {status === 'loading' && <span className="spinner" />}
                {status === 'loading' ? 'Placing order…' : 'Place Order'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
