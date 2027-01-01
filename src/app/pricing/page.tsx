import type { Metadata } from 'next'
import Link from 'next/link'
import BookCallLink from '@/components/BookCallLink'
import Pricing from '../../components/Pricing'
import MarketingResearchSection from '@/components/MarketingResearchSection'
import Work from '@/components/Work'
import { comparisonRows, pricingFootnote, pricingTiers, veteranDiscountNote } from '@/data/pricing'

export const metadata: Metadata = {
  title: 'Website & Local Visibility Service Pricing',
  description: 'Launch a website from $999, get a tailored proposal for ongoing local visibility, or start a Website Tune-Up from $349. Veteran-owned businesses receive 10% off setup.',
  alternates: { canonical: '/pricing' },
}

export default function PricingPage() {
  return (
    <div>
      <Pricing />
      <MarketingResearchSection />
      <Work />

      <section className="bg-section-bg py-24 sm:py-32">
        <div className="page-shell">
          <div className="eyebrow">Plan details</div>
          <h1 className="section-title">Website services tailored to your business.</h1>
          <p className="section-copy mt-5">
            Our primary work is business automation. When your customer-facing foundation also needs attention, Local Business Launch, Local Growth, and Website Tune-Up provide a straightforward place to start.
          </p>

          <div className="mt-12 overflow-x-auto rounded-xl border border-line bg-white">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-line bg-section-bg">
                  <th className="p-5 text-xs font-bold uppercase tracking-wider text-text-muted">Service</th>
                  {pricingTiers.map((tier) => (
                    <th key={tier.name} className="p-5 font-display text-lg font-bold text-text-primary">{tier.shortName}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.label} className="border-b border-line last:border-b-0">
                    <th className="p-5 text-sm font-semibold text-text-primary">{row.label}</th>
                    {row.values.map((value, index) => (
                      <td key={`${row.label}-${index}`} className={`p-5 text-sm ${value === '—' ? 'text-text-muted' : 'font-medium text-text-secondary'}`}>
                        {value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 max-w-3xl text-sm leading-6 text-text-muted">
            {veteranDiscountNote} on Local Business Launch and Local Growth. {pricingFootnote}
          </p>

          <div className="mt-16 grid gap-8 rounded-xl bg-text-primary p-8 text-white shadow-lg sm:p-12 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-300">Not sure which service fits?</p>
              <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">Start with a conversation.</h2>
              <p className="mt-4 max-w-2xl leading-7 text-white/65">
                Tell us what is slowing the business down. We&apos;ll recommend an automation audit, Local Business Launch, Local Growth, a Website Tune-Up, or a separately scoped project.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <BookCallLink
                className="btn-primary"
                placement="pricing_bottom_cta"
              >
                Book a free call
              </BookCallLink>
              <Link href="/#contact" className="text-center text-sm font-bold text-white/80 hover:text-white">
                Or send a message
              </Link>
            </div>
          </div>

          <div className="mt-16 text-center">
            <h2 className="font-display text-3xl font-bold text-text-primary">Still deciding?</h2>
            <p className="mx-auto mt-3 max-w-xl text-text-secondary">Start with Local Business Launch, add Local Growth when it helps, book a Website Tune-Up, or tell us what your business needs.</p>
            <div className="mt-7 flex flex-col items-center gap-3">
              <BookCallLink className="btn-primary" placement="pricing_still_deciding">
                Book a free call
              </BookCallLink>
              <Link href="/#contact" className="text-sm font-bold text-text-secondary hover:text-accent-strong">
                Or send a message
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
