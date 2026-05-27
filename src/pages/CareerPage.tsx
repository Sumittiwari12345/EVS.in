import { motion } from 'framer-motion'
import { PageHero } from '../components/ui/PageHero'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Button } from '../components/ui/Button'
import { company } from '../data/site'
import { images } from '../data/images'
import { GraduationCap, Heart, Award, Users } from 'lucide-react'

const sections = [
  {
    id: 'life',
    icon: Users,
    title: 'Life at EVS',
    text: `Join a culture that values dignity, growth, and teamwork. ${company.brand} offers structured career paths from field operations to regional leadership, with recognition programs and employee welfare initiatives.`,
  },
  {
    id: 'training',
    icon: GraduationCap,
    title: 'Training & Development',
    text: 'Mandatory induction, weapons training where licensed, soft skills, fire safety, first aid, and continuous upskilling through EVS Academy — ensuring every guard meets national standards.',
  },
  {
    id: 'csr',
    icon: Heart,
    title: 'Corporate Social Responsibility',
    text: 'Community health camps, education support for guard families, and environmental initiatives across operating districts — security with social responsibility.',
  },
  {
    id: 'quality',
    icon: Award,
    title: 'Quality Assurance',
    text: 'Mystery audits, client feedback loops, ISO-aligned processes, and real-time SLA dashboards maintain service consistency at every site.',
  },
]

const openings = [
  'Security Supervisor — Mumbai',
  'Facility Manager — Bangalore',
  'E-Surveillance Analyst — Pune',
  'HR Executive — Delhi NCR',
  'Training Instructor — Hyderabad',
]

export function CareerPage() {
  return (
    <>
      <PageHero
        title="Careers at EVS"
        subtitle="Build a meaningful career protecting people, property, and national infrastructure."
        image={images.pages.career}
      />

      {sections.map((section) => {
        const Icon = section.icon
        return (
          <section
            key={section.id}
            id={section.id}
            className={`section-padding scroll-mt-28 ${section.id === 'training' ? 'bg-evs-cream' : 'bg-white'}`}
          >
            <div className="max-w-7xl mx-auto grid lg:grid-cols-[auto_1fr] gap-8 items-start">
              <div className="w-16 h-16 rounded-2xl bg-evs-navy flex items-center justify-center text-evs-gold">
                <Icon className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-evs-navy mb-4">{section.title}</h2>
                <p className="text-evs-slate leading-relaxed max-w-3xl">{section.text}</p>
              </div>
            </div>
          </section>
        )
      })}

      <section className="section-padding bg-evs-navy text-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Open Roles"
            title="Current Openings"
            subtitle="Apply today and become part of India's trusted security workforce."
            light
            align="left"
          />
          <ul className="space-y-4 -mt-6">
            {openings.map((role, i) => (
              <motion.li
                key={role}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-xl bg-white/5 border border-white/10"
              >
                <span className="font-medium">{role}</span>
                <Button href="/contact" variant="outline" className="shrink-0">
                  Apply Now
                </Button>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
