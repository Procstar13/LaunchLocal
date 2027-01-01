import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import KitFormEmbed from '@/components/KitFormEmbed'
import { isNewsletterEnabled, siteConfig } from '@/config/site'

const title = 'The Lever: Practical AI for Small Businesses'
const description =
  'Short, plain-English emails from LeverVantage on using AI and automation to save time: real examples, one thing to try this week, no hype and no hard sell.'

export const metadata: Metadata = {
  title,
  description,
  robots: { index: true, follow: true },
  alternates: { canonical: '/newsletter' },
  openGraph: {
    title: `${title} | ${siteConfig.name}`,
    description,
    type: 'website',
    locale: 'en_US',
    url: `${siteConfig.url}/newsletter`,
    siteName: siteConfig.name,
  },
  twitter: {
    card: 'summary',
    title: `${title} | ${siteConfig.name}`,
    description,
  },
}

const benefits = [
  'One practical idea per email',
  'Plain-English explanations of what AI can and can\'t do',
  'Real workflow examples like lead follow-up, quotes, scheduling, and reporting',
]

export default function NewsletterPage() {
  if (!isNewsletterEnabled()) notFound()

  return (
    <div>
      <section className="border-b border-line bg-background py-10 sm:py-16 lg:py-20">
        <div className="page-shell grid items-start gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="min-w-0">
            <div className="eyebrow">Newsletter</div>
            <h1 className="max-w-3xl font-display text-[2.15rem] font-extrabold leading-[1.05] tracking-[-0.045em] text-text-primary sm:text-5xl lg:text-6xl">
              The Lever: practical AI for small businesses, one useful idea at a time.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-text-secondary sm:text-xl sm:leading-9">
              Short, plain-English emails from LeverVantage on using AI and automation to save time: real examples, one thing to try this week, no hype and no hard sell.
            </p>
            <ul className="mt-8 space-y-3 text-base leading-7 text-text-secondary">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex gap-3">
                  <span className="text-accent-strong" aria-hidden="true">✓</span>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-line bg-white p-6 shadow-sm sm:p-8">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-text-muted">Get The Lever</p>
            <h2 className="mt-3 font-display text-2xl font-bold text-text-primary">Subscribe for free.</h2>
            <p className="mt-3 text-sm leading-6 text-text-secondary">
              Leave your email and we will send the next issue. No spam, no hard sell. Unsubscribe anytime.
            </p>
            <KitFormEmbed className="mt-6" />
            <p className="mt-5 text-xs leading-5 text-text-muted">
              We use Kit to send the newsletter. Read how we handle information in our{' '}
              <Link href="/privacy" className="font-semibold text-text-secondary hover:text-text-primary">
                privacy policy
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="bg-section-bg py-16 sm:py-20">
        <div className="page-shell max-w-3xl">
          <div className="eyebrow">What to expect</div>
          <h2 className="section-title">A short email you can actually use.</h2>
          <p className="section-copy mt-5">
            Each issue is written for owners who want a clearer next step, not another pile of AI news. You will get one idea, a plain explanation, and a small thing to try in the work you already do.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {[
              ['One idea', 'A single practical suggestion, not a roundup of every new tool.'],
              ['Plain English', 'What the idea is for, where it helps, and where it does not.'],
              ['This week', 'A small action you can try without rebuilding your systems.'],
            ].map(([heading, copy]) => (
              <article key={heading} className="rounded-xl border border-line bg-white p-6 shadow-sm">
                <h3 className="font-display text-xl font-bold text-text-primary">{heading}</h3>
                <p className="mt-3 text-sm leading-6 text-text-secondary">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
