import { fields, singleton } from '@keystatic/core'
import { optionalText, requiredText, translations } from './fields'

const price = (label: string, description?: string) => fields.number({ label, description, validation: { isRequired: true, min: 1 } })
const months = (label: string, min: number) => fields.integer({ label, validation: { isRequired: true, min, max: 60 } })

/** content/pricing.json, read by data/pricing.ts (every price on the website, and the questions on /pricing). */
export const pricing = singleton({
  label: 'Prices and new student offer',
  path: 'content/pricing',
  format: { data: 'json' },
  schema: {
    offerOpen: fields.checkbox({
      label: 'New student offer is running',
      description:
        'Ticked: the website shows the new student prices, with the regular prices crossed out. When the offer ends, untick it and Save: the website goes back to the regular prices everywhere.',
      defaultValue: false,
    }),
    registration: fields.object(
      {
        regularPrice: price('Regular price ($)'),
        offerPrice: price('New student price ($)', 'Must be lower than the regular price.'),
      },
      { label: 'Registration (paid once)' }
    ),
    monthly: fields.object(
      {
        regularPrice: price('Regular price per month ($)'),
        offerPrice: price('New student price per month ($)', 'Must be lower than the regular price. Students who join at this price keep it.'),
      },
      { label: 'Monthly price (from the second month)' }
    ),
    classesPerWeek: fields.integer({
      label: 'Classes a week',
      description: 'How many classes a week the monthly price includes, the same for every age. 2 or more.',
      validation: { isRequired: true, min: 2, max: 14 },
    }),
    prepay: fields.array(
      fields.object({
        paidMonths: months('Months paid', 2),
        freeMonths: months('Free months', 1),
      }),
      {
        label: 'Pay ahead, get free months',
        description: 'The totals and the price per month on the website are worked out from these numbers and the monthly price.',
        itemLabel: (props) => `Pay ${props.fields.paidMonths.value ?? '?'} months, get ${props.fields.freeMonths.value ?? '?'} free`,
      }
    ),
    faqs: fields.array(
      fields.object({
        question: requiredText('Question'),
        answer: requiredText('Answer', { multiline: true, description: 'Do not write a price here: it would stay the same when you change the prices above.' }),
        translations: translations({
          question: optionalText('Question'),
          answer: optionalText('Answer', { multiline: true }),
        }),
      }),
      { label: 'Frequently asked questions', itemLabel: (props) => props.fields.question.value || 'New question' }
    ),
  },
})
