import { motion } from 'framer-motion'
import { PageHero } from '../components/ui/PageHero'
import { SectionHeading } from '../components/ui/SectionHeading'
import { industries } from '../data/industries'
import { Button } from '../components/ui/Button'
import { company } from '../data/site'
import { images } from '../data/images'

const industryDetails: Record<string, string> = {
  banking: 'ATM networks, branches, and data centres protected with layered access control and compliance-ready reporting.',
  aviation: 'Airport terminals, cargo zones, and port facilities secured with aviation-grade protocols.',
  ecommerce: 'Warehouses, fulfilment hubs, and last-mile logistics secured against theft and intrusion.',
  it: 'IT parks and campuses with 24/7 guarding, visitor management, and integrated surveillance.',
  energy: 'Power plants, substations, and utility infrastructure with perimeter and internal security.',
  hospitality: 'Hotels and resorts with guest safety, lobby control, and event security.',
  manufacturing: 'Plant security, asset protection, and contractor access governance.',
  oilgas: 'Rig sites, refineries, and hazardous zones with specialized trained personnel.',
  retail: 'Mall, store, and distribution security with shrinkage reduction programs.',
  education: 'Schools and universities with child-safe protocols and campus patrol.',
  government: 'Public buildings and institutions with protocol-driven deployment.',
  realestate: 'Residential towers, commercial complexes, and township security.',
}

export function IndustriesPage() {
  return (
    <>
      <PageHero
        title="Industry Expertise"
        subtitle="Sector-specific security frameworks built on decades of on-ground experience."
        image={images.pages.industries}
      />

      <section className="section-padding max-w-7xl mx-auto">
        <SectionHeading
          title="Industries We Serve"
          subtitle={`From financial infrastructure to critical national assets — ${company.brand} adapts to your risk profile.`}
        />

        <div className="space-y-16">
          {industries.map((industry, i) => {
            const Icon = industry.icon
            return (
              <motion.div
                key={industry.id}
                id={industry.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.03 }}
                className="grid md:grid-cols-[1fr_2fr] gap-8 items-center p-6 md:p-8 rounded-2xl bg-evs-cream border border-slate-100 scroll-mt-28"
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-evs-navy flex items-center justify-center text-evs-gold">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-evs-navy">{industry.name}</h3>
                </div>
                <p className="text-evs-slate leading-relaxed">
                  {industryDetails[industry.id] ??
                    `Comprehensive security solutions tailored for ${industry.name.toLowerCase()} environments.`}
                </p>
              </motion.div>
            )
          })}
        </div>

        <div className="text-center mt-16">
          <Button href="/contact">Discuss Your Industry Needs</Button>
        </div>
      </section>
    </>
  )
}
