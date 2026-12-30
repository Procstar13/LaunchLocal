import BookCallLink from '@/components/BookCallLink'

const principles = [
  ['Map', 'Document how information and work move through the business today, including the manual workarounds.'],
  ['Prioritize', 'Choose the bottlenecks where a reliable change will save time or prevent missed follow-up.'],
  ['Build', 'Connect the tools you already use and add focused workflows with clear ownership and safeguards.'],
  ['Verify', 'Test the complete path with real scenarios, then measure the result and improve it as the business changes.'],
]

export default function About() {
  return (
    <section id="process" className="overflow-hidden bg-text-primary section-pad text-white">
      <div className="page-shell">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <div className="eyebrow text-accent-on-dark before:bg-accent-on-dark">Our process</div>
            <h2 className="font-display text-3xl font-bold leading-[1.08] text-white sm:text-4xl lg:text-5xl">
              Understand first. Automate what is worth automating.
            </h2>
          </div>
          <div>
            <p className="text-lg leading-7 text-white/80">
              We start with the way your team works today, not a preselected software stack. Then we build the smallest reliable system that removes friction and keeps the right people informed.
            </p>
            <p className="mt-4 text-base leading-6 text-white/80">
              Implementation is scoped after the audit, with the workflow and expected result made clear before work begins.
            </p>
          </div>
        </div>

        <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:mt-10">
          {principles.map(([title, description], index) => (
            <li key={title} className="rounded-xl border border-white/15 p-5">
              <span className="font-display text-sm font-bold text-accent-on-dark">0{index + 1}</span>
              <h3 className="mt-2 font-display text-xl font-bold text-white">{title}</h3>
              <p className="mt-2 text-base leading-6 text-white/80">{description}</p>
            </li>
          ))}
        </ol>

        <div className="mt-8 flex flex-col justify-between gap-6 border-t border-white/15 pt-6 sm:flex-row sm:items-center">
          <p className="max-w-2xl text-lg leading-7 text-white/80">
            Keep your tools. Improve the handoffs between them.
          </p>
          <BookCallLink
            className="inline-flex min-h-11 shrink-0 items-center font-bold text-accent-on-dark hover:text-white"
            placement="homepage_process"
            offerId="implementation"
            offerName="Build & Implementation"
          >
            Book a free call <span className="ml-2" aria-hidden="true">↗</span>
          </BookCallLink>
        </div>
      </div>
    </section>
  )
}
