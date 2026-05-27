import { motion } from 'framer-motion'
import { Target, Compass } from 'lucide-react'
import { Button } from '../ui/Button'

export function VisionMission() {
  return (
    <section className="section-padding bg-evs-navy text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-evs-teal/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

      <div className="max-w-7xl mx-auto relative grid md:grid-cols-2 gap-12 lg:gap-20">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10"
        >
          <Compass className="w-10 h-10 text-evs-gold mb-4" />
          <h3 className="text-2xl font-bold text-white mb-4">Vision</h3>
          <p className="text-slate-300 leading-relaxed">
            To be the most trusted partner for integrated security and facilities management
            services across India and emerging markets.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10"
        >
          <Target className="w-10 h-10 text-evs-gold mb-4" />
          <h3 className="text-2xl font-bold text-white mb-4">Mission</h3>
          <p className="text-slate-300 leading-relaxed">
            Committed to delivering world-class services utilizing the latest technology with a
            culture of integrity, innovation, and professionalism — enabling clients to focus on
            their core business.
          </p>
        </motion.div>
      </div>

      <div className="text-center mt-12">
        <Button href="/about#vision" variant="outline">
          Learn More
        </Button>
      </div>
    </section>
  )
}
