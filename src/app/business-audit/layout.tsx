import type { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: {
    canonical: '/business-audit',
  },
}

export default function BusinessAuditLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
