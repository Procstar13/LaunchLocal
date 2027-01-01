import type { Metadata } from 'next'
import Link from 'next/link'
import BookCallLink from '@/components/BookCallLink'
import MarketingResearchFaq from '@/components/MarketingResearchFaq'
import { siteConfig } from '@/config/site'
import { marketingResearch } from '@/data/marketingResearch'

const title = 'Marketing & Ad Research for Small Businesses'
const description =
  'See what your customers are asking about and what competitors\' ads leave out. LeverVantage delivers a short research report, a messaging plan, and 10–20 ad and social post angles for small businesses in Gilbert, Phoenix, and nearby Arizona.'

export const metadata: Metadata = {
  title,
  description,
  robots: { index: true, follow: true },
  alternates: { canonical: '/marketing-research' },
  openGraph: {
    title: `${title} | ${siteConfig.name}`,
    description,
    type: 'website',
    locale: 'en_US',
    url: `${siteConfig.url}/marketing-research`,
    siteName: siteConfig.name,
  },
}

const fitPoints = [
  'You\'re writing ads, social posts, or website copy and aren\'t sure what to lead with.',
  'Your business sounds a lot like everyone else in your area, and you want to explain what makes yours different.',
  'You\'re launching a service or planning a promotion and want to hear from customers first.',
  'You\'re curious about using AI for marketing research and want a practical starting point.',
]

const deliverables = [
  {
    title: 'Competitor review.',
    description:
      'We look at the live ads of 3–5 competitors in the Meta, Google, and LinkedIn ad libraries, along with their websites, to see which offers and messages they lead with.',
  },
  {
    title: 'Customer research.',
    description:
      'We gather what real customers say in Google reviews, Reddit, and local Facebook groups: what they want, what frustrates them, and what they\'re unsure about.',
  },
  {
    title: 'Short report and messaging plan.',
    description:
      'We show which concerns customers raise most often, which ones competitors ignore, and how your business can address them.',
  },
  {
    title: '10–20 ready-to-use angles.',
    description:
      'Each one gives you a starting point for an ad or social post that you or your team can adapt and publish.',
  },
]

const steps = [
  {
    number: '01',
    title: 'Start with your business',
    description:
      'Tell us about your customers, the service you want to promote, and the competitors you have in mind. Together, we choose 3–5 competitors to review.',
  },
  {
    number: '02',
    title: 'Gather and compare',
    description:
      'We review those competitors\' live ads and websites, then collect and group what customers say online. A person checks the findings before they\'re included.',
  },
  {
    number: '03',
    title: 'Receive your messaging plan',
    description:
      'We deliver the short report, our recommendations for what to say, and 10–20 ad and social post angles.',
  },
  {
    number: '04',
    title: 'Use it your way',
    description:
      'Use the plan yourself or share it with whoever handles your marketing. If you want to keep doing this research, you can choose one of the options below.',
  },
]

const nextSteps = [
  {
    title: 'Monthly refresh.',
    description:
      'We repeat the research each month and tell you what\'s changed in competitors\' ads and customer conversations.',
  },
  {
    title: 'Learn to do it yourself.',
    description:
      'In a hands-on session, we teach you and your team to run this research with AI.',
  },
  {
    title: 'Automate the repeat work.',
    description:
      'We build an automated workflow that collects and organizes this research, with a person still reviewing the results.',
  },
]

export default function MarketingResearchPage() {
  return (
    <div>
      <section className="overflow-hidden border-b border-line bg-text-primary py-24 text-white sm:py-32">
        <div className="page-shell relative">
          <div className="absolute -right-20 top-0 h-64 w-64 rounded-full border border-white/10" />
          <div className="eyebrow text-blue-300 before:bg-blue-300">Marketing &amp; ad research · Gilbert &amp; Phoenix</div>
          <h1 className="max-w-4xl font-display text-5xl font-extrabold leading-[0.98] tracking-[-0.055em] sm:text-7xl">
            Know what your customers are asking.
          </h1>
          <p className="mt-7 max-w-2xl text-xl leading-8 text-white/70">
            We&apos;ll compare your competitors&apos; ads with what real customers say, and show you where you can answer the questions they&apos;re still asking. You get a short report, a messaging plan, and ideas you can put to work yourself.
          </p>
          <p className="mt-8 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">{marketingResearch.price}</p>
          <p className="mt-3 text-base text-white/70">One-time research project · No monthly plan required</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <BookCallLink
              className="btn-primary"
              placement="marketing_research_hero"
              offerId="marketing_ad_research"
              offerName={marketingResearch.name}
            >
              Book a free call
              <span aria-hidden="true" className="ml-2">↗</span>
            </BookCallLink>
            <Link
              href={marketingResearch.contactHref}
              className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/30 px-6 py-3 text-sm font-bold text-white hover:border-white"
            >
              Or send a message
            </Link>
          </div>
          <p className="mt-4 text-sm text-white/60">Free 30-minute call. No hard sell.</p>
        </div>
      </section>

      <section className="bg-background py-20 sm:py-28">
        <div className="page-shell">
          <div className="eyebrow">Who it&apos;s for</div>
          <h2 className="section-title">This is a good fit if</h2>
          <ul className="mt-8 max-w-3xl space-y-4 text-base leading-7 text-text-secondary">
            {fitPoints.map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden="true" className="font-bold text-accent-strong">✓</span>
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-3xl text-base leading-7 text-text-secondary">
            You don&apos;t need to be running ads today. The findings are just as useful for social posts and your website.
          </p>
        </div>
      </section>

      <section className="bg-section-bg py-20 sm:py-28">
        <div className="page-shell">
          <div className="eyebrow">What you get</div>
          <h2 className="section-title">A clear picture of your customers and your market.</h2>
          <ul className="mt-10 max-w-3xl space-y-6">
            {deliverables.map((item) => (
              <li key={item.title} className="flex gap-3 text-base leading-7 text-text-secondary">
                <span aria-hidden="true" className="mt-0.5 font-bold text-accent-strong">✓</span>
                <p>
                  <strong className="font-bold text-text-primary">{item.title}</strong> {item.description}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-3xl text-base leading-7 text-text-secondary">
            We use AI to collect and sort the information. A person reviews every finding before it goes into your report.
          </p>
        </div>
      </section>

      <section className="bg-background py-20 sm:py-28">
        <div className="page-shell max-w-3xl">
          <div className="eyebrow">An example from our own research</div>
          <h2 className="section-title">Customers kept asking about price.</h2>
          <p className="section-copy mt-5">
            In a recent project of our own, we compared 78 active ads from four advertisers with 56 real Reddit posts. Among the Reddit posts from Phoenix about home services, 16 of 36 were mainly about unclear or high prices. Only 2 of the 40 home-service ads we reviewed led with pricing.
          </p>
          <p className="mt-5 max-w-2xl text-lg leading-7 text-text-secondary">
            That&apos;s the kind of gap we look for. A local business could use it to explain its pricing more clearly and help customers feel confident before they call.
          </p>
        </div>
      </section>

      <section className="bg-section-bg py-20 sm:py-28">
        <div className="page-shell">
          <div className="eyebrow">How it works</div>
          <h2 className="section-title">Listen first. Then decide what to say.</h2>
          <ol className="mt-12 divide-y divide-line border-y border-line">
            {steps.map((step) => (
              <li key={step.number} className="grid gap-4 py-8 sm:grid-cols-[70px_0.7fr_1.2fr] sm:items-start sm:gap-8">
                <span className="text-sm font-bold text-accent-strong">{step.number}</span>
                <h3 className="font-display text-2xl font-bold leading-tight text-text-primary">{step.title}</h3>
                <p className="max-w-2xl leading-7 text-text-secondary">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-background py-20 sm:py-28">
        <div className="page-shell">
          <div className="eyebrow">Optional next steps</div>
          <h2 className="section-title">Take it further, if it helps.</h2>
          <ul className="mt-10 max-w-3xl space-y-6">
            {nextSteps.map((item) => (
              <li key={item.title} className="text-base leading-7 text-text-secondary">
                <strong className="font-bold text-text-primary">{item.title}</strong> {item.description}
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-3xl text-base leading-7 text-text-secondary">Each option is scoped and priced separately.</p>
        </div>
      </section>

      <section className="bg-section-bg py-20 sm:py-28">
        <div className="page-shell max-w-3xl">
          <div className="eyebrow">What it isn&apos;t</div>
          <h2 className="section-title">Research and a messaging plan. You decide what happens next.</h2>
          <p className="section-copy mt-5">
            We don&apos;t create advertising campaigns, buy ads, or run and manage ad accounts. We also don&apos;t post for you as part of this service. You can use the angles yourself, give them to your team, or hand them to your current marketing partner.
          </p>
          <p className="mt-5 max-w-2xl text-lg leading-7 text-text-secondary">
            We can see what competitors are advertising. We can&apos;t see how well their ads perform, so we don&apos;t make claims about their results. Our research helps you make better-informed choices. It doesn&apos;t guarantee leads or sales.
          </p>
        </div>
      </section>

      <section className="bg-background py-20 sm:py-28">
        <div className="page-shell grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <div>
            <div className="eyebrow">Common questions</div>
            <h2 className="section-title">Straight answers before you commit.</h2>
          </div>
          <MarketingResearchFaq />
        </div>
      </section>

      <section className="bg-section-bg py-20">
        <div className="page-shell">
          <div className="grid gap-8 rounded-xl bg-text-primary p-8 text-white shadow-lg sm:p-12 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h2 className="font-display text-3xl font-bold sm:text-4xl">Let&apos;s find out what your customers are saying.</h2>
              <p className="mt-4 max-w-2xl leading-7 text-white/65">
                Pick a 30-minute time that works for you. We&apos;ll talk through your business and see whether this research would help.
              </p>
              <div className="mt-6 space-y-1 text-sm leading-7 text-white/70">
                <p>No hard sell.</p>
                <p>No technical homework.</p>
                <p>No commitment from the first conversation.</p>
                <p className="pt-2">Serving Gilbert, Phoenix, and nearby Arizona businesses.</p>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <BookCallLink
                className="btn-primary"
                placement="marketing_research_bottom_cta"
                offerId="marketing_ad_research"
                offerName={marketingResearch.name}
              >
                Book a free call
              </BookCallLink>
              <Link
                href={marketingResearch.contactHref}
                className="text-center text-sm font-bold text-white/80 hover:text-white"
              >
                Or send a message
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
