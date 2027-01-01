'use client'

import { useEffect } from 'react'
import { handleTrackedClick } from '@/lib/analytics'

export default function AnalyticsListeners() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      handleTrackedClick(event)
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])

  return null
}
