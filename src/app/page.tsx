import { Hero } from '@/components/home/hero'
import { ServicesPreview } from '@/components/home/services-preview'
import { HowItWorks } from '@/components/home/how-it-works'
import { WhyUs } from '@/components/home/why-us'
import { Testimonials } from '@/components/home/testimonials'
import { CTABanner } from '@/components/home/cta-banner'

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <HowItWorks />
      <WhyUs />
      <Testimonials />
      <CTABanner />
    </>
  )
}
