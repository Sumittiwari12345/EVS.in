import { motion } from 'framer-motion'
import { highlights } from '../../data/site'
import { Button } from '../ui/Button'
import { company } from '../../data/site'
import { SectionHeading } from '../ui/SectionHeading'

export function AboutPreview() {
  return (
    <section className="section-padding bg-evs-cream">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <SectionHeading
              eyebrow="About EVS"
              title="Pioneers of Security Services in India"
              subtitle={`Established in ${company.founded}, ${company.brand} is a CRISIL-rated organisation and a trailblazer in India's private security sector.`}
              align="left"
            />
            <p className="text-evs-slate leading-relaxed mb-6 -mt-6">
              We hold PSARA licenses across all states and union territories, ensuring 100% compliance
              with statutory norms. Our 20+ rigorously trained professionals and cutting-edge
              technology secure airports, IT parks, hospitals, banks, manufacturing plants, retail,
              schools, government buildings, and critical infrastructure nationwide.
            </p>
            <Button href="/about">Learn More</Button>
          </div>

          <div className="space-y-4">
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 hover:border-evs-gold/30 transition-colors"
              >
                <h4 className="font-display font-bold text-evs-navy text-lg mb-1">{item.title}</h4>
                <p className="text-evs-teal font-medium text-sm mb-2">{item.subtitle}</p>
                <p className="text-evs-slate text-sm">{item.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
