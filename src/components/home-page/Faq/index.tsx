import React from 'react'
import { FAQS } from '@/data/bulldogz/faq'

/**
 * FAQPage JSON-LD so search engines and AI assistants can read the
 * same questions and answers shown on the page.
 */
const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': 'https://bulldogztowing.com/#faq',
  mainEntity: FAQS.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
}

const Faq: React.FC = () => {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-bulldog-red">
            Good to know
          </p>
          <h2
            id="faq-heading"
            className="text-3xl font-black uppercase tracking-tight text-bulldog-ink sm:text-4xl md:text-5xl"
          >
            Frequently Asked Questions
          </h2>
        </div>

        <dl className="mx-auto mt-12 max-w-3xl overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-sm">
          {FAQS.map((faq, i) => (
            <div
              key={faq.question}
              className={`px-6 py-5 ${i > 0 ? 'border-t border-neutral-100' : ''}`}
            >
              <dt className="text-base font-bold text-bulldog-ink">{faq.question}</dt>
              <dd className="mt-2 text-base text-neutral-700">{faq.answer}</dd>
            </div>
          ))}
        </dl>
      </div>
      <script
        id="faq-jsonld"
        type="application/ld+json"
        // Escape < so no data value can ever terminate the script element early.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(FAQ_SCHEMA).replace(/</g, '\\u003c'),
        }}
      />
    </section>
  )
}

export default Faq
