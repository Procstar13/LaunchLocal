'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { isNewsletterEnabled, siteConfig } from '@/config/site'
import BookCallLink from '@/components/BookCallLink'
import BrandMark from '@/components/BrandMark'

export default function Header() {
  const pathname = usePathname()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const isNewsletter = pathname === '/newsletter'

  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [pathname])

  const links = [
    { href: '/ai-education', label: 'AI Education' },
    { href: '/#process', label: 'Our approach' },
    { href: '/automations', label: 'Audits & Automation' },
    { href: '/pricing', label: 'Web services' },
    ...(isNewsletterEnabled() ? [{ href: '/newsletter', label: 'Newsletter' }] : []),
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-background/90 backdrop-blur-xl">
      <div className="page-shell flex h-[72px] items-center justify-between">
        <Link href="/" className="group flex items-center gap-2" aria-label={`${siteConfig.name} home`}>
          <BrandMark />
          <span className="font-display text-xl font-extrabold tracking-[-0.045em] text-text-primary">
            {siteConfig.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex xl:gap-7" aria-label="Primary navigation">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-text-secondary transition-colors hover:text-text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          {!isNewsletter && (
            <BookCallLink
              className="btn-primary min-h-11 px-5 text-sm"
              placement="desktop_header"
            >
              Book a free call
            </BookCallLink>
          )}
        </div>

        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((open) => !open)}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line text-text-primary lg:hidden"
          aria-label="Toggle navigation"
          aria-expanded={isMobileMenuOpen}
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            {isMobileMenuOpen ? (
              <path strokeLinecap="round" strokeWidth={2} d="M6 6l12 12M18 6 6 18" />
            ) : (
              <path strokeLinecap="round" strokeWidth={2} d="M4 8h16M4 16h16" />
            )}
          </svg>
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="border-t border-line bg-background lg:hidden">
          <nav className="page-shell flex flex-col py-5" aria-label="Mobile navigation">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="border-b border-line py-4 font-display text-lg font-bold text-text-primary"
              >
                {link.label}
              </Link>
            ))}
            {!isNewsletter && (
              <BookCallLink
                className="btn-primary mt-5"
                placement="mobile_menu"
              >
                Book a free call
              </BookCallLink>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}
