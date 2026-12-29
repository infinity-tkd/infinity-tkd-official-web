import { ShieldCheck } from 'lucide-react'
import { LegalLayout } from '@/components/LegalLayout'
import { PolicySidebar, PolicySummary } from '@/components/legal/PolicyParts'
import { JsonLd } from '@/components/seo/JsonLd'
import { khmerBreadcrumb, khmerMetadata } from '@/lib/khmerPages'

/*
 * The Khmer of app/safeguarding/page.tsx, sentence for sentence. Every line is a promise to parents: change both pages
 * together, and write only what the dojang really does.
 */

export const metadata = khmerMetadata('/safeguarding')

const SECTIONS = [
  ['summary', 'សង្ខេប'],
  ['promise', '១. ការសន្យារបស់យើង'],
  ['coaches', '២. វិធានសម្រាប់គ្រូបង្វឹក'],
  ['touch', '៣. ការប៉ះពាល់ក្នុងថ្នាក់'],
  ['parents', '៤. ឪពុកម្តាយអាចមើលបាន'],
  ['bullying', '៥. គ្មានការសម្លុត'],
  ['photos-messages', '៦. រូបថត និងសារ'],
  ['report', '៧. បើមានអ្វីមិនប្រក្រតី'],
] as const

export default function KhmerSafeguardingPage() {
  return (
    <>
      <JsonLd data={[khmerBreadcrumb('/safeguarding')]} />
      <LegalLayout
        title="ការពារកុមារ & កីឡាប្រកបដោយសុវត្ថិភាព"
        subtitle="របៀបដែលយើងរក្សាសុវត្ថិភាពសិស្ស"
        lastUpdated="ធ្នូ ២០២៦"
        sidebar={<PolicySidebar sections={SECTIONS} />}
        policyType="safeguarding"
      >
        <PolicySummary icon={ShieldCheck} title="សង្ខេប">
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
            យើងមិនទទួលយកការរំលោភបំពាន ការសម្លុត ឬការបៀតបៀនគ្រប់ប្រភេទ។ ឪពុកម្តាយអាចមើលថ្នាក់ណាក៏បាន។
            ប្រសិនបើអ្នកព្រួយបារម្ភអំពីអ្វីមួយ សូមប្រាប់យើងភ្លាម៖ ទូរស័ព្ទ <a href="tel:012220124">012 220 124</a> ឬសរសេរទៅ{' '}
            <a href="mailto:infinity.tkd.kh@gmail.com?subject=Safeguarding%20concern">infinity.tkd.kh@gmail.com</a>។
          </p>
        </PolicySummary>

        <h2 id="promise">១. ការសន្យារបស់យើង</h2>
        <p>
          សុវត្ថិភាពរបស់សិស្សសំខាន់ជាងមេដាយ ខ្សែក្រវាត់ និងលទ្ធផល។ នេះជាការពិតសម្រាប់សិស្សគ្រប់រូប
          ជាពិសេសសម្រាប់អ្នកដែលមានអាយុក្រោម ១៨ ឆ្នាំ។
        </p>
        <p>អ្នកទាំងអស់ដែលបង្រៀន ឬជួយការងារនៅ អុីនហ្វីនីធី តេក្វាន់ដូ ត្រូវអនុវត្តតាមវិធាននៅលើទំព័រនេះ។</p>

        <h2 id="coaches">២. វិធានសម្រាប់គ្រូបង្វឹក</h2>
        <ul>
          <li>គោរពសិស្សគ្រប់រូប ហើយសរសើរទាំងការខិតខំ និងលទ្ធផល។</li>
          <li>មិនត្រូវស្រែកជេរ ធ្វើឱ្យសិស្សអាម៉ាស់មុខ ឬប្រើការឈឺចាប់ជាការដាក់ទោសឡើយ។</li>
          <li>មិនត្រូវនៅតែពីរនាក់ជាមួយកុមារក្នុងបន្ទប់បិទទ្វារឡើយ។</li>
          <li>បញ្ឈប់លំហាត់ ពេលសិស្សរបួស ភ័យខ្លាច ឬសុំឈប់។</li>
        </ul>

        <h2 id="touch">៣. ការប៉ះពាល់ក្នុងថ្នាក់</h2>
        <p>តេក្វាន់ដូជាកីឡាដែលប្រើរាងកាយ ហើយជួនកាលគ្រូបង្វឹកត្រូវដាក់ជើង ជង្គង់ ឬដៃឱ្យត្រូវកន្លែង។ ពេលនោះ៖</p>
        <ul>
          <li>គ្រូពន្យល់ពីការកែតម្រូវ ហើយធ្វើបង្ហាញជាមុនសិន។</li>
          <li>គ្រូប៉ះតែកន្លែងដែលបច្ចេកទេសត្រូវការ ដូចជាជើង ស្មា ឬកែងដៃ។ គ្រូមិនប៉ះកន្លែងសម្ងាត់នៃរាងកាយឡើយ។</li>
          <li>សិស្សគ្រប់រូបអាចនិយាយថាទេ ហើយឱ្យគ្រូកែតម្រូវដោយពាក្យសម្តីតែប៉ុណ្ណោះ។</li>
        </ul>

        <h2 id="parents">៤. ឪពុកម្តាយអាចមើលបាន</h2>
        <p>យើងស្វាគមន៍ឪពុកម្តាយ និងអាណាព្យាបាលឱ្យមើលថ្នាក់ណាក៏បាន នៅសាខាទាំងពីរ។ យើងមិនបង្រៀនថ្នាក់បិទជិតសម្រាប់កុមារទេ។</p>

        <h2 id="bullying">៥. គ្មានការសម្លុត</h2>
        <p>
          យើងមិនអនុញ្ញាតឱ្យសម្លុត ចំអក ធ្វើបាបសិស្សថ្មី ឬវាយដៃគូខ្លាំងពេកដោយចេតនាឡើយ។ សិស្សដែលធ្វើបែបនេះនឹងត្រូវបញ្ឈប់
          ហើយអាចត្រូវផ្អាកការសិក្សា ឬសុំឱ្យចាកចេញ។
        </p>

        <h2 id="photos-messages">៦. រូបថត និងសារ</h2>
        <ul>
          <li>គ្រូបង្វឹកមិនផ្ញើសារឯកជនទៅសិស្សអាយុក្រោម ១៨ ឆ្នាំទេ។ សារអំពីថ្នាក់រៀនត្រូវផ្ញើទៅឪពុកម្តាយ ឬអាណាព្យាបាល។</li>
          <li>យើងផ្សាយរូបថត ឬវីដេអូរបស់កុមារ តែនៅពេលឪពុកម្តាយ ឬអាណាព្យាបាលបានយល់ព្រម។ អ្នកអាចប្តូរចិត្តបានគ្រប់ពេល។</li>
        </ul>

        <h2 id="report">៧. បើមានអ្វីមិនប្រក្រតី</h2>
        <p>
          សូមប្រាប់យើងអំពីអ្វីៗដែលធ្វើឱ្យអ្នកព្រួយបារម្ភ ទោះបីអ្នកមិនប្រាកដក៏ដោយ។ អ្នកអាចនិយាយជាមួយគ្រូដែលអ្នកទុកចិត្ត
          ឬទាក់ទងមកយើងផ្ទាល់។ យើងយកចិត្តទុកដាក់លើរាល់ការរាយការណ៍ ហើយប្រាប់ឈ្មោះរបស់អ្នកតែទៅអ្នកដែលត្រូវដឹងប៉ុណ្ណោះ។
          គ្មាននរណាម្នាក់ត្រូវទទួលការប្រព្រឹត្តអាក្រក់ ដោយសារតែហ៊ាននិយាយឡើយ។
        </p>
        <p>
          ប្រសិនបើកុមារកំពុងមានគ្រោះថ្នាក់ឥឡូវនេះ សូមទូរស័ព្ទទៅប៉ូលិសជាមុនសិន។ លេខប៉ូលិសជាតិកម្ពុជាគឺ <a href="tel:117">117</a>។
        </p>
        <div className="space-y-1 rounded-2xl border border-zinc-200 bg-zinc-50 p-5 text-sm dark:border-zinc-800 dark:bg-zinc-950">
          <p className="font-bold text-zinc-900 dark:text-white">ទំនាក់ទំនង</p>
          <p>
            ទូរស័ព្ទ៖ <a href="tel:012220124">012 220 124</a>
          </p>
          <p>
            អ៊ីមែល៖ <a href="mailto:infinity.tkd.kh@gmail.com?subject=Safeguarding%20concern">infinity.tkd.kh@gmail.com</a>
          </p>
        </div>
      </LegalLayout>
    </>
  )
}
