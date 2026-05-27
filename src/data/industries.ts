import {
  Building2,
  Plane,
  ShoppingCart,
  Cpu,
  Zap,
  Flame,
  Hotel,
  Factory,
  Store,
  GraduationCap,
  Landmark,
  Home,
  type LucideIcon,
} from 'lucide-react'
import { images } from './images'

export type Industry = {
  id: string
  name: string
  icon: LucideIcon
  image: string
}

export const industries: Industry[] = [
  { id: 'banking', name: 'Banking & Finance', icon: Building2, image: images.industries.banking },
  { id: 'aviation', name: 'Aviation & Ports', icon: Plane, image: images.industries.aviation },
  { id: 'ecommerce', name: 'E-Commerce & Logistics', icon: ShoppingCart, image: images.industries.ecommerce },
  { id: 'it', name: 'IT & ITeS', icon: Cpu, image: images.industries.it },
  { id: 'energy', name: 'Energy & Utilities', icon: Zap, image: images.industries.energy },
  { id: 'hospitality', name: 'Hotel & Hospitality', icon: Hotel, image: images.industries.hospitality },
  { id: 'manufacturing', name: 'Manufacturing', icon: Factory, image: images.industries.manufacturing },
  { id: 'oilgas', name: 'Oil & Gas', icon: Flame, image: images.industries.oilgas },
  { id: 'retail', name: 'Retail', icon: Store, image: images.industries.retail },
  { id: 'education', name: 'Educational Institutions', icon: GraduationCap, image: images.industries.education },
  { id: 'government', name: 'Government Institutions', icon: Landmark, image: images.industries.government },
  { id: 'realestate', name: 'Real Estate', icon: Home, image: images.industries.realestate },
]
