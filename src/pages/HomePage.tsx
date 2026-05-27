import { HeroCarousel } from '../components/home/HeroCarousel'
import { TaglineBanner } from '../components/home/TaglineBanner'
import { MainHero } from '../components/home/MainHero'
import { IndustriesSection } from '../components/home/IndustriesSection'
import { VisionMission } from '../components/home/VisionMission'
import { StatsSection } from '../components/home/StatsSection'
import { AboutPreview } from '../components/home/AboutPreview'
import { ReachServicesSection } from '../components/home/ReachServicesSection'
import { ContactCTA } from '../components/home/ContactCTA'

export function HomePage() {
  return (
    <>
      <HeroCarousel />
      <TaglineBanner />
      <MainHero />
      <IndustriesSection />
      <VisionMission />
      <StatsSection />
      <AboutPreview />
      <ReachServicesSection />
      <ContactCTA />
    </>
  )
}
