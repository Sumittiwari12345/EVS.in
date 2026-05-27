import { Shield, Building, Camera } from 'lucide-react'

export const services = [
  {
    id: 'guarding',
    icon: Shield,
    title: 'Security Services',
    subtitle: 'Manned Guarding & Physical Security',
    description:
      'Trained security personnel for access control, VIP protection, event security, warehouse guarding, and rapid response — backed by SOP-driven operations and continuous supervision.',
    features: [
      'Armed & unarmed guarding',
      'Patrol & perimeter control',
      'Event & executive protection',
      'Emergency response teams',
    ],
  },
  {
    id: 'facilities',
    icon: Building,
    title: 'Integrated Facilities Management',
    subtitle: 'Operations, Housekeeping & Support',
    description:
      'Comprehensive IFM covering housekeeping, technical maintenance, pest control, landscaping, and workplace services — tailored for corporate campuses and critical facilities.',
    features: [
      'Soft & technical services',
      'Campus operations management',
      'Vendor & SLA governance',
      'Sustainability programs',
    ],
  },
  {
    id: 'esurveillance',
    icon: Camera,
    title: 'E-Surveillance Services',
    subtitle: 'Smart Monitoring & Command Centres',
    description:
      'CCTV, access control integration, AI analytics, and central monitoring stations delivering proactive threat detection and documented incident workflows.',
    features: [
      '24/7 remote monitoring',
      'AI-enabled analytics',
      'Mobile alert escalation',
      'Audit-ready reporting',
    ],
  },
]
