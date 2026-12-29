export const siteConfig = {
  name: 'LeverVantage',
  url: 'https://levervantage.com',
  // Public Google Calendar appointment schedule for the free discovery call.
  bookingUrl: 'https://calendar.app.google/yindWtJWqA7WnE9a9',
  // Official inline embed URL for the same schedule. The short booking link
  // cannot be framed; this calendar.google.com embed URL can.
  bookingEmbedUrl:
    'https://calendar.google.com/calendar/appointments/schedules/AcZssZ3KdrAmKMjuyTcr_gr7OiK-EPQw_YJOF2mAOYhZhiw_oZiHKy813Z0qeqafcRpXgj9m2UXRBCMG?gv=true',
  newsletter: {
    name: 'The Lever',
    path: '/newsletter',
    formUid: '202bf6b97d',
    embedSrc: 'https://levervantage.kit.com/202bf6b97d/index.js',
    hostedFormUrl: 'https://levervantage.kit.com/202bf6b97d',
  },
} as const
