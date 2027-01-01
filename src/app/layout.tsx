import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import StickyCta from '@/components/StickyCta'
import GoogleAnalytics from '@/components/GoogleAnalytics'
import AnalyticsListeners from '@/components/AnalyticsListeners'
import { siteConfig } from '@/config/site'

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | AI Education & Implementation in Gilbert, AZ`,
    template: `%s | ${siteConfig.name}`,
  },
  description: 'Practical AI education, business process audits, and implementation for Gilbert and Phoenix businesses. AI should help your team serve customers better and grow.',
  keywords: 'AI education Gilbert AZ, AI implementation Phoenix, business process audit Arizona, small business AI training, workflow automation',
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  icons: {
    icon: [{ url: '/levervantage-mark.webp', type: 'image/webp' }],
    apple: [{ url: '/levervantage-mark.webp', type: 'image/webp' }],
  },
  robots: 'index, follow',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: `${siteConfig.name} | AI Education & Implementation in Gilbert, AZ`,
    description: 'Practical AI education, audits, and implementation for Gilbert and Phoenix businesses. Keep people at the center while the business grows.',
    type: 'website',
    locale: 'en_US',
    url: siteConfig.url,
    siteName: siteConfig.name,
  },
  twitter: {
    card: 'summary',
    title: `${siteConfig.name} | AI Education & Implementation in Gilbert, AZ`,
    description: 'Practical AI education, audits, and implementation for Gilbert and Phoenix businesses.',
  },
  other: {
    'theme-color': '#ffffff',
    'color-scheme': 'light',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-background text-text-primary antialiased min-h-screen flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'ProfessionalService',
              name: siteConfig.name,
              url: siteConfig.url,
              description:
                'Practical AI education, business process audits, and implementation for Gilbert and Phoenix businesses.',
              areaServed: [
                { '@type': 'City', name: 'Gilbert', containedInPlace: { '@type': 'State', name: 'Arizona' } },
                { '@type': 'City', name: 'Phoenix', containedInPlace: { '@type': 'State', name: 'Arizona' } },
                { '@type': 'AdministrativeArea', name: 'Phoenix metropolitan area' },
              ],
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Gilbert',
                addressRegion: 'AZ',
                addressCountry: 'US',
              },
            }),
          }}
        />
        <GoogleAnalytics />
        <AnalyticsListeners />
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <StickyCta />
      </body>
    </html>
  )
}
