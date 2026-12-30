export type Testimonial = {
  quote: string
  name: string
  business: string
  city: string
}

export type FounderProfile = {
  photoSrc: string | null
  photoAlt: string
  bio: string | null
}

/** Add approved customer quotes here. The proof subsection renders only when this array has items. */
export const testimonials: Testimonial[] = []

export const founderProfile: FounderProfile = {
  photoSrc: null,
  photoAlt: 'Zach, founder of LeverVantage',
  bio: null,
}

/** Off by default. Preview-only photo and bio placeholders never render in production. */
export const showProofPlaceholders =
  process.env.NEXT_PUBLIC_SHOW_PROOF_PLACEHOLDERS === 'true'

export const proofPlaceholders = {
  photo: '[Placeholder: real photo of Zach goes here]',
  bio: '[Placeholder: Zach\'s fuller founder bio goes here]',
} as const
