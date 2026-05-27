import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { industries } from '../../data/industries'
import { SectionHeading } from '../ui/SectionHeading'
import { AnimatedImage } from '../ui/AnimatedImage'

export function IndustriesSection() {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Sectors"
          title="Industries We Serve"
          subtitle="Specialized security frameworks tailored to sector-specific risks and compliance requirements."
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {industries.map((industry, i) => {
            const Icon = industry.icon
            return (
              <motion.div
                key={industry.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  to={`/industries#${industry.id}`}
                  className="group block relative aspect-[4/5] rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow"
                >
                  <AnimatedImage
                    src={industry.image}
                    alt={industry.name}
                    wrapperClassName="absolute inset-0 w-full h-full transition-[filter] duration-300 group-hover:brightness-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-evs-navy via-evs-navy/50 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <Icon className="w-6 h-6 text-evs-gold mb-2" />
                    <h3 className="text-white font-semibold text-sm sm:text-base leading-snug">
                      {industry.name}
                    </h3>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/industries"
            className="inline-flex items-center gap-2 text-evs-teal font-semibold hover:gap-3 transition-all"
          >
            View all industries
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
