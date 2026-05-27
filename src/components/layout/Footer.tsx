import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { footerContactLinks, footerLinks } from '../../data/navigation'
import { company, stats } from '../../data/site'
import { Logo } from '../ui/Logo'

export function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="bg-evs-navy text-slate-300">
      <div className="section-padding max-w-7xl mx-auto pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          <div className="lg:col-span-2">
            <div className="mb-6">
              <Logo size="lg" light link />
              <p className="text-sm text-slate-400 mt-3">Trusted Nationwide Since {company.founded}</p>
            </div>
            <p className="text-sm leading-relaxed mb-6 max-w-sm">
              Delivering integrated physical security, facility management, and e-surveillance
              solutions with integrity, innovation, and uncompromising compliance.
            </p>
            <div className="space-y-3 text-sm">
              <a href={`tel:${company.phoneTel}`} className="flex items-start gap-3 hover:text-evs-gold transition-colors">
                <Phone className="w-4 h-4 text-evs-gold shrink-0 mt-0.5" />
                <span>
                  <span className="block text-slate-400 text-xs">{company.phoneLabel}</span>
                  {company.phone}
                </span>
              </a>
              <a href={`mailto:${company.email}`} className="flex items-center gap-3 hover:text-evs-gold transition-colors">
                <Mail className="w-4 h-4 text-evs-gold shrink-0" />
                {company.email}
              </a>
              <p className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-evs-gold shrink-0 mt-0.5" />
                <span>
                  <span className="block text-slate-400 text-xs mb-0.5">{company.branchLabel}</span>
                  {company.address}
                </span>
              </p>
            </div>
            <ClientCountNote />
          </div>

          <FooterColumn title="Contact" links={footerContactLinks} />
          <FooterColumn title="About" links={footerLinks.about} />
          <FooterColumn title="Services" links={footerLinks.services} />
          <div className="space-y-8">
            <FooterColumn title="Human Resources" links={footerLinks.hr} />
            <FooterColumn title="Industry" links={footerLinks.industries.slice(0, 6)} />
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} {company.fullName}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={scrollTop}
            className="flex items-center gap-2 text-sm text-evs-gold hover:text-white transition-colors"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
            Back to top
          </button>
        </div>
      </div>

      <FooterContactFab />
    </footer>
  )
}

function FooterContactFab() {
  const [revealed, setRevealed] = useState(false)

  if (!revealed) {
    return (
      <button
        type="button"
        onClick={() => setRevealed(true)}
        className="fixed bottom-6 right-6 z-40 bg-evs-gold text-evs-navy font-bold text-sm px-5 py-3 rounded-full shadow-xl shadow-evs-gold/30 hover:scale-105 transition-transform hidden md:flex items-center gap-2"
      >
        Contact Us
      </button>
    )
  }

  return (
    <a
      href={`tel:${company.phoneTel}`}
      className="fixed bottom-6 right-6 z-40 bg-evs-navy text-evs-gold font-bold text-sm px-5 py-3 rounded-full shadow-xl hover:scale-105 transition-transform hidden md:flex items-center gap-2"
    >
      <Phone className="w-4 h-4" />
      {company.phone}
    </a>
  )
}

function ClientCountNote() {
  const clients = stats.find((s) => s.label === 'Unique Clients')
  if (!clients) return null
  return (
    <p className="text-[11px] text-slate-500 font-normal mt-4">
      {clients.value.toLocaleString('en-IN')}
      {clients.suffix} clients trust {company.name}
    </p>
  )
}

function FooterColumn({
  title,
  links,
}: {
  title: string
  links: { label: string; href: string }[]
}) {
  return (
    <div>
      <h4 className="font-display font-semibold text-white mb-4">{title}</h4>
      <ul className="space-y-2 text-sm">
        {links.map((link) => (
          <li key={link.href}>
            {link.href.startsWith('tel:') ? (
              <a href={link.href} className="hover:text-evs-gold transition-colors">
                {link.label}
              </a>
            ) : (
              <Link to={link.href} className="hover:text-evs-gold transition-colors">
                {link.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
