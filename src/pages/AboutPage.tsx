import { motion } from 'framer-motion'
import { AnimatedImage } from '../components/ui/AnimatedImage'
import { Button } from '../components/ui/Button'
import { PageHero } from '../components/ui/PageHero'
import { SectionHeading } from '../components/ui/SectionHeading'
import { images } from '../data/images'
import { company, highlights } from '../data/site'

const leadership = [
  { name: 'Arvind Singh Chauhan', role: 'Chief Operating Officer', bio: 'Driving operational excellence, compliance, and client satisfaction at scale.' },
  { name: 'Maj. Moni Singh (Retd)', role: 'Managing Director', bio: 'Leading EVS with vision, strategy, and commitment to nationwide security excellence.' },
  { name: 'Ravi Mishra', role: 'Managing Director', bio: 'Overseeing operations and ensuring service delivery across all secured sites.' },
]

export function AboutPage() {
  return (
    <>
      <PageHero
        title="About EVS"
        subtitle={`${company.brand} — pioneers of integrated security and facility management in India.`}
        image={images.pages.about}
      />

      <section className="section-padding max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Our Story"
          title="Pioneers of Security Services in India"
          subtitle={`Established in ${company.founded}, ${company.brand} is a CRISIL-rated organisation with PSARA licenses across all states and union territories.`}
          align="left"
        />
        <div className="grid lg:grid-cols-2 gap-12 -mt-4">
          <p className="text-evs-slate leading-relaxed">
            {company.brand} has grown from a Bengaluru-focused guarding
            company into a pan-India leader in physical security, integrated facility management, and
            electronic surveillance. Our workforce of 20+ trained professionals protects critical
            assets in banking, aviation, IT, energy, hospitality, manufacturing, retail, education,
            and government sectors.
          </p>
          <p className="text-evs-slate leading-relaxed">
            We combine SOP-driven field operations with technology-enabled command centres, ensuring
            clients receive measurable SLAs, audit-ready documentation, and responsive escalation
            pathways — 24 hours a day, 365 days a year.
          </p>
        </div>
      </section>

      <section id="vision" className="section-padding bg-evs-cream">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
            <h3 className="text-2xl font-bold text-evs-navy mb-4">Vision</h3>
            <p className="text-evs-slate leading-relaxed">
              To set the benchmark for security excellence by providing world-class protection services that inspire confidence, ensure safety, and enable organizations to operate without compromise.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
            <h3 className="text-2xl font-bold text-evs-navy mb-4">Mission</h3>
            <p className="text-evs-slate leading-relaxed">
              Our mission is to provide an outstanding level of service, excellence and expertise in the Security and Integrated Facility Management Services to our clients. To always bear in mind that behind every transaction, there is always a person or family involved. To act in the best interest of our clients at all times, by offering unquestionable ethics on all transactions and to develop long-lasting relationships with our clients by offering exceptional service and utmost customer satisfaction.
            </p>
          </div>
        </div>
      </section>

      <section id="leadership" className="section-padding max-w-7xl mx-auto">
        <SectionHeading eyebrow="Leadership" title="Leadership Team" />
        <div className="grid md:grid-cols-3 gap-8">
          {leadership.map((person, i) => (
            <motion.div
              key={person.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-evs-cream rounded-2xl p-8 text-center border border-slate-100"
            >
              <div className="w-20 h-20 rounded-full bg-evs-navy mx-auto mb-4 flex items-center justify-center text-evs-gold font-display font-bold text-2xl">
                {person.name
                  .split(' ')
                  .map((word) => word.replace(/[^A-Za-z]/g, ''))
                  .filter(Boolean)
                  .map((word) => word[0])
                  .join('')}
              </div>
              <h4 className="font-bold text-evs-navy text-lg">{person.name}</h4>
              <p className="text-evs-teal text-sm font-medium mb-3">{person.role}</p>
              <p className="text-evs-slate text-sm">{person.bio}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="innovation" className="section-padding bg-evs-navy text-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeading
              eyebrow="Technology"
              title="Innovation & Technology"
              subtitle=" digital patrol logs, and centralized incident management."
              light
              align="left"
            />
            <ul className="space-y-3 text-slate-300 -mt-6">
              <li>• Central monitoring stations with geo-tagged response</li>
              <li>• Biometric access integration & visitor management</li>
              <li>• Real-time dashboards for client SLA tracking</li>
            </ul>
          </div>
          <AnimatedImage
            src={images.pages.aboutTech}
            alt="Security operations centre"
            wrapperClassName="rounded-2xl shadow-2xl aspect-[4/3] w-full"
          />
        </div>
      </section>

      <section id="accreditations" className="section-padding max-w-7xl mx-auto">
        <SectionHeading eyebrow="Trust" title="Accreditations & Compliance" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {['CRISIL MSE-1 Rated', 'ISO 9001:2015', 'PSARA — All States', 'OHSAS Compliant'].map((badge) => (
            <div
              key={badge}
              className="text-center p-6 rounded-xl border-2 border-evs-gold/30 bg-evs-cream font-semibold text-evs-navy"
            >
              {badge}
            </div>
          ))}
        </div>
      </section>

      <section id="corporate" className="section-padding bg-evs-cream">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Corporate"
            title="Corporate"
            subtitle="Transparent policies, ethical conduct, and professional standards at every level."
            align="left"
          />
          <div className="grid md:grid-cols-3 gap-6 -mt-4">
            {highlights.map((h) => (
              <div key={h.title} className="bg-white p-6 rounded-xl shadow-sm">
                <h4 className="font-bold text-evs-navy">{h.title}</h4>
                <p className="text-evs-teal text-sm mt-1">{h.subtitle}</p>
                <p className="text-evs-slate text-sm mt-2">{h.detail}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Button href="/contact">Partner With EVS</Button>
          </div>
        </div>
      </section>
    </>
  )
}
