import { ShieldCheck } from 'lucide-react'
import { LegalLayout } from '@/components/LegalLayout'
import { PolicySidebar, PolicySummary } from '@/components/legal/PolicyParts'
import { JsonLd } from '@/components/seo/JsonLd'
import { khmerBreadcrumb, khmerMetadata } from '@/lib/khmerPages'

/* The Khmer of app/anti-doping/page.tsx, sentence for sentence. Change both pages together. */

export const metadata = khmerMetadata('/anti-doping')

const SECTIONS = [
  ['summary', 'សង្ខេប'],
  ['rules', '១. វិធានដែលយើងអនុវត្តតាម'],
  ['responsibility', '២. អ្នកជាអ្នកទទួលខុសត្រូវ'],
  ['medicine', '៣. បើអ្នកប្រើថ្នាំព្យាបាល'],
  ['supplements', '៤. អាហារបំប៉ន'],
  ['testing', '៥. ការធ្វើតេស្ត និងទណ្ឌកម្ម'],
  ['questions', '៦. សំណួរ'],
] as const

export default function KhmerAntiDopingPage() {
  return (
    <>
      <JsonLd data={[khmerBreadcrumb('/anti-doping')]} />
      <LegalLayout
        title="ប្រឆាំងសារធាតុញៀនកីឡា & កីឡាស្អាតស្អំ"
        subtitle="ការប្រកួតយុត្តិធម៌ និងសុខភាពរបស់អ្នក"
        lastUpdated="ធ្នូ ២០២៦"
        sidebar={<PolicySidebar sections={SECTIONS} />}
        policyType="anti-doping"
      >
        <PolicySummary icon={ShieldCheck} title="សង្ខេប">
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
            កីឡាកររបស់យើងប្រកួតដោយស្អាតស្អំ។ ប្រសិនបើអ្នកប្រកួតឱ្យ អុីនហ្វីនីធី តេក្វាន់ដូ សូមពិនិត្យថ្នាំ
            និងអាហារបំប៉នគ្រប់មុខមុនពេលប្រើ ហើយសួរគ្រូរបស់អ្នក ពេលអ្នកមិនប្រាកដ។
          </p>
        </PolicySummary>

        <h2 id="rules">១. វិធានដែលយើងអនុវត្តតាម</h2>
        <p>
          យើងអនុវត្តតាមក្រមប្រឆាំងសារធាតុញៀនកីឡាពិភពលោក របស់ទីភ្នាក់ងារប្រឆាំងសារធាតុញៀនកីឡាពិភពលោក (WADA)
          និងវិធានប្រឆាំងសារធាតុញៀនកីឡារបស់ World Taekwondo។ វិធានទាំងនេះអនុវត្តចំពោះកីឡាករគ្រប់រូបដែលប្រកួតឱ្យយើង មិនថាអាយុប៉ុន្មានឡើយ។
        </p>
        <p>
          WADA ផ្សាយបញ្ជីសារធាតុ និងវិធីសាស្ត្រហាមឃាត់ ហើយកែសម្រួលវារៀងរាល់ឆ្នាំ។ សារធាតុខ្លះត្រូវហាមឃាត់គ្រប់ពេល ដូចជា
          anabolic steroids, growth hormone និង EPO។ សារធាតុខ្លះទៀតត្រូវហាមឃាត់ក្នុងពេលប្រកួត ដូចជាសារធាតុរំញោច
          និងសារធាតុញៀនជាច្រើន។ បញ្ជីបច្ចុប្បន្នមាននៅលើ{' '}
          <a href="https://www.wada-ama.org/en/prohibited-list" target="_blank" rel="noopener noreferrer">
            គេហទំព័រ WADA
          </a>
          ។
        </p>

        <h2 id="responsibility">២. អ្នកជាអ្នកទទួលខុសត្រូវ</h2>
        <p>
          កីឡាករទទួលខុសត្រូវចំពោះអ្វីៗដែលរកឃើញក្នុងខ្លួន ទោះបីវាចូលដោយចៃដន្យក៏ដោយ។ វិធាននេះហៅថា strict liability
          (ការទទួលខុសត្រូវដាច់ខាត)។ ការនិយាយថា «ខ្ញុំមិនដឹង» មិនគ្រប់គ្រាន់ដើម្បីរួចផុតពីទណ្ឌកម្មទេ។
        </p>

        <h2 id="medicine">៣. បើអ្នកប្រើថ្នាំព្យាបាល</h2>
        <p>
          ថ្នាំធម្មតាខ្លះមានសារធាតុហាមឃាត់។ បើអ្នកត្រូវការថ្នាំបែបនេះដើម្បីសុខភាព អ្នកអាចដាក់ពាក្យសុំការអនុញ្ញាតពិសេស
          (Therapeutic Use Exemption ឬ TUE) ដោយមានលិខិតពីវេជ្ជបណ្ឌិត។ កុំឈប់ប្រើថ្នាំដែលអ្នកត្រូវការ
          ដោយមិនបានសួរវេជ្ជបណ្ឌិត។ សូមប្រាប់គ្រូឱ្យបានឆាប់ ព្រោះ TUE ត្រូវទទួលការអនុម័តមុនការប្រកួត។
        </p>

        <h2 id="supplements">៤. អាហារបំប៉ន</h2>
        <p>
          ម្សៅប្រូតេអ៊ីន ភេសជ្ជៈមុនហាត់ប្រាណ និងថ្នាំបញ្ចុះខ្លាញ់ អាចមានសារធាតុហាមឃាត់ដែលមិនបានសរសេរនៅលើស្លាក។
          យើងណែនាំកីឡាករឱ្យញ៉ាំអាហារឱ្យបានល្អជាមុនសិន។ បើអ្នកប្រើអាហារបំប៉ន សូមជ្រើសរើសផលិតផលដែលបានធ្វើតេស្តដោយកម្មវិធីឯករាជ្យ
          ដូចជា Informed Sport ឬ NSF Certified for Sport។
        </p>

        <h2 id="testing">៥. ការធ្វើតេស្ត និងទណ្ឌកម្ម</h2>
        <p>
          កីឡាករអាចត្រូវធ្វើតេស្តនៅពេលប្រកួត និងក្រៅពេលប្រកួត។ ការបដិសេធមិនធ្វើតេស្ត ឬការព្យាយាមប្តូរសំណាក
          គឺល្មើសវិធានដូចការរកឃើញសារធាតុហាមឃាត់ដែរ។ កីឡាករដែលល្មើសអាចបាត់បង់លទ្ធផល ត្រូវហាមប្រកួតជាច្រើនឆ្នាំ
          ហើយមិនអាចប្រកួតឱ្យយើងទៀតទេ។
        </p>
        <p>
          WADA មានមេរៀនអនឡាញឥតគិតថ្លៃអំពីកីឡាស្អាតស្អំ នៅលើ{' '}
          <a href="https://adel.wada-ama.org" target="_blank" rel="noopener noreferrer">
            គេហទំព័រ ADEL
          </a>
          ។ យើងណែនាំមេរៀនទាំងនេះដល់កីឡាករប្រកួតគ្រប់រូប។
        </p>

        <h2 id="questions">៦. សំណួរ</h2>
        <p>
          សួរគ្រូរបស់អ្នក ទូរស័ព្ទ <a href="tel:012220124">012 220 124</a> ឬសរសេរទៅ{' '}
          <a href="mailto:infinity.tkd.kh@gmail.com?subject=Anti-doping%20question">infinity.tkd.kh@gmail.com</a>។
        </p>
      </LegalLayout>
    </>
  )
}
