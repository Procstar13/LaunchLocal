export default function Founder() {
  return (
    <section id="about" className="bg-background section-pad">
      <div className="page-shell">
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-12">
          <div>
            <div className="eyebrow">Meet Zach</div>
            <h2 className="section-title">A local partner for Gilbert and Phoenix businesses.</h2>
            <div className="mt-5 flex min-h-32 items-center justify-center rounded-xl border border-dashed border-text-muted bg-section-bg p-5 text-center">
              <p className="max-w-xs text-sm font-semibold leading-6 text-text-secondary">
                [Placeholder: real photo of Zach goes here]
              </p>
            </div>
          </div>
          <div>
            <p className="section-copy">
              LeverVantage is based in Gilbert and works with businesses across the Phoenix area. Zach helps owners learn AI, look closely at how work actually happens, and put practical systems in place.
            </p>
            <blockquote className="mt-5 border-l-4 border-accent-strong pl-5">
              <p className="font-display text-xl font-bold leading-8 text-text-primary">
                AI should make a company more human, not less. It should grow the business, not just cut headcount.
              </p>
              <footer className="mt-3 text-sm font-semibold text-text-secondary">Zach, founder of LeverVantage</footer>
            </blockquote>
            <p className="mt-5 rounded-xl border border-dashed border-text-muted bg-section-bg p-4 text-sm font-semibold leading-6 text-text-secondary">
              [Placeholder: Zach&apos;s fuller founder bio goes here]
            </p>
          </div>
        </div>

        <div className="mt-8">
          <div className="eyebrow">Customer proof</div>
          <h3 className="font-display text-2xl font-bold text-text-primary">What local businesses say</h3>
          <p className="mt-3 max-w-2xl text-base leading-6 text-text-secondary">
            Real customer quotes will go here once Zach supplies approved testimonials. These cards are placeholders only.
          </p>
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {[1, 2, 3].map((index) => (
              <figure key={index} className="rounded-xl border border-dashed border-text-muted bg-section-bg p-5">
                <blockquote className="text-sm font-semibold leading-6 text-text-secondary">
                  [Placeholder: real testimonial from Zach goes here]
                </blockquote>
                <figcaption className="mt-3 text-sm text-text-muted">
                  [Placeholder: customer name, business, and city]
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
