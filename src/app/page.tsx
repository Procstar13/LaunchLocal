import Hero from '@/components/Hero'
import Pricing from '../components/Pricing'
import Benefits from '@/components/Benefits'
import Founder from '@/components/Founder'
import About from '@/components/About'
import FAQ from '@/components/FAQ'
import NewsletterSignup from '@/components/NewsletterSignup'
import Contact from '@/components/Contact'
import { isNewsletterEnabled } from '@/config/site'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <Benefits />
      <Founder />
      <About />
      <Pricing compact />
      <FAQ />
      {isNewsletterEnabled() && <NewsletterSignup />}
      <Contact />
    </div>
  )
}
