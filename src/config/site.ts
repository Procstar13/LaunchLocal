function readKitFormUid() {
  const raw = process.env.NEXT_PUBLIC_KIT_FORM_UID?.trim() ?? ''
  const normalized = raw.toLowerCase()
  if (!raw || normalized === 'undefined' || normalized === 'null') return ''
  return raw
}

const kitFormUid = readKitFormUid()

export function isNewsletterEnabled() {
  return kitFormUid.length > 0
}

export function getKitFormUid() {
  return kitFormUid
}

export function getKitEmbedSrc() {
  return kitFormUid ? `https://levervantage.kit.com/${kitFormUid}/index.js` : ''
}

export function getKitHostedFormUrl() {
  return kitFormUid ? `https://levervantage.kit.com/${kitFormUid}` : ''
}

export const siteConfig = {
  name: 'LeverVantage',
  url: 'https://levervantage.com',
  // Published on the privacy and terms pages.
  contactEmail: 'Launchlocalaz@gmail.com',
  // Public Google Calendar appointment schedule for the free discovery call.
  bookingUrl: 'https://calendar.app.google/yindWtJWqA7WnE9a9',
  // Official inline embed URL for the same schedule. The short booking link
  // cannot be framed; this calendar.google.com embed URL can.
  bookingEmbedUrl:
    'https://calendar.google.com/calendar/appointments/schedules/AcZssZ3KdrAmKMjuyTcr_gr7OiK-EPQw_YJOF2mAOYhZhiw_oZiHKy813Z0qeqafcRpXgj9m2UXRBCMG?gv=true',
  newsletter: {
    name: 'The Lever',
    path: '/newsletter',
  },
} as const
