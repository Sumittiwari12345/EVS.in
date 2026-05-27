export type NavItem = {
  label: string
  href?: string
  children?: { label: string; href: string }[]
}

export const mainNav: NavItem[] = [
  {
    label: 'About Us',
    children: [
      { label: 'About EVS', href: '/about' },
      { label: 'Leadership Team', href: '/about#leadership' },
      { label: 'Vision, Mission & Values', href: '/about#vision' },
      { label: 'Innovation & Technology', href: '/about#innovation' },
      { label: 'Accreditations', href: '/about#accreditations' },
      { label: 'Corporate', href: '/about#corporate' },
    ],
  },
  {
    label: 'Our Services',
    children: [
      { label: 'Security Services', href: '/services#guarding' },
      { label: 'Integrated Facilities Management', href: '/services#facilities' },
      { label: 'E-Surveillance Services', href: '/services#esurveillance' },
    ],
  },
  {
    label: 'Industry Expertise',
    children: [
      { label: 'Banking & Finance', href: '/industries#banking' },
      { label: 'IT & ITeS', href: '/industries#it' },
      { label: 'Aviation & Ports', href: '/industries#aviation' },
      { label: 'E-Commerce & Logistics', href: '/industries#ecommerce' },
      { label: 'Energy & Utilities', href: '/industries#energy' },
      { label: 'Oil & Gas', href: '/industries#oilgas' },
      { label: 'Hotel & Hospitality', href: '/industries#hospitality' },
      { label: 'Manufacturing', href: '/industries#manufacturing' },
      { label: 'Retail', href: '/industries#retail' },
      { label: 'Real Estate', href: '/industries#realestate' },
      { label: 'Educational Institutions', href: '/industries#education' },
      { label: 'Government Institutions', href: '/industries#government' },
    ],
  },
  {
    label: 'Human Resource',
    children: [
      { label: 'Life at EVS', href: '/career#life' },
      { label: 'Training & Development', href: '/career#training' },
      { label: 'Corporate Social Responsibility', href: '/career#csr' },
      { label: 'Quality Assurance', href: '/career#quality' },
    ],
  },
  { label: 'Career', href: '/career' },
]

export const footerContactLinks = [{ label: 'Send Enquiry', href: '/contact' }]

export const footerLinks = {
  about: mainNav[0].children ?? [],
  services: mainNav[1].children ?? [],
  hr: mainNav[3].children ?? [],
  industries: mainNav[2].children ?? [],
}
