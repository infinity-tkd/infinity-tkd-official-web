'use client'

import * as React from 'react'
import Link from '@/components/ui/SiteLink'
import {
  Activity,
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  Heart,
  Loader2,
  MapPin,
  MessagesSquare,
  Rocket,
  Send,
  Users,
} from 'lucide-react'
import {
  sanitizeInput,
  sanitizeEmail,
  sanitizePhone,
  isValidEmail,
  validateHoneypot,
  checkRateLimit,
  detectMaliciousPayload,
} from '@/lib/security'
import { Card3D } from '@/components/ui/Card3D'
import { FormSent } from '@/components/ui/FormSent'
import { useLanguage } from '@/context/LanguageContext'
import { useCarriedForm } from '@/lib/useCarriedForm'
import { useEarlyForm } from '@/lib/earlyTyping'
import { INCUBATOR_KM } from '@/data/khmer/forms'
import { useKhmer, type Phrase } from '@/lib/useKhmer'

interface IncubatorTrack {
  id: string
  title: string
  koreanTitle: string
  icon: React.ElementType
  description: string
  /** Examples to start from, not things we promise. */
  ideas: string[]
  translations: Record<'km' | 'zh' | 'ko', { title: string; description: string; ideas: string[] }>
}

const tracks: IncubatorTrack[] = [
  {
    id: 'community',
    title: 'Community Taekwondo',
    koreanTitle: '지역사회 태권도',
    icon: Heart,
    description: 'Bring Taekwondo to people who have not tried it yet: a school, a neighbourhood or a group of friends.',
    ideas: ['A first Taekwondo class at your school', 'A self-defence morning for teenagers', 'A Taekwondo day in your neighbourhood'],
    translations: {
      km: {
        title: 'តេក្វាន់ដូសម្រាប់សហគមន៍',
        description: 'នាំតេក្វាន់ដូទៅកាន់អ្នកដែលមិនទាន់បានសាកល្បង៖ សាលារៀន សង្កាត់ ឬក្រុមមិត្តភក្តិ។',
        ideas: ['ថ្នាក់តេក្វាន់ដូដំបូងនៅសាលារបស់អ្នក', 'ព្រឹកការពារខ្លួនសម្រាប់យុវវ័យ', 'ទិវាតេក្វាន់ដូនៅសង្កាត់របស់អ្នក'],
      },
      zh: {
        title: '社区跆拳道',
        description: '把跆拳道带给还没有接触过的人：学校、社区或一群朋友。',
        ideas: ['在您的学校办第一堂跆拳道课', '为青少年办一个护身术上午', '在您的社区办一天跆拳道活动'],
      },
      ko: {
        title: '지역사회 태권도',
        description: '학교, 동네, 친구들처럼 아직 태권도를 해 보지 못한 사람들에게 태권도를 전합니다.',
        ideas: ['학교에서 여는 첫 태권도 수업', '청소년을 위한 호신술 오전 수업', '동네에서 여는 태권도의 날'],
      },
    },
  },
  {
    id: 'science',
    title: 'Taekwondo Science',
    koreanTitle: '태권도 과학',
    icon: Activity,
    description: 'Ask a question about how we kick, stretch or recover, test it in training and share what you find.',
    ideas: ['Film a kick on your phone and compare hip, knee and ankle', 'Test one stretch for a month and measure your kick height', 'Make a warm-up guide for younger students'],
    translations: {
      km: {
        title: 'វិទ្យាសាស្ត្រតេក្វាន់ដូ',
        description: 'សួរសំណួរអំពីរបៀបដែលយើងទាត់ បត់បែនខ្លួន ឬស្តារកម្លាំង សាកល្បងវាក្នុងការហ្វឹកហាត់ ហើយចែករំលែកអ្វីដែលអ្នករកឃើញ។',
        ideas: ['ថតការទាត់ដោយទូរស័ព្ទ ហើយប្រៀបធៀបត្រគាក ជង្គង់ និងកជើង', 'សាកល្បងការបត់បែនមួយរយៈពេលមួយខែ ហើយវាស់កម្ពស់ទាត់', 'ធ្វើការណែនាំកម្តៅសាច់ដុំសម្រាប់សិស្សតូចៗ'],
      },
      zh: {
        title: '跆拳道科学',
        description: '针对踢腿、拉伸或恢复提出一个问题，在训练中验证，并分享您的发现。',
        ideas: ['用手机拍下踢腿，比较髋、膝、踝的动作', '坚持一个拉伸动作一个月，测量踢腿高度', '为低龄学员制作一份热身指南'],
      },
      ko: {
        title: '태권도 과학',
        description: '발차기, 스트레칭, 회복에 대한 질문을 정하고 훈련에서 확인한 뒤 알게 된 것을 나눕니다.',
        ideas: ['휴대폰으로 발차기를 찍어 골반, 무릎, 발목 비교하기', '한 가지 스트레칭을 한 달 동안 하고 발차기 높이 재 보기', '어린 수련생을 위한 준비운동 안내서 만들기'],
      },
    },
  },
  {
    id: 'events',
    title: 'Dojang Events',
    koreanTitle: '도장 행사',
    icon: CalendarDays,
    description: 'Plan and run an event at the dojang, from the first idea to the last bow.',
    ideas: ['A poomsae day for your branch', 'A demonstration for parents', 'A freestyle kick session with music'],
    translations: {
      km: {
        title: 'ព្រឹត្តិការណ៍នៅដូជាំង',
        description: 'រៀបចំ និងដឹកនាំព្រឹត្តិការណ៍មួយនៅដូជាំង ចាប់ពីគំនិតដំបូងរហូតដល់ការគោរពចុងក្រោយ។',
        ideas: ['ទិវា Poomsae សម្រាប់សាខារបស់អ្នក', 'ការសម្តែងសម្រាប់ឪពុកម្តាយ', 'វគ្គទាត់ Freestyle ជាមួយភ្លេង'],
      },
      zh: {
        title: '道馆活动',
        description: '在道馆策划并举办一次活动，从第一个想法到最后一次敬礼。',
        ideas: ['为您的校区办一天品势活动', '为家长办一场表演', '配合音乐的自由踢腿练习'],
      },
      ko: {
        title: '도장 행사',
        description: '첫 아이디어부터 마지막 인사까지, 도장 행사를 직접 기획하고 진행합니다.',
        ideas: ['지점 품새의 날', '학부모를 위한 시범', '음악에 맞춘 자유 발차기 시간'],
      },
    },
  },
]

/** Every sentence below has Khmer in data/khmer/forms.ts. */
type Text = Phrase<typeof INCUBATOR_KM>

const incubatorResources: { icon: React.ElementType; title: Text; desc: Text }[] = [
  {
    icon: MessagesSquare,
    title: 'Planning with a coach',
    desc: 'Talk your idea through with a coach, so it is safe and small enough to finish.',
  },
  {
    icon: MapPin,
    title: 'A place to try it',
    desc: 'Ask us for time on the mats to practise, test or rehearse.',
  },
  {
    icon: Users,
    title: 'People to show it to',
    desc: 'When it is ready, show the result to the other students at the dojang.',
  },
]

const incubationSteps: { step: string; title: Text; desc: Text }[] = [
  { step: '01', title: 'Send your idea', desc: 'A few sentences are enough. Use the form at the end of this page.' },
  { step: '02', title: 'We reply', desc: 'We read every idea and get in touch by phone or email.' },
  { step: '03', title: 'Agree a plan', desc: 'You and a coach decide what to do, when, and what help you need.' },
  { step: '04', title: 'Do it and show it', desc: 'Run your project, then share it with the dojang.' },
]

export default function IncubatorPage() {
  const { t, language } = useLanguage()
  const say = useKhmer(INCUBATOR_KM)
  const [submitted, setSubmitted] = React.useState(false)
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  // The words are chosen when they are shown, so they follow the language when it changes. The server answers in English.
  const [problem, setProblem] = React.useState<{ ours: Parameters<typeof say>[0]; server?: string } | null>(null)
  const errorMsg = problem ? (language !== 'km' && problem.server) || say(problem.ours) : ''
  const [formData, setFormData] = useCarriedForm('project', {
    studentName: '',
    beltRank: 'Blue Belt',
    phone: '',
    email: '',
    track: tracks[0].title,
    title: '',
    summary: '',
    hp_security_token: '',
  })
  const { formRef, ready } = useEarlyForm(setFormData)

  const handleTrackSelect = (trackTitle: string) => {
    setFormData((prev) => ({ ...prev, track: trackTitle }))
    const el = document.getElementById('pitch-form-section')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (isSubmitting) return
    setProblem(null)

    if (!validateHoneypot(formData.hp_security_token)) {
      setSubmitted(true)
      return
    }

    const rateCheck = checkRateLimit('incubator_pitch_submit', 3)
    if (!rateCheck.allowed) {
      setProblem({ ours: 'Please wait a moment before sending another idea.' })
      return
    }

    if (
      detectMaliciousPayload(formData.studentName) ||
      detectMaliciousPayload(formData.email) ||
      detectMaliciousPayload(formData.title, { prose: true }) ||
      detectMaliciousPayload(formData.summary, { prose: true })
    ) {
      setProblem({ ours: 'Please remove any HTML or code from your text and try again.' })
      return
    }

    const cleanStudentName = sanitizeInput(formData.studentName, 100)
    const cleanBelt = sanitizeInput(formData.beltRank, 100)
    const cleanPhone = sanitizePhone(formData.phone)
    const cleanEmail = sanitizeEmail(formData.email)
    const cleanTrack = sanitizeInput(formData.track, 100)
    const cleanTitle = sanitizeInput(formData.title, 150)
    const cleanSummary = sanitizeInput(formData.summary, 2000)

    if (!cleanStudentName || !cleanEmail || !cleanPhone || !cleanSummary) {
      setProblem({ ours: 'Please complete all required fields.' })
      return
    }

    if (!isValidEmail(cleanEmail)) {
      setProblem({ ours: 'Please enter a valid email address.' })
      return
    }

    setIsSubmitting(true)
    try {
      const res = await fetch('/api/incubator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentName: cleanStudentName,
          beltRank: cleanBelt,
          phone: cleanPhone,
          email: cleanEmail,
          track: cleanTrack,
          title: cleanTitle,
          summary: cleanSummary,
          hp_security_token: formData.hp_security_token,
        }),
      })

      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error(data.error || 'We could not send your idea.')
      }

      setSubmitted(true)
    } catch (err) {
      setProblem({
        ours: 'We could not send your idea. Please try again.',
        server: err instanceof Error ? err.message : undefined,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="bg-white dark:bg-black text-zinc-900 dark:text-white min-h-screen pt-20 sm:pt-24 pb-20 font-sans selection:bg-brand-red selection:text-white transition-colors duration-500 overflow-x-hidden">
      {/* Hero Header */}
      <section className="relative pt-4 pb-10 sm:pb-14 px-4 sm:px-6 text-center overflow-hidden">

        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border border-brand-red/30 bg-brand-red/10 text-brand-red text-xs font-bold uppercase tracking-widest mb-4">
            <Rocket className="w-3.5 h-3.5" /> {t.incubator.badge}
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tight mb-4 sm:mb-6 leading-none text-zinc-900 dark:text-white break-words">
            {t.incubator.heroTitle1} <span className="text-brand-red">{t.incubator.heroTitle2}</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto font-light leading-relaxed px-2">
            {t.incubator.heroSubtitle}
          </p>
        </div>
      </section>

      {/* How it works */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 mb-16 sm:mb-20 max-w-7xl">
        <div className="p-6 sm:p-10 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 shadow-sm">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-zinc-900 dark:text-white">
              {say('How it works')}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {incubationSteps.map((s) => (
              <div
                key={s.step}
                className="p-5 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <span className="text-3xl sm:text-4xl font-black text-zinc-400 block mb-2">
                    {s.step}
                  </span>
                  <h3 className="text-base font-black uppercase text-zinc-900 dark:text-white tracking-tight mb-1.5">
                    {say(s.title)}
                  </h3>
                  <p className="text-[13px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {say(s.desc)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How we help */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 mb-16 sm:mb-20 max-w-7xl">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-zinc-900 dark:text-white">
            {t.incubator.whatWeProvide}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {incubatorResources.map((res) => {
            const Icon = res.icon
            return (
              <Card3D key={res.title} max={4} depth={3} className="h-full">
                <div
                  className="p-6 sm:p-8 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="p-3 bg-brand-red/10 text-brand-red rounded-xl w-fit mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-black uppercase tracking-tight text-zinc-900 dark:text-white mb-2">
                      {say(res.title)}
                    </h3>
                    <p className="text-[13px] sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {say(res.desc)}
                    </p>
                  </div>
                </div>
              </Card3D>
            )
          })}
        </div>
      </section>

      {/* Kinds of project */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 mb-16 sm:mb-24 max-w-7xl">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-zinc-900 dark:text-white">
            {t.incubator.focusAreas}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {tracks.map((track) => {
            const Icon = track.icon
            const text = language === 'en' ? track : track.translations[language]

            return (
              <Card3D key={track.id} max={5} depth={4} className="h-full">
                <div
                  className="p-6 sm:p-8 rounded-2xl bg-zinc-50/70 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 hover:border-brand-red/40 transition-all duration-300 shadow-sm flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="mb-4 w-fit rounded-xl bg-zinc-100 p-2.5 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>

                    <h3 className="text-xl sm:text-2xl font-black uppercase text-zinc-900 dark:text-white tracking-tight mb-1">
                      {text.title}
                    </h3>
                    <span lang="ko" className="text-xs font-bold text-brand-red uppercase tracking-wider block mb-3">
                      {track.koreanTitle}
                    </span>

                    <p className="text-[13px] sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
                      {text.description}
                    </p>

                    <div className="space-y-2 mb-6">
                      <span className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 block">
                        {say('Ideas to start from')}
                      </span>
                      {text.ideas.map((idea) => (
                        <div key={idea} className="flex items-start gap-2 text-[13px] leading-snug text-zinc-700 dark:text-zinc-300">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-red" aria-hidden="true" />
                          <span>{idea}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-zinc-200/60 pt-2 dark:border-zinc-800/60">
                    <button
                      type="button"
                      onClick={() => handleTrackSelect(track.title)}
                      className="inline-flex min-h-[44px] cursor-pointer items-center gap-1 text-xs font-bold text-zinc-900 transition-colors hover:text-brand-red touch-press dark:text-white"
                    >
                      {say('Choose this')} &rarr;
                    </button>
                  </div>
                </div>
              </Card3D>
            )
          })}
        </div>
      </section>

      {/* The form */}
      <section id="pitch-form-section" className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <div className="p-6 sm:p-10 md:p-12 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl">
          <div className="mb-8 text-center sm:text-left">
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-zinc-900 dark:text-white">
              {t.incubator.pitchTitle1} <span className="text-brand-red">{t.incubator.pitchTitle2}</span>
            </h2>
            <p className="text-[13px] sm:text-sm text-zinc-500 mt-1">
              {t.incubator.pitchSubtitle}
            </p>
          </div>

          {submitted ? (
            <FormSent heading="h4" title={say('We have your idea')}>
              {say('Thank you. We will read it and get in touch by phone or email.')}
            </FormSent>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
              {/* Anti-Spam Honeypot Trap */}
              <input
                type="text"
                name="hp_security_token"
                value={formData.hp_security_token}
                onChange={(e) => setFormData({ ...formData, hp_security_token: e.target.value })}
                className="hidden text-base lg:text-sm"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              {errorMsg && (
                <div
                  role="alert"
                  className="p-3.5 bg-brand-red/10 border border-brand-red/30 rounded-xl text-xs text-brand-red font-bold flex items-center gap-2"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="incubator-name" className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 ml-1">
                    {t.incubator.studentName} *
                  </label>
                  <input
                    id="incubator-name"
                    type="text"
                    required
                    autoComplete="name"
                    aria-required="true"
                    aria-invalid={!!errorMsg}
                    placeholder={say('Your Full Name')}
                    data-field="studentName"
                    value={formData.studentName}
                    onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                    className="w-full bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3.5 text-base lg:text-sm focus:outline-none focus:border-brand-red text-zinc-900 dark:text-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="incubator-belt" className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 ml-1">
                    {t.incubator.beltRank} *
                  </label>
                  <input
                    id="incubator-belt"
                    type="text"
                    required
                    aria-required="true"
                    aria-invalid={!!errorMsg}
                    placeholder={say('e.g. Green Belt, 1st Dan')}
                    data-field="beltRank"
                    value={formData.beltRank}
                    onChange={(e) => setFormData({ ...formData, beltRank: e.target.value })}
                    className="w-full bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3.5 text-base lg:text-sm focus:outline-none focus:border-brand-red text-zinc-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="incubator-phone" className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 ml-1">
                    {say('WhatsApp / Phone')} *
                  </label>
                  <input
                    id="incubator-phone"
                    type="tel"
                    required
                    inputMode="tel"
                    autoComplete="tel"
                    aria-required="true"
                    aria-invalid={!!errorMsg}
                    placeholder="+855 12 345 678"
                    data-field="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3.5 text-base lg:text-sm focus:outline-none focus:border-brand-red text-zinc-900 dark:text-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="incubator-email" className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 ml-1">
                    {say('Email Address')} *
                  </label>
                  <input
                    id="incubator-email"
                    type="email"
                    required
                    inputMode="email"
                    autoComplete="email"
                    aria-required="true"
                    aria-invalid={!!errorMsg}
                    placeholder="student@example.com"
                    data-field="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3.5 text-base lg:text-sm focus:outline-none focus:border-brand-red text-zinc-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="incubator-track" className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 ml-1">
                  {t.incubator.projectTrack} *
                </label>
                <select
                  id="incubator-track"
                  data-field="track"
                  value={formData.track}
                  onChange={(e) => setFormData({ ...formData, track: e.target.value })}
                  className="w-full bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3.5 text-base lg:text-sm focus:outline-none focus:border-brand-red text-zinc-700 dark:text-zinc-300"
                >
                  {tracks.map((track) => (
                    <option key={track.id} value={track.title}>
                      {language === 'en' ? track.title : track.translations[language].title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="incubator-summary" className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 ml-1">
                  {t.incubator.conceptSummary} *
                </label>
                <textarea
                  id="incubator-summary"
                  rows={4}
                  required
                  aria-required="true"
                  aria-invalid={!!errorMsg}
                  placeholder={say('What do you want to do, who is it for, and what help do you need?')}
                  data-field="summary"
                  value={formData.summary}
                  onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                  className="w-full bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3.5 text-base lg:text-sm focus:outline-none focus:border-brand-red resize-none text-zinc-900 dark:text-white"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting || !ready}
                aria-busy={isSubmitting}
                className="w-full py-4 rounded-xl bg-brand-red aria-busy:opacity-60 aria-busy:cursor-not-allowed text-white font-bold text-xs uppercase tracking-widest hover:bg-zinc-900 transition-all flex items-center justify-center gap-2 touch-press cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> {say('Sending...')}
                  </>
                ) : (
                  <>
                    {t.incubator.submitPitch} <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  )
}
