import KitFormEmbed from '@/components/KitFormEmbed'
import Link from 'next/link'

const benefits = [
  'One practical idea per email',
  'Plain-English explanations of what AI can and can\'t do',
  'Real workflow examples like lead follow-up, quotes, scheduling, and reporting',
]

export default function NewsletterSignup() {
  return (
    <section id="newsletter" className="border-y border-line bg-section-bg py-20 sm:py-24">
      <div className="page-shell grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <div className="eyebrow">The Lever</div>
          <h2 className="section-title">Practical AI for small businesses, one useful idea at a time.</h2>
          <p className="section-copy mt-5">
            Short, plain-English emails from LeverVantage on using AI and automation to save time: real examples, one thing to try this week, no hype and no hard sell.
          </p>
          <ul className="mt-6 space-y-3 text-sm leading-6 text-text-secondary">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex gap-3">
                <span className="text-accent" aria-hidden="true">✓</span>
                {benefit}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-text-muted">
            Prefer a dedicated page?{' '}
            <Link href="/newsletter" className="font-bold text-text-primary hover:text-accent">
              Open the newsletter sign-up
            </Link>
          </p>
        </div>
        <div className="rounded-xl border border-line bg-white p-6 shadow-sm sm:p-8">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-text-muted">Subscribe</p>
          <p className="mt-2 text-sm leading-6 text-text-secondary">
            No spam, no hard sell. Unsubscribe anytime.
          </p>
          <KitFormEmbed className="mt-5" />
        </div>
      </div>
    </section>
  )
}
