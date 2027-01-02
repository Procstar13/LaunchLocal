'use client'

import { useEffect } from 'react'
import { handleTrackedClick } from '@/lib/analytics'

export default function AnalyticsListeners() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      try {
        handleTrackedClick(event)
      } catch {
        // Click tracking must never block navigation.
      }
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])

  return null
}
