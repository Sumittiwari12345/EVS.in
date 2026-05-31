import { motion } from 'framer-motion'
import { Headphones, Phone } from 'lucide-react'
import { images } from '../../data/images'
import { company, serviceContacts } from '../../data/site'
import { AnimatedImage } from '../ui/AnimatedImage'
import { SectionHeading } from '../ui/SectionHeading'

const serviceImages: Record<string, string> = {
  guarding: images.service.guarding,
  facilities: images.service.facilities,
  esurveillance: images.service.esurveillance,
}

export function ReachServicesSection() {
  return (
    <section className="section-padding bg-evs-navy text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-evs-teal/20 via-transparent to-transparent" />

      <div className="max-w-7xl mx-auto relative">
        <SectionHeading
          eyebrow="Contact"
          title={company.helplineTitle}
          subtitle={company.helplineSubtitle}
          light
        />

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {serviceContacts.map((item, i) => (
            <motion.a
              key={item.id}
              href={`tel:${item.phoneTel}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group block overflow-hidden rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-evs-gold/40 hover:-translate-y-1 transition-all shadow-xl shadow-black/10"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <AnimatedImage
                  src={serviceImages[item.id] ?? images.service.guarding}
                  alt={item.title}
                  wrapperClassName="absolute inset-0 h-full w-full bg-evs-navy"
                  className="scale-105 group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-evs-navy via-evs-navy/35 to-transparent" />
                <div className="absolute left-5 bottom-5 w-12 h-12 rounded-xl bg-evs-gold/90 flex items-center justify-center shadow-lg shadow-black/20">
                  <Phone className="w-6 h-6 text-evs-navy" />
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-display font-bold text-xl text-white mb-1">{item.title}</h3>
                <p className="text-slate-200 text-sm mb-4 font-medium">{item.description}</p>
                <p className="text-2xl font-display font-bold text-evs-gold tracking-wide group-hover:scale-[1.02] transition-transform origin-left">
                  {item.phone}
                </p>
                <p className="text-xs text-slate-400 mt-2 uppercase tracking-wider">{item.availability}</p>
                <span className="inline-block mt-4 text-sm font-medium text-evs-teal group-hover:text-white transition-colors">
                  Tap to call -&gt;
                </span>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-center justify-between gap-6 rounded-2xl bg-evs-gold px-6 py-5 sm:px-8 sm:py-6"
        >
          <div className="flex items-center gap-4 text-evs-navy">
            <div className="w-14 h-14 rounded-full bg-evs-navy flex items-center justify-center shrink-0">
              <Headphones className="w-7 h-7 text-evs-gold" />
            </div>
            <div className="text-left">
              <p className="font-bold text-lg">{company.phoneLabel}</p>
              <p className="text-sm opacity-80">One number for all service enquiries</p>
            </div>
          </div>
          <a
            href={`tel:${company.phoneTel}`}
            className="text-2xl sm:text-3xl font-display font-extrabold text-evs-navy hover:scale-105 transition-transform whitespace-nowrap"
          >
            {company.phone}
          </a>
        </motion.div>
      </div>
    </section>
  )
}
