export default function CartDrawer({ open, cart, onClose, onIncrease, onDecrease, onRemove, onCheckout }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0)
  const deliveryFee = cart.length > 0 ? 20 : 0
  const grandTotal = total + deliveryFee

  return (
    <>
      <div className={`drawer-backdrop${open ? ' open' : ''}`} onClick={onClose} />
      <aside className={`cart-drawer${open ? ' open' : ''}`}>
        <div className="drawer-head">
          <h3>Your cart</h3>
          <button className="drawer-close" onClick={onClose} aria-label="Close cart">✕</button>
        </div>

        {cart.length === 0 ? (
          <div className="empty-state">
            <span className="emoji">🧺</span>
            Your cart is empty.
          </div>
        ) : (
          <>
            <div className="drawer-items">
              {cart.map((item) => (
                <div className="cart-row" key={item.id}>
                  <img className="cart-row-img" src={item.image} alt={item.name} />
                  <div className="cart-row-info">
                    <div className="cart-row-name">{item.name}</div>
                    <div className="cart-row-sub">₹{item.price} × {item.qty} {item.unit}</div>
                    <div className="qty-controls" style={{ marginTop: 6 }}>
                      <button onClick={() => onDecrease(item.id)} aria-label="Decrease quantity">−</button>
                      <span className="qty-value">{item.qty}</span>
                      <button onClick={() => onIncrease(item.id)} aria-label="Increase quantity">+</button>
                    </div>
                  </div>
                  <div className="cart-row-total">₹{item.price * item.qty}</div>
                  <button className="remove-btn" onClick={() => onRemove(item.id)} aria-label="Remove item">✕</button>
                </div>
              ))}
            </div>

            <div className="drawer-summary">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{total}</span>
              </div>
              <div className="summary-row">
                <span>Delivery fee</span>
                <span>₹{deliveryFee}</span>
              </div>
              <div className="summary-row total">
                <span>Total</span>
                <span>₹{grandTotal}</span>
              </div>
              <button className="btn-primary full" onClick={onCheckout}>
                Proceed to checkout
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  )
}
