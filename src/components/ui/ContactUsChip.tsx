import { useState } from 'react'
import { Phone } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { company, stats } from '../../data/site'

type Props = {
  block?: boolean
  className?: string
  onReveal?: () => void
}

const clients = stats.find((s) => s.label === 'Unique Clients')

export function ContactUsChip({ block = false, className = '', onReveal }: Props) {
  const [revealed, setRevealed] = useState(false)

  const clientText = clients
    ? `${clients.value.toLocaleString('en-IN')}${clients.suffix} clients`
    : ''

  const reveal = () => {
    setRevealed(true)
    onReveal?.()
  }

  const btnClass = `inline-flex items-center justify-center rounded-full bg-evs-gold text-evs-navy font-semibold text-sm tracking-wide shadow-md shadow-evs-gold/20 hover:bg-evs-gold-dark transition-colors ${
    block ? 'w-full px-6 py-3' : 'px-5 py-2.5'
  }`

  return (
    <div className={`${block ? 'w-full text-center' : 'text-right'} ${className}`}>
      <AnimatePresence mode="wait">
        {!revealed ? (
          <motion.button
            key="btn"
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={reveal}
            className={btnClass}
          >
            Contact Us
          </motion.button>
        ) : (
          <motion.div
            key="revealed"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className={`rounded-xl border border-evs-gold/30 bg-evs-cream p-3 ${block ? '' : 'text-right'}`}
          >
            <p className="text-[10px] uppercase tracking-wider text-evs-slate mb-1.5">Call us now</p>
            <a
              href={`tel:${company.phoneTel}`}
              className="inline-flex items-center gap-2 text-lg font-display font-bold text-evs-navy hover:text-evs-teal transition-colors"
            >
              <Phone className="w-4 h-4 text-evs-gold shrink-0" />
              {company.phone}
            </a>
            {clientText && (
              <p className="text-[10px] leading-tight text-slate-400 font-normal mt-1.5">{clientText}</p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/** Compact “Contact Us” for navigation — number hidden until click */
export function ContactUsNav({ onReveal }: { onReveal?: () => void }) {
  const [revealed, setRevealed] = useState(false)

  if (!revealed) {
    return (
      <button
        type="button"
        onClick={() => {
          setRevealed(true)
          onReveal?.()
        }}
        className="px-3 py-2 text-sm font-medium text-evs-navy hover:text-evs-teal rounded-lg transition-colors"
      >
        Contact Us
      </button>
    )
  }

  return (
    <div className="px-3 py-2 rounded-lg bg-evs-cream border border-slate-100">
      <a
        href={`tel:${company.phoneTel}`}
        className="flex items-center gap-2 text-sm font-semibold text-evs-navy hover:text-evs-teal"
      >
        <Phone className="w-4 h-4 text-evs-gold" />
        {company.phone}
      </a>
    </div>
  )
}
