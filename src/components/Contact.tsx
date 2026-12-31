'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import BookCallLink from '@/components/BookCallLink'
import { getOfferAnalytics, trackLeadGenerated } from '@/lib/analytics'
import { marketingResearch } from '@/data/marketingResearch'

const offeringOptions = [
  'AI Fundamentals — starting at $250',
  'Build & Manage Your Website With AI — starting at $450',
  'AI Working Session — custom pricing',
  'AI Operations Day — custom pricing',
  'Business Process Audit — $650',
  'Build & Implementation — custom pricing',
  'Local Business Launch — starting at $999',
  'Local Growth — custom pricing',
  'Website Tune-Up — starting at $349',
  'Marketing & Ad Research — $549',
  'Not sure yet',
]

declare global {
  interface Window {
    grecaptcha: {
      ready: (callback: () => void) => void
      execute: (siteKey: string, options: { action: string }) => Promise<string>
    }
  }
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    businessName: '',
    offering: '',
    message: '',
    website: '' // Honeypot field
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errors, setErrors] = useState<{[key: string]: string}>({})
  const [recaptchaLoaded, setRecaptchaLoaded] = useState(false)

  useEffect(() => {
    const plan = new URLSearchParams(window.location.search).get('plan')
    if (!plan) return

    const planDetails: Record<string, { offering: string; message: string }> = {
      Automation: {
        offering: 'Build & Implementation — custom pricing',
        message: 'I would like to discuss a workflow or automation opportunity in my business.',
      },
      Launch: {
        offering: 'Local Business Launch — starting at $999',
        message: 'I am interested in the Local Business Launch package.',
      },
      Growth: {
        offering: 'Local Growth — custom pricing',
        message: 'I would like to discuss ongoing Local Growth support and receive a tailored proposal.',
      },
      'Tune-Up': {
        offering: 'Website Tune-Up — starting at $349',
        message: 'I would like to request a Website Tune-Up.',
      },
      'AI Fundamentals': {
        offering: 'AI Fundamentals — starting at $250',
        message: 'I would like to request the AI Fundamentals for Business Owners session. Please share pricing and scheduling details.',
      },
      'AI Website Workshop': {
        offering: 'Build & Manage Your Website With AI — starting at $450',
        message: 'I would like to request the Build & Manage Your Website With AI workshop. Please share pricing and scheduling details.',
      },
      'AI Working Session': {
        offering: 'AI Working Session — custom pricing',
        message: 'I would like to discuss a tailored AI Working Session. The business tasks I would like to improve are:',
      },
      'AI Operations Day': {
        offering: 'AI Operations Day — custom pricing',
        message: 'I would like to discuss a tailored AI Operations Day. The business tasks I would like to improve are:',
      },
      'Business Process Audit': {
        offering: 'Business Process Audit — $650',
        message: 'I would like to request the $650 Business Process Audit. The workflow I would like to improve is:',
      },
      [marketingResearch.plan]: {
        offering: marketingResearch.formOffering,
        message: marketingResearch.formMessage,
      },
    }

    const selectedPlan = planDetails[plan]

    setFormData((current) => ({
      ...current,
      offering: selectedPlan?.offering ?? plan,
      message: current.message || selectedPlan?.message || `I am interested in learning more about ${plan}.`,
    }))
  }, [])

  // Load reCAPTCHA script
  useEffect(() => {
    const loadRecaptcha = () => {
      const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY
      if (!siteKey) return

      if (window.grecaptcha) {
        setRecaptchaLoaded(true)
        return
      }

      const script = document.createElement('script')
      script.src = `https://www.google.com/recaptcha/api.js?render=${siteKey}`
      script.async = true
      script.defer = true
      script.onload = () => setRecaptchaLoaded(true)
      document.head.appendChild(script)
    }

    loadRecaptcha()
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {}
    
    // Honeypot validation - if filled, it's likely a bot
    if (formData.website.trim()) {
      newErrors.submit = 'Spam detected. Please try again.'
      setErrors(newErrors)
      return false
    }
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }
    
    if (!formData.businessName.trim()) {
      newErrors.businessName = 'Business name is required'
    }

    if (!formData.offering) {
      newErrors.offering = 'Please choose an option'
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required'
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const getRecaptchaToken = async (): Promise<string> => {
    return new Promise((resolve, reject) => {
      if (!window.grecaptcha || !recaptchaLoaded) {
        reject(new Error('reCAPTCHA not loaded'))
        return
      }

      window.grecaptcha.ready(() => {
        const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY
        if (!siteKey) {
          reject(new Error('reCAPTCHA site key not configured'))
          return
        }
        window.grecaptcha.execute(siteKey, { action: 'contact_form' })
          .then((token: string) => resolve(token))
          .catch((error: unknown) => reject(error))
      })
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }
    
    setIsSubmitting(true)
    
    try {
      // Get reCAPTCHA token
      const recaptchaToken = await getRecaptchaToken()
      
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          recaptchaToken
        }),
      })

      const result = await response.json()

      if (response.ok && result.success) {
        trackLeadGenerated(getOfferAnalytics(formData.offering))
        setIsSubmitted(true)
        setFormData({ name: '', email: '', businessName: '', offering: '', message: '', website: '' })
        setErrors({})
      } else {
        setErrors({ submit: result.error || 'Failed to send message. Please try again.' })
      }
    } catch (error) {
      console.error('Error submitting form:', error)
      setErrors({ submit: 'Failed to send message. Please try again.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <section id="contact" className="bg-section-bg section-pad">
        <div className="page-shell">
          <div className="max-w-2xl mx-auto text-center">
            <div className="rounded-xl border border-line bg-white p-8 shadow-sm sm:p-12">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-blue-50">
                <svg className="w-8 h-8 text-accent-strong" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="font-display text-3xl font-bold text-text-primary mb-4">
                Your message is on its way.
              </h2>
              <p className="text-text-secondary mb-8">
                Thanks for reaching out. We&apos;ll respond within one business day to discuss what your business needs.
              </p>
              <div className="flex flex-col items-center gap-3">
                <BookCallLink className="btn-primary" placement="contact_success">
                  Book a free call
                </BookCallLink>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="text-sm font-bold text-text-secondary hover:text-accent-strong"
                >
                  Send Another Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="contact" className="bg-accent-strong section-pad">
      <div className="page-shell grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
        <div>
          <div className="eyebrow text-white before:bg-white">Start a conversation</div>
          <h2 className="font-display text-3xl font-bold leading-[1.08] text-white sm:text-4xl lg:text-5xl">
            Book a free discovery call.
          </h2>
          <p className="mt-5 max-w-md text-lg leading-7 text-white">
            Pick a 30-minute time that works for you. We&apos;ll talk through what you want to learn or improve, then recommend a practical next step.
          </p>
          <BookCallLink
            className="mt-6 inline-flex min-h-12 items-center justify-center rounded-lg bg-white px-6 py-3 text-base font-bold text-accent-strong hover:bg-accent-soft"
            placement="homepage_contact"
          >
            Book a free call
          </BookCallLink>
          <p className="mt-4 text-sm text-white">
            Prefer to see times on this site?{' '}
            <Link href="/book" className="font-bold text-white underline decoration-white/70 underline-offset-4 hover:decoration-white">
              Open the booking calendar
            </Link>
          </p>
          <div className="mt-8 border-t border-white/30 pt-5 text-sm leading-7 text-white">
            <p>No hard sell.</p>
            <p>No technical homework.</p>
            <p>No commitment from the first conversation.</p>
            <p className="mt-3">Serving Gilbert, Phoenix, and nearby Arizona businesses.</p>
          </div>
        </div>

        <div className="min-w-0">
          <div className="rounded-xl bg-background p-6 shadow-[0_30px_70px_rgba(30,64,175,0.25)] sm:p-8">
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.16em] text-text-muted">Send a message</p>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-bold text-text-primary">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full rounded-lg border bg-white px-4 py-3.5 text-text-primary ${
                    errors.name 
                      ? 'border-red-500 focus:ring-red-500' 
                      : 'border-text-muted focus:border-accent-strong'
                  }`}
                  placeholder="Enter your full name"
                />
                {errors.name && (
                  <p className="mt-1 text-red-400 text-sm font-inter">{errors.name}</p>
                )}
              </div>

              {/* Email Field */}
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-bold text-text-primary">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full rounded-lg border bg-white px-4 py-3.5 text-text-primary ${
                    errors.email 
                      ? 'border-red-500 focus:ring-red-500' 
                      : 'border-text-muted focus:border-accent-strong'
                  }`}
                  placeholder="Enter your email address"
                />
                {errors.email && (
                  <p className="mt-1 text-red-400 text-sm font-inter">{errors.email}</p>
                )}
              </div>

              {/* Business Name Field */}
              <div>
                <label htmlFor="businessName" className="mb-2 block text-sm font-bold text-text-primary">
                  Business Name *
                </label>
                <input
                  type="text"
                  id="businessName"
                  name="businessName"
                  value={formData.businessName}
                  onChange={handleChange}
                  className={`w-full rounded-lg border bg-white px-4 py-3.5 text-text-primary ${
                    errors.businessName 
                      ? 'border-red-500 focus:ring-red-500' 
                      : 'border-text-muted focus:border-accent-strong'
                  }`}
                  placeholder="Enter your business name"
                />
                {errors.businessName && (
                  <p className="mt-1 text-red-400 text-sm font-inter">{errors.businessName}</p>
                )}
              </div>

              {/* Offering Field */}
              <div>
                <label htmlFor="offering" className="mb-2 block text-sm font-bold text-text-primary">
                  What are you interested in? *
                </label>
                <select
                  id="offering"
                  name="offering"
                  value={formData.offering}
                  onChange={handleChange}
                  className={`w-full rounded-lg border bg-white px-4 py-3.5 text-text-primary ${
                    errors.offering
                      ? 'border-red-500 focus:ring-red-500'
                      : 'border-text-muted focus:border-accent-strong'
                  }`}
                >
                  <option value="">Choose an offer</option>
                  {offeringOptions.map((offering) => (
                    <option key={offering} value={offering}>{offering}</option>
                  ))}
                </select>
                {errors.offering && (
                  <p className="mt-1 text-red-400 text-sm font-inter">{errors.offering}</p>
                )}
              </div>

              {/* Message Field */}
              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-bold text-text-primary">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className={`w-full resize-none rounded-lg border bg-white px-4 py-3.5 text-text-primary ${
                    errors.message 
                      ? 'border-red-500 focus:ring-red-500' 
                      : 'border-text-muted focus:border-accent-strong'
                  }`}
                  placeholder="Tell us what you would like to learn, improve, or build."
                />
                {errors.message && (
                  <p className="mt-1 text-red-400 text-sm font-inter">{errors.message}</p>
                )}
              </div>

              {/* Honeypot Field - Hidden from users */}
              <div style={{ display: 'none' }}>
                <label htmlFor="website">Website (leave blank)</label>
                <input
                  type="text"
                  id="website"
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              {/* Submit Error */}
              {errors.submit && (
                <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
                  <p className="text-red-400 text-sm font-inter">{errors.submit}</p>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className={`btn-primary w-full py-4 text-base ${
                  isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Sending Message...</span>
                  </div>
                ) : (
                  'Send my message'
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
