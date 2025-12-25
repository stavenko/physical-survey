import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { HeroSection } from '@/components/landing/HeroSection'
import { SocialProofSection } from '@/components/landing/SocialProofSection'
import { ExpertiseSection } from '@/components/landing/ExpertiseSection'
import { ComfortSection } from '@/components/landing/ComfortSection'
import { UrgencySection } from '@/components/landing/UrgencySection'
import { AnimateOnScroll } from '@/components/ui/AnimateOnScroll'

export function Landing() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero is above the fold - no animation needed */}
        <HeroSection />

        <AnimateOnScroll>
          <SocialProofSection />
        </AnimateOnScroll>

        <AnimateOnScroll>
          <ExpertiseSection />
        </AnimateOnScroll>

        <AnimateOnScroll>
          <ComfortSection />
        </AnimateOnScroll>

        <AnimateOnScroll>
          <UrgencySection />
        </AnimateOnScroll>
      </main>

      <Footer />
    </div>
  )
}
