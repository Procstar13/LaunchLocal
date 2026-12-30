import Link from 'next/link'
import BookCallLink from '@/components/BookCallLink'
import OfferCtas from '@/components/OfferCtas'
import TrackedOfferLink from '@/components/TrackedOfferLink'

const stages = [
  {
    number: '01',
    eyebrow: 'Learn the tools',
    title: 'AI Education',
    price: 'From $250',
    description: 'Practical education for individuals and teams, built around the work your business already does.',
    points: ['AI Fundamentals', 'AI Working Session', 'AI Operations Day'],
    cta: 'Explore AI sessions',
    href: '/ai-education',
    offerId: 'ai_education_overview' as const,
    offerName: 'AI Education',
  },
  {
    number: '02',
    eyebrow: 'Find the bottleneck',
    title: 'Business Process Audit',
    price: '$650',
    description: 'A deeper engagement with interviews, workflow mapping, bottleneck analysis, and written recommendations.',
    points: ['Current-state process map', 'Prioritized improvement opportunities', 'Written findings and recommendations'],
    cta: 'Request a process audit',
    href: '/?plan=Business%20Process%20Audit#contact',
    offerId: 'business_process_audit' as const,
    offerName: 'Business Process Audit',
  },
  {
    number: '03',
    eyebrow: 'Make it work',
    title: 'Implementation',
    price: 'Custom pricing',
    description: 'Turn the right recommendations into working automations, integrations, or internal tools—tested around your team.',
    points: ['Clearly defined scope', 'System connections and guardrails', 'Testing, documentation, and handoff'],
    cta: 'Discuss your project',
    href: '/?plan=Automation#contact',
    offerId: 'implementation' as const,
    offerName: 'Build & Implementation',
  },
]

export default function Benefits() {
  return (
    <section id="services" className="bg-section-bg section-pad">
      <div className="page-shell">
        <div className="max-w-3xl">
          <div className="eyebrow">How we help your business</div>
          <h2 className="section-title">Learn it. Improve it. Build it.</h2>
          <p className="section-copy mt-5">
            Begin with practical education, get a deeper look at your operations through an audit, and implement improvements that make sense. Already know what you need? Start at any stage.
          </p>
        </div>
        <div className="mt-8 grid gap-6 lg:mt-12 lg:grid-cols-3">
          {stages.map((stage) => (
            <article key={stage.title} className="flex flex-col rounded-xl border border-line bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="font-display text-sm font-bold text-accent-strong">{stage.number} / {stage.eyebrow}</span>
              </div>
              <h3 className="mt-3 font-display text-2xl font-bold text-text-primary">{stage.title}</h3>
              <p className="mt-2 font-display text-3xl font-bold tabular-nums text-text-primary">{stage.price}</p>
              <p className="mt-3 text-base leading-6 text-text-secondary">{stage.description}</p>
              <ul className="mt-4 flex-1 space-y-2 border-t border-line pt-4">
                {stage.points.map((point) => (
                  <li key={point} className="flex gap-3 text-base leading-6 text-text-secondary">
                    <span aria-hidden="true" className="font-bold text-accent-strong">✓</span>{point}
                  </li>
                ))}
              </ul>
              <div className="mt-5">
                <OfferCtas
                  contactHref={stage.href.startsWith('/?') ? stage.href : '/#contact'}
                  placement="homepage_offer_card"
                  offerId={stage.offerId}
                  offerName={stage.offerName}
                  extra={
                    stage.href === '/ai-education' ? (
                      <TrackedOfferLink
                        href={stage.href}
                        className="btn-secondary"
                        offerId={stage.offerId}
                        offerName={stage.offerName}
                        placement="homepage_offer_card_explore"
                      >
                        {stage.cta}
                      </TrackedOfferLink>
                    ) : null
                  }
                />
              </div>
            </article>
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-4 rounded-xl border border-line bg-background p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-display text-xl font-bold text-text-primary">Not sure where to begin?</h3>
            <p className="mt-2 text-base leading-6 text-text-secondary">Try our free Business Systems Snapshot to organize your challenges. It is not a substitute for the paid process audit.</p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <BookCallLink className="btn-primary shrink-0" placement="homepage_unsure">
              Book a free call
            </BookCallLink>
            <Link href="/business-audit" className="btn-secondary shrink-0">Take the free Snapshot</Link>
          </div>
        </div>
        <p className="mt-6 text-base leading-6 text-text-muted">
          Need a website built for you instead? <Link href="/pricing" className="font-bold text-text-primary hover:text-accent-strong">Explore website services</Link>, including Local Business Launch starting at $999.
        </p>
      </div>
    </section>
  )
}
