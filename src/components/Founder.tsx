import Image from 'next/image'
import {
  founderProfile,
  proofPlaceholders,
  showProofPlaceholders,
  testimonials,
} from '@/data/proof'

export default function Founder() {
  const photoSrc = founderProfile.photoSrc
  const bio = founderProfile.bio
  const showPhotoPlaceholder = !photoSrc && showProofPlaceholders
  const showBioPlaceholder = !bio && showProofPlaceholders

  return (
    <section id="about" className="bg-background section-pad">
      <div className="page-shell">
        <div className={`grid gap-6 ${photoSrc || showPhotoPlaceholder ? 'lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-12' : ''}`}>
          <div>
            <div className="eyebrow">Meet Zach</div>
            <h2 className="section-title">A local partner for Gilbert and Phoenix businesses.</h2>
            {photoSrc ? (
              <div className="relative mt-4 h-40 w-40 overflow-hidden rounded-xl border border-line bg-section-bg lg:aspect-[4/5] lg:h-auto lg:w-full lg:max-w-sm">
                <Image src={photoSrc} alt={founderProfile.photoAlt} fill className="object-cover" sizes="(min-width: 1024px) 320px, 160px" />
              </div>
            ) : showPhotoPlaceholder ? (
              <div className="mt-4 flex h-40 w-40 items-center justify-center rounded-xl border border-dashed border-text-muted bg-section-bg p-4 text-center">
                <p className="text-sm font-semibold leading-6 text-text-secondary">
                  {proofPlaceholders.photo}
                </p>
              </div>
            ) : null}
          </div>
          <div>
            <p className="section-copy">
              LeverVantage is based in Gilbert and works with businesses across the Phoenix area. Zach helps owners learn AI, look closely at how work actually happens, and put practical systems in place.
            </p>
            <blockquote className="mt-4 border-l-4 border-accent-strong pl-4">
              <p className="font-display text-xl font-bold leading-8 text-text-primary">
                AI should make a company more human, not less. It should grow the business, not just reduce headcount.
              </p>
              <footer className="mt-3 text-sm font-semibold text-text-secondary">Zach, founder of LeverVantage</footer>
            </blockquote>
            {bio ? (
              <p className="mt-4 text-base leading-6 text-text-secondary">{bio}</p>
            ) : showBioPlaceholder ? (
              <p className="mt-4 rounded-xl border border-dashed border-text-muted bg-section-bg p-4 text-sm font-semibold leading-6 text-text-secondary">
                {proofPlaceholders.bio}
              </p>
            ) : null}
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
