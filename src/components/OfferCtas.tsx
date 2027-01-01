import type { ReactNode } from 'react'
import BookCallLink from '@/components/BookCallLink'
import TrackedOfferLink from '@/components/TrackedOfferLink'
import type { OfferId } from '@/lib/analytics'

type OfferCtasProps = {
  contactHref: string
  placement: string
  offerId: OfferId
  offerName: string
  primaryClassName?: string
  secondaryLabel?: string
  extra?: ReactNode
  className?: string
}

export default function OfferCtas({
  contactHref,
  placement,
  offerId,
  offerName,
  primaryClassName = 'btn-primary',
  secondaryLabel = 'Or send a message',
  extra,
  className,
}: OfferCtasProps) {
  return (
    <div className={`flex flex-col gap-3 ${className ?? ''}`.trim()}>
      <BookCallLink
        className={primaryClassName}
        placement={placement}
        offerId={offerId}
        offerName={offerName}
      >
        Book a free call
      </BookCallLink>
      {extra}
      <TrackedOfferLink
        href={contactHref}
        className="inline-flex min-h-11 items-center justify-center text-center text-sm font-bold text-text-secondary transition-colors hover:text-accent-strong"
        offerId={offerId}
        offerName={offerName}
        placement={`${placement}_message`}
      >
        {secondaryLabel}
      </TrackedOfferLink>
    </div>
  )
}
