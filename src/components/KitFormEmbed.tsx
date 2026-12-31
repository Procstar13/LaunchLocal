'use client'

import { useEffect, useRef, useState } from 'react'
import { siteConfig } from '@/config/site'

const FORM_UID = siteConfig.newsletter.formUid
const EMBED_SRC = siteConfig.newsletter.embedSrc
const HOSTED_FORM_URL = siteConfig.newsletter.hostedFormUrl

function formLooksMounted(container: HTMLElement) {
  return Boolean(
    container.querySelector('form, .formkit-form, [data-sv-form], iframe')
  )
}

export default function KitFormEmbed({ className = '' }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let cancelled = false
    setStatus('loading')
    container.replaceChildren()

    const script = document.createElement('script')
    script.async = true
    script.dataset.uid = FORM_UID
    script.src = EMBED_SRC

    const markReady = () => {
      if (!cancelled && formLooksMounted(container)) {
        setStatus('ready')
        return true
      }
      return false
    }

    const observer = new MutationObserver(() => {
      markReady()
    })
    observer.observe(container, { childList: true, subtree: true })

    script.onload = () => {
      if (cancelled) return
      if (!markReady()) {
        window.setTimeout(() => {
          if (!cancelled && !markReady()) setStatus('error')
        }, 2500)
      }
    }
    script.onerror = () => {
      if (!cancelled) setStatus('error')
    }

    container.appendChild(script)

    return () => {
      cancelled = true
      observer.disconnect()
      container.replaceChildren()
    }
  }, [])

  return (
    <div className={className}>
      <div
        ref={containerRef}
        className={`kit-form-embed ${status === 'loading' ? 'min-h-[12rem]' : ''}`}
        aria-live="polite"
      />
      {status === 'loading' && (
        <p className="mt-3 text-sm text-text-muted">Loading the sign-up form…</p>
      )}
      {status === 'error' && (
        <p className="mt-3 text-sm leading-6 text-text-secondary">
          The form did not load on this page.{' '}
          <a
            href={HOSTED_FORM_URL}
            className="font-bold text-text-primary underline decoration-line underline-offset-4 hover:text-accent-strong"
            target="_blank"
            rel="noreferrer"
          >
            Subscribe on the hosted form
          </a>
          .
        </p>
      )}
      <noscript>
        <p className="text-sm leading-6 text-text-secondary">
          <a
            href={HOSTED_FORM_URL}
            className="font-bold text-text-primary underline decoration-line underline-offset-4"
          >
            Subscribe to {siteConfig.newsletter.name}
          </a>
        </p>
      </noscript>
    </div>
  )
}
