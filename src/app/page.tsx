import Hero from '@/components/Hero'
import Work from '@/components/Work'
import Pricing from '../components/Pricing'
import Benefits from '@/components/Benefits'
import Founder from '@/components/Founder'
import About from '@/components/About'
import FAQ from '@/components/FAQ'
import Contact from '@/components/Contact'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <Benefits />
      <Founder />
      <About />
      <Pricing compact />
      <Work />
      <FAQ />
      <Contact />
    </div>
  )
}
