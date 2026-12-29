import { Heart } from 'lucide-react'
import Link from '@/components/ui/SiteLink'
import { LegalLayout } from '@/components/LegalLayout'
import { PolicySidebar, PolicySummary } from '@/components/legal/PolicyParts'
import { JsonLd } from '@/components/seo/JsonLd'
import { khmerBreadcrumb, khmerMetadata } from '@/lib/khmerPages'

/* The Khmer of app/equality/page.tsx, sentence for sentence. Change both pages together. */

export const metadata = khmerMetadata('/equality')

const SECTIONS = [
  ['summary', 'សង្ខេប'],
  ['everyone', '១. យើងស្វាគមន៍មនុស្សគ្រប់គ្នា'],
  ['girls-and-women', '២. ក្មេងស្រី និងស្ត្រី'],
  ['disability', '៣. សិស្សមានពិការភាព'],
  ['money', '៤. បើមានបញ្ហាថវិកា'],
  ['respect', '៥. ការគោរពក្នុងដូជាំង'],
  ['report', '៦. ប្រាប់យើង'],
] as const

export default function KhmerEqualityPage() {
  return (
    <>
      <JsonLd data={[khmerBreadcrumb('/equality')]} />
      <LegalLayout
        title="សមភាព & បរិយាប័ន្ន"
        subtitle="តេក្វាន់ដូសម្រាប់មនុស្សគ្រប់គ្នា"
        lastUpdated="ធ្នូ ២០២៦"
        sidebar={<PolicySidebar sections={SECTIONS} />}
        policyType="equality"
      >
        <PolicySummary icon={Heart} title="សង្ខេប">
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
            ការគួរសម (<span lang="ko">예의</span>) ជាគោលការណ៍ទីមួយក្នុងចំណោមគោលការណ៍ទាំងប្រាំដែលយើងសូត្រ។
            វាមានន័យថា គោរពមនុស្សគ្រប់រូបនៅលើកម្រាលដូចគ្នា។
          </p>
        </PolicySummary>

        <h2 id="everyone">១. យើងស្វាគមន៍មនុស្សគ្រប់គ្នា</h2>
        <p>
          យើងប្រព្រឹត្តចំពោះសិស្ស ឪពុកម្តាយ គ្រូបង្វឹក និងភ្ញៀវដោយយុត្តិធម៌ មិនថាភេទ សញ្ជាតិ ជាតិសាសន៍ សាសនា អាយុ ពិការភាព
          ឬប្រាក់ចំណូលយ៉ាងណាឡើយ។ ខ្សែក្រវាត់ និងកន្លែងក្នុងការប្រកួត ត្រូវផ្តល់ឱ្យតាមអ្វីដែលសិស្សធ្វើបាន មិនមែនដោយហេតុផលផ្សេងទេ។
        </p>

        <h2 id="girls-and-women">២. ក្មេងស្រី និងស្ត្រី</h2>
        <p>ក្មេងស្រី និងស្ត្រីហ្វឹកហាត់ក្នុងថ្នាក់ដូចគ្នា ប្រឡងខ្សែក្រវាត់ដូចគ្នា និងមានឱកាសប្រកួតដូចគ្នា។</p>

        <h2 id="disability">៣. សិស្សមានពិការភាព</h2>
        <p>
          សូមប្រាប់យើងមុនថ្នាក់ដំបូង អំពីអ្វីដែលអ្នក ឬកូនរបស់អ្នកត្រូវការ។ យើងនឹងពិភាក្សាអំពីអ្វីដែលយើងអាចសម្រួលបាន
          ហើយយើងនឹងនិយាយត្រង់ៗ បើមានអ្វីដែលយើងមិនអាចធ្វើដោយសុវត្ថិភាព។
        </p>

        <h2 id="money">៤. បើមានបញ្ហាថវិកា</h2>
        <p>ប្រសិនបើថ្លៃសិក្សាពិបាកសម្រាប់គ្រួសាររបស់អ្នក សូមនិយាយជាមួយយើងមុនពេលសម្រេចចិត្តឈប់។ យើងចង់រកដំណោះស្រាយជាមួយគ្នា។</p>

        <h2 id="respect">៥. ការគោរពក្នុងដូជាំង</h2>
        <p>
          យើងមិនអនុញ្ញាតឱ្យលេងសើច ជេរប្រមាថ ឬប្រព្រឹត្តអាក្រក់ចំពោះនរណាម្នាក់ ដោយសារតែគេជានរណានោះទេ។
          ដំបូងយើងនឹងនិយាយជាមួយអ្នកនោះ។ បើវាកើតឡើងម្តងទៀត ឬធ្ងន់ធ្ងរ អ្នកនោះអាចត្រូវផ្អាក ឬសុំឱ្យចាកចេញ។
        </p>

        <h2 id="report">៦. ប្រាប់យើង</h2>
        <p>
          ប្រសិនបើអ្នកទទួលបានការប្រព្រឹត្តមិនយុត្តិធម៌នៅទីនេះ ឬបានឃើញវាកើតឡើង សូមទូរស័ព្ទ <a href="tel:012220124">012 220 124</a>{' '}
          ឬសរសេរទៅ <a href="mailto:infinity.tkd.kh@gmail.com?subject=Equality%20and%20inclusion">infinity.tkd.kh@gmail.com</a>។
          ប្រសិនបើអ្នកព្រួយបារម្ភអំពីកុមារ សូមមើល<Link href="/safeguarding">ទំព័រការពារកុមារ</Link>របស់យើង។
        </p>
      </LegalLayout>
    </>
  )
}
