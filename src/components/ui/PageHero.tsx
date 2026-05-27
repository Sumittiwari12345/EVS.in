import { motion } from 'framer-motion'
import { AnimatedImage } from './AnimatedImage'

type Props = {
  title: string
  subtitle?: string
  image?: string
}

export function PageHero({ title, subtitle, image }: Props) {
  return (
    <section className="relative h-64 md:h-72 bg-evs-navy overflow-hidden">
      {image && (
        <>
          <AnimatedImage
            src={image}
            alt=""
            priority
            wrapperClassName="absolute inset-0 w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-evs-navy/90 via-evs-navy/60 to-evs-navy/30" />
        </>
      )}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-5xl font-bold text-white"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-3 text-slate-300 text-lg max-w-2xl"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  )
}
