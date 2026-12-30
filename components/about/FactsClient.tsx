'use client'

import * as React from 'react'
import Link from '@/components/ui/SiteLink'
import { FileText } from 'lucide-react'
import { BRANCH_WORDS, dojangBranches } from '@/data/locations'
import { useLocalized } from '@/lib/useWords'
import { branchPagePath } from '@/data/branchPages'
import { siteSettings } from '@/config/siteSettings'
import { MESSAGING_LINKS, TELEGRAM_HANDLE } from '@/config/navigation'
import { useLanguage } from '@/context/LanguageContext'
import { ClassTime } from '@/components/ui/ClassTime'
import { PageHero } from '@/components/ui/PageHero'

/**
 * The academy's fact sheet: the one place profiles, directory listings and press copy from. Add a fact only when it
 * can be shown to be true (a certificate, a results sheet, a public record); leave it out while it is unconfirmed.
 */
const COPY = {
  en: {
    eyebrow: 'Fact sheet',
    title: 'Infinity Taekwondo',
    accent: 'Facts',
    intro:
      'Infinity Taekwondo is a Taekwondo academy in Phnom Penh, Cambodia, founded on 16 August 2025 by Keo Moni and Chon Sovan. It has two dojangs, with headquarters in Kouk Khleang, Sen Sok.',
    name: 'Name',
    nameValue: 'Infinity Taekwondo, Phnom Penh, Cambodia',
    founded: 'Founded',
    foundedValue: '16 August 2025',
    founders: 'Founders',
    keo: 'Keo Moni, Founder & CEO. 2023 SEA Games: bronze in men’s individual freestyle poomsae and bronze in mixed team freestyle poomsae.',
    chon: 'Chon Sovan, Co-Founder & Coach, 3rd Dan black belt. 2023 SEA Games: bronze in mixed team freestyle poomsae.',
    dojangs: 'Dojangs and class hours',
    programs: 'What we teach',
    programsValue:
      'Kukkiwon Taekwondo: Recognized, New and Freestyle Poomsae, demonstration, tricking, hosinsul self-defence and board breaking.',
    ranks: 'Belt ranks',
    prices: 'Prices',
    pricesLink: 'Current membership prices',
    contact: 'Contact',
    profiles: 'Official profiles',
    updated: 'Last checked',
    updatedValue: '9 December 2026',
  },
  km: {
    eyebrow: 'ព័ត៌មានពិត',
    title: 'Infinity Taekwondo',
    accent: 'ព័ត៌មានពិត',
    intro:
      'អុីនហ្វីនីធី តេក្វាន់ដូ ជាសាលាតេក្វាន់ដូនៅរាជធានីភ្នំពេញ ប្រទេសកម្ពុជា បង្កើតនៅថ្ងៃទី ១៦ ខែសីហា ឆ្នាំ ២០២៥ ដោយ Keo Moni និង Chon Sovan។ មានសាខាពីរ ដោយមានទីស្នាក់ការកណ្តាលនៅគោកឃ្លាង ខណ្ឌសែនសុខ។',
    name: 'ឈ្មោះ',
    nameValue: 'អុីនហ្វីនីធី តេក្វាន់ដូ រាជធានីភ្នំពេញ ប្រទេសកម្ពុជា',
    founded: 'ថ្ងៃបង្កើត',
    foundedValue: 'ថ្ងៃទី ១៦ ខែសីហា ឆ្នាំ ២០២៥',
    founders: 'ស្ថាបនិក',
    keo: 'Keo Moni ស្ថាបនិក និងនាយកប្រតិបត្តិ។ ស៊ីហ្គេម ២០២៣៖ មេដាយសំរិទ្ធ Freestyle Poomsae បុរសឯកត្តជន និងក្រុមចម្រុះ។',
    chon: 'Chon Sovan សហស្ថាបនិក និងគ្រូបង្វឹក ខ្សែក្រវាត់ខ្មៅ ៣ ដាន់។ ស៊ីហ្គេម ២០២៣៖ មេដាយសំរិទ្ធ Freestyle Poomsae ក្រុមចម្រុះ។',
    dojangs: 'សាខា និងម៉ោងសិក្សា',
    programs: 'អ្វីដែលយើងបង្រៀន',
    programsValue: 'តេក្វាន់ដូ Kukkiwon៖ Recognized, New និង Freestyle Poomsae ការសម្តែង Tricking ការពារខ្លួន Hosinsul និងការបំបែកក្តារ។',
    ranks: 'កម្រិតខ្សែក្រវាត់',
    prices: 'តម្លៃ',
    pricesLink: 'តម្លៃសមាជិកភាពបច្ចុប្បន្ន',
    contact: 'ទំនាក់ទំនង',
    profiles: 'គណនីផ្លូវការ',
    updated: 'ពិនិត្យចុងក្រោយ',
    updatedValue: 'ថ្ងៃទី ៩ ខែធ្នូ ឆ្នាំ ២០២៦',
  },
  zh: {
    eyebrow: '基本资料',
    title: '无限跆拳道',
    accent: '基本资料',
    intro:
      '无限跆拳道是位于柬埔寨金边的跆拳道学院，由 Keo Moni 与 Chon Sovan 于 2025 年 8 月 16 日创立。现有两所道馆，总馆位于森速区 Kouk Khleang。',
    name: '名称',
    nameValue: '无限跆拳道，柬埔寨金边',
    founded: '成立日期',
    foundedValue: '2025年8月16日',
    founders: '创始人',
    keo: 'Keo Moni，创始人兼首席执行官。2023年东南亚运动会：男子个人自由品势铜牌、混合团体自由品势铜牌。',
    chon: 'Chon Sovan，联合创始人兼教练，黑带三段。2023年东南亚运动会：混合团体自由品势铜牌。',
    dojangs: '道馆与开课时间',
    programs: '教学内容',
    programsValue: '国技院跆拳道：公认品势、新品势与自由品势、表演示范、特技、护身术与击破。',
    ranks: '级段位',
    prices: '学费',
    pricesLink: '现行会员费用',
    contact: '联系方式',
    profiles: '官方账号',
    updated: '最近核对',
    updatedValue: '2026年12月9日',
  },
  ko: {
    eyebrow: '기본 정보',
    title: '인피니티 태권도',
    accent: '기본 정보',
    intro:
      '인피니티 태권도는 캄보디아 프놈펜의 태권도 아카데미로, 2025년 8월 16일 Keo Moni와 Chon Sovan이 창립했습니다. 도장은 두 곳이며 본관은 센속 구 Kouk Khleang에 있습니다.',
    name: '명칭',
    nameValue: '인피니티 태권도, 캄보디아 프놈펜',
    founded: '창립일',
    foundedValue: '2025년 8월 16일',
    founders: '창립자',
    keo: 'Keo Moni, 창립자 겸 대표. 2023 동남아시안게임: 남자 개인 자유품새 동메달, 혼성 단체 자유품새 동메달.',
    chon: 'Chon Sovan, 공동 창립자 겸 코치, 검은띠 3단. 2023 동남아시안게임: 혼성 단체 자유품새 동메달.',
    dojangs: '도장과 수업 시간',
    programs: '교육 내용',
    programsValue: '국기원 태권도: 공인품새·새품새·자유품새, 시범, 트릭킹, 호신술, 격파.',
    ranks: '띠 단계',
    prices: '수련비',
    pricesLink: '현재 회원권 요금',
    contact: '연락처',
    profiles: '공식 계정',
    updated: '최종 확인',
    updatedValue: '2026년 12월 9일',
  },
}

// The padding makes each one easier to hit with a finger without moving the lines of text apart.
const linkClass = 'coarse:py-3.5 font-semibold text-zinc-900 underline decoration-zinc-300 underline-offset-4 hover:text-brand-red dark:text-white dark:decoration-zinc-700'

function Fact({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-[12rem_1fr] sm:gap-6">
      <dt className="text-[11px] font-bold uppercase tracking-widest text-zinc-500">{term}</dt>
      <dd className="min-w-0 text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">{children}</dd>
    </div>
  )
}

export function FactsClient({ beltNames }: { beltNames: Record<'en' | 'km' | 'zh' | 'ko', string[]> }) {
  const { language, localizeList } = useLanguage()
  const copy = COPY[language]
  const branches = useLocalized(dojangBranches, BRANCH_WORDS)

  return (
    <div className="pb-20 sm:pb-28">
      <PageHero eyebrow={copy.eyebrow} eyebrowIcon={FileText} title={copy.title} accent={copy.accent} description={copy.intro} />

      <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <dl className="divide-y divide-zinc-200 border-y border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
          <Fact term={copy.name}>{copy.nameValue}</Fact>
          <Fact term={copy.founded}>{copy.foundedValue}</Fact>
          <Fact term={copy.founders}>
            <p>{copy.keo}</p>
            <p className="mt-3">{copy.chon}</p>
          </Fact>
          <Fact term={copy.dojangs}>
            <ul className="space-y-5">
              {branches.map((branch) => (
                <li key={branch.id}>
                  <Link href={branchPagePath(branch.id)} className={linkClass}>
                    {branch.name}
                  </Link>
                  <p className="mt-1">
                    {branch.address.street}, {branch.address.city}
                  </p>
                  {branch.scheduleGroups.map((group) => (
                    <p key={group.label} className="mt-1 text-zinc-600 dark:text-zinc-400">
                      {group.label}:{' '}
                      {group.slots.map((slot, index) => (
                        <React.Fragment key={slot}>
                          {index > 0 && ', '}
                          <ClassTime slot={slot} />
                        </React.Fragment>
                      ))}
                    </p>
                  ))}
                </li>
              ))}
            </ul>
          </Fact>
          <Fact term={copy.programs}>{copy.programsValue}</Fact>
          <Fact term={copy.ranks}>
            <Link href="/belt-journey" className={linkClass}>
              {/* The black belt names hold their own "·" ("Black Belt · 1st Dan"), so the list uses commas. */}
              {beltNames[language].join(language === 'zh' ? '、' : ', ')}
            </Link>
          </Fact>
          <Fact term={copy.prices}>
            <Link href="/pricing" className={linkClass}>
              {copy.pricesLink}
            </Link>
          </Fact>
          <Fact term={copy.contact}>
            <p>
              {/* The international form, so listings copied from here work from abroad. */}
              <a href={`tel:${branches[0].whatsapp.replace(/\s+/g, '')}`} className={linkClass}>
                {branches[0].whatsapp}
              </a>
              {' · '}
              <a href={MESSAGING_LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className={linkClass}>
                WhatsApp
              </a>
              {' · '}
              <a href={MESSAGING_LINKS.telegram} target="_blank" rel="noopener noreferrer" className={linkClass}>
                Telegram {TELEGRAM_HANDLE}
              </a>
            </p>
            <p className="mt-2 break-all">
              <a href={`mailto:${siteSettings.contact.generalEmail}`} className={linkClass}>
                {siteSettings.contact.generalEmail}
              </a>
            </p>
          </Fact>
          <Fact term={copy.profiles}>
            <ul className="space-y-1">
              {siteSettings.socials.map((social) => (
                <li key={social.platform}>
                  {social.platform}:{' '}
                  <a href={social.url} target="_blank" rel="noopener noreferrer" className={`${linkClass} break-all`}>
                    {social.url.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '')}
                  </a>
                </li>
              ))}
            </ul>
          </Fact>
          <Fact term={copy.updated}>{copy.updatedValue}</Fact>
        </dl>
      </div>
    </div>
  )
}
