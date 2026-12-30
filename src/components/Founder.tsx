import Image from 'next/image'
import { founderProfile, testimonials } from '@/data/proof'

export default function Founder() {
  return (
    <section id="about" className="bg-background section-pad">
      <div className="page-shell">
        <div className="eyebrow">Meet Zach</div>
        <h2 className="section-title">A local partner for Gilbert and Phoenix businesses.</h2>

        <div className="mt-4 grid gap-4 lg:grid-cols-[5fr_7fr] lg:items-start lg:gap-8">
          <div className="min-w-0">
            <Image
              src={founderProfile.photoSrc}
              alt={founderProfile.photoAlt}
              width={1600}
              height={1200}
              sizes="(min-width: 1180px) 452px, (min-width: 1024px) calc((100vw - 96px) * 5 / 12), calc(100vw - 40px)"
              className="h-auto w-full rounded-xl"
            />
          </div>
          <div className="min-w-0">
            <p className="text-base leading-6 text-text-secondary lg:text-lg lg:leading-7">
              {founderProfile.bio}
            </p>
            <blockquote className="mt-4 border-l-4 border-accent-strong pl-4">
              <p className="font-display text-xl font-bold leading-8 text-text-primary">
                AI should make a company more human, not less. It should grow the business, not just reduce headcount.
              </p>
              <footer className="mt-3 text-sm font-semibold text-text-secondary">Zach, founder of LeverVantage</footer>
            </blockquote>
          </div>
        </div>

        {testimonials.length > 0 && (
          <div className="mt-8">
            <div className="eyebrow">Customer proof</div>
            <h3 className="font-display text-2xl font-bold text-text-primary">What local businesses say</h3>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {testimonials.map((item) => (
                <figure key={`${item.name}-${item.business}`} className="rounded-xl border border-line bg-white p-6 shadow-sm sm:p-8">
                  <blockquote className="text-base leading-6 text-text-secondary">
                    {item.quote}
                  </blockquote>
                  <figcaption className="mt-4 text-sm text-text-muted">
                    {[item.name, item.business, item.city].filter(Boolean).join(', ')}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
