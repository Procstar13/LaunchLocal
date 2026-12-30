export type Testimonial = {
  quote: string
  name: string
  business: string
  city: string
}

export type FounderProfile = {
  photoSrc: string
  photoAlt: string
  bio: string
}

/** Add approved customer quotes here. The proof subsection renders only when this array has items. */
export const testimonials: Testimonial[] = []

export const founderProfile: FounderProfile = {
  photoSrc: '/images/zach-family-4x3.jpg',
  photoAlt: 'Zach Proctor with his family at home in Gilbert, Arizona.',
  bio: "I'm Zach, a project manager here in Gilbert. Over the past 18 months I've used AI to take the busywork out of my own job and streamline processes across my company, so people can spend more time on the work that matters. Now I help local businesses do the same, without losing what makes them human.",
}
