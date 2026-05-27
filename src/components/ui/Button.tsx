import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost'

const variants: Record<Variant, string> = {
  primary:
    'bg-gradient-to-r from-evs-gold to-evs-gold-dark text-evs-navy hover:shadow-lg hover:shadow-evs-gold/30 shadow-md',
  secondary: 'bg-evs-navy text-white hover:bg-evs-navy-light shadow-lg shadow-evs-navy/20',
  outline:
    'border-2 border-evs-gold text-evs-gold hover:bg-evs-gold hover:text-evs-navy hover:shadow-lg hover:shadow-evs-gold/25',
  ghost: 'text-white hover:bg-white/10 hover:shadow-md',
}

type Props = {
  children: ReactNode
  variant?: Variant
  href?: string
  external?: boolean
  className?: string
  type?: 'button' | 'submit'
  disabled?: boolean
  onClick?: () => void
}

export function Button({
  children,
  variant = 'primary',
  href,
  external,
  className = '',
  type = 'button',
  disabled = false,
  onClick,
}: Props) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-base font-semibold tracking-wide transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-evs-gold focus-visible:ring-offset-2 disabled:opacity-60 disabled:pointer-events-none transform hover:scale-105 active:scale-95'

  const classes = `${base} ${variants[variant]} ${className}`

  if (href) {
    if (external || href.startsWith('http')) {
      return (
        <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      )
    }
    return (
      <Link to={href} className={classes}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} className={classes} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  )
}
