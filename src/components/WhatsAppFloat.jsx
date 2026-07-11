import { WHATSAPP_NUMBER } from '../config'

export default function WhatsAppFloat() {
  const message = encodeURIComponent("Hi! I'd like to place an order with Indur Freesh.")

  return (
    <a
      className="whatsapp-float"
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
    >
      💬
    </a>
  )
}
