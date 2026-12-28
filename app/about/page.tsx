'use client'

import * as React from 'react'
import { useDialogFocus } from '@/lib/a11y'
import Image from 'next/image'
import Link from '@/components/ui/SiteLink'
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Brain,
  Building2,
  Check,
  Compass,
  Eye,
  Facebook,
  Flame,
  Instagram,
  Linkedin,
  Milestone,
  Rocket,
  Shield,
  Target,
  Users,
  X,
  Zap,
} from 'lucide-react'
import { teamMembers, type TeamMember } from '@/data/team'
import { collaborationsData } from '@/data/collaborations'
import { PartnerLogo } from '@/components/collaborations/PartnerLogo'
import { InfinityLogo, INFINITY_SYMBOL } from '@/components/InfinityLogo'
import { InfinityBrainAnimation } from '@/components/InfinityBrainAnimation'
import { SafeImage } from '@/components/SafeImage'
import { SafeGrid } from '@/components/SafeGrid'
import { PageHero } from '@/components/ui/PageHero'
import { PhotoOrPlate } from '@/components/ui/PhotoOrPlate'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { SegmentedControl } from '@/components/ui/SegmentedControl'
import { CtaBanner } from '@/components/ui/CtaBanner'
import { buttonStyles } from '@/components/ui/Button'
import { useLanguage } from '@/context/LanguageContext'
import { beltProgression } from '@/data/belts'
import { cn } from '@/lib/utils'
import { ABOUT_KM } from '@/data/khmer/about'
import { PLACES_KM } from '@/data/khmer/collaborations'
import { sitePhoto } from '@/data/sitePhotos'
import { useKhmer, useKhmerWords } from '@/lib/useKhmer'

type AboutTab = 'story' | 'mind' | 'quad' | 'values' | 'tenets' | 'journey' | 'faculty'

export default function AboutPage() {
  const { t, localizeList, language } = useLanguage()
  const say = useKhmer(ABOUT_KM)
  const place = useKhmerWords(PLACES_KM)
  const [selectedMember, setSelectedMember] = React.useState<TeamMember | null>(null)
  const memberDialogRef = React.useRef<HTMLDivElement>(null)
  useDialogFocus(Boolean(selectedMember), memberDialogRef)
  const [activeTab, setActiveTab] = React.useState<AboutTab>('story')
  const [selectedBeltColor, setSelectedBeltColor] = React.useState<string>('red')
  const panelRef = React.useRef<HTMLDivElement>(null)
  const closeRef = React.useRef<HTMLButtonElement>(null)

  const localizedTeam = React.useMemo(() => {
    return localizeList(teamMembers)
  }, [localizeList])

  const openMember = (member: TeamMember) => {
    setSelectedMember(member)
  }

  const closeMember = () => {
    setSelectedMember(null)
  }

  // Profile dialog: focus moves to its close button, Escape closes it, and focus returns to the
  // card that opened it.
  React.useEffect(() => {
    if (!selectedMember) return
    const opener = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedMember(null)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
      opener?.focus()
    }
  }, [selectedMember])

  // Belt marks come from the shared belt structure (data/belts.ts), so names, colours and
  // timelines always match the belt journey (in the visitor's language).
  const beltPalette = localizeList(beltProgression).map((belt) => ({
    id: belt.id,
    name: belt.name,
    shortName: belt.shortName,
    korean: `${belt.koreanName.split(' (')[0]} · ${belt.rankTitle}`,
    hex: belt.hex,
    border: belt.borderHex,
    textDark: belt.textColor === '#000000',
    meaning: belt.meaning,
    philosophy: belt.philosophy,
    timeline: belt.timeline,
  }))

  const directions = [
    {
      id: 'vision',
      title: say('Our Vision'),
      korean: '비전 (Vision)',
      tagline: say('The home of Taekwondo in Cambodia'),
      desc: say('To be the place in Cambodia where people come to learn Taekwondo well, with traditional training and sport science working together.'),
      icon: Eye,
    },
    {
      id: 'mission',
      title: say('Our Mission'),
      korean: '사명 (Mission)',
      tagline: say('Good training from the first class'),
      desc: say('To teach traditional Kukkiwon Taekwondo and freestyle poomsae with care, so every student keeps improving from day one.'),
      icon: Target,
    },
    {
      id: 'goal',
      title: say('Our Goal'),
      korean: '목표 (Goal)',
      tagline: say('1,000 Kukkiwon black belts by 2030'),
      desc: say('To help 1,000 students in Cambodia reach a Kukkiwon Dan black belt, and to prepare students for international competitions.'),
      icon: Award,
    },
    {
      id: 'dream',
      title: say('Our Dream'),
      korean: '꿈 (Dream)',
      tagline: say('Cambodian athletes on the world stage'),
      desc: say('To see students from Cambodia compete and win at World Taekwondo events, and one day at the Olympic Games.'),
      icon: Rocket,
    },
  ]

  const coreValues = [
    {
      number: '01',
      title: say('Perseverance'),
      korean: '인내 (In Nae)',
      tagline: say('We never give up.'),
      description: say('You will miss kicks, and some boards will not break. You try again, and that habit helps outside the dojang too.'),
      icon: Flame,
    },
    {
      number: '02',
      title: say('Integrity'),
      korean: '염치 (Yeom Chi)',
      tagline: say('We act with honour in and out of the dojang.'),
      description: say('We tell the truth, respect our teachers, training partners and family, and do the right thing when nobody is watching.'),
      icon: Shield,
    },
    {
      number: '03',
      title: say('Innovation'),
      korean: '혁신 (Hyeok Sin)',
      tagline: say('We keep the tradition and keep learning.'),
      description: say('We teach the traditional forms first. Then we use sport science and freestyle poomsae to help students train better.'),
      icon: Zap,
    },
  ]

  const dojangTenets = [
    {
      number: 'I',
      name: say('Courtesy'),
      korean: '예의 (Ye Ui)',
      pronunciation: 'Yeh-Wee',
      principle: say('Show respect to your teachers, your training partners and everyone around you.'),
      application: say('Bow when you enter the dojang, listen when someone is speaking, and help the person next to you.'),
    },
    {
      number: 'II',
      name: say('Integrity'),
      korean: '염치 (Yeom Chi)',
      pronunciation: 'Yum-Chee',
      principle: say('Know right from wrong, and be honest in class, in competition and at home.'),
      application: say('Admit a mistake, tell the truth and do not take shortcuts.'),
    },
    {
      number: 'III',
      name: say('Perseverance'),
      korean: '인내 (In Nae)',
      pronunciation: 'Een-Neh',
      principle: say('Keep going when it is hard, until you can do it.'),
      application: say('Practise the kick you find difficult a little in every class.'),
    },
    {
      number: 'IV',
      name: say('Self-Control'),
      korean: '극기 (Geuk Gi)',
      pronunciation: 'Geuk-Gee',
      principle: say('Control your temper and your power.'),
      application: say('Never use Taekwondo to hurt or frighten anyone. Use it only to protect yourself or someone else.'),
    },
    {
      number: 'V',
      name: say('Indomitable Spirit'),
      korean: '백절불굴 (Baekjeolbulgul)',
      pronunciation: 'Bek-Jol-Bool-Gool',
      principle: say('Stay brave, even when things are against you.'),
      application: say('Step onto the mat even when you are nervous, and get up after every fall.'),
    },
  ]

  const [selectedEraYear, setSelectedEraYear] = React.useState<string>('2023')
  const [journeyViewMode, setJourneyViewMode] = React.useState<'interactive' | 'timeline'>('interactive')

  // Only facts that can be checked: the founders' 2023 SEA Games results (Wikipedia, "Taekwondo at the 2023 SEA
  // Games"), the founding date and the two branches. Add a milestone when it has happened and can be shown.
  const milestones = [
    {
      year: '2023',
      era: say('SEA Games'),
      koreanEra: '동남아시안게임 동메달 (2023)',
      title: 'Bronze for Cambodia at the SEA Games',
      subtitle: 'Freestyle Poomsae · 2023 SEA Games, Phnom Penh',
      badge: say('Founders'),
      badgeColor: '#A05B00',
      desc: 'Before Infinity Taekwondo opened, its founders competed for Cambodia at the 2023 SEA Games in Phnom Penh. Keo Moni won bronze in men’s individual freestyle poomsae, and Keo Moni and Chon Sovan won bronze with Cambodia’s mixed freestyle poomsae team.',
      metrics: { label: say('SEA Games 2023'), value: say('2 Bronze Medals') },
      highlights: [
        'Keo Moni: bronze, men’s individual freestyle poomsae',
        'Keo Moni & Chon Sovan: bronze, mixed team freestyle poomsae',
        'Competing for Cambodia at a home SEA Games',
      ],
      icon: Award,
      translations: {
        km: {
          title: 'មេដាយសំរិទ្ធសម្រាប់កម្ពុជា ក្នុងស៊ីហ្គេម',
          subtitle: 'Freestyle Poomsae · ស៊ីហ្គេម ២០២៣ ភ្នំពេញ',
          desc: 'មុនពេលបង្កើត អុីនហ្វីនីធី តេក្វាន់ដូ ស្ថាបនិកទាំងពីររូបបានប្រកួតតំណាងកម្ពុជាក្នុងព្រឹត្តិការណ៍ស៊ីហ្គេមឆ្នាំ ២០២៣ នៅភ្នំពេញ។ Keo Moni ទទួលបានមេដាយសំរិទ្ធក្នុងវិញ្ញាសា Freestyle Poomsae បុគ្គលបុរស ហើយ Keo Moni និង Chon Sovan ទទួលបានមេដាយសំរិទ្ធជាមួយក្រុម Freestyle Poomsae ចម្រុះរបស់កម្ពុជា។',
          highlights: [
            'Keo Moni៖ មេដាយសំរិទ្ធ Freestyle Poomsae បុគ្គលបុរស',
            'Keo Moni & Chon Sovan៖ មេដាយសំរិទ្ធ Freestyle Poomsae ក្រុមចម្រុះ',
            'ប្រកួតតំណាងកម្ពុជាក្នុងស៊ីហ្គេមដែលធ្វើនៅលើទឹកដីកម្ពុជា',
          ],
        },
        zh: {
          title: '为柬埔寨夺得东南亚运动会铜牌',
          subtitle: '自由品势 · 2023年金边东南亚运动会',
          desc: '在创办 无限跆拳道之前，两位创始人代表柬埔寨出战2023年金边东南亚运动会。Keo Moni 获得男子个人自由品势铜牌，Keo Moni 与 Chon Sovan 随柬埔寨混合团体自由品势队获得铜牌。',
          highlights: [
            'Keo Moni：男子个人自由品势铜牌',
            'Keo Moni 与 Chon Sovan：混合团体自由品势铜牌',
            '在本土举办的东南亚运动会上代表柬埔寨出战',
          ],
        },
        ko: {
          title: '동남아시안게임 캄보디아 동메달',
          subtitle: '자유품새 · 2023 프놈펜 동남아시안게임',
          desc: '인피니티 태권도 창립 이전, 두 창립자는 2023년 프놈펜 동남아시안게임에 캄보디아 대표로 출전했습니다. 케오 모니는 남자 개인 자유품새 동메달을, 케오 모니와 촌 소반은 캄보디아 혼성 단체 자유품새 동메달을 획득했습니다.',
          highlights: [
            '케오 모니: 남자 개인 자유품새 동메달',
            '케오 모니 & 촌 소반: 혼성 단체 자유품새 동메달',
            '자국에서 열린 동남아시안게임 캄보디아 대표 출전',
          ],
        },
      },
    },
    {
      year: '2025',
      era: say('Founded'),
      koreanEra: '도장 창립 (2025)',
      title: 'Infinity Taekwondo Is Founded',
      subtitle: 'Phnom Penh · 16 August 2025',
      photo: '/photos/chon-sovan-flying-kick.jpg',
      badge: say('Foundation'),
      badgeColor: '#EF2F38',
      desc: 'Keo Moni and Chon Sovan opened Infinity Taekwondo in Phnom Penh on 16 August 2025, building its training around recognized and freestyle poomsae.',
      metrics: { label: say('Founded'), value: say('16 August 2025') },
      highlights: [
        'Founded in Phnom Penh, Cambodia',
        'Led by two SEA Games medallists',
        'Recognized and freestyle poomsae at the core',
      ],
      icon: Flame,
      translations: {
        km: {
          title: 'ការបង្កើត អុីនហ្វីនីធី តេក្វាន់ដូ',
          subtitle: 'ភ្នំពេញ · ថ្ងៃទី ១៦ ខែសីហា ឆ្នាំ ២០២៥',
          desc: 'Keo Moni និង Chon Sovan បានបង្កើត អុីនហ្វីនីធី តេក្វាន់ដូ នៅភ្នំពេញ នៅថ្ងៃទី ១៦ ខែសីហា ឆ្នាំ ២០២៥ ដោយផ្តោតការហ្វឹកហាត់លើ Poomsae ផ្លូវការ និង Freestyle Poomsae។',
          highlights: [
            'បង្កើតឡើងនៅរាជធានីភ្នំពេញ ប្រទេសកម្ពុជា',
            'ដឹកនាំដោយអ្នកឈ្នះមេដាយស៊ីហ្គេមពីររូប',
            'Poomsae ផ្លូវការ និង Freestyle Poomsae ជាស្នូល',
          ],
        },
        zh: {
          title: '无限跆拳道正式创立',
          subtitle: '金边 · 2025年8月16日',
          desc: 'Keo Moni 与 Chon Sovan 于2025年8月16日在金边创办 无限跆拳道，以公认品势与自由品势为训练核心。',
          highlights: ['创立于柬埔寨金边', '由两位东南亚运动会奖牌得主带领', '以公认品势与自由品势为核心'],
        },
        ko: {
          title: '인피니티 태권도 창립',
          subtitle: '프놈펜 · 2025년 8월 16일',
          desc: '케오 모니와 촌 소반이 2025년 8월 16일 프놈펜에 인피니티 태권도를 창립하고, 공인품새와 자유품새를 수련의 중심에 두었습니다.',
          highlights: ['캄보디아 프놈펜에서 창립', '동남아시안게임 메달리스트 2인이 지도', '공인품새와 자유품새 중심의 수련'],
        },
      },
    },
    {
      year: '2026',
      era: say('Two dojangs'),
      koreanEra: '두 개의 도장 (2026)',
      title: 'Two Branches in Phnom Penh',
      subtitle: 'Kouk Khleang (HQ) · Olympic Stadium',
      badge: say('Today'),
      badgeColor: '#0042EA',
      desc: 'Infinity Taekwondo now teaches at two branches: weekday and weekend classes at our headquarters in Kouk Khleang, Sen Sok, and weekend classes at the National Olympic Stadium complex.',
      metrics: { label: say('Branches'), value: say('2 Dojangs') },
      highlights: [
        'Kouk Khleang headquarters: Tuesday to Sunday classes',
        'Olympic Branch: Saturday & Sunday classes',
        'Class times on the Locations page',
      ],
      icon: Building2,
      translations: {
        km: {
          title: 'សាខាពីរនៅភ្នំពេញ',
          subtitle: 'គោកឃ្លាង · ពហុកីឡដ្ឋានជាតិអូឡាំពិក',
          desc: 'បច្ចុប្បន្ន អុីនហ្វីនីធី តេក្វាន់ដូ បង្រៀននៅសាខាពីរ៖ ថ្នាក់ថ្ងៃធ្វើការ និងចុងសប្តាហ៍នៅទីស្នាក់ការកណ្តាលគោកឃ្លាង ខណ្ឌសែនសុខ និងថ្នាក់ចុងសប្តាហ៍នៅបរិវេណពហុកីឡដ្ឋានជាតិអូឡាំពិក។',
          highlights: [
            'ទីស្នាក់ការកណ្តាលគោកឃ្លាង៖ ថ្នាក់ពីថ្ងៃអង្គារ ដល់ថ្ងៃអាទិត្យ',
            'សាខាអូឡាំពិក៖ ថ្នាក់ថ្ងៃសៅរ៍ និងថ្ងៃអាទិត្យ',
            'ម៉ោងសិក្សាមាននៅទំព័រទីតាំង',
          ],
        },
        zh: {
          title: '金边两座道馆',
          subtitle: '克良总馆 · 奥林匹克体育场',
          desc: '无限跆拳道目前在两个校区授课：森速区克良总馆的工作日与周末班，以及国家奥林匹克体育场综合区的周末班。',
          highlights: ['克良总馆：周二至周日上课', '奥林匹克校区：周六与周日上课', '具体课程时间请见校区页面'],
        },
        ko: {
          title: '프놈펜 2개 지점 운영',
          subtitle: '콕클레앙 본관 · 올림픽 스타디움',
          desc: '현재 인피니티 태권도는 두 지점에서 수업합니다. 센속 구 콕클레앙 본관의 평일반과 주말반, 그리고 국가 올림픽 스타디움 단지의 주말반입니다.',
          highlights: ['콕클레앙 본관: 화~일 수업', '올림픽 지점: 토·일 수업', '수업 시간은 지점 안내 페이지 참고'],
        },
      },
    },
    {
      year: '2028+',
      era: say('Our goals'),
      koreanEra: '우리의 목표 (2028+)',
      title: 'What we are working towards',
      subtitle: '1,000 black belts, and athletes on the world stage',
      badge: say('Goals'),
      badgeColor: '#EF2F38',
      desc: 'We want to help 1,000 students in Cambodia reach a Kukkiwon Dan black belt, and to see Cambodian athletes compete and win at World Taekwondo events.',
      metrics: { label: say('Our goal'), value: say('1,000 Black Belts') },
      highlights: [
        '1,000 Kukkiwon Dan black belts in Cambodia',
        'Cambodian students at international competitions',
        'One day, a Cambodian athlete at the Olympic Games',
      ],
      icon: Rocket,
      translations: {
        km: {
          title: 'គោលដៅរបស់យើង',
          subtitle: 'ខ្សែក្រវាត់ខ្មៅ ១,០០០ នាក់ និងអត្តពលិកលើឆាកពិភពលោក',
          desc: 'យើងចង់ជួយសិស្ស ១,០០០ នាក់នៅកម្ពុជាឱ្យទទួលបានខ្សែក្រវាត់ខ្មៅ Kukkiwon Dan និងចង់ឃើញអត្តពលិកកម្ពុជាប្រកួត និងឈ្នះក្នុងព្រឹត្តិការណ៍ World Taekwondo។',
          highlights: [
            'ខ្សែក្រវាត់ខ្មៅ Kukkiwon Dan ១,០០០ នាក់នៅកម្ពុជា',
            'សិស្សកម្ពុជាក្នុងការប្រកួតអន្តរជាតិ',
            'ថ្ងៃណាមួយ អត្តពលិកកម្ពុជាម្នាក់ក្នុងកីឡាអូឡាំពិក',
          ],
        },
        zh: {
          title: '我们的目标',
          subtitle: '1,000名黑带，以及走上世界赛场的运动员',
          desc: '我们希望帮助柬埔寨的1,000名学员取得国技院黑带段位，也希望看到柬埔寨运动员在世界跆拳道联盟的赛事中参赛并获胜。',
          highlights: ['在柬埔寨培养1,000名国技院黑带', '柬埔寨学员参加国际比赛', '有一天，柬埔寨运动员站上奥运会赛场'],
        },
        ko: {
          title: '우리의 목표',
          subtitle: '유단자 1,000명, 그리고 세계 무대에 서는 선수',
          desc: '캄보디아의 수련생 1,000명이 국기원 단증을 받도록 돕고, 캄보디아 선수들이 세계태권도연맹 대회에서 경기하고 승리하는 모습을 보고자 합니다.',
          highlights: ['캄보디아의 국기원 유단자 1,000명', '국제 대회에 출전하는 캄보디아 수련생', '언젠가 올림픽에 서는 캄보디아 선수'],
        },
      },
    },
  ]

  const allTabs = [
              {
                id: 'story',
                label: language === 'km' ? 'និមិត្តសញ្ញា' : language === 'zh' ? '标志' : language === 'ko' ? '로고' : say('Our logo'),
                icon: Compass,
              },
              {
                id: 'mind',
                label: language === 'km' ? 'ខួរក្បាល & ចិត្ត' : language === 'zh' ? '大脑与心' : language === 'ko' ? '뇌와 마음' : 'Brain & mind',
                icon: Brain,
              },
              {
                id: 'quad',
                label: language === 'km' ? 'ចក្ខុវិស័យ & បេសកកម្ម' : language === 'zh' ? '愿景与使命' : language === 'ko' ? '비전 및 사명' : 'Vision & mission',
                icon: Target,
              },
              {
                id: 'values',
                label: language === 'km' ? 'គុណតម្លៃ ៣' : language === 'zh' ? '三个价值观' : language === 'ko' ? '세 가지 가치' : '3 values',
                icon: Flame,
              },
              {
                id: 'tenets',
                label: language === 'km' ? 'វិន័យ ៥' : language === 'zh' ? '跆拳道五大精神' : language === 'ko' ? '태권도 5대 정신' : '5 tenets',
                icon: Shield,
              },
              {
                id: 'journey',
                label: language === 'km' ? 'ដំណើររបស់យើង' : language === 'zh' ? '我们的历程' : language === 'ko' ? '걸어온 길' : 'Our journey',
                icon: Milestone,
              },
              {
                id: 'faculty',
                label: language === 'km' ? 'គណៈគ្រូបង្វឹក' : language === 'zh' ? '教练团队' : language === 'ko' ? '지도진' : say('Our team'),
                icon: Users,
              },
  ] as { id: AboutTab; label: string; icon: React.ElementType }[]

  // The leadership tab shows only while data/team.ts holds profiles that can be shown (it is empty until real ones are added).
  const tabs = allTabs.filter((tab) => tab.id !== 'faculty' || teamMembers.length > 0)

  // Switching section from deep inside a long one brings the new section's top into view.
  const selectTab = (tab: AboutTab) => {
    setActiveTab(tab)
    const panel = panelRef.current
    if (panel && panel.getBoundingClientRect().top < 150) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      panel.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' })
    }
  }

  return (
    <div className="clip-x">
      <PageHero
        eyebrow={t.about.badge}
        eyebrowIcon={InfinitySymbol}
        title={t.about.heroTitle1}
        accent={t.about.heroTitle2}
        description={t.about.heroSubtitle}
      />

      {/* Section switcher: stays under the navbar while reading. */}
      <div className="sticky-under-header z-30 border-y border-zinc-200 bg-white/90 py-2.5 backdrop-blur-md dark:border-zinc-800 dark:bg-black/85">
        <div className="container mx-auto flex max-w-7xl justify-center px-4 sm:px-6 lg:px-8">
          <SegmentedControl
            semantics="tabs"
            idBase="about"
            label={say('About Infinity Taekwondo')}
            value={activeTab}
            onChange={selectTab}
            scrollable
            options={tabs.map(({ id, label, icon: Icon }) => ({
              value: id,
              label: (
                <>
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{label}</span>
                </>
              ),
            }))}
          />
        </div>
      </div>

      <div
        ref={panelRef}
        id="about-panel"
        role="tabpanel"
        aria-labelledby={`about-tab-${activeTab}`}
        className="container mx-auto max-w-6xl scroll-mt-14 px-4 py-16 sm:scroll-mt-[4.5rem] sm:px-6 sm:py-24 lg:px-8"
      >
        {/* ================================================================== */}
        {/* LOGO & IDENTITY */}
        {/* ================================================================== */}
        {activeTab === 'story' && (
          <div className="animate-fade-in space-y-24 sm:space-y-32">
            <section className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-14">
              <div className="md:col-span-5">
                <div className="flex flex-col items-center rounded-2xl border border-zinc-200 bg-zinc-50 px-6 py-10 text-center dark:border-zinc-800 dark:bg-zinc-900/40">
                  <InfinityLogo variant="seal" className="h-44 w-44 sm:h-52 sm:w-52" />
                  <p className="mt-6 text-xs font-bold uppercase tracking-widest text-brand-red">{say('The Infinity seal')}</p>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {say('A Taekwondo belt tied into the infinity sign.')}
                  </p>
                </div>
              </div>

              <div className="md:col-span-7">
                <SectionHeader
                  align="left"
                  size="md"
                  eyebrowStyle="text"
                  eyebrow={say('Our logo')}
                  title={say('A belt tied into')}
                  accent={say('an endless loop')}
                />
                <div className="mt-6 space-y-4 text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
                  <p>
                    {say('Our mark is a')} <strong className="font-semibold text-zinc-900 dark:text-white">{say('Taekwondo belt')}</strong> {say('tied into the')} <strong className="font-semibold text-zinc-900 dark:text-white">{say('infinity sign (∞)')}</strong>{say('. You tie your belt at the start of every class, and the loop has no end: whatever your rank, there is always something to learn.')}
                  </p>
                  <p>{say('The knot in the middle is the knot of the belt. The two loops around it are its two sides.')}</p>
                </div>
                <dl className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-zinc-200 p-5 dark:border-zinc-800">
                    <dt className="flex items-center gap-2 text-sm font-bold text-zinc-900 dark:text-white">
                      <span className="h-3 w-3 rounded-full bg-brand-red" aria-hidden="true" />
                      {say('Infinity Red #EF2F38')}
                    </dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {say('The red of our logo, and the same red as our red belt.')}
                    </dd>
                  </div>
                  <div className="rounded-xl border border-zinc-200 p-5 dark:border-zinc-800">
                    <dt className="text-sm font-bold text-zinc-900 dark:text-white">{say('Korean (태권도)')}</dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {say('We use the Korean names of the techniques, because the art comes from Korea.')}
                    </dd>
                  </div>
                </dl>
              </div>
            </section>

            {/* The mark, built from its own parts. */}
            <section>
              <SectionHeader size="md" eyebrowStyle="text" eyebrow={say('How it is made')} title={say('The parts of')} accent={say('the mark')} />
              <div className="mt-10 grid grid-cols-1 items-center gap-3 rounded-2xl border border-zinc-200 bg-zinc-50 p-5 sm:p-8 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:gap-5 dark:border-zinc-800 dark:bg-zinc-900/40">
                <EquationTerm label={say('Belt knot')} note={say('The start of every class')}>
                  <LogoParts parts={['knot']} viewBox="248 322 78 46" />
                </EquationTerm>
                <Operator symbol="+" label={say('plus')} />
                <EquationTerm label={say('Infinity sign')} note={say('Learning without an end')}>
                  <LogoParts parts={['left', 'right']} />
                </EquationTerm>
                <Operator symbol="=" label={say('equals')} />
                <EquationTerm label={say('Infinity mark')} note={say('Our logo')} highlight>
                  <LogoParts parts={['left', 'knot', 'right']} />
                </EquationTerm>
              </div>
            </section>

            {/* The mark in each rank colour. */}
            <section>
              <SectionHeader
                size="md"
                eyebrowStyle="text"
                eyebrow={say('Belt colours')}
                title={say('The mark in')}
                accent={say('every belt colour')}
                description={say('Choose a belt to see the mark in its colour and what the belt stands for.')}
              />
              <div className="mt-10 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3 lg:grid-cols-8">
                {beltPalette.map((belt) => {
                  const isSelected = selectedBeltColor === belt.id
                  return (
                    <button
                      key={belt.id}
                      type="button"
                      onClick={() => setSelectedBeltColor(belt.id)}
                      aria-pressed={isSelected}
                      className={cn(
                        'flex min-h-[76px] cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border bg-white p-3 text-center transition-colors duration-300 dark:bg-zinc-900/40',
                        isSelected
                          ? 'border-brand-red'
                          : 'border-zinc-200 hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600'
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className="h-6 w-6 rounded-lg border"
                        style={{ backgroundColor: belt.hex, borderColor: belt.border }}
                      />
                      <span className="text-xs font-bold leading-tight text-zinc-900 dark:text-white">{belt.shortName}</span>
                    </button>
                  )
                })}
              </div>

              {(() => {
                const belt = beltPalette.find((b) => b.id === selectedBeltColor) || beltPalette[5]
                return (
                  <div
                    key={belt.id}
                    className="mt-4 flex animate-fade-in flex-col gap-6 rounded-2xl border border-zinc-200 bg-zinc-50 p-6 sm:p-8 md:flex-row md:items-center dark:border-zinc-800 dark:bg-zinc-900/40"
                  >
                    <div
                      className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border"
                      style={{ backgroundColor: belt.hex, borderColor: belt.border }}
                    >
                      <InfinityLogo
                        variant="symbol"
                        className="h-10 w-10"
                        colorScheme="custom"
                        brandColor={belt.textDark ? '#000000' : '#FFFFFF'}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h3 className="text-lg font-black uppercase tracking-tight text-zinc-900 sm:text-xl dark:text-white">
                          {belt.name}
                        </h3>
                        <span className="text-xs font-bold text-brand-red">{belt.korean}</span>
                      </div>
                      <p className="mt-1 text-sm font-semibold text-zinc-800 dark:text-zinc-200">{belt.meaning}</p>
                      <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{belt.philosophy}</p>
                    </div>
                    <dl className="shrink-0 md:text-right">
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
                        {t.beltGuide.timeFromStart}
                      </dt>
                      <dd className="mt-1 text-sm font-bold text-zinc-900 dark:text-white">{belt.timeline}</dd>
                      <dd className="mt-1 text-xs text-zinc-500">{belt.hex}</dd>
                    </dl>
                  </div>
                )
              })()}
            </section>
          </div>
        )}

        {/* ================================================================== */}
        {/* BRAIN & MIND */}
        {/* ================================================================== */}
        {activeTab === 'mind' && (
          <div className="animate-fade-in">
            <InfinityBrainAnimation />
          </div>
        )}

        {/* ================================================================== */}
        {/* VISION, MISSION, GOAL & DREAM */}
        {/* ================================================================== */}
        {activeTab === 'quad' && (
          <section className="animate-fade-in">
            <SectionHeader
              size="md"
              eyebrowStyle="text"
              eyebrow={say('Our direction')}
              title={say('Vision, mission,')}
              accent={say('goal & dream')}
              description={say('Where we want to go, and what we do about it in class.')}
            />
            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
              {directions.map((item) => (
                <InfoCard key={item.id} icon={item.icon} title={item.title} korean={item.korean} tagline={item.tagline}>
                  {item.desc}
                </InfoCard>
              ))}
            </div>
          </section>
        )}

        {/* ================================================================== */}
        {/* 3 CORE VALUES */}
        {/* ================================================================== */}
        {activeTab === 'values' && (
          <section className="animate-fade-in">
            <SectionHeader
              size="md"
              eyebrowStyle="text"
              eyebrow={say('What matters to us')}
              title={t.about.valuesTitle1}
              accent={t.about.valuesTitle2}
              description={t.about.valuesSubtitle}
            />
            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
              {coreValues.map((val) => (
                <InfoCard
                  key={val.title}
                  icon={val.icon}
                  number={val.number}
                  title={val.title}
                  korean={val.korean}
                  tagline={val.tagline}
                >
                  {val.description}
                </InfoCard>
              ))}
            </div>
          </section>
        )}

        {/* ================================================================== */}
        {/* 5 DOJANG TENETS */}
        {/* ================================================================== */}
        {activeTab === 'tenets' && (
          <section className="animate-fade-in">
            <SectionHeader
              size="md"
              eyebrowStyle="text"
              eyebrow={t.tenets.badge}
              title={t.about.tenetsTitle1}
              accent={t.about.tenetsTitle2}
              description={t.about.tenetsSubtitle}
            />
            <ol className="mt-10 divide-y divide-zinc-200 rounded-2xl border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
              {dojangTenets.map((tenet) => (
                <li key={tenet.name} className="flex gap-8 p-6 sm:p-8">
                  <span aria-hidden="true" className="hidden w-12 shrink-0 text-3xl font-black text-zinc-400 sm:block">
                    {tenet.number}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span aria-hidden="true" className="text-xl font-black text-zinc-400 sm:hidden">
                        {tenet.number}
                      </span>
                      <h3 className="text-xl font-black uppercase tracking-tight text-zinc-900 dark:text-white">{tenet.name}</h3>
                      <span className="text-sm font-bold text-brand-red">{tenet.korean}</span>
                      <span className="text-xs text-zinc-500">[{tenet.pronunciation}]</span>
                    </div>
                    <p className="mt-2 text-sm font-medium leading-relaxed text-zinc-700 dark:text-zinc-300">{tenet.principle}</p>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      <span className="font-semibold text-zinc-900 dark:text-white">{say('In practice:')}</span> {tenet.application}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* ================================================================== */}
        {/* OUR JOURNEY */}
        {/* ================================================================== */}
        {activeTab === 'journey' &&
          (() => {
            const getLocalizedMilestone = (m: (typeof milestones)[0]) => {
              if (language === 'en') return m
              const trans = m.translations?.[language]
              if (!trans) return m
              return {
                ...m,
                title: trans.title || m.title,
                subtitle: trans.subtitle || m.subtitle,
                desc: trans.desc || m.desc,
                highlights: trans.highlights || m.highlights,
              }
            }
            const currentIndex = Math.max(0, milestones.findIndex((m) => m.year === selectedEraYear))
            const currentM = getLocalizedMilestone(milestones[currentIndex])

            return (
              <section className="animate-fade-in">
                <SectionHeader
                  size="md"
                  eyebrowStyle="text"
                  eyebrow={say('Our story')}
                  title={say('The journey of')}
                  accent={say('Infinity Taekwondo')}
                  description={say('From the SEA Games podium in 2023 to two dojangs in Phnom Penh, and the goals ahead.')}
                />
                <div className="mt-8 flex justify-center">
                  <SegmentedControl
                    label={say('Journey view')}
                    value={journeyViewMode}
                    onChange={setJourneyViewMode}
                    options={[
                      { value: 'interactive', label: say('Year by year') },
                      { value: 'timeline', label: say('Full list') },
                    ]}
                  />
                </div>

                {journeyViewMode === 'interactive' && (
                  <div className="mt-10 animate-fade-in space-y-4">
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
                      {milestones.map((m) => {
                        const isSelected = selectedEraYear === m.year
                        return (
                          <button
                            key={m.year}
                            type="button"
                            onClick={() => setSelectedEraYear(m.year)}
                            aria-pressed={isSelected}
                            className={cn(
                              'flex min-h-[76px] cursor-pointer flex-col items-start justify-center gap-1 rounded-xl border bg-white p-4 text-left transition-colors duration-300 dark:bg-zinc-900/40',
                              isSelected
                                ? 'border-brand-red'
                                : 'border-zinc-200 hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600'
                            )}
                          >
                            <span
                              className={cn(
                                'text-xl font-black tabular-nums tracking-tight',
                                isSelected ? 'text-brand-red' : 'text-zinc-900 dark:text-white'
                              )}
                            >
                              {m.year}
                            </span>
                            <span className="w-full min-w-0 break-words text-xs font-semibold text-zinc-500">{m.era}</span>
                          </button>
                        )
                      })}
                    </div>

                    <div
                      key={currentM.year}
                      className="grid grid-cols-1 animate-fade-in gap-8 rounded-2xl border border-zinc-200 bg-zinc-50 p-6 sm:p-10 md:grid-cols-12 dark:border-zinc-800 dark:bg-zinc-900/40"
                    >
                      <div className="md:col-span-7">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                          <span className="rounded-lg bg-zinc-200/70 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                            {currentM.badge}
                          </span>
                          <span className="text-xs font-semibold text-zinc-500">{currentM.koreanEra}</span>
                        </div>
                        <p className="mt-5 text-5xl font-black leading-none tracking-tight text-brand-red tabular-nums sm:text-6xl">
                          {currentM.year}
                        </p>
                        <h3 className="mt-3 text-2xl font-black uppercase tracking-tight text-zinc-900 sm:text-3xl dark:text-white">
                          {currentM.title}
                        </h3>
                        <p className="mt-2 text-sm font-semibold text-zinc-700 dark:text-zinc-300">{currentM.subtitle}</p>
                        <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">{currentM.desc}</p>
                        {currentM.photo && (
                          <div className="mt-6 aspect-[4/3] overflow-hidden rounded-xl bg-zinc-900">
                            <PhotoOrPlate src={currentM.photo} alt="" sizes="(min-width: 1024px) 560px, 100vw" className="h-full w-full object-cover" />
                          </div>
                        )}
                      </div>

                      <div className="space-y-4 md:col-span-5">
                        <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
                          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">{currentM.metrics.label}</p>
                          <p className="mt-1 text-2xl font-black tracking-tight text-zinc-900 sm:text-3xl dark:text-white">
                            {currentM.metrics.value}
                          </p>
                        </div>
                        <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
                          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">{say('Key facts')}</p>
                          <ul className="mt-3 space-y-2.5">
                            {currentM.highlights.map((h, i) => (
                              <li key={i} className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300">
                                <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" aria-hidden="true" />
                                <span className="leading-snug">{h}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="flex gap-3">
                          <button
                            type="button"
                            onClick={() => setSelectedEraYear(milestones[currentIndex - 1].year)}
                            disabled={currentIndex === 0}
                            className={buttonStyles({ variant: 'outline', size: 'sm', className: 'flex-1' })}
                          >
                            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> {say('Previous')}
                          </button>
                          <button
                            type="button"
                            onClick={() => setSelectedEraYear(milestones[currentIndex + 1].year)}
                            disabled={currentIndex === milestones.length - 1}
                            className={buttonStyles({ variant: 'outline', size: 'sm', className: 'flex-1' })}
                          >
                            {say('Next')} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {journeyViewMode === 'timeline' && (
                  <ol className="relative ml-2 mt-10 animate-fade-in space-y-6 border-l border-zinc-200 sm:ml-4 dark:border-zinc-800">
                    {milestones.map((m) => {
                      const lm = getLocalizedMilestone(m)
                      return (
                        <li key={m.year} className="relative pl-6 sm:pl-10">
                          <span
                            aria-hidden="true"
                            className="absolute -left-[5.5px] top-7 h-2.5 w-2.5 rounded-full bg-brand-red ring-4 ring-white sm:top-9 dark:ring-black"
                          />
                          <article className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900/40">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                              <p className="flex items-baseline gap-3">
                                <span className="text-3xl font-black tabular-nums text-brand-red">{m.year}</span>
                                <span className="text-xs font-semibold text-zinc-500">{m.koreanEra}</span>
                              </p>
                              <span className="rounded-lg bg-zinc-100 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                                {m.badge}
                              </span>
                            </div>
                            <h3 className="mt-3 text-xl font-black uppercase tracking-tight text-zinc-900 sm:text-2xl dark:text-white">
                              {lm.title}
                            </h3>
                            <p className="mt-1 text-sm font-semibold text-zinc-700 dark:text-zinc-300">{lm.subtitle}</p>
                            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{lm.desc}</p>
                            {m.photo && (
                              <div className="mt-4 aspect-[4/3] max-w-lg overflow-hidden rounded-xl bg-zinc-900">
                                <PhotoOrPlate src={m.photo} alt="" sizes="(min-width: 640px) 512px, 100vw" className="h-full w-full object-cover" />
                              </div>
                            )}
                            <ul className="mt-4 flex flex-wrap gap-2 border-t border-zinc-200 pt-4 dark:border-zinc-800">
                              {lm.highlights.map((h, i) => (
                                <li
                                  key={i}
                                  className="rounded-lg bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                                >
                                  {h}
                                </li>
                              ))}
                            </ul>
                          </article>
                        </li>
                      )
                    })}
                  </ol>
                )}
              </section>
            )
          })()}

        {/* ================================================================== */}
        {/* LEADERSHIP FACULTY */}
        {/* ================================================================== */}
        {activeTab === 'faculty' && (
          <section className="animate-fade-in">
            <SectionHeader
              size="md"
              eyebrowStyle="text"
              eyebrow={say('Our team')}
              title={t.about.facultyTitle1}
              accent={t.about.facultyTitle2}
              description={t.about.facultySubtitle}
            />
            <SafeGrid className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4" isolateItems>
              {localizedTeam.map((member) => (
                <button
                  key={member.id}
                  type="button"
                  onClick={() => openMember(member)}
                  aria-haspopup="dialog"
                  className="group block w-full cursor-pointer text-left"
                >
                  <span className="block aspect-[3/4] overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
                    <SafeImage
                      src={member.image}
                      alt=""
                      className="h-full w-full object-cover transition-transform duration-500 ease-out-expo group-hover:scale-[1.03] motion-reduce:transition-none"
                    />
                  </span>
                  <span className="mt-4 block text-base font-black uppercase leading-tight tracking-tight text-zinc-900 transition-colors group-hover:text-brand-red sm:text-lg dark:text-white">
                    {member.name}
                  </span>
                  <span className="mt-1 block text-xs font-bold uppercase tracking-wider text-brand-red">{member.role}</span>
                </button>
              ))}
            </SafeGrid>
          </section>
        )}
      </div>

      <div className="container mx-auto mb-16 max-w-6xl px-4 sm:mb-24 sm:px-6 lg:px-8">
        <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-zinc-900 sm:aspect-[16/9]">
          <PhotoOrPlate src="/photos/three-black-belts.jpg" alt={sitePhoto('/photos/three-black-belts.jpg')?.alt[language] ?? ''} sizes="(min-width: 1152px) 1088px, (min-width: 640px) 100vw, 133vw" className="h-full w-full object-cover object-[50%_20%]" />
        </div>
      </div>

      {/* ==================================================================== */}
      {/* COLLABORATIONS */}
      {/* ==================================================================== */}
      <section className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="border-t border-zinc-200 pt-16 sm:pt-24 dark:border-zinc-800">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeader
              align="left"
              size="md"
              eyebrowStyle="text"
              eyebrow={say('Partners')}
              title={say('Who we')}
              accent={say('work with')}
              description={say('The Taekwondo organisations we follow, and the people who work with us.')}
              className="max-w-2xl"
            />
            <Link
              href="/collaborations"
              className={buttonStyles({ variant: 'outline', className: 'shrink-0 self-start md:self-auto' })}
            >
              {say('See all partners')} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <SafeGrid className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4" isolateItems>
            {collaborationsData.slice(0, 4).map((partner) => (
              <Link
                key={partner.id}
                href="/collaborations"
                className="group flex h-full flex-col rounded-2xl border border-zinc-200 bg-white p-5 transition-[transform,border-color] duration-300 ease-out-expo hover:-translate-y-0.5 hover:border-zinc-300 motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:border-zinc-800 dark:bg-zinc-900/40 dark:hover:border-zinc-700"
              >
                <PartnerLogo partner={partner} size={48} />
                <h3 className="mt-4 text-sm font-black leading-snug lg:min-h-[2.75em] uppercase tracking-tight text-zinc-900 dark:text-white">
                  {language === 'en' ? partner.name : partner.translations[language].name}
                </h3>
                <p className="mt-0.5 text-xs text-zinc-500">{language === 'en' ? partner.kind : partner.translations[language].kind}</p>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {language === 'en' ? partner.summary : partner.translations[language].summary}
                </p>
                <div className="mt-auto flex items-center justify-between pt-4 text-xs text-zinc-500">
                  <span>{place(partner.place)}</span>
                  <span className="inline-flex items-center gap-1 font-bold uppercase tracking-wider text-brand-red">
                    {say('View')}
                    <ArrowRight
                      className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </SafeGrid>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* CLOSING CALL TO ACTION */}
      {/* ==================================================================== */}
      <section className="container mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
        <CtaBanner
          eyebrow={say('Free trial')}
          title={say('Come and try a class')}
          description={say('Train at our Kouk Khleang headquarters or our Olympic Stadium branch with SEA Games medallists Keo Moni and Chon Sovan.')}
          href="/contact"
          label={say('Book Free Trial')}
          secondary={{ href: '/locations', label: say('View Dojang Branches') }}
        />
      </section>

      {/* ==================================================================== */}
      {/* LEADERSHIP PROFILE (sheet on phones, centred dialog from tablet up) */}
      {/* ==================================================================== */}
      {selectedMember && (
        <div
          className="fixed inset-0 z-[60] flex animate-fade-in items-end justify-center p-0 sm:items-center sm:p-6"
          onClick={closeMember}
          ref={memberDialogRef}
          role="dialog"
          aria-modal="true"
          tabIndex={-1}
          aria-labelledby="member-modal-title"
        >
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

          <div
            className="relative z-10 flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-2xl border border-zinc-200 bg-white shadow-2xl sm:max-h-[90dvh] sm:rounded-2xl md:flex-row dark:border-zinc-800 dark:bg-zinc-950"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeRef}
              type="button"
              onClick={closeMember}
              className="absolute right-4 top-4 z-30 flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl bg-black/50 text-white backdrop-blur-md transition-colors hover:bg-black/70"
              aria-label={say('Close dialog')}
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="relative h-56 w-full shrink-0 bg-zinc-100 sm:h-80 md:h-auto md:w-5/12 dark:bg-zinc-900">
              <SafeImage src={selectedMember.image} alt={selectedMember.name} className="h-full w-full object-cover" />
            </div>

            <div className="touch-scroll w-full space-y-6 overflow-y-auto p-6 sm:p-8 md:w-7/12 md:p-10">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-brand-red">{selectedMember.role}</p>
                <h3
                  id="member-modal-title"
                  className="mt-2 text-2xl font-black uppercase tracking-tight text-zinc-900 sm:text-3xl dark:text-white"
                >
                  {selectedMember.name}
                </h3>
                <p className="mt-1 text-sm font-semibold text-zinc-500">{selectedMember.division}</p>
              </div>

              <div className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">{selectedMember.bio}</div>

              <div>
                <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">{say('Credentials & Dan Ranks')}</h4>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {selectedMember.credentials.map((cred) => (
                    <li
                      key={cred}
                      className="rounded-lg bg-zinc-100 px-2.5 py-1 text-xs font-semibold text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200"
                    >
                      {cred}
                    </li>
                  ))}
                </ul>
              </div>

              <ul className="flex flex-wrap gap-2">
                {selectedMember.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-lg border border-zinc-200 px-2.5 py-1 text-xs font-medium text-zinc-600 dark:border-zinc-800 dark:text-zinc-400"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              <div className="flex flex-col items-center justify-between gap-4 border-t border-zinc-200 pt-5 sm:flex-row dark:border-zinc-800">
                <div className="flex gap-2">
                  {(
                    [
                      ['instagram', Instagram, 'Instagram'],
                      ['linkedin', Linkedin, 'LinkedIn'],
                      ['facebook', Facebook, 'Facebook'],
                    ] as const
                  ).map(([key, Icon, name]) => {
                    const href = selectedMember.socials?.[key]
                    if (!href) return null
                    return (
                      <a
                        key={key}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={name}
                        className="flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200 text-zinc-600 transition-colors hover:border-zinc-400 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:text-white"
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )
                  })}
                </div>

                <Link
                  href={`/contact?subject=Direct%20Inquiry%20with%20${encodeURIComponent(selectedMember.name)}`}
                  className={buttonStyles({ variant: 'primary', className: 'w-full sm:w-auto' })}
                >
                  {say('Contact Dojang')} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------------------------------------
   Building blocks used by the sections above.
   ------------------------------------------------------------------------------------------------ */

/** The Infinity symbol sized for the page-hero eyebrow. */
function InfinitySymbol({ className }: { className?: string }) {
  return <InfinityLogo variant="symbol" className={className} />
}

type LogoPart = 'left' | 'knot' | 'right'

/** Draws parts of the Infinity mark from the logo's own paths (fills with the text colour). */
function LogoParts({ parts, viewBox = INFINITY_SYMBOL.viewBox }: { parts: LogoPart[]; viewBox?: string }) {
  return (
    <svg viewBox={viewBox} className="h-full w-auto fill-current" aria-hidden="true" focusable="false">
      {parts.map((part) => (
        <path key={part} d={INFINITY_SYMBOL[part]} />
      ))}
    </svg>
  )
}

function EquationTerm({
  label,
  note,
  highlight = false,
  children,
}: {
  label: string
  note: string
  highlight?: boolean
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        'flex flex-col items-center rounded-xl border bg-white px-4 py-7 text-center dark:bg-zinc-950',
        highlight ? 'border-brand-red/40' : 'border-zinc-200 dark:border-zinc-800'
      )}
    >
      <div className={cn('h-12', highlight ? 'text-brand-red' : 'text-zinc-800 dark:text-zinc-200')}>{children}</div>
      <p className={cn('mt-5 text-xs font-bold uppercase tracking-wider', highlight ? 'text-brand-red' : 'text-zinc-900 dark:text-white')}>
        {label}
      </p>
      <p className="mt-1 text-xs text-zinc-500">{note}</p>
    </div>
  )
}

function Operator({ symbol, label }: { symbol: string; label: string }) {
  return (
    <span className="text-center text-2xl font-light text-zinc-400">
      <span aria-hidden="true">{symbol}</span>
      <span className="sr-only">{label}</span>
    </span>
  )
}

/** One card style for the values and directions: icon, title, Korean term, copy. */
function InfoCard({
  icon: Icon,
  number,
  title,
  korean,
  tagline,
  children,
}: {
  icon: React.ElementType
  number?: string
  title: string
  korean?: string
  tagline?: string
  children: React.ReactNode
}) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900/40">
      <div className="flex items-center justify-between gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        {number && (
          <span aria-hidden="true" className="text-sm font-bold tabular-nums text-zinc-500">
            {number}
          </span>
        )}
      </div>
      <h3 className="mt-6 text-xl font-black uppercase tracking-tight text-zinc-900 sm:text-2xl dark:text-white">{title}</h3>
      {korean && <p className="mt-1 text-xs font-bold tracking-wide text-brand-red">{korean}</p>}
      {tagline && <p className="mt-4 text-sm font-semibold leading-snug text-zinc-800 dark:text-zinc-200">{tagline}</p>}
      <p className={cn('text-sm leading-relaxed text-zinc-600 dark:text-zinc-400', tagline ? 'mt-2' : 'mt-4')}>{children}</p>
    </article>
  )
}
