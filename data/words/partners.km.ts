import type { CollaborationText } from '@/data/collaborations'

/** Khmer for collaborationsData in data/collaborations.ts, by id. The English is in that file; change both together. */
const words: Record<string, CollaborationText> = {
  'collab-wt': {
    name: 'សហព័ន្ធតេក្វាន់ដូពិភពលោក (WT)',
    kind: 'សហព័ន្ធអន្តរជាតិ',
    summary: 'សហព័ន្ធអន្តរជាតិសម្រាប់តេក្វាន់ដូ ដែលទទួលស្គាល់ដោយគណៈកម្មាធិការអូឡាំពិកអន្តរជាតិ។',
    relation: 'យើងហ្វឹកហាត់ Poomsae ផ្លូវការ និង Freestyle Poomsae តាមច្បាប់ប្រកួតរបស់សហព័ន្ធនេះ។',
  },
  'collab-kukkiwon': {
    name: 'គុកគីវ៉ុន (Kukkiwon)',
    kind: 'ទីស្នាក់ការកណ្តាលតេក្វាន់ដូពិភពលោក',
    summary: 'ទីស្នាក់ការកណ្តាលតេក្វាន់ដូពិភពលោកនៅទីក្រុងសេអ៊ូល ដែលចេញសញ្ញាបត្រ Poom និង Dan។',
    relation: 'យើងបង្រៀនតាមកម្មវិធីសិក្សារបស់ Kukkiwon ចាប់ពី Taegeuk 1 រហូតដល់ Poomsae ខ្សែក្រវាត់ខ្មៅ ហើយត្រៀមសិស្សសម្រាប់ការប្រឡង Poom និង Dan។',
  },
  'collab-ctf': {
    name: 'សហព័ន្ធកីឡាតេក្វាន់ដូកម្ពុជា (CTF)',
    kind: 'សហព័ន្ធជាតិ',
    summary: 'សហព័ន្ធជាតិសម្រាប់តេក្វាន់ដូនៅកម្ពុជា ជាសមាជិកនៃគណៈកម្មាធិការជាតិអូឡាំពិកកម្ពុជា។',
    relation: 'ទទួលខុសត្រូវលើកីឡានេះនៅកម្ពុជា រួមទាំងក្រុមជម្រើសជាតិដែលស្ថាបនិករបស់យើងបានប្រកួត។',
  },
  'collab-cta': {
    name: 'បណ្ឌិត្យសភាតេក្វាន់ដូកម្ពុជា (CTA)',
    kind: 'សាលាតេក្វាន់ដូ',
    summary: 'សាលាតេក្វាន់ដូមួយនៅភ្នំពេញ។',
    relation: 'សាលាដៃគូដែលយើងធ្វើការជាមួយ ដើម្បីតេក្វាន់ដូនៅកម្ពុជា។',
  },
  'collab-gravzero': {
    name: 'Gravzero Studio',
    kind: 'រូបថត និងវីដេអូ',
    summary: 'ក្រុមមេឌៀអាជីពនៅភ្នំពេញ។',
    relation: 'ធ្វើការជាមួយយើងលើរូបថត និងវីដេអូតេក្វាន់ដូរបស់យើង។',
  },
  'collab-sela': { name: 'Sela Studio', kind: 'ការរចនា', summary: 'ស្ទូឌីយោរចនានៅភ្នំពេញ។', relation: 'ធ្វើការជាមួយយើងលើរូបរាងរបស់ អុីនហ្វីនីធី តេក្វាន់ដូ។' },
  'collab-pla': {
    name: 'Play-Based Learning Academy (PLA)',
    kind: 'សាលារៀន',
    summary: 'សាលារៀននៅភ្នំពេញ ដែលកុមារតូចៗរៀនតាមរយៈការលេង។',
    relation: 'ធ្វើការជាមួយយើងលើតេក្វាន់ដូសម្រាប់កុមារតូចៗ។',
  },
}

export default words
