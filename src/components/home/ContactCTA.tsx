import { motion } from 'framer-motion'
import { useState, type FormEvent } from 'react'
import { images } from '../../data/images'
import { company, stats } from '../../data/site'
import { contactInbox, submitContactForm } from '../../lib/submitContactForm'
import { AnimatedImage } from '../ui/AnimatedImage'
import { Button } from '../ui/Button'
import { SectionHeading } from '../ui/SectionHeading'

const clientStat = stats.find((s) => s.label === 'Unique Clients')

export function ContactCTA() {
  const [rating, setRating] = useState(0)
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
      message: String(fd.get('message') ?? ''),
      urgency: rating || undefined,
      source: 'home-page',
    })

    setSending(false)
    if (result.ok) {
      setSubmitted(true)
    } else {
      setError(result.error)
    }
  }

  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative rounded-2xl overflow-hidden aspect-video lg:aspect-auto lg:min-h-[400px]">
            <AnimatedImage
              src={images.home.contact}
              alt="Business consultation"
              wrapperClassName="absolute inset-0 w-full h-full"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/60 backdrop-blur-sm flex items-center justify-center p-8">
              <div className="text-center text-white">
                <p className="text-evs-gold font-bold uppercase tracking-widest text-sm mb-2">
                  Looking for the best in business?
                </p>
                <h3 className="text-3xl md:text-4xl font-bold">
                  Securing Infrastructure.
                  <br />
                  Ensuring Peace of Mind.
                </h3>
              </div>
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="Contact"
              title="Get in Touch"
              subtitle={`Tell us about your requirements. Messages are sent directly to our official email: ${contactInbox}`}
              align="left"
            />

            <p className="text-[11px] text-slate-500 font-normal -mt-8 mb-6">
              Click <strong>Contact Us</strong> in the header to view our number.
              {clientStat && (
                <>
                  {' '}
                  · {clientStat.value.toLocaleString('en-IN')}
                  {clientStat.suffix} clients
                </>
              )}
              {' '}
              ·{' '}
              <a href="/contact" className="text-evs-teal hover:underline">
                send enquiry
              </a>
            </p>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-evs-cream rounded-xl p-8 text-center"
              >
                <p className="text-evs-navy font-semibold text-lg mb-2">Thank you for reaching out!</p>
                <p className="text-evs-slate">
                  Your message was sent directly to our official inbox{' '}
                  <strong>{contactInbox}</strong>. We will contact you shortly.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-4 py-3">
                    {error}
                  </p>
                )}
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    required
                    name="name"
                    type="text"
                    placeholder="Full Name *"
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-evs-teal focus:ring-2 focus:ring-evs-teal/20 outline-none transition"
                  />
                  <input
                    required
                    name="email"
                    type="email"
                    placeholder="Email *"
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-evs-teal focus:ring-2 focus:ring-evs-teal/20 outline-none transition"
                  />
                </div>
                <input
                  name="phone"
                  type="tel"
                  placeholder="Phone"
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-evs-teal focus:ring-2 focus:ring-evs-teal/20 outline-none transition"
                />
                <textarea
                  required
                  name="message"
                  rows={4}
                  placeholder="How can we help you? *"
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-evs-teal focus:ring-2 focus:ring-evs-teal/20 outline-none transition resize-none"
                />
                <div>
                  <p className="text-sm text-evs-slate mb-2">Rate your urgency (optional)</p>
                  <div className="flex flex-wrap gap-2">
                    {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setRating(n)}
                        className={`w-8 h-8 rounded-full text-xs font-medium transition-colors ${
                          n <= rating
                            ? 'bg-evs-gold text-evs-navy'
                            : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-evs-slate mt-1">{rating} / 10</p>
                </div>
                <Button type="submit" className="w-full sm:w-auto" disabled={sending}>
                  {sending ? 'Sending…' : 'Submit'}
                </Button>
              </form>
            )}

            <div className="mt-10 pt-8 border-t border-slate-100 grid sm:grid-cols-3 gap-6 text-sm">
              <div>
                <p className="font-semibold text-evs-navy mb-1">{company.phoneLabel}</p>
                <a href={`tel:${company.phoneTel}`} className="text-evs-teal hover:underline">
                  {company.phone}
                </a>
              </div>
              <div>
                <p className="font-semibold text-evs-navy mb-1">Email</p>
                <a href={`mailto:${company.email}`} className="text-evs-teal hover:underline break-all">
                  {company.email}
                </a>
              </div>
              <div className="sm:col-span-1">
                <p className="font-semibold text-evs-navy mb-1">{company.branchLabel}</p>
                <p className="text-evs-slate">{company.address}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
