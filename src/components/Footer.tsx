import Link from 'next/link'
import { isNewsletterEnabled, siteConfig } from '@/config/site'
import BookCallLink from '@/components/BookCallLink'
import BrandMark from '@/components/BrandMark'

export default function Footer() {
  return (
    <footer className="border-t border-line bg-section-bg">
      <div className="page-shell py-10">
        <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr_0.7fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2" aria-label={`${siteConfig.name} home`}>
              <BrandMark size={40} />
              <span className="font-display text-2xl font-extrabold tracking-[-0.045em] text-text-primary">{siteConfig.name}</span>
            </Link>
            <p className="mt-4 max-w-sm text-base leading-7 text-text-secondary">
              Practical AI education, business process audits, and custom implementations for Gilbert, Phoenix, and nearby Arizona businesses.
            </p>
            {isNewsletterEnabled() && (
              <>
                <p className="mt-5 max-w-sm text-sm leading-6 text-text-secondary">
                  Get <span className="font-semibold text-text-primary">The Lever</span>, short emails on practical AI for small businesses.
                </p>
                <Link href="/newsletter" className="mt-3 inline-flex min-h-11 items-center border-b border-text-primary pb-1 text-sm font-bold text-text-primary hover:text-accent-strong">
                  Subscribe to the newsletter
                </Link>
              </>
            )}
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-text-muted">Explore</h2>
            <nav className="mt-4 flex flex-col gap-3 text-sm font-semibold text-text-secondary">
              <Link href="/automations" className="hover:text-text-primary">Business Systems & Automation</Link>
              <Link href="/#process" className="hover:text-text-primary">Our process</Link>
              <Link href="/pricing" className="hover:text-text-primary">Website services</Link>
              <Link href="/ai-education" className="hover:text-text-primary">AI Education</Link>
              <Link href="/marketing-research" className="hover:text-text-primary">Marketing &amp; Ad Research</Link>
              {isNewsletterEnabled() && (
                <Link href="/newsletter" className="hover:text-text-primary">Newsletter</Link>
              )}
              <Link href="/website-tune-up" className="hover:text-text-primary">Website Tune-Up</Link>
              <Link href="/book" className="hover:text-text-primary">Book a call</Link>
            </nav>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-text-muted">Start here</h2>
            <p className="mt-4 text-sm leading-6 text-text-secondary">Book a free discovery call, or send a message if you would rather write first.</p>
            <BookCallLink
              className="mt-4 inline-flex min-h-11 items-center border-b border-text-primary pb-1 text-sm font-bold text-text-primary hover:text-accent-strong"
              placement="footer_start_here"
            >
              Book a free call
            </BookCallLink>
            <Link href="/#contact" className="mt-3 block text-sm font-semibold text-text-secondary hover:text-text-primary">
              Or send a message
            </Link>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-line pt-5 text-xs text-text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.name}. Gilbert &amp; Phoenix, Arizona.</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-text-primary">Privacy</Link>
            <Link href="/terms" className="hover:text-text-primary">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
