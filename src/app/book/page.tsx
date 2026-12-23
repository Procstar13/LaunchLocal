import type { Metadata } from 'next'
import Link from 'next/link'
import BookCallLink from '@/components/BookCallLink'
import BookingEmbed from '@/components/BookingEmbed'

export const metadata: Metadata = {
  title: 'Book a Free Discovery Call',
  description: 'Book a free 30-minute AI discovery call with LeverVantage, or send a message if you would rather write first.',
  alternates: { canonical: '/book' },
}

export default function BookPage() {
  return (
    <div>
      <section id="book" className="border-b border-line bg-text-primary py-20 text-white sm:py-28">
        <div className="page-shell">
          <div className="eyebrow text-blue-300 before:bg-blue-300">Free discovery call</div>
          <h1 className="mt-5 max-w-4xl font-display text-5xl font-extrabold tracking-tight sm:text-7xl">
            Book a free call.
          </h1>
          <p className="mt-7 max-w-2xl text-xl leading-8 text-white/70">
            Choose a 30-minute time that works for you. We will talk through what you want to learn or improve, then recommend a practical next step.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <BookCallLink
              className="inline-flex min-h-12 items-center justify-center rounded-lg bg-accent px-6 py-3 text-sm font-bold text-white hover:bg-blue-600"
              placement="book_page_hero"
            >
              Book a free call
            </BookCallLink>
            <Link
              href="/#contact"
              className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/30 px-6 py-3 text-sm font-bold text-white hover:border-white"
            >
              Or send a message
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-24">
        <div className="page-shell">
          <div className="max-w-3xl">
            <div className="eyebrow">Pick a time</div>
            <h2 className="section-title">See available times and book on this page.</h2>
            <p className="section-copy mt-5">
              The calendar below is the same free discovery call. If it does not load on your device, use the booking button.
            </p>
          </div>
          <div className="mt-10">
            <BookingEmbed placement="book_page" />
          </div>
        </div>
      </section>
    </div>
  )
}
