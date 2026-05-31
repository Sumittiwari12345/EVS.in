/** Image paths: local files in /public/images (work offline) */

const local = (file: string) => `/images/${file}`

export const LOCAL_FALLBACK = local('hero-guarding.jpg')

/** Unsplash URLs — used for services if you prefer live web photos */
const remote = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=85`

export const images = {
  hero: {
    guarding: local('ai-hero-guarding-evs-uniform.png'),
    facilities: local('ai-hero-facilities-evs-uniform.png'),
    esurveillance: local('ai-hero-cctv-evs-uniform.png'),
  },
  home: {
    main: local('ai-home-team-evs-uniform.png'),
    contact: local('ai-event-security-evs-uniform.png'),
  },
  pages: {
    about: local('ai-home-team-evs-uniform.png'),
    aboutTech: local('ai-hero-cctv-evs-uniform.png'),
    services: local('ai-hero-facilities-evs-uniform.png'),
    industries: local('industry-banking.jpg'),
    career: local('ai-home-team-evs-uniform.png'),
    contact: local('ai-event-security-evs-uniform.png'),
  },
  service: {
    guarding: local('ai-hero-guarding-evs-uniform.png'),
    facilities: local('ai-hero-facilities-evs-uniform.png'),
    esurveillance: local('ai-hero-cctv-evs-uniform.png'),
    /** Internet backup for service pages */
    remote: {
      guarding: remote('1521791136064-7986c2920216', 900),
      facilities: remote('1486406146926-c627a92ad1ab', 900),
      esurveillance: remote('1557597774-9d2713ac0c8c', 900),
    },
  },
  industries: {
    banking: local('industry-banking.jpg'),
    aviation: local('industry-aviation.jpg'),
    ecommerce: local('industry-logistics.jpg'),
    it: local('industry-it.jpg'),
    energy: local('industry-energy.jpg'),
    hospitality: local('industry-hotel.jpg'),
    manufacturing: local('industry-factory.jpg'),
    oilgas: local('industry-oilgas.jpg'),
    retail: local('industry-retail.jpg'),
    education: local('industry-education.jpg'),
    government: local('industry-government.jpg'),
    realestate: local('industry-realestate.jpg'),
  },
} as const

export function getServiceImage(id: string): string {
  const key = id as keyof typeof images.service.remote
  return images.service.remote[key] ?? images.service.guarding
}
