import { useState } from 'react'
import { Phone } from 'lucide-react'
import { company } from '../../data/site'

/** Mobile bar — shows number only after tapping Contact Us */
export function CallBar() {
  const [revealed, setRevealed] = useState(false)

  if (!revealed) {
    return (
      <button
        type="button"
        onClick={() => setRevealed(true)}
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 flex items-center justify-center gap-2 bg-evs-gold text-evs-navy font-bold py-3.5 px-4 shadow-[0_-4px_20px_rgba(0,0,0,0.15)]"
      >
        Contact Us
      </button>
    )
  }

  return (
    <a
      href={`tel:${company.phoneTel}`}
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 flex items-center justify-center gap-3 bg-evs-navy text-evs-gold font-bold py-3.5 px-4 shadow-[0_-4px_20px_rgba(0,0,0,0.15)]"
      aria-label={`Call ${company.phone}`}
    >
      <Phone className="w-5 h-5" />
      <span>{company.phone}</span>
    </a>
  )
}
