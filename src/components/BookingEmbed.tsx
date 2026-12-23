import BookCallLink from '@/components/BookCallLink'
import { siteConfig } from '@/config/site'

export default function BookingEmbed({ placement = 'booking_embed' }: { placement?: string }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-white shadow-sm">
      <iframe
        src={siteConfig.bookingEmbedUrl}
        title="Book a free AI Discovery Call"
        className="h-[640px] w-full bg-white sm:h-[740px]"
        loading="lazy"
      />
      <div className="border-t border-line px-5 py-4 text-center sm:px-6">
        <p className="text-sm leading-6 text-text-secondary">
          If the calendar does not load, open the booking page in a new tab.
        </p>
        <BookCallLink className="btn-primary mt-3" placement={`${placement}_fallback`}>
          Book a free call
        </BookCallLink>
      </div>
    </div>
  )
}
