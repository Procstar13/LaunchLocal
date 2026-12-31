'use client'

import { useEffect, useRef, useState } from 'react'
import { getKitEmbedSrc, getKitFormUid, getKitHostedFormUrl, siteConfig } from '@/config/site'

function formLooksMounted(container: HTMLElement) {
  return Boolean(
    container.querySelector('form, .formkit-form, [data-sv-form], iframe')
  )
}

export default function KitFormEmbed({ className = '' }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const container = containerRef.current
    const formUid = getKitFormUid()
    const embedSrc = getKitEmbedSrc()
    if (!container || !formUid || !embedSrc) return

    let cancelled = false
    setStatus('loading')
    container.replaceChildren()

    const script = document.createElement('script')
    script.async = true
    script.dataset.uid = formUid
    script.src = embedSrc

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
        className={`kit-form-embed ${mounted && status === 'loading' ? 'min-h-[12rem]' : ''}`}
        aria-live="polite"
      />
      {mounted && status === 'loading' && (
        <p className="mt-3 text-sm text-text-muted">Loading the sign-up form…</p>
      )}
      {mounted && status === 'error' && getKitHostedFormUrl() && (
        <p className="mt-3 text-sm leading-6 text-text-secondary">
          The form did not load on this page.{' '}
          <a
            href={getKitHostedFormUrl()}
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
          {getKitHostedFormUrl() ? (
            <a
              href={getKitHostedFormUrl()}
              className="font-bold text-text-primary underline decoration-line underline-offset-4"
            >
              Subscribe to {siteConfig.newsletter.name}
            </a>
          ) : (
            <>
              JavaScript is required to load the {siteConfig.newsletter.name} sign-up form.{' '}
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="font-bold text-text-primary underline decoration-line underline-offset-4"
              >
                Email {siteConfig.contactEmail}
              </a>
              .
            </>
          )}
        </p>
      </noscript>
    </div>
  )
}
