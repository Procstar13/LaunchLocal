import Hero from '@/components/Hero'
import Pricing from '../components/Pricing'
import Benefits from '@/components/Benefits'
import Founder from '@/components/Founder'
import About from '@/components/About'
import MarketingResearchSection from '@/components/MarketingResearchSection'
import FAQ from '@/components/FAQ'
import Contact from '@/components/Contact'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <Benefits />
      <Founder />
      <About />
      <MarketingResearchSection compact />
      <Pricing compact />
      <FAQ />
      <Contact />
    </div>
  )
}
