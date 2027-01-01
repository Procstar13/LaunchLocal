import Link from 'next/link'
import OfferCtas from '@/components/OfferCtas'
import { marketingResearch } from '@/data/marketingResearch'

export default function MarketingResearchCard({
  placement,
}: {
  placement: string
}) {
  return (
    <article className="mx-auto flex w-full max-w-2xl flex-col rounded-xl border border-line bg-white p-6 shadow-sm sm:p-8">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent-strong">
        {marketingResearch.cardEyebrow}
      </p>
      <h3 className="mt-3 font-display text-2xl font-bold text-text-primary">{marketingResearch.name}</h3>
      <p className="mt-2 font-display text-3xl font-bold tabular-nums text-text-primary">{marketingResearch.price}</p>
      <p className="mt-3 text-base leading-6 text-text-secondary">{marketingResearch.cardDescription}</p>
      <ul className="mt-4 flex-1 space-y-2 border-t border-line pt-4">
        {marketingResearch.cardPoints.map((point) => (
          <li key={point} className="flex gap-3 text-base leading-6 text-text-secondary">
            <span aria-hidden="true" className="font-bold text-accent-strong">✓</span>
            {point}
          </li>
        ))}
      </ul>
      <div className="mt-5">
        <OfferCtas
          contactHref={marketingResearch.contactHref}
          placement={placement}
          offerId="marketing_ad_research"
          offerName={marketingResearch.name}
          extra={
            <Link href={marketingResearch.pageHref} className="btn-secondary w-full sm:w-auto">
              Explore Marketing &amp; Ad Research →
            </Link>
          }
          className="sm:items-start"
        />
      </div>
    </article>
  )
}
