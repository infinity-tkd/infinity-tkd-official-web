import type { LibraryCategoryText } from '@/data/library/types'

/** Khmer for libraryCategoriesMeta in data/library/categories.ts, by id. The English is in that file; change both together. */
const words: Record<string, LibraryCategoryText> = {
  poomsae: {
    title: 'Poomsae (មេគុន)',
    subtitle: 'Taegeuk 1 ដល់ 8 និងមេគុនខ្សែក្រវាត់ខ្មៅ',
    description: 'លំនាំចលនាដែលបានកំណត់ នៃការទប់ ការវាយ ការទាត់ និងជំហរ ចាប់ពី Taegeuk 1 សម្រាប់អ្នកចាប់ផ្តើមថ្មី រហូតដល់មេគុនកម្រិត Dan ខ្ពស់បំផុត។',
  },
  'kicking-fundamentals': {
    title: 'ការទាត់មូលដ្ឋាន',
    subtitle: 'ការទាត់ដែលសិស្សគ្រប់រូបរៀនមុនគេ',
    description: 'ការទាត់ចំមុខ (Front Kick) Roundhouse ទាត់ចំហៀង (Side Kick) ទាត់សង្កត់ចុះ (Axe Kick) និងការទាត់ផ្សេងទៀតដែលជាមូលដ្ឋាននៃអ្វីៗទាំងអស់។',
  },
  'kicking-advanced': {
    title: 'ការទាត់កម្រិតខ្ពស់',
    subtitle: 'ការលោតទាត់ ការទាត់បង្វិល និងការទាត់ 540°',
    description: 'ការទាត់បង្វិលខ្លួន និងលោតទាត់ សម្រាប់ការបង្ហាញ Freestyle Poomsae និងការប្រកួត។',
  },
  'hand-techniques': {
    title: 'បច្ចេកទេសដៃ',
    subtitle: 'ការទប់ កាំបិតដៃ កែងដៃ និងការដាល់',
    description: 'ការទប់ក្រោម កណ្តាល និងលើ កាំបិតដៃ ការដាល់ និងការវាយដោយកែងដៃ។',
  },
  stances: {
    title: 'ជំហរ (Seogi)',
    subtitle: 'ទម្ងន់ខ្លួនរបស់អ្នកនៅត្រង់ណា និងហេតុអ្វី',
    description: 'អ្វីដែលបច្ចេកទេសផ្សេងទៀតទាំងអស់ពឹងផ្អែក៖ ជំហរដើរ (Ap-seogi) ជំហរវែង (Ap-kubi) ជំហរក្រោយ (Dwit-kubi) ជំហរខ្លា (Beom-seogi) និងជំហរក្រៀល (Hakdari-seogi)។',
  },
  hosinsul: {
    title: 'Hosinsul (ការការពារខ្លួន)',
    subtitle: 'ការដោះខ្លួន ការចាក់សន្លាក់ និងការរក្សាសុវត្ថិភាព',
    description: 'របៀបដោះខ្លួនពីការចាប់ គ្រប់គ្រងសន្លាក់ និងចាកចេញដោយសុវត្ថិភាព។ ការដើរចេញតែងតែមកមុនគេ។',
  },
  'tricking-acrobatics': {
    title: 'Tricking',
    subtitle: 'ការហក់ និងការបង្វិលខ្លួន សម្រាប់ Freestyle Poomsae',
    description: 'ការទាត់តេក្វាន់ដូរួមជាមួយការបង្វិលខ្លួន និងការហោះ សម្រាប់ Freestyle Poomsae និងការបង្ហាញ។',
  },
  history: {
    title: 'ប្រវត្តិតេក្វាន់ដូ',
    subtitle: 'ពីកូរ៉េសម័យបុរាណ ដល់កីឡាអូឡាំពិក',
    description: 'របៀបដែលតេក្វាន់ដូរីកចម្រើន៖ ក្បាច់គុនកូរ៉េបុរាណ សាលាដំបូងៗ (Kwan) Kukkiwon ក្នុងឆ្នាំ ១៩៧២ និងកីឡាអូឡាំពិក។',
  },
  'competition-rules': {
    title: 'ច្បាប់ប្រកួត',
    subtitle: 'របៀបរាប់ពិន្ទុ និងការពិន័យ',
    description: 'ច្បាប់ប្រកួតរបស់ World Taekwondo ជាពាក្យសាមញ្ញ៖ ពិន្ទុ ការពិន័យ ការពិនិត្យវីដេអូ និងរបៀបដាក់ពិន្ទុ Poomsae។',
  },
}

export default words
