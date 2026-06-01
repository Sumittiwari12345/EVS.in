import { ChevronDown, Menu, Phone, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { mainNav } from '../../data/navigation'
import { company, stats } from '../../data/site'
import { ContactUsChip, ContactUsNav } from '../ui/ContactUsChip'
import { Logo } from '../ui/Logo'

const clientStat = stats.find((s) => s.label === 'Unique Clients')

export function Header() {
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [mobileSection, setMobileSection] = useState<string | null>(null)
  const [topBarRevealed, setTopBarRevealed] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  useEffect(() => {
    setMobileOpen(false)
    setMobileSection(null)
    setOpenDropdown(null)
  }, [location.pathname, location.hash])

  const clientLine = clientStat
    ? `${clientStat.value.toLocaleString('en-IN')}${clientStat.suffix} clients`
    : ''

  const toggleMobileMenu = () => {
    setMobileOpen((open) => {
      if (open) setMobileSection(null)
      return !open
    })
  }

  return (
    <>
      <div className="bg-evs-navy text-white text-sm py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <span className="text-evs-gold font-medium">{company.tagline}</span>
          <div className="flex items-center gap-4 text-xs">
            {!topBarRevealed ? (
              <button
                type="button"
                onClick={() => setTopBarRevealed(true)}
                className="hover:text-evs-gold transition-colors font-medium"
              >
                Contact Us
              </button>
            ) : (
              <a
                href={`tel:${company.phoneTel}`}
                className="flex items-center gap-2 hover:text-evs-gold transition-colors text-sm"
              >
                <Phone className="w-4 h-4" />
                {company.phone}
              </a>
            )}
            {clientLine && topBarRevealed && (
              <span className="text-slate-400 font-normal border-l border-white/20 pl-4">
                {clientLine}
              </span>
            )}
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 transition-all duration-300 relative ${
          scrolled
            ? 'bg-white/95 backdrop-blur-xl shadow-2xl shadow-evs-navy/10 border-b border-slate-100'
            : 'bg-white/80 backdrop-blur-lg border-b border-slate-50'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <Logo size="md" className="min-w-0 max-w-[58%] sm:max-w-none" onClick={() => setMobileOpen(false)} />

            <nav className="hidden xl:flex items-center gap-1">
              {mainNav.map((item) =>
                item.children ? (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(item.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <button
                      type="button"
                      className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-evs-navy hover:text-evs-teal transition-colors rounded-lg"
                    >
                      {item.label}
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${openDropdown === item.label ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {openDropdown === item.label && (
                      <div className="absolute top-full left-0 pt-2 w-64">
                        <div className="bg-white rounded-xl shadow-xl border border-slate-100 py-2">
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              to={child.href}
                              className="block px-4 py-2.5 text-sm text-slate-600 hover:bg-evs-cream hover:text-evs-navy transition-colors"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <NavLink
                    key={item.label}
                    to={item.href!}
                    className={({ isActive }) =>
                      `px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                        isActive ? 'text-evs-teal' : 'text-evs-navy hover:text-evs-teal'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ),
              )}
              <ContactUsNav />
            </nav>

            <div className="hidden lg:flex xl:hidden items-center">
              <ContactUsChip />
            </div>

            <button
              type="button"
              className="xl:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg text-evs-navy hover:bg-evs-cream focus:outline-none focus-visible:ring-2 focus-visible:ring-evs-gold"
              onClick={toggleMobileMenu}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <>
          <div
            className="xl:hidden absolute left-0 right-0 top-full h-screen bg-evs-navy/40 backdrop-blur-sm z-[80]"
            onClick={() => {
              setMobileOpen(false)
              setMobileSection(null)
            }}
            aria-hidden="true"
          />
          <div
            id="mobile-navigation"
            className="xl:hidden absolute left-0 right-0 top-full z-[90] max-h-[calc(100vh-4rem)] overflow-y-auto bg-white pb-8 shadow-2xl border-t border-slate-100"
          >
            <nav className="px-4 py-4 space-y-2">
              <Link
                to="/"
                className="block py-3 font-semibold text-evs-navy border-b border-slate-100"
                onClick={() => {
                  setMobileOpen(false)
                  setMobileSection(null)
                }}
              >
                Home
              </Link>
              {mainNav.map((item) =>
                item.children ? (
                  <div key={item.label} className="border-b border-slate-100 pb-2">
                    <button
                      type="button"
                      className="flex w-full items-center justify-between py-3 text-left font-semibold text-evs-navy"
                      onClick={() =>
                        setMobileSection((current) => (current === item.label ? null : item.label))
                      }
                      aria-expanded={mobileSection === item.label}
                    >
                      {item.label}
                      <ChevronDown
                        className={`w-5 h-5 transition-transform ${
                          mobileSection === item.label ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {mobileSection === item.label && (
                      <div className="pl-3 pb-2 space-y-1">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            to={child.href}
                            className="block rounded-lg px-3 py-2 text-sm text-evs-slate hover:bg-evs-cream hover:text-evs-navy"
                            onClick={() => {
                              setMobileOpen(false)
                              setMobileSection(null)
                            }}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={item.label}
                    to={item.href!}
                    className="block py-3 font-semibold text-evs-navy border-b border-slate-100"
                    onClick={() => {
                      setMobileOpen(false)
                      setMobileSection(null)
                    }}
                  >
                    {item.label}
                  </Link>
                ),
              )}
              <div className="pt-4 border-t border-slate-100 mt-2">
                <ContactUsChip block />
                <Link
                  to="/contact"
                  className="block text-center text-xs text-evs-slate mt-3 hover:text-evs-teal"
                  onClick={() => {
                    setMobileOpen(false)
                    setMobileSection(null)
                  }}
                >
                  Or send an enquiry form
                </Link>
              </div>
            </nav>
          </div>
          </>
        )}
      </header>
    </>
  )
}
