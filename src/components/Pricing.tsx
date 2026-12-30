import Link from 'next/link'
import { pricingFootnote, pricingTiers, veteranDiscountNote, websiteTuneUp } from '@/data/pricing'
import OfferCtas from '@/components/OfferCtas'
import type { OfferAnalytics } from '@/lib/analytics'

const pricingOfferByShortName: Record<string, OfferAnalytics> = {
  Launch: { offerId: 'local_business_launch', offerName: 'Local Business Launch' },
  Growth: { offerId: 'local_growth', offerName: 'Local Growth' },
}

const getPricingOffer = (shortName: string): OfferAnalytics =>
  pricingOfferByShortName[shortName] ?? { offerId: 'not_sure', offerName: shortName }

export default function Pricing({ compact = false }: { compact?: boolean }) {
  return (
    <section id="pricing" className="bg-section-bg section-pad">
      <div className="page-shell">
        <div className="max-w-3xl">
          <div className="eyebrow">Website &amp; local visibility services</div>
          <h2 className="section-title">Need the customer-facing side fixed, too?</h2>
          <p className="section-copy mt-5">
            AI education, audits, and implementation come first. We also offer website and local visibility services when the front end of your lead flow needs work.
          </p>
        </div>

        {compact ? (
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {pricingTiers.map((tier) => (
              <article key={tier.name} className="flex flex-col rounded-xl border border-line bg-white p-6 shadow-sm">
                <h3 className="font-display text-2xl font-bold text-text-primary">{tier.name}</h3>
                <p className="mt-2 font-display text-3xl font-bold tabular-nums text-text-primary">{tier.priceDisplay}</p>
                <p className="mt-3 text-base leading-6 text-text-secondary">{tier.description}</p>
                <ul className="mt-4 flex-1 space-y-2">
                  {tier.homepageFeatures.map((feature) => (
                    <li key={feature} className="flex gap-3 text-base leading-6 text-text-secondary">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-strong" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="mt-5">
                  <OfferCtas
                    contactHref={`/?plan=${encodeURIComponent(tier.shortName)}#contact`}
                    placement="homepage_website_offer"
                    offerId={getPricingOffer(tier.shortName).offerId}
                    offerName={getPricingOffer(tier.shortName).offerName}
                    primaryClassName={tier.featured ? 'btn-primary' : 'btn-secondary'}
                  />
                </div>
              </article>
            ))}
            <article className="flex flex-col rounded-xl border border-line bg-white p-6 shadow-sm">
              <h3 className="font-display text-2xl font-bold text-text-primary">{websiteTuneUp.name}</h3>
              <p className="mt-2 font-display text-3xl font-bold tabular-nums text-text-primary">
                ${websiteTuneUp.price} <span className="text-base font-semibold text-text-muted">{websiteTuneUp.priceLabel}</span>
              </p>
              <p className="mt-3 text-base leading-6 text-text-secondary">{websiteTuneUp.description}</p>
              <ul className="mt-4 flex-1 space-y-2">
                {websiteTuneUp.homepageFeatures.map((feature) => (
                  <li key={feature} className="flex gap-3 text-base leading-6 text-text-secondary">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-strong" />
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="mt-5">
                <OfferCtas
                  contactHref={`/?plan=${encodeURIComponent(websiteTuneUp.shortName)}#contact`}
                  placement="homepage_website_tune_up"
                  offerId="website_tune_up"
                  offerName="Website Tune-Up"
                  extra={
                    <Link href={websiteTuneUp.href} className="btn-secondary">
                      {websiteTuneUp.cta}
                    </Link>
                  }
                />
              </div>
            </article>
          </div>
        ) : (
        <div className="mt-8 grid overflow-hidden rounded-xl border border-line bg-background lg:mt-12 lg:grid-cols-2">
          {pricingTiers.map((tier, index) => {
            const features = compact ? tier.homepageFeatures : tier.features
            return (
              <article
                key={tier.name}
                className={`relative flex min-w-0 flex-col p-6 sm:p-8 ${
                  index > 0 ? 'border-t border-line lg:border-l lg:border-t-0' : ''
                } ${
                  tier.featured
                    ? 'bg-white shadow-[inset_0_4px_0_#2563eb,0_20px_50px_rgba(30,41,59,0.08)]'
                    : ''
                }`}
              >
                {tier.label && (
                  <span className="mb-5 w-fit rounded-full bg-accent-soft px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-accent-strong">
                    {tier.label}
                  </span>
                )}

                <h3 className="font-display text-2xl font-bold text-text-primary">{tier.name}</h3>
                <p className="mt-3 max-w-xl text-base leading-6 text-text-secondary">{tier.description}</p>

                <p className="mt-4 font-display text-3xl font-bold tabular-nums tracking-tight text-text-primary">
                  {tier.priceDisplay}
                </p>
                {tier.setupNote && (
                  <p className="mt-2 text-sm font-semibold text-text-secondary">{tier.setupNote}</p>
                )}
                <p className="mt-2 text-sm font-semibold text-accent-strong">{veteranDiscountNote}</p>

                <ul className="mt-4 flex-1 space-y-2 border-t border-line pt-4">
                  {features.map((feature) => {
                    const isGroupHeading = feature.endsWith('plus:')
                    return (
                      <li key={feature} className={`flex gap-3 text-base leading-6 ${isGroupHeading ? 'font-bold text-text-primary' : 'text-text-secondary'}`}>
                        {!isGroupHeading && <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-strong" />}
                        {feature}
                      </li>
                    )
                  })}
                </ul>

                {compact && (
                  <Link href="/pricing" className="mt-4 text-sm font-bold text-accent-strong hover:underline">
                    See the full feature list
                  </Link>
                )}

                <div className="mt-5">
                  <OfferCtas
                    contactHref={`/?plan=${encodeURIComponent(tier.shortName)}#contact`}
                    placement="homepage_website_offer"
                    offerId={getPricingOffer(tier.shortName).offerId}
                    offerName={getPricingOffer(tier.shortName).offerName}
                    primaryClassName={tier.featured ? 'btn-primary' : 'btn-secondary'}
                  />
                </div>
              </article>
            )
          })}
        </div>
        )}

        {!compact && (
        <article className="mt-6 grid gap-5 rounded-xl border border-line bg-white p-6 shadow-sm lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <div className="eyebrow">Already have a website?</div>
            <h3 className="font-display text-2xl font-bold text-text-primary">{websiteTuneUp.name}</h3>
            <p className="mt-3 max-w-xl text-base leading-6 text-text-secondary">{websiteTuneUp.description}</p>
            <p className="mt-3 text-sm leading-6 text-text-muted">{websiteTuneUp.setupNote}.</p>
          </div>
          <div className="flex flex-col gap-4 lg:items-end">
            <div className="flex items-end gap-2">
              <span className="font-display text-3xl font-bold tabular-nums tracking-tight text-text-primary">
                ${websiteTuneUp.price}
              </span>
              <span className="pb-1 text-sm font-semibold text-text-muted">{websiteTuneUp.priceLabel}</span>
            </div>
            <div className="flex w-full flex-col gap-3 lg:items-end">
              <OfferCtas
                contactHref={`/?plan=${encodeURIComponent(websiteTuneUp.shortName)}#contact`}
                placement="homepage_website_tune_up"
                offerId="website_tune_up"
                offerName="Website Tune-Up"
                extra={
                  <Link href={websiteTuneUp.href} className="btn-secondary">
                    {websiteTuneUp.cta}
                  </Link>
                }
              />
            </div>
          </div>
        </article>
        )}

        <p className="mt-5 max-w-3xl text-sm leading-6 text-text-muted">
          {pricingFootnote}
        </p>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="max-w-2xl text-sm leading-6 text-text-secondary">
            We evaluate your existing systems, needs, and goals before proposing custom work. You will receive a clear scope and price before work begins.
          </p>
          <Link href="/pricing" className="inline-flex min-h-11 shrink-0 items-center text-sm font-bold text-text-primary hover:text-accent-strong">
            See full website feature lists <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
