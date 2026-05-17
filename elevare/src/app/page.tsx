import HeroSection from '@/components/sections/HeroSection'
import StatsBar from '@/components/sections/StatsBar'
import ServicesPreview from '@/components/sections/ServicesPreview'
import TechMarquee from '@/components/sections/TechMarquee'
import HowWeWork from '@/components/sections/HowWeWork'
import Testimonials from '@/components/sections/Testimonials'
import BlogPreview from '@/components/sections/BlogPreview'
import CTABanner from '@/components/sections/CTABanner'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      {/* <StatsBar /> */}
      <ServicesPreview />
      <TechMarquee />
      <HowWeWork />
      <Testimonials />
      <BlogPreview />
      <CTABanner />
    </>
  )
}
