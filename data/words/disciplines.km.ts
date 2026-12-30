import type { TrainingDisciplineText } from '@/data/belts'

/** Khmer for TRAINING_DISCIPLINES in data/belts.ts, by key. The English is in that file; change both together. */
const words: Record<string, TrainingDisciplineText> = {
  poomsae: {
    label: 'Poomsae',
    summary: 'Poomsae ផ្លូវការ Poomsae ថ្មី និង Freestyle',
    description: 'Poomsae ផ្លូវការ (ស៊េរី Taegeuk និងទម្រង់ខ្សែក្រវាត់ខ្មៅ) Poomsae ថ្មីរបស់ Kukkiwon សម្រាប់ខ្សែក្រវាត់ខ្មៅ និង Freestyle Poomsae ដែលរៀបចំក្បាច់ជាមួយតន្ត្រី។',
  },
  demonstration: {
    label: 'ការសម្តែង',
    summary: 'ការសម្តែងជាក្រុម និងការរៀបចំក្បាច់',
    description: 'ក្បាច់សម្តែងជាក្រុមដែលរួមបញ្ចូល Poomsae ការទាត់ ការបំបែកក្តារ និងកាយសម្ព័ន្ធ សម្តែងក្នុងកម្មវិធី មហោស្រព និងព្រឹត្តិការណ៍នានា។',
  },
  tricking: {
    label: 'Tricking',
    summary: 'ការទាត់លើអាកាស Flips និង Twists',
    description: 'ការទាត់លើអាកាស Flips និង Twists ជាដំណាក់កាល ដើម្បីកសាងជំនាញសម្រាប់ Freestyle Poomsae និងការសម្តែង។',
  },
  hosinsul: {
    label: 'Hosinsul',
    summary: 'ការការពារខ្លួនជាក់ស្តែងតាម Kukkiwon',
    description: 'ការការពារខ្លួនតាម Kukkiwon បង្រៀនតាមខ្សែក្រវាត់នីមួយៗ៖ ការដោះខ្លួនពីការចាប់ និងការច្របាច់ក ការបត់សន្លាក់ ការទម្លាក់ និងការការពារពីអាវុធសម្រាប់កម្រិតខ្ពស់។',
  },
  breaking: {
    label: 'ការបំបែកក្តារ',
    summary: 'កម្លាំង ល្បឿន និងភាពត្រឹមត្រូវ',
    description: 'ការបំបែកក្តារ (Kyukpa) សាកល្បងកម្លាំង ល្បឿន និងភាពត្រឹមត្រូវ ចាប់ពីក្តារមួយសន្លឹកនៅខ្សែក្រវាត់ស រហូតដល់ការបំបែកច្រើនគោលដៅសម្រាប់ការសម្តែង។',
  },
}

export default words
