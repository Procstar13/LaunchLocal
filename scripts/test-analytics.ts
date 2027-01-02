import assert from 'node:assert/strict'
import {
  applyInternalTrafficQuery,
  bootAnalytics,
  isBookingHref,
  isContactCtaHref,
  isProductionHostname,
  kitFormLooksSuccessful,
  hasInternalTrafficCookie,
  trackContactCtaClick,
  trackGenerateLead,
  trackSignUp,
} from '../src/lib/analytics.ts'

const cookies = new Map<string, string>()

function installDom(hostname: string, search = '', protocol = 'https:') {
  cookies.clear()
  const dataLayer: unknown[] = []

  const win = {
    location: { hostname, search, protocol, href: `${protocol}//${hostname}/${search}` },
    dataLayer,
    gtag: undefined as undefined | ((...args: unknown[]) => void),
    __lvGaBooted: false,
    setTimeout,
  }

  const doc = {
    head: { appendChild() {} },
    querySelector() {
      return null
    },
    createElement() {
      return { async: false, src: '' }
    },
  }

  Object.defineProperty(doc, 'cookie', {
    configurable: true,
    get() {
      return [...cookies.entries()].map(([key, value]) => `${key}=${value}`).join('; ')
    },
    set(value: string) {
      const [pair, ...attrs] = value.split(';').map((part) => part.trim())
      const eq = pair.indexOf('=')
      const key = pair.slice(0, eq)
      const cookieValue = pair.slice(eq + 1)
      const maxAge = attrs.find((attr) => attr.toLowerCase().startsWith('max-age='))
      if (maxAge?.split('=')[1] === '0') {
        cookies.delete(key)
        return
      }
      cookies.set(key, cookieValue)
    },
  })

  Object.assign(globalThis, { window: win, document: doc })
  return { dataLayer, cookies, win }
}

{
  const { dataLayer, win } = installDom('localhost')
  bootAnalytics()
  trackGenerateLead({ method: 'form_submit', offerId: 'not_sure', offerName: 'Not sure yet' })
  assert.equal(dataLayer.length, 0, 'localhost must not boot or send events')
  assert.equal(win.__lvGaBooted, false)
}

{
  const { dataLayer, win } = installDom('launch-local.vercel.app')
  bootAnalytics()
  trackSignUp('newsletter_page')
  assert.equal(win.__lvGaBooted, false)
  assert.equal(dataLayer.length, 0, 'preview hosts must not send events')
}

{
  const { dataLayer } = installDom('launchlocalaz.com')
  bootAnalytics()
  trackGenerateLead({ method: 'booking_click' })
  assert.equal(dataLayer.length, 0, 'launchlocalaz.com must not send events')
}

{
  const { dataLayer } = installDom('levervantage.com', '?internal=1')
  bootAnalytics()
  assert.equal(cookies.get('lv_internal'), '1')
  const configCall = dataLayer.find((entry) => Array.isArray(entry) === false && (entry as IArguments)[0] === 'config') as IArguments
  assert.ok(configCall, 'production should configure gtag')
  assert.equal(configCall[1], 'G-99W9PQTM4B')
  assert.equal((configCall[2] as { traffic_type?: string }).traffic_type, 'internal')

  trackGenerateLead({
    method: 'booking_click',
    offerId: 'discovery_call',
    offerName: 'AI Discovery Call',
    placement: 'homepage_hero',
  })
  const leadCall = dataLayer.find((entry) => (entry as IArguments)[0] === 'event' && (entry as IArguments)[1] === 'generate_lead') as IArguments
  assert.ok(leadCall)
  assert.equal((leadCall[2] as { method: string }).method, 'booking_click')
}

{
  installDom('www.levervantage.com', '?internal=0')
  cookies.set('lv_internal', '1')
  applyInternalTrafficQuery('?internal=0')
  assert.equal(cookies.has('lv_internal'), false)
  const { dataLayer } = { dataLayer: (globalThis as unknown as { window: { dataLayer: unknown[] } }).window.dataLayer }
  bootAnalytics()
  const configCall = dataLayer.find((entry) => (entry as IArguments)[0] === 'config') as IArguments
  assert.equal((configCall[2] as { traffic_type?: string }).traffic_type, undefined)
}

{
  const container = {
    querySelectorAll() {
      return []
    },
    querySelector(selector: string) {
      if (selector.includes('formkit-alert-success')) {
        return { textContent: 'Success! Now check your email to confirm your subscription.' }
      }
      return null
    },
    textContent: 'Success! Now check your email to confirm your subscription.',
  }
  assert.equal(kitFormLooksSuccessful(container as unknown as ParentNode), true)
}

{
  const { dataLayer } = installDom('levervantage.com')
  Object.defineProperty(document, 'cookie', {
    configurable: true,
    get() {
      return 'lv_internal=%'
    },
    set() {},
  })
  assert.equal(hasInternalTrafficCookie(), false, 'malformed lv_internal cookies are not internal')
  bootAnalytics()
  const configCall = dataLayer.find((entry) => (entry as IArguments)[0] === 'config') as IArguments
  assert.ok(configCall, 'malformed cookies must not prevent analytics boot')
  assert.equal((configCall[2] as { traffic_type?: string }).traffic_type, undefined)
}

{
  const { dataLayer } = installDom('levervantage.com')
  bootAnalytics()
  trackContactCtaClick({ offerName: 'Tune-Up', placement: 'pricing_still_deciding' })
  const contactCall = dataLayer.find(
    (entry) => (entry as IArguments)[0] === 'event' && (entry as IArguments)[1] === 'contact_cta_click'
  ) as IArguments
  assert.ok(contactCall)
  assert.equal((contactCall[2] as { offer_name: string }).offer_name, 'Tune-Up')
  const leadCall = dataLayer.find(
    (entry) => (entry as IArguments)[0] === 'event' && (entry as IArguments)[1] === 'generate_lead'
  )
  assert.equal(leadCall, undefined, 'contact CTA clicks must not send generate_lead')
}

{
  assert.equal(isBookingHref('https://calendar.app.google/yindWtJWqA7WnE9a9'), true)
  assert.equal(isContactCtaHref('/#contact'), true)
  assert.equal(isContactCtaHref('/?plan=Tune-Up#contact'), true)
  assert.equal(isProductionHostname('levervantage.com'), true)
  assert.equal(isProductionHostname('www.levervantage.com'), true)
  assert.equal(isProductionHostname('launchlocalaz.com'), false)
}

console.log('analytics checks passed')
