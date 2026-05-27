import { motion } from 'framer-motion'
import { Award, ShieldCheck } from 'lucide-react'
import { images } from '../../data/images'
import { company, stats } from '../../data/site'
import { AnimatedImage } from '../ui/AnimatedImage'
import { Button } from '../ui/Button'

const clientsStat = stats.find((s) => s.label === 'Unique Clients')
const branchesStat = stats.find((s) => s.label === 'Branches')

export function MainHero() {
  return (
    <section className="relative overflow-hidden bg-evs-cream">
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%230c1f3d' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      <div className="section-padding max-w-7xl mx-auto relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex flex-wrap gap-3 mb-6">
              <span className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full text-sm font-medium text-evs-navy shadow-sm border border-slate-100">
                <Award className="w-4 h-4 text-evs-gold" />
                Most Preferred Workplace 2024–2025
              </span>
              <span className="inline-flex items-center gap-2 bg-evs-navy text-white px-4 py-2 rounded-full text-sm font-medium">
                <ShieldCheck className="w-4 h-4 text-evs-gold" />
                Safe Journeys Every Step Of The Way
              </span>
            </div>

            <p className="text-evs-teal font-black uppercase tracking-[0.3em] text-sm mb-4 bg-evs-teal/10 px-4 py-2 rounded-full w-fit">
              India&apos;s Leading Security Company
            </p>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-evs-navy leading-[1.1] mb-8">
              Integrated Facility Management &{' '}
              <span className="text-gradient-gold">Physical Security</span> Experts
            </h1>
            <p className="text-lg md:text-xl text-evs-slate leading-relaxed mb-10 max-w-2xl">
              With 30+ years of excellence, {company.brand} stands among the top security companies in India —
              delivering end-to-end physical security, manned
              guarding, and integrated facility management. Trusted by{' '}
              {clientsStat && `${clientsStat.value.toLocaleString('en-IN')}${clientsStat.suffix}`} clients across{' '}
              {branchesStat && `${branchesStat.value}${branchesStat.suffix}`} branches nationwide.
            </p>
            <Button href="/contact">Get Customised Security Solutions</Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl shadow-evs-navy/20">
              <AnimatedImage
                src={images.home.main}
                alt="EVS security professionals on duty"
                wrapperClassName="w-full h-full min-h-[280px]"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-evs-navy text-white p-6 rounded-xl shadow-xl max-w-[200px] hidden sm:block">
              <p className="text-3xl font-display font-bold text-evs-gold">30+</p>
              <p className="text-sm text-slate-300">Years of trusted excellence</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
