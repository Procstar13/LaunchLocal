'use client'

import { useEffect } from 'react'
import { bootAnalytics } from '@/lib/analytics'

export default function GoogleAnalytics() {
  useEffect(() => {
    try {
      bootAnalytics()
    } catch {
      // Analytics must never break hydration.
    }

    const onPopState = () => {
      try {
        bootAnalytics()
      } catch {
        // Ignore analytics errors during client navigation.
      }
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  return null
}
