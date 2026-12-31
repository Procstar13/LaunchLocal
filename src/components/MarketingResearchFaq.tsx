'use client'

import { useState } from 'react'

const faqs = [
  {
    question: 'What if my competitors aren\'t running many ads?',
    answer:
      'Many small local businesses run few ads or none at all. If that happens, we\'ll lean more on their websites, customer reviews, and online discussions. If it makes sense, we can look at similar businesses in nearby areas.',
  },
  {
    question: 'Can you tell which competitor ads are working best?',
    answer:
      'No. Ad libraries show the ads a competitor is running, not the results behind them. We use them to understand what competitors are saying, then compare that with what customers are saying.',
  },
  {
    question: 'What do you need from me?',
    answer:
      'A little background on your business, your customers, and the service you\'d like to focus on. A list of competitors helps, but we can suggest some. You don\'t need to give us access to an ad account.',
  },
  {
    question: 'Will AI write the whole report?',
    answer:
      'AI helps us gather and sort a lot of information quickly. A person reviews every finding before it goes into the report. You know your customers best, so we still recommend that you or your team check anything you publish.',
  },
  {
    question: 'How is this different from the Business Process Audit?',
    answer:
      'The Business Process Audit ($650) looks inside your business at how work gets done. Marketing & Ad Research looks outside it, at what competitors are saying and what customers care about. You can start with either one.',
  },
]

export default function MarketingResearchFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="border-t border-line">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index
        const panelId = `marketing-research-faq-panel-${index}`
        return (
          <div key={faq.question} className="border-b border-line">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="flex w-full items-center justify-between gap-6 py-4 text-left"
              aria-expanded={isOpen}
              aria-controls={panelId}
            >
              <span className="font-display text-lg font-bold text-text-primary sm:text-xl">{faq.question}</span>
              <span className="text-2xl font-light text-accent-strong" aria-hidden="true">{isOpen ? '−' : '+'}</span>
            </button>
            <p
              id={panelId}
              hidden={!isOpen}
              className="max-w-2xl pb-5 text-base leading-6 text-text-secondary"
            >
              {faq.answer}
            </p>
          </div>
        )
      })}
    </div>
  )
}
