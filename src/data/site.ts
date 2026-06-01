import { images } from './images'

export const company = {
  name: 'EVS',
  fullName: 'Essential Vriddhi Security Services (OPC) Private Limited',
  /** Use for display: EVS (Essential Vriddhi Security Services (OPC) Private Limited) */
  brand: 'EVS (Essential Vriddhi Security Services (OPC) Private Limited)',
  tagline: 'Your Trusted Security Partner',
  phone: '+91 9789727788 / +91 9175988924',
  phoneTel: '+919789727788',
  phoneLabel: 'Emergency Contact',
  helplineTitle: 'Reach Our Services',
  helplineSubtitle: 'Call us directly — 24/7 support for security & surveillance enquiries',
  /** Official company email — all website forms deliver here */
  officialEmail: 'evs.securityservices@gmail.com',
  get email() {
    return this.officialEmail
  },
  branchLabel: 'Corporate Office',
  address: '411, ChennaNayak Paliya, Near Nagsandra Metro Station, Tumkur Road, Banglore, Karnakta-560073',
  logo: '/evs-logo-v2.png',
  founded: '1999',
}

export const heroSlides = [
  {
    id: 'guarding',
    title: 'Manned Guarding',
    description:
      'EVS (Essential Vriddhi Security Services (OPC) Private Limited) delivers premium manned guarding with skilled professionals specializing in patrolling, access control, and surveillance.',
    image: images.hero.guarding,
    cta: 'Explore Security Services',
    link: '/services#guarding',
  },
  {
    id: 'fm',
    title: 'Integrated Facilities Management',
    description:
      'End-to-end facility solutions for banking, hospitality, IT parks, retail, industrial sites, and residential complexes — one partner, complete operational excellence.',
    image: images.hero.facilities,
    cta: 'Facility Management',
    link: '/services#facilities',
  },
  {
    id: 'esurveillance',
    title: 'E-Surveillance Services',
    description:
      'Advanced electronic surveillance with AI-enabled monitoring, remote command centres, and real-time incident response for 24/7 asset protection.',
    image: images.hero.esurveillance,
    cta: 'E-Surveillance Solutions',
    link: '/services#esurveillance',
  },
]

/** Phone numbers to reach each service line */
export const serviceContacts = [
  {
    id: 'guarding',
    title: 'Security Services',
    description: 'Manned guarding, patrol & access control',
    phone: '+91 9789727788 / +91 9175988924',
    phoneTel: '+919789727788',
    availability: '24/7 Emergency Line',
  },
  {
    id: 'facilities',
    title: 'Facility Management',
    description: 'IFM, housekeeping & campus operations',
    phone: '+91 9789727788 / +91 9175988924',
    phoneTel: '+919789727788',
    availability: 'Mon–Sat · 9 AM – 6 PM',
  },
  {
    id: 'esurveillance',
    title: 'E-Surveillance',
    description: 'CCTV monitoring & command centre',
    phone: '+91 9789727788 / +91 9175988924',
    phoneTel: '+919789727788',
    availability: '24/7 Command Centre',
  },
]

export const stats = [
  { label: 'Unique Clients', value: 300, suffix: '+' },
  { label: 'Employees Deployed', value: 4000, suffix: '+' },
  { label: 'Sites Secured', value: 6000, suffix: '+' },
  { label: 'Regional Offices', value: 10, suffix: '+' },
  { label: 'Branches', value: 40, suffix: '+' },
  { label: 'Districts Covered', value: 230, suffix: '+' },
]

export const highlights = [
  {
    title: 'Excellence Certified 2025-2026',
    subtitle: 'Most Preferred Workplace',
    detail: 'Awarded by National Workforce Council',
  },
  {
    title: 'Zero Litigation',
    subtitle: 'Compliant Workforce',
    detail: 'Full adherence to labour laws and state security board regulations',
  },
  {
    title: 'Pan-India Reach',
    subtitle: 'Nationwide Coverage',
    detail: '10+ branches, 20+ regional offices, and 24/7 command centres',
  },
]
