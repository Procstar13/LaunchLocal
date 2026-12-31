import KitFormEmbed from '@/components/KitFormEmbed'
import Link from 'next/link'

export default function NewsletterSignup() {
  return (
    <section id="newsletter" className="border-y border-line bg-section-bg py-10 sm:py-12">
      <div className="page-shell grid items-start gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div>
          <div className="eyebrow">The Lever</div>
          <h2 className="max-w-xl font-display text-2xl font-bold leading-[1.15] text-text-primary sm:text-3xl">
            Practical AI for small businesses, one useful idea at a time.
          </h2>
          <p className="mt-3 max-w-xl text-base leading-6 text-text-secondary">
            Short, plain-English emails from LeverVantage on using AI and automation to save time. No hype and no hard sell.
          </p>
          <p className="mt-4 text-sm text-text-muted">
            Prefer a dedicated page?{' '}
            <Link href="/newsletter" className="font-bold text-text-primary hover:text-accent-strong">
              Open the newsletter sign-up
            </Link>
          </p>
        </div>
        <div className="rounded-xl border border-line bg-white p-5 shadow-sm sm:p-6">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-text-muted">Subscribe</p>
          <p className="mt-2 text-sm leading-6 text-text-secondary">
            No spam, no hard sell. Unsubscribe anytime.
          </p>
          <KitFormEmbed className="mt-4" />
        </div>
      </div>
    </section>
  )
}
