'use client'

import { useEffect } from 'react'
import { bootAnalytics } from '@/lib/analytics'

export default function GoogleAnalytics() {
  useEffect(() => {
    bootAnalytics()

    const onPopState = () => {
      bootAnalytics()
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  return null
}
