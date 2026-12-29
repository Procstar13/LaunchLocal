import Hero from '@/components/Hero'
import Work from '@/components/Work'
import Pricing from '../components/Pricing'
import Benefits from '@/components/Benefits'
import About from '@/components/About'
import FAQ from '@/components/FAQ'
import NewsletterSignup from '@/components/NewsletterSignup'
import Contact from '@/components/Contact'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <Benefits />
      <About />
      <Pricing />
      <Work />
      <FAQ />
      <NewsletterSignup />
      <Contact />
    </div>
  )
}
