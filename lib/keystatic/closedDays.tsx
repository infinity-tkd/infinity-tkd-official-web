import { fields, singleton } from '@keystatic/core'
import { CLOSED_DAY_PLACES, CLOSED_DAY_PLACE_LABELS } from '@/lib/content/options'
import { optionalText, options, requiredText, translations } from './fields'

/** content/closed-days.json, read by data/closedDays.ts: holidays and other days without classes. */
export const closedDays = singleton({
  label: 'Closed days',
  path: 'content/closed-days',
  format: { data: 'json' },
  schema: {
    days: fields.array(
      fields.object({
        date: fields.date({ label: 'Date', validation: { isRequired: true } }),
        branch: fields.select({
          label: 'Which dojang',
          options: options(CLOSED_DAY_PLACES, CLOSED_DAY_PLACE_LABELS),
          defaultValue: 'all',
        }),
        reason: requiredText('Why', { description: 'A few words, like New Year’s Day or National competition.' }),
        translations: translations({ reason: optionalText('Why') }),
      }),
      {
        label: 'Closed days',
        description:
          'The dojang page and the booking form say it, and Google reads it. A day that is over disappears from the website by itself. For a holiday of several days add each day. Change it on Google Maps too.',
        itemLabel: (props) => `${props.fields.date.value ?? 'New closed day'}: ${props.fields.reason.value}`,
      }
    ),
  },
})
