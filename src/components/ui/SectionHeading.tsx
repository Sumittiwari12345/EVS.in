import { motion } from 'framer-motion'

type Props = {
  eyebrow?: string
  title: string
  subtitle?: string
  light?: boolean
  align?: 'left' | 'center'
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  light = false,
  align = 'center',
}: Props) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`max-w-3xl mb-16 ${alignClass}`}
    >
      {eyebrow && (
        <div className="flex items-center gap-3 mb-4 justify-center md:justify-start">
          <div className={align === 'center' ? 'hidden' : 'divider-gold'} />
          <span
            className={`text-xs font-black uppercase tracking-[0.3em] ${
              light ? 'text-evs-gold' : 'text-gradient-gold'
            }`}
          >
            {eyebrow}
          </span>
          <div className={align === 'center' ? 'divider-gold' : 'hidden'} />
        </div>
      )}
      <h2
        className={`text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 ${
          light ? 'text-white' : 'text-evs-navy'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-lg md:text-xl leading-relaxed max-w-2xl ${
            light ? 'text-slate-200' : 'text-evs-slate'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
