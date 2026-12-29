'use client'

import * as React from 'react'
import Link from '@/components/ui/SiteLink'
import { Sparkles, ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'
import { buttonStyles } from '@/components/ui/Button'
import { PATHFINDER_KM } from '@/data/khmer/home'
import { khmerDigits } from '@/components/seo/localized'
import { useKhmer, type Phrase } from '@/lib/useKhmer'
import { cn } from '@/lib/utils'
import { freeClassHref } from '@/lib/freeClass'

type Text = Phrase<typeof PATHFINDER_KM>

type AgeGroupId = 'kids' | 'teens' | 'adults'
type GoalId = 'poomsae' | 'tricking' | 'strength' | 'compete'
type ExperienceId = 'beginner' | 'intermediate' | 'advanced'

interface OptionItem<T extends string> {
  id: T
  labelEn: string
  labelKm: string
  labelZh: string
  labelKo: string
  sublabelEn?: Text
}

interface Recommendation {
  title: Text
  division: Text
  level: Text
  description: Text
  pathway: Text
}

const ageGroupOptions: OptionItem<AgeGroupId>[] = [
  {
    id: 'kids',
    labelEn: 'Kids (Ages 4-11)',
    labelKm: 'កុមារ (អាយុ ៤-១១ ឆ្នាំ)',
    labelZh: '少儿组 (4-11岁)',
    labelKo: '유소년부 (4~11세)',
    sublabelEn: 'Balance, respect and fun',
  },
  {
    id: 'teens',
    labelEn: 'Teens (Ages 12-17)',
    labelKm: 'យុវវ័យ (អាយុ ១២-១៧ ឆ្នាំ)',
    labelZh: '青少年组 (12-17岁)',
    labelKo: '청소년부 (12~17세)',
    sublabelEn: 'Speed, skill and the next belt',
  },
  {
    id: 'adults',
    labelEn: 'Adults (Ages 18+)',
    labelKm: 'មនុស្សពេញវ័យ (អាយុ ១៨+)',
    labelZh: '成人组 (18岁以上)',
    labelKo: '성인부 (18세 이상)',
    sublabelEn: 'Fitness, technique and self-defence',
  },
]

const goalOptions: OptionItem<GoalId>[] = [
  {
    id: 'poomsae',
    labelEn: 'Poomsae and belts',
    labelKm: 'Poomsae & ខ្សែក្រវាត់',
    labelZh: '品势与升带',
    labelKo: '품새와 승급',
    sublabelEn: 'Traditional Kukkiwon Taekwondo',
  },
  {
    id: 'tricking',
    labelEn: 'Freestyle and spinning kicks',
    labelKm: 'Freestyle & ការទាត់បង្វិល',
    labelZh: '自由品势与旋踢',
    labelKo: '자유품새와 회전 발차기',
    sublabelEn: '540 and 720 kicks, set to music',
  },
  {
    id: 'strength',
    labelEn: 'Strength and flexibility',
    labelKm: 'កម្លាំង & ភាពបត់បែន',
    labelZh: '力量与柔韧',
    labelKo: '근력과 유연성',
    sublabelEn: 'Kick higher and get fitter',
  },
  {
    id: 'compete',
    labelEn: 'Competitions',
    labelKm: 'ការប្រកួត',
    labelZh: '参加比赛',
    labelKo: '대회 출전',
    sublabelEn: 'National and international',
  },
]

const experienceOptions: OptionItem<ExperienceId>[] = [
  {
    id: 'beginner',
    labelEn: 'Complete Beginner (White Belt)',
    labelKm: 'អ្នកចាប់ផ្តើមដំបូង (ខ្សែក្រវាត់ស)',
    labelZh: '零基础初学者 (白带)',
    labelKo: '완전 초보자 (흰띠 입문)',
    sublabelEn: 'No martial arts experience needed',
  },
  {
    id: 'intermediate',
    labelEn: 'Intermediate (Color Belt)',
    labelKm: 'កម្រិតមធ្យម (ខ្សែក្រវាត់ពណ៌)',
    labelZh: '进阶学员 (色带)',
    labelKo: '중급 수련생 (유급자 색띠)',
    sublabelEn: 'Previous martial arts or sports background',
  },
  {
    id: 'advanced',
    labelEn: 'Advanced / Black Belt (Dan Holder)',
    labelKm: 'កម្រិតខ្ពស់ / ខ្សែក្រវាត់ខ្មៅ (Dan)',
    labelZh: '高级 / 黑带',
    labelKo: '고급 수련생 / 유단자 (블랙벨트)',
    sublabelEn: 'Competition poomsae, demonstration or Dan certification',
  },
]

export function ProgramPathfinder() {
  const { t, language } = useLanguage()
  const say = useKhmer(PATHFINDER_KM)
  const [step, setStep] = React.useState<number>(1)
  const [ageGroup, setAgeGroup] = React.useState<AgeGroupId | null>(null)
  const [goal, setGoal] = React.useState<GoalId | null>(null)
  const [experience, setExperience] = React.useState<ExperienceId | null>(null)

  const getLocalizedLabel = <T extends string>(item: OptionItem<T>) => {
    if (language === 'km') return item.labelKm
    if (language === 'zh') return item.labelZh
    if (language === 'ko') return item.labelKo
    return item.labelEn
  }

  // The names match the courses on the academy page (data/academy.ts); class times are only in the timetable.
  const getRecommendation = (): Recommendation => {
    if (ageGroup === 'kids') {
      return {
        title: 'Kids Taekwondo',
        division: 'Taekwondo',
        level: 'White belt and above (ages 4-11)',
        description: 'Basic stances, blocks and kicks taught through games, with the first Taegeuk poomsae and good manners in class.',
        pathway: 'Start with a free class',
      }
    }
    if (goal === 'tricking') {
      return {
        title: 'Freestyle Poomsae & Tricking',
        division: 'Taekwondo',
        level: 'Green belt and above',
        description: 'Jumping, spinning and acrobatic kicks, learned one step at a time and put together to music.',
        pathway: experience === 'beginner' ? 'Begin with the basics, then join from green belt' : 'Show us your kicks at a free class',
      }
    }
    if (goal === 'strength') {
      return {
        title: 'Strength & Flexibility for Taekwondo',
        division: 'Taekwondo Science',
        level: 'All levels',
        description: 'Body-weight training for stronger legs, hips and core, and the flexibility to kick higher without straining.',
        pathway: 'Start with a free class',
      }
    }
    if (goal === 'compete') {
      return {
        title: 'Competition Training',
        division: 'Elite performance',
        level: 'By selection',
        description: 'Recognized poomsae, freestyle poomsae and demonstration for students who want to compete in Cambodia and abroad.',
        pathway: experience === 'beginner' ? 'Begin with the basics and talk to your coach about competing' : 'Meet the coaches at a free class',
      }
    }
    return {
      title: 'Traditional Taekwondo & Poomsae',
      division: 'Taekwondo',
      level: 'All levels',
      description: 'Our core belt programme: basic movements, etiquette and the recognized poomsae, from Taegeuk 1 to the black belt forms.',
      pathway: 'Start with a free class',
    }
  }

  const handleReset = () => {
    setStep(1)
    setAgeGroup(null)
    setGoal(null)
    setExperience(null)
  }

  const rec = getRecommendation()
  const stepInWords = {
    en: `Step ${step} of 3`,
    km: `ជំហានទី ${khmerDigits(step)} ក្នុងចំណោម ៣`,
    zh: `第 ${step} 步，共 3 步`,
    ko: `3단계 중 ${step}단계`,
  }[language]
  const optionClass =
    'group flex min-h-[80px] cursor-pointer flex-col justify-center rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:border-zinc-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red touch-press dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-600'
  const optionLabelClass = 'text-sm font-bold text-zinc-900 transition-colors group-hover:text-brand-red dark:text-white'
  const stepTitleClass = 'text-center text-xs font-bold uppercase tracking-widest text-zinc-500 sm:text-sm'

  return (
    <div className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 p-5 sm:p-8 md:p-12 dark:border-zinc-800 dark:bg-zinc-900/40">
      {/* Header */}
      <div className="mx-auto mb-8 max-w-2xl text-center">
        <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-500">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> {t.pathfinder.badge}
        </p>
        <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-900 md:text-4xl dark:text-white">
          {t.pathfinder.title1} <span className="text-brand-red">{t.pathfinder.title2}</span>
        </h3>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{t.pathfinder.subtitle}</p>
      </div>

      {/* Step indicator */}
      <p className="sr-only" aria-live="polite">
        {step > 3 ? say('Your recommendation') : stepInWords}
      </p>
      <div className="mb-8 flex items-center justify-center gap-2" aria-hidden="true">
        {[1, 2, 3].map((s) => (
          <span
            key={s}
            className={cn(
              'h-1.5 rounded-full transition-all duration-500',
              step >= s ? 'w-12 bg-brand-red' : 'w-6 bg-zinc-200 dark:bg-zinc-800'
            )}
          />
        ))}
      </div>

      {/* Step 1: age */}
      {step === 1 && (
        <div className="mx-auto max-w-xl animate-fade-in space-y-4">
          <h4 className={stepTitleClass}>{t.pathfinder.step1Title}</h4>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {ageGroupOptions.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setAgeGroup(item.id)
                  setStep(2)
                }}
                className={cn(optionClass, 'items-center text-center')}
              >
                <span className={optionLabelClass}>{getLocalizedLabel(item)}</span>
                {item.sublabelEn && <span className="mt-1 block text-[13px] text-zinc-500">{say(item.sublabelEn)}</span>}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: goal */}
      {step === 2 && (
        <div className="mx-auto max-w-xl animate-fade-in space-y-4">
          <h4 className={stepTitleClass}>{t.pathfinder.step2Title}</h4>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {goalOptions.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setGoal(item.id)
                  setStep(3)
                }}
                className={cn(optionClass, 'flex-row items-center justify-between text-left')}
              >
                <span>
                  <span className={cn(optionLabelClass, 'block')}>{getLocalizedLabel(item)}</span>
                  {item.sublabelEn && <span className="mt-0.5 block text-[13px] text-zinc-500">{say(item.sublabelEn)}</span>}
                </span>
                <ArrowRight
                  className="ml-2 h-4 w-4 shrink-0 text-zinc-400 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 3: experience */}
      {step === 3 && (
        <div className="mx-auto max-w-xl animate-fade-in space-y-4">
          <h4 className={stepTitleClass}>{t.pathfinder.step3Title}</h4>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {experienceOptions.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setExperience(item.id)
                  setStep(4)
                }}
                className={cn(optionClass, 'items-center text-center')}
              >
                <span className={optionLabelClass}>{getLocalizedLabel(item)}</span>
                {item.sublabelEn && <span className="mt-1 block text-[13px] text-zinc-500">{say(item.sublabelEn)}</span>}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 4: recommendation */}
      {step === 4 && (
        <div className="mx-auto max-w-2xl animate-fade-in space-y-6 rounded-xl border border-zinc-200 bg-white p-6 md:p-8 dark:border-zinc-800 dark:bg-zinc-950">
          <div className="flex flex-col justify-between gap-3 border-b border-zinc-200 pb-4 sm:flex-row sm:items-center dark:border-zinc-800">
            <div>
              <span className="mb-2 inline-block rounded-lg bg-zinc-100 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-widest text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                {say(rec.division)}
              </span>
              <h4 className="text-xl font-black uppercase leading-tight tracking-tight text-zinc-900 sm:text-2xl md:text-3xl dark:text-white">
                {say(rec.title)}
              </h4>
              <span className="mt-1 block text-xs text-zinc-500">{say(rec.level)}</span>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="flex min-h-[44px] cursor-pointer items-center gap-1.5 self-start rounded-lg px-3 py-2 text-xs text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 touch-press sm:self-auto dark:hover:bg-zinc-800 dark:hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> {t.pathfinder.retake}
            </button>
          </div>

          <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">{say(rec.description)}</p>

          <div className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-xs dark:border-zinc-800 dark:bg-zinc-900">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-red" aria-hidden="true" />
            <div>
              <span className="block text-[11px] font-bold uppercase text-zinc-500">{t.pathfinder.recommendedRhythm}</span>
              <span className="font-semibold text-zinc-900 dark:text-white">{say(rec.pathway)}</span>
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            <Link
              // Ages 4 to 11 are two age groups on the booking form, so a child's is left for the parent to choose.
              href={freeClassHref({ age: ageGroup === 'teens' ? '12-17' : ageGroup === 'adults' ? '18-plus' : undefined })}
              className={buttonStyles({ variant: 'primary', size: 'lg', className: 'flex-1' })}
            >
              {t.pathfinder.claimTrial} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/academy" className={buttonStyles({ variant: 'outline', size: 'lg' })}>
              {t.pathfinder.viewSyllabus}
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
