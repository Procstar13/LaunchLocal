'use client'

import type { MouseEventHandler, ReactNode } from 'react'
import { siteConfig } from '@/config/site'
import { trackOfferClick, type OfferId } from '@/lib/analytics'

type BookCallLinkProps = {
  className?: string
  children?: ReactNode
  placement: string
  offerId?: OfferId
  offerName?: string
  tabIndex?: number
}

export default function BookCallLink({
  className,
  children = 'Book a free call',
  placement,
  offerId = 'discovery_call',
  offerName = 'AI Discovery Call',
  tabIndex,
}: BookCallLinkProps) {
  const handleClick: MouseEventHandler<HTMLAnchorElement> = () => {
    trackOfferClick({ offerId, offerName, placement })
  }

  return (
    <a
      href={siteConfig.bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={handleClick}
      tabIndex={tabIndex}
      data-offer-id={offerId}
      data-offer-name={offerName}
      data-placement={placement}
    >
      {children}
    </a>
  )
}
