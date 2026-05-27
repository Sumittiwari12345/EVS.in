import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import { PageHero } from '../components/ui/PageHero'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Button } from '../components/ui/Button'
import { company } from '../data/site'
import { images } from '../data/images'
import { contactInbox, submitContactForm } from '../lib/submitContactForm'

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')
    setSending(true)

    const fd = new FormData(e.currentTarget)
    const result = await submitContactForm({
      name: String(fd.get('name') ?? ''),
      email: String(fd.get('email') ?? ''),
      phone: String(fd.get('phone') ?? ''),
      service: String(fd.get('service') ?? ''),
      message: String(fd.get('message') ?? ''),
      source: 'contact-page',
    })

    setSending(false)
    if (result.ok) {
      setSubmitted(true)
    } else {
      setError(result.error)
    }
  }

  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle={`${company.brand} — speak with our security consultants for tailored proposals and site assessments.`}
        image={images.pages.contact}
      />

      <section className="section-padding max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <SectionHeading eyebrow="Reach Us" title="We're Here to Help" align="left" />
            <div className="space-y-6">
              <ContactItem
                icon={Phone}
                label={company.phoneLabel}
                value={company.phone}
                href={`tel:${company.phoneTel}`}
              />
              <ContactItem icon={Mail} label="Email" value={company.email} href={`mailto:${company.email}`} />
              <ContactItem icon={MapPin} label={company.branchLabel} value={company.address} />
              <ContactItem
                icon={Clock}
                label="Support Hours"
                value="24/7 Command Centres · Mon–Sat 9AM–6PM (Corporate)"
              />
            </div>
            <p className="text-sm text-evs-slate">
              Official email:{' '}
              <a href={`mailto:${contactInbox}`} className="text-evs-teal font-medium hover:underline">
                {contactInbox}
              </a>
              <br />
              <span className="text-xs mt-1 inline-block">
                Form messages are delivered directly to this inbox.
              </span>
            </p>
          </div>

          <div className="lg:col-span-3 bg-evs-cream rounded-2xl p-8 md:p-10 border border-slate-100">
            {submitted ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
                <h3 className="text-2xl font-bold text-evs-navy mb-2">Message Received</h3>
                <p className="text-evs-slate">
                  Your enquiry was sent directly to <strong>{contactInbox}</strong>. We will respond within
                  one business day.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="text-xl font-bold text-evs-navy mb-6">Send a Message</h3>
                {error && (
                  <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-4 py-3">
                    {error}
                  </p>
                )}
                <div className="grid sm:grid-cols-2 gap-4">
                  <input required name="name" type="text" placeholder="Full Name *" className="form-input" />
                  <input required name="email" type="email" placeholder="Email *" className="form-input" />
                </div>
                <input name="phone" type="tel" placeholder="Phone" className="form-input w-full" />
                <select required name="service" className="form-input w-full" defaultValue="">
                  <option value="" disabled>
                    Service Interest *
                  </option>
                  <option value="Security Services">Security Services</option>
                  <option value="Facilities Management">Facilities Management</option>
                  <option value="E-Surveillance">E-Surveillance</option>
                  <option value="Other">Other</option>
                </select>
                <textarea
                  required
                  name="message"
                  rows={5}
                  placeholder="Your message *"
                  className="form-input w-full resize-none"
                />
                <Button type="submit" disabled={sending}>
                  {sending ? 'Sending…' : 'Submit Enquiry'}
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

function ContactItem({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Phone
  label: string
  value: string
  href?: string
}) {
  const content = href ? (
    <a href={href} className="text-evs-teal hover:underline">
      {value}
    </a>
  ) : (
    <p className="text-evs-slate">{value}</p>
  )

  return (
    <div className="flex gap-4">
      <div className="w-12 h-12 rounded-lg bg-evs-navy flex items-center justify-center shrink-0">
        <Icon className="w-5 h-5 text-evs-gold" />
      </div>
      <div>
        <p className="font-semibold text-evs-navy text-sm">{label}</p>
        <div className="mt-1 text-sm">{content}</div>
      </div>
    </div>
  )
}
