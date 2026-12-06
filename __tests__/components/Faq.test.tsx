import React from 'react'
import { render, screen } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import Faq from '../../src/components/home-page/Faq'
import { FAQS } from '../../src/data/bulldogz/faq'

expect.extend(toHaveNoViolations)

describe('Faq component', () => {
  it('renders every question and answer', () => {
    render(<Faq />)
    expect(screen.getByRole('heading', { name: /frequently asked questions/i })).toBeInTheDocument()
    for (const faq of FAQS) {
      expect(screen.getByText(faq.question)).toBeInTheDocument()
      expect(screen.getByText(faq.answer)).toBeInTheDocument()
    }
  })

  it('has no unresolved values in any answer', () => {
    for (const faq of FAQS) {
      expect(faq.answer).not.toMatch(/undefined/)
    }
  })

  it('emits FAQPage JSON-LD matching the visible questions', () => {
    const { container } = render(<Faq />)
    const script = container.querySelector('script#faq-jsonld')
    expect(script).not.toBeNull()
    const schema = JSON.parse(script!.innerHTML)
    expect(schema['@type']).toBe('FAQPage')
    expect(schema.mainEntity).toHaveLength(FAQS.length)
    expect(schema.mainEntity[0].name).toBe(FAQS[0].question)
  })

  it('has no accessibility violations', async () => {
    const { container } = render(<Faq />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
