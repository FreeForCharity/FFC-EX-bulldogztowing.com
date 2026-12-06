/**
 * Frequently asked questions for Bulldogz Towing.
 * Every answer is built from the existing content data modules
 * (business, services, areas, rates) — no new facts are introduced here.
 */

import { BUSINESS } from './business'
import { SERVICES } from './services'
import { SERVICE_AREAS } from './areas'
import { RATES } from './rates'

export interface Faq {
  question: string
  answer: string
}

const areaNames = SERVICE_AREAS.map((area) => area.name).join(', ')
const serviceNames = SERVICES.map((service) => service.title).join('; ')
const rate = (service: string) => RATES.find((r) => r.service === service)?.price

export const FAQS: Faq[] = [
  {
    question: 'Is Bulldogz Towing open 24 hours?',
    answer: `Yes. Towing and roadside assistance: ${BUSINESS.hours}. Call ${BUSINESS.phone} any time.`,
  },
  {
    question: 'What areas does Bulldogz Towing serve?',
    answer: `Bulldogz Towing is based in ${BUSINESS.address} and serves ${areaNames} across southern York County, Pennsylvania, toward the Maryland line.`,
  },
  {
    question: 'What services does Bulldogz Towing offer?',
    answer: `${serviceNames}.`,
  },
  {
    question: 'How much does a tow cost?',
    answer: `Standard rates: hook up and the first 5 miles is ${rate('Hook Up & 5 Miles')}, additional miles are ${rate('Additional Miles')}, and winch outs are ${rate('Winch Out')}. An after-hours fee of ${rate('After Hours Fee')} may apply. Call ${BUSINESS.phone} for a free estimate on your specific situation.`,
  },
  {
    question: 'When can I pick up my vehicle from the towing lot?',
    answer: `Towing lot hours are ${BUSINESS.lotHoursWeekday}. ${BUSINESS.lotHoursWeekend}. Call the office at ${BUSINESS.officePhone} to arrange a pickup.`,
  },
  {
    question: 'How do I request a tow or roadside help?',
    answer: `Call ${BUSINESS.phone}. The line is answered 24 hours a day, and estimates are free.`,
  },
]
