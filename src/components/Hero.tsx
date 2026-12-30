import Link from 'next/link'
import BookCallLink from '@/components/BookCallLink'

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line bg-background">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:48px_48px] opacity-35" />
      <div className="page-shell relative grid min-w-0 items-center gap-10 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-20">
        <div className="relative z-10 min-w-0 max-w-2xl">
          <div className="eyebrow">AI education and implementation for Gilbert &amp; Phoenix businesses</div>
          <h1 className="font-display text-[2.5rem] font-extrabold leading-[1.02] tracking-[-0.035em] text-text-primary sm:text-[3.5rem] lg:text-[4rem]">
            Understand AI.
            <span className="mt-1 block text-accent">Improve your business.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-7 text-text-secondary">
            Learn to use AI in the work you already do. We&apos;ll help your team serve customers better and grow the business, while keeping people at the center.
          </p>
          <p className="mt-4 max-w-xl text-base leading-6 text-text-secondary">
            AI should make a company more human, not less, and grow the business, not just cut headcount.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <BookCallLink className="btn-primary w-full sm:w-auto" placement="homepage_hero">
              Book a free call
              <span aria-hidden="true" className="ml-2">↗</span>
            </BookCallLink>
            <Link href="/ai-education" className="btn-secondary w-full sm:w-auto">Explore AI Education →</Link>
          </div>
          <p className="mt-3 text-sm leading-6 text-text-muted">Free 30-minute call. No hard sell.</p>
          <p className="mt-3 text-sm text-text-muted">
            Have a question?{' '}
            <Link href="/#contact" className="font-bold text-accent-strong hover:underline">
              Send a message
            </Link>
          </p>
          <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-3 border-t border-line pt-5 text-sm font-semibold text-text-secondary sm:flex sm:flex-wrap sm:gap-x-8">
            <span>Gilbert &amp; Phoenix</span>
            <span>Lead routing</span>
            <span>CRM workflows</span>
            <span>Follow-up</span>
          </div>
        </div>

        <div className="relative min-w-0 lg:pl-8" aria-label="Example connected business workflow">
          <div className="absolute -inset-8 rounded-full bg-accent/10 blur-3xl" />
          <div className="relative rounded-xl border border-line bg-white p-4 shadow-xl sm:p-6">
            <div className="flex items-center justify-between border-b border-line pb-3">
              <div>
                <p className="font-display text-sm font-bold text-text-primary">Your path to improvement</p>
                <p className="mt-1 text-xs text-text-muted">Learn → Audit → Implement</p>
              </div>
              <span className="flex items-center gap-2 rounded-full bg-accent-soft px-3 py-1 text-xs font-bold text-accent-strong">
                <span className="h-2 w-2 rounded-full bg-accent-strong" />
                Active
              </span>
            </div>
            <ol className="mt-4 space-y-2">
              {[
                ['01', 'Learn what AI can do', 'Practical education'],
                ['02', 'Map the opportunity', 'Business process audit'],
                ['03', 'Prioritize the solution', 'Written recommendations'],
                ['04', 'Build and verify', 'Scoped implementation'],
              ].map(([number, title, detail], index) => (
                <li key={number} className="relative flex items-center gap-3 rounded-lg border border-line bg-section-bg p-3">
                  {index < 3 && <span className="absolute left-[1.6rem] top-full h-2 w-px bg-accent/40" />}
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-accent-strong text-xs font-bold text-white">{number}</span>
                  <span className="min-w-0">
                    <span className="block font-display text-sm font-bold text-text-primary">{title}</span>
                    <span className="mt-0.5 block text-xs text-text-muted">{detail}</span>
                  </span>
                  <span className="ml-auto text-accent-strong" aria-hidden="true">✓</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="relative -mt-3 ml-5 max-w-sm rounded-lg border border-blue-200 bg-accent-soft px-4 py-3 shadow-md sm:ml-10">
            <p className="font-display text-sm font-bold text-text-primary">A practical path from ideas to outcomes.</p>
            <p className="mt-1 text-sm text-text-secondary">You decide where to start. We help with the next step.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
