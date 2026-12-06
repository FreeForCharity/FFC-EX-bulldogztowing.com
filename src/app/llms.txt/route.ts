import { BUSINESS } from '@/data/bulldogz/business'
import { SERVICES } from '@/data/bulldogz/services'
import { SERVICE_AREAS } from '@/data/bulldogz/areas'
import { RATES } from '@/data/bulldogz/rates'
import { FAQS } from '@/data/bulldogz/faq'

export const dynamic = 'force-static'

/**
 * /llms.txt — a plain-text summary of the business for AI assistants.
 * Generated from the same data modules as the pages, so it never drifts.
 */
export function GET(): Response {
  const base = 'https://bulldogztowing.com'
  const lines = [
    `# ${BUSINESS.name}`,
    '',
    `> 24/7 towing and roadside assistance based in ${BUSINESS.address}, serving southern York County, Pennsylvania. ${BUSINESS.hours}.`,
    '',
    '## Contact',
    '',
    `- Towing and roadside (24 hours): ${BUSINESS.phone}`,
    `- Office: ${BUSINESS.officePhone}`,
    `- Towing lot hours: ${BUSINESS.lotHoursWeekday}. ${BUSINESS.lotHoursWeekend}.`,
    `- Website: ${base}/`,
    '',
    '## Services',
    '',
    ...SERVICES.map((service) => `- ${service.title}: ${service.description}`),
    '',
    '## Service areas',
    '',
    ...SERVICE_AREAS.map(
      (area) => `- [${area.name}, ${area.region}](${base}/${area.slug}): ${area.blurb}`
    ),
    '',
    '## Standard rates',
    '',
    ...RATES.map((rate) => `- ${rate.service}: ${rate.price}`),
    '',
    '## Frequently asked questions',
    '',
    ...FAQS.flatMap((faq) => [`### ${faq.question}`, '', faq.answer, '']),
  ]
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
