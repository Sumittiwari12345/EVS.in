import { Link } from 'react-router-dom'
import { company } from '../../data/site'

type Props = {
  size?: 'sm' | 'md' | 'lg'
  showText?: boolean
  light?: boolean
  link?: boolean
  onClick?: () => void
  className?: string
}

const sizes = {
  sm: { img: 'h-9 w-9', text: 'max-w-[140px]' },
  md: { img: 'h-11 w-11 sm:h-12 sm:w-12', text: 'max-w-[200px] lg:max-w-[300px]' },
  lg: { img: 'h-14 w-14 sm:h-[4.5rem] sm:w-[4.5rem]', text: 'max-w-[340px]' },
}

export function Logo({
  size = 'md',
  showText = true,
  light = false,
  link = true,
  onClick,
  className = '',
}: Props) {
  const s = sizes[size]

  const inner = (
    <>
      <div className={`${s.img} shrink-0 rounded-lg overflow-hidden bg-white shadow-md ring-1 ring-slate-200/80 p-0.5 transition-all ${link ? 'group-hover:ring-evs-gold/50 group-hover:shadow-lg' : ''}`}>
        <img
          src={company.logo}
          alt={`${company.name} — ${company.fullName}`}
          className="h-full w-full object-contain"
          width={72}
          height={72}
          loading="eager"
          decoding="async"
        />
      </div>
      {showText && (
        <div className={`hidden sm:block leading-snug min-w-0 ${s.text}`}>
          <span
            className={`font-display font-bold block text-sm lg:text-base ${
              light ? 'text-white' : 'text-evs-navy'
            }`}
          >
            {company.name}
          </span>
          <span
            className={`text-[10px] lg:text-[11px] leading-tight block ${
              light ? 'text-slate-400' : 'text-evs-slate'
            }`}
          >
            ({company.fullName})
          </span>
        </div>
      )}
    </>
  )

  const wrapClass = `flex items-center gap-2.5 sm:gap-3 min-w-0 ${link ? 'group' : ''} ${className}`

  if (link) {
    return (
      <Link to="/" className={wrapClass} onClick={onClick}>
        {inner}
      </Link>
    )
  }

  return <div className={wrapClass}>{inner}</div>
}
