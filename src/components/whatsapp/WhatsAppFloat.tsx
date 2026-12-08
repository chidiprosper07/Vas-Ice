import { useState } from 'react'
import { MessageCircle, X } from 'lucide-react'
import { useWhatsApp } from '@/hooks/useWhatsApp'

export function WhatsAppFloat() {
  const [bubbleOpen, setBubbleOpen] = useState(true)
  const { chatSupport } = useWhatsApp()

  return (
    <div className="wa-float">
      {bubbleOpen && (
        <div className="wa-float__bubble" role="note">
          <button
            type="button"
            className="wa-float__close"
            onClick={() => setBubbleOpen(false)}
            aria-label="Dismiss WhatsApp message"
          >
            <X size={16} />
          </button>
          <h4>Need help with your order?</h4>
          <p>Chat with our team on WhatsApp for orders, bulk requests and support.</p>
          <button
            type="button"
            className="btn btn--green btn--sm"
            onClick={() => chatSupport()}
          >
            <MessageCircle size={16} /> Open WhatsApp
          </button>
        </div>
      )}

      <button
        type="button"
        className="wa-float__btn"
        onClick={() => chatSupport()}
        aria-label="Chat with Vas Ice Yoghurt on WhatsApp"
      >
        <MessageCircle size={26} />
      </button>
    </div>
  )
}
