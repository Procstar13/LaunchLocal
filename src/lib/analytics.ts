export type OfferId =
  | 'discovery_call'
  | 'ai_education_overview'
  | 'ai_fundamentals'
  | 'ai_website_workshop'
  | 'ai_working_session'
  | 'ai_operations_day'
  | 'business_process_audit'
  | 'implementation'
  | 'local_business_launch'
  | 'local_growth'
  | 'website_tune_up'
  | 'marketing_ad_research'
  | 'not_sure'

export type OfferAnalytics = {
  offerId: OfferId
  offerName: string
}

export type LeadMethod =
  | 'booking_click'
  | 'contact_click'
  | 'form_submit'
  | 'email'
  | 'phone'

export type SignUpLocation = 'newsletter_page' | 'homepage_embed'

export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_ID?.trim() || 'G-99W9PQTM4B'

export const INTERNAL_TRAFFIC_COOKIE = 'lv_internal'
export const PRODUCTION_HOSTNAMES = ['levervantage.com', 'www.levervantage.com'] as const

const INTERNAL_COOKIE_MAX_AGE = 60 * 60 * 24 * 365

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...arguments_: unknown[]) => void
    __lvGaBooted?: boolean
  }
}

const offersByFormLabel: Record<string, OfferAnalytics> = {
  'AI Fundamentals — starting at $250': { offerId: 'ai_fundamentals', offerName: 'AI Fundamentals' },
  'Build & Manage Your Website With AI — starting at $450': {
    offerId: 'ai_website_workshop',
    offerName: 'Build & Manage Your Website With AI',
  },
  'AI Working Session — custom pricing': { offerId: 'ai_working_session', offerName: 'AI Working Session' },
  'AI Operations Day — custom pricing': { offerId: 'ai_operations_day', offerName: 'AI Operations Day' },
  'Business Process Audit — $650': {
    offerId: 'business_process_audit',
    offerName: 'Business Process Audit',
  },
  'Build & Implementation — custom pricing': {
    offerId: 'implementation',
    offerName: 'Build & Implementation',
  },
  'Local Business Launch — starting at $999': {
    offerId: 'local_business_launch',
    offerName: 'Local Business Launch',
  },
  'Local Growth — custom pricing': { offerId: 'local_growth', offerName: 'Local Growth' },
  'Website Tune-Up — starting at $349': {
    offerId: 'website_tune_up',
    offerName: 'Website Tune-Up',
  },
  'Marketing & Ad Research — $549': {
    offerId: 'marketing_ad_research',
    offerName: 'Marketing & Ad Research',
  },
  'Not sure yet': { offerId: 'not_sure', offerName: 'Not sure yet' },
}

export const isProductionHostname = (hostname: string) =>
  PRODUCTION_HOSTNAMES.includes(hostname as (typeof PRODUCTION_HOSTNAMES)[number])

export const canSendAnalytics = () =>
  typeof window !== 'undefined' && isProductionHostname(window.location.hostname)

const readCookie = (name: string) => {
  if (typeof document === 'undefined') return ''
  const parts = document.cookie.split(';')
  for (const part of parts) {
    const [key, ...rest] = part.trim().split('=')
    if (key === name) return decodeURIComponent(rest.join('='))
  }
  return ''
}

const writeCookie = (value: string, maxAge: number) => {
  if (typeof document === 'undefined') return
  const secure = window.location.protocol === 'https:' ? '; Secure' : ''
  document.cookie = `${INTERNAL_TRAFFIC_COOKIE}=${value}; Max-Age=${maxAge}; Path=/; SameSite=Lax${secure}`
}

export const hasInternalTrafficCookie = () => readCookie(INTERNAL_TRAFFIC_COOKIE) === '1'

export const applyInternalTrafficQuery = (search = typeof window === 'undefined' ? '' : window.location.search) => {
  const value = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search).get('internal')
  if (value === '1') {
    writeCookie('1', INTERNAL_COOKIE_MAX_AGE)
    return true
  }
  if (value === '0') {
    writeCookie('', 0)
    return false
  }
  return hasInternalTrafficCookie()
}

const ensureGtagStub = () => {
  window.dataLayer = window.dataLayer || []
  if (typeof window.gtag !== 'function') {
    // gtag.js expects the Arguments object on dataLayer, not a rest-parameter array.
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments)
    }
  }
}

const sendEvent = (eventName: string, parameters: Record<string, string>) => {
  if (!canSendAnalytics()) return
  ensureGtagStub()
  window.gtag?.('event', eventName, parameters)
}

const compactParams = (parameters: Record<string, string | undefined>) => {
  const compacted: Record<string, string> = {}
  for (const [key, value] of Object.entries(parameters)) {
    if (value) compacted[key] = value
  }
  return compacted
}

export const trackOfferClick = ({
  offerId,
  offerName,
  placement,
}: OfferAnalytics & { placement: string }) => {
  sendEvent('offer_cta_click', {
    offer_id: offerId,
    offer_name: offerName,
    placement,
  })
}

export const trackGenerateLead = ({
  method,
  offerId,
  offerName,
  placement,
}: {
  method: LeadMethod
  offerId?: string
  offerName?: string
  placement?: string
}) => {
  sendEvent(
    'generate_lead',
    compactParams({
      method,
      offer_id: offerId,
      offer_name: offerName,
      placement,
      lead_source: method === 'form_submit' ? 'website_contact_form' : undefined,
    })
  )
}

export const trackLeadGenerated = (offer: OfferAnalytics) => {
  trackGenerateLead({
    method: 'form_submit',
    offerId: offer.offerId,
    offerName: offer.offerName,
  })
}

export const trackSignUp = (location: SignUpLocation) => {
  sendEvent('sign_up', {
    method: 'kit',
    location,
  })
}

export const getOfferAnalytics = (formLabel: string): OfferAnalytics =>
  offersByFormLabel[formLabel] ?? {
    offerId: 'not_sure',
    offerName: formLabel || 'Not sure yet',
  }

const BOOKING_HOSTS = ['calendar.app.google', 'calendar.google.com']

export const isBookingHref = (href: string) => {
  try {
    const url = new URL(href, 'https://levervantage.com')
    return BOOKING_HOSTS.includes(url.hostname)
  } catch {
    return false
  }
}

export const isContactCtaHref = (href: string) => {
  try {
    const url = new URL(href, 'https://levervantage.com')
    if (url.hash === '#contact') return true
    return url.pathname === '/' && url.searchParams.has('plan') && url.hash === '#contact'
  } catch {
    return href.includes('#contact')
  }
}

const loadGtagScript = (measurementId: string) => {
  if (document.querySelector(`script[src*="googletagmanager.com/gtag/js?id=${measurementId}"]`)) {
    return
  }
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`
  document.head.appendChild(script)
}

export const bootAnalytics = () => {
  if (typeof window === 'undefined') return

  applyInternalTrafficQuery()

  if (!isProductionHostname(window.location.hostname)) return
  if (window.__lvGaBooted) return
  window.__lvGaBooted = true

  ensureGtagStub()
  window.gtag?.('js', new Date())

  const config: Record<string, string> = {}
  if (hasInternalTrafficCookie()) {
    config.traffic_type = 'internal'
  }
  window.gtag?.('config', GA_MEASUREMENT_ID, config)
  loadGtagScript(GA_MEASUREMENT_ID)
}

const closestAnchor = (target: EventTarget | null) => {
  if (!(target instanceof Element)) return null
  return target.closest('a')
}

const planFromHref = (href: string) => {
  try {
    return new URL(href, 'https://levervantage.com').searchParams.get('plan') ?? undefined
  } catch {
    return undefined
  }
}

export const handleTrackedClick = (event: MouseEvent) => {
  const anchor = closestAnchor(event.target)
  if (!anchor) return

  const href = anchor.getAttribute('href')
  if (!href) return

  const offerId = anchor.dataset.offerId
  const offerName = anchor.dataset.offerName
  const placement = anchor.dataset.placement

  if (href.startsWith('mailto:')) {
    trackGenerateLead({ method: 'email', offerId, offerName, placement })
    return
  }

  if (href.startsWith('tel:')) {
    trackGenerateLead({ method: 'phone', offerId, offerName, placement })
    return
  }

  if (isBookingHref(href)) {
    trackGenerateLead({
      method: 'booking_click',
      offerId: offerId || 'discovery_call',
      offerName: offerName || 'AI Discovery Call',
      placement,
    })
    return
  }

  if (isContactCtaHref(href)) {
    const plan = planFromHref(href)
    trackGenerateLead({
      method: 'contact_click',
      offerId,
      offerName: offerName || plan,
      placement,
    })
  }
}

const KIT_SUCCESS_SELECTOR = '.formkit-alert-success, [data-element="success"]'

const collectRoots = (root: ParentNode): ParentNode[] => {
  const roots: ParentNode[] = [root]
  const elements = root.querySelectorAll('*')
  for (const element of elements) {
    if (element.shadowRoot) roots.push(...collectRoots(element.shadowRoot))
  }
  return roots
}

export const kitFormLooksSuccessful = (container: ParentNode) => {
  for (const root of collectRoots(container)) {
    const success = root.querySelector(KIT_SUCCESS_SELECTOR)
    if (success && (success.textContent || '').trim().length > 0) return true
    const text = root.textContent || ''
    if (/success!\s*now check your email/i.test(text)) return true
  }
  return false
}

export const observeKitSignUp = (container: HTMLElement, location: SignUpLocation) => {
  let sent = false

  const maybeTrack = () => {
    if (sent || !kitFormLooksSuccessful(container)) return
    sent = true
    trackSignUp(location)
  }

  const observedRoots = new WeakSet<ParentNode>()

  const observeRoot = (root: ParentNode) => {
    if (observedRoots.has(root)) return
    observedRoots.add(root)
    observer.observe(root, { childList: true, subtree: true, characterData: true })
    const elements = root.querySelectorAll('*')
    for (const element of elements) {
      if (element.shadowRoot) observeRoot(element.shadowRoot)
    }
  }

  const observer = new MutationObserver(() => {
    observeRoot(container)
    maybeTrack()
  })

  observeRoot(container)
  maybeTrack()

  const onSubmit = () => {
    window.setTimeout(maybeTrack, 400)
    window.setTimeout(maybeTrack, 1200)
  }
  container.addEventListener('submit', onSubmit, true)

  return () => {
    observer.disconnect()
    container.removeEventListener('submit', onSubmit, true)
  }
}
