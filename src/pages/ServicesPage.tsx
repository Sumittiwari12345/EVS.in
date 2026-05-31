import { motion } from 'framer-motion'
import { CheckCircle2, Phone } from 'lucide-react'
import { ReachServicesSection } from '../components/home/ReachServicesSection'
import { AnimatedImage } from '../components/ui/AnimatedImage'
import { Button } from '../components/ui/Button'
import { PageHero } from '../components/ui/PageHero'
import { SectionHeading } from '../components/ui/SectionHeading'
import { images } from '../data/images'
import { services } from '../data/services'
import { serviceContacts } from '../data/site'

const serviceImages: Record<string, string> = {
  guarding: images.service.guarding,
  facilities: images.service.facilities,
  esurveillance: images.service.esurveillance,
}

export function ServicesPage() {
  return (
    <>
      <PageHero
        title="Our Services"
        subtitle="Integrated physical security, facility management, and e-surveillance under one trusted brand."
        image={images.pages.services}
      />

      <ReachServicesSection />

      <section className="section-padding max-w-7xl mx-auto space-y-24">
        {services.map((service, index) => {
          const contact = serviceContacts.find((c) => c.id === service.id)
          const Icon = service.icon
          const reversed = index % 2 === 1

          return (
            <article
              key={service.id}
              id={service.id}
              className={`grid lg:grid-cols-2 gap-12 items-center ${reversed ? 'lg:flex-row-reverse' : ''}`}
            >
              <motion.div
                initial={{ opacity: 0, x: reversed ? 30 : -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={reversed ? 'lg:order-2' : ''}
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-evs-navy text-evs-gold mb-6">
                  <Icon className="w-7 h-7" />
                </div>
                <h2 className="text-3xl font-bold text-evs-navy mb-2">{service.title}</h2>
                <p className="text-evs-teal font-medium mb-4">{service.subtitle}</p>
                <p className="text-evs-slate leading-relaxed mb-6 font-medium">{service.description}</p>
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-evs-navy font-medium">
                      <CheckCircle2 className="w-5 h-5 text-evs-teal shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                {contact && (
                  <a
                    href={`tel:${contact.phoneTel}`}
                    className="flex items-center gap-2 text-evs-teal font-semibold mb-4 hover:text-evs-navy transition-colors"
                  >
                    <Phone className="w-5 h-5" />
                    Call: {contact.phone}
                    <span className="text-evs-slate font-normal text-sm">({contact.availability})</span>
                  </a>
                )}
                <Button href="/contact">Request a Proposal</Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className={`aspect-[4/3] rounded-2xl overflow-hidden shadow-xl ${reversed ? 'lg:order-1' : ''}`}
              >
                <AnimatedImage
                  src={serviceImages[service.id] ?? images.pages.services}
                  fallbackSrc={
                    images.service.remote[service.id as keyof typeof images.service.remote]
                  }
                  alt={service.title}
                  wrapperClassName="w-full h-full min-h-[280px]"
                />
              </motion.div>
            </article>
          )
        })}
      </section>

      <section className="section-padding bg-evs-gold">
        <div className="max-w-4xl mx-auto text-center">
          <SectionHeading
            title="Customized Security Solutions"
            subtitle="Every engagement begins with a risk assessment and tailored deployment plan."
            align="center"
          />
          <Button href="/contact" variant="secondary" className="mt-4">
            Get Customised Security Solutions
          </Button>
        </div>
      </section>
    </>
  )
}
