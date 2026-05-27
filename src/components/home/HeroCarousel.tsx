import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { heroSlides } from '../../data/site'
import { AnimatedImage } from '../ui/AnimatedImage'

export function HeroCarousel() {
  const [index, setIndex] = useState(0)

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % heroSlides.length)
  }, [])

  const prev = () => setIndex((i) => (i - 1 + heroSlides.length) % heroSlides.length)

  useEffect(() => {
    const timer = setInterval(next, 6000)
    return () => clearInterval(timer)
  }, [next])

  const slide = heroSlides[index]

  return (
    <section className="relative h-[480px] sm:h-[560px] lg:h-[620px] overflow-hidden bg-evs-navy">
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          <AnimatedImage
            src={slide.image}
            alt={slide.title}
            priority
            wrapperClassName="absolute inset-0 w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-evs-navy/90 via-evs-navy/70 to-evs-navy/20" />
        </motion.div>
      </AnimatePresence>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, x: 40, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: -40, y: -20 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="max-w-2xl"
          >
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-block text-evs-gold text-xs font-black uppercase tracking-[0.3em] mb-6 bg-evs-gold/10 px-4 py-2 rounded-full border border-evs-gold/30"
            >
              {slide.id === 'guarding' && '🛡️ Security Services'}
              {slide.id === 'fm' && '🏢 Facility Management'}
              {slide.id === 'esurveillance' && '📹 E-Surveillance'}
            </motion.span>
            
            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              {slide.title}
            </h2>
            
            <p className="text-slate-200 text-lg sm:text-xl leading-relaxed mb-10 max-w-xl font-light">
              {slide.description}
            </p>
            
            <Link
              to={slide.link}
              className="inline-flex items-center gap-3 text-evs-gold font-bold text-lg hover:gap-4 transition-all group"
            >
              <span className="px-6 py-3 bg-evs-gold/20 rounded-full border border-evs-gold/50 group-hover:bg-evs-gold/30 transition-colors">
                {slide.cta}
              </span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Enhanced Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
        {heroSlides.map((_, i) => (
          <motion.button
            key={i}
            onClick={() => setIndex(i)}
            initial={{ width: i === index ? 32 : 12 }}
            animate={{ width: i === index ? 32 : 12 }}
            className={`h-2 rounded-full transition-all ${
              i === index
                ? 'bg-gradient-to-r from-evs-gold to-evs-gold-light shadow-lg shadow-evs-gold/50'
                : 'bg-white/40 hover:bg-white/60'
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Enhanced Navigation Buttons */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={prev}
        className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 hover:bg-evs-gold/30 text-white flex items-center justify-center backdrop-blur-md transition-all border border-white/20 hover:border-evs-gold/50 shadow-lg"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-7 h-7" />
      </motion.button>
      
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={next}
        className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 hover:bg-evs-gold/30 text-white flex items-center justify-center backdrop-blur-md transition-all border border-white/20 hover:border-evs-gold/50 shadow-lg"
        aria-label="Next slide"
      >
        <ChevronRight className="w-7 h-7" />
      </motion.button>
    </section>
  )
}
