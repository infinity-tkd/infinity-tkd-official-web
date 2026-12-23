'use client'

import * as React from 'react'
import Link from '@/components/ui/SiteLink'
import {
  Award,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Send,
  HeartHandshake,
  GraduationCap,
  Users,
  Loader2,
  AlertCircle,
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
import { pressable } from '@/lib/a11y'
import { MESSAGING_LINKS, TELEGRAM_HANDLE } from '@/config/navigation'
import { JOIN_TEAM_KM } from '@/data/khmer/forms'
import { useKhmer, type Phrase } from '@/lib/useKhmer'

/** Every sentence below has Khmer in data/khmer/forms.ts. */
type Text = Phrase<typeof JOIN_TEAM_KM>

interface JobOpening {
  id: string
  title: Text
  type: Text
  branch: Text
  minDan: Text
  description: Text
  responsibilities: Text[]
  /** Not on the page: for the interview. */
  requirements: string[]
}

const jobOpenings: JobOpening[] = [
  {
    id: 'tkd-instructor',
    title: 'Taekwondo Instructor',
    type: 'Full-time or part-time',
    branch: 'Kouk Khleang & Olympic branches',
    minDan: 'Kukkiwon 2nd Dan or higher',
    description: 'Teach classes for children, teenagers and adults: basics, recognized and freestyle poomsae, hosinsul and good manners in the dojang.',
    responsibilities: ['Teach the class and keep it safe', 'Help students get ready for their belt test', 'Tell parents how their child is doing'],
    requirements: ['A Kukkiwon Dan certificate (2nd Dan or higher)', 'Two years or more teaching children or teenagers', 'English for class. Khmer or Korean is a plus'],
  },
  {
    id: 'tricking-coach',
    title: 'Freestyle & Tricking Coach',
    type: 'Part-time, evenings and weekends',
    branch: 'Kouk Khleang branch',
    minDan: 'Black belt, or proven tricking experience',
    description: 'Teach jumping, spinning and acrobatic kicks one step at a time, and help students build a freestyle routine.',
    responsibilities: ['Teach every kick from its simplest version up', 'Spot students while they learn to land', 'Help students put a routine to music'],
    requirements: ['You can show 540 kicks and basic tricks yourself', 'You know how to spot and how to prevent injuries', 'You enjoy teaching young people'],
  },
]

const coachPerks: { icon: React.ElementType; title: Text; desc: Text }[] = [
  {
    icon: Users,
    title: 'Teach at two branches',
    desc: 'Kouk Khleang in Sen Sok, and the National Olympic Stadium.',
  },
  {
    icon: GraduationCap,
    title: 'Keep learning',
    desc: 'Train with our founders, SEA Games medallists Keo Moni and Chon Sovan.',
  },
  {
    icon: Award,
    title: 'Prepare athletes',
    desc: 'Help students get ready for competitions in Cambodia and abroad.',
  },
  {
    icon: HeartHandshake,
    title: 'Agree it together',
    desc: 'We talk about hours and pay at the interview, before you decide.',
  },
]

export default function JoinTeamPage() {
  const { t, language } = useLanguage()
  const say = useKhmer(JOIN_TEAM_KM)
  const [selectedJob, setSelectedJob] = useCarriedForm<JobOpening>('job', jobOpenings[0])
  const [submitted, setSubmitted] = React.useState(false)
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  // The words are chosen when they are shown, so they follow the language when it changes. The server answers in English.
  const [problem, setProblem] = React.useState<{ ours: Parameters<typeof say>[0]; server?: string } | null>(null)
  const errorMsg = problem ? (language !== 'km' && problem.server) || say(problem.ours) : ''
  const [formData, setFormData] = useCarriedForm('job-application', {
    name: '',
    phone: '',
    email: '',
    danRank: 'Kukkiwon 2nd Dan',
    experience: '',
    whyJoin: '',
    hp_security_token: '',
  })
  const { formRef, ready } = useEarlyForm(setFormData)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (isSubmitting) return
    setProblem(null)

    // 1. Anti-Spam Honeypot Check
    if (!validateHoneypot(formData.hp_security_token)) {
      setSubmitted(true)
      return
    }

    // 2. Client-Side Rate Limit / Cooldown Check
    const rateCheck = checkRateLimit('career_form_submit', 3)
    if (!rateCheck.allowed) {
      setProblem({ ours: 'Please wait a moment before submitting another application.' })
      return
    }

    if (
      detectMaliciousPayload(formData.name) ||
      detectMaliciousPayload(formData.email) ||
      detectMaliciousPayload(formData.whyJoin, { prose: true })
    ) {
      setProblem({ ours: 'Please remove any HTML or code from your statement and try again.' })
      return
    }

    // 3. Strict Input Sanitization
    const cleanName = sanitizeInput(formData.name, 100)
    const cleanPhone = sanitizePhone(formData.phone)
    const cleanEmail = sanitizeEmail(formData.email)
    const cleanDan = sanitizeInput(formData.danRank, 100)
    const cleanWhyJoin = sanitizeInput(formData.whyJoin, 2000)

    if (!cleanName || !cleanEmail || !cleanPhone || !cleanWhyJoin) {
      setProblem({ ours: 'Please complete all required fields.' })
      return
    }

    if (!isValidEmail(cleanEmail)) {
      setProblem({ ours: 'Please enter a valid email address.' })
      return
    }

    setIsSubmitting(true)
    try {
      const res = await fetch('/api/join-team', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          phone: cleanPhone,
          email: cleanEmail,
          danRank: cleanDan,
          experience: formData.experience,
          whyJoin: cleanWhyJoin,
          jobTitle: selectedJob.title,
          hp_security_token: formData.hp_security_token,
        }),
      })

      const data = await res.json()
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit application.')
      }

      setSubmitted(true)
    } catch (err: any) {
      setProblem({
        ours: 'We could not send your application. Please try again, or write to us on Telegram.',
        server:
          err.message ||
          `An error occurred while submitting your application. You can also contact us via Telegram ${TELEGRAM_HANDLE}.`,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="bg-white dark:bg-black text-zinc-900 dark:text-white min-h-screen pt-20 sm:pt-24 pb-20 font-sans selection:bg-brand-red selection:text-white transition-colors duration-500">
      {/* Hero Header */}
      <section className="relative pt-4 pb-10 sm:pb-14 px-4 sm:px-6 text-center overflow-hidden">

        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border border-brand-red/30 bg-brand-red/10 text-brand-red text-xs font-bold uppercase tracking-widest mb-4">
            <Users className="w-3.5 h-3.5" /> {t.joinTeam.badge}
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tight mb-4 sm:mb-6 leading-none text-zinc-900 dark:text-white break-words">
            {t.joinTeam.heroTitle1} <span className="text-brand-red">{t.joinTeam.heroTitle2}</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto font-light leading-relaxed px-2">
            {t.joinTeam.heroSubtitle}
          </p>
        </div>
      </section>

      {/* Perks Grid (14px radius) */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 mb-16 sm:mb-20 max-w-7xl">
        {/* The perk cards read as one list; this heading keeps the outline h1 -> h2 -> h3 for screen readers. */}
        <h2 className="sr-only">{say('Why coach at Infinity Taekwondo')}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {coachPerks.map((perk) => {
            const Icon = perk.icon
            return (
              <Card3D key={perk.title} max={4} depth={3} className="h-full">
                <div
                  className="p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 shadow-sm h-full flex flex-col justify-between"
                >
                  <div>
                    <div className="p-3 bg-brand-red/10 text-brand-red rounded-xl w-fit mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-black uppercase tracking-tight text-zinc-900 dark:text-white mb-1.5">
                      {say(perk.title)}
                    </h3>
                    <p className="text-[13px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {say(perk.desc)}
                    </p>
                  </div>
                </div>
              </Card3D>
            )
          })}
        </div>
      </section>

      {/* Open Positions & Application Form (14px radius) */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Job Openings List */}
          <div className="lg:col-span-6 space-y-4">
            <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-red block">
                {t.joinTeam.openPositions}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-zinc-900 dark:text-white mt-1">
                {say('Who we are looking for')}
              </h2>
            </div>

            {jobOpenings.map((job) => {
              const isSelected = selectedJob.id === job.id
              return (
                <Card3D key={job.id} max={4} depth={3} className="w-full">
                  <div
                    {...pressable(() => setSelectedJob(job))}
                    className={`p-6 sm:p-7 rounded-2xl border transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? 'border-brand-red bg-zinc-50 dark:bg-zinc-900/90 shadow-xl ring-2 ring-brand-red/20'
                        : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950/40 hover:border-zinc-400 dark:hover:border-zinc-700'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase tracking-widest bg-brand-red text-white">
                        {say(job.type)}
                      </span>
                      <span className="text-xs text-zinc-400 font-semibold">{say(job.branch)}</span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-black uppercase text-zinc-900 dark:text-white tracking-tight mb-2">
                      {say(job.title)}
                    </h3>
                    <p className="text-[13px] text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
                      {say(job.description)}
                    </p>

                    <div className="space-y-2 mb-4">
                      <span className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 block">
                        {t.joinTeam.keyResponsibilities}:
                      </span>
                      {job.responsibilities.map((resp, i) => (
                        <div key={i} className="flex items-start gap-2 text-[13px] leading-snug text-zinc-700 dark:text-zinc-300">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-red" aria-hidden="true" />
                          <span>{say(resp)}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-zinc-200/60 dark:border-zinc-800/60 flex items-center justify-between text-xs">
                      <span className="text-zinc-500 font-medium">{say('Rank:')} {say(job.minDan)}</span>
                      <span className="font-bold text-brand-red uppercase text-[11px]">
                        {isSelected ? say('Selected') : say('Choose')}
                      </span>
                    </div>
                  </div>
                </Card3D>
              )
            })}
          </div>

          {/* Right: Application Form */}
          <div className="lg:col-span-6">
            <div className="p-6 sm:p-8 md:p-10 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xl">
              <div className="mb-6">
                <span className="text-[11px] font-bold uppercase tracking-widest text-brand-red block mb-1">
                  {t.joinTeam.applyFor}
                </span>
                <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-zinc-900 dark:text-white">
                  {say(selectedJob.title)}
                </h3>
                <p className="text-[13px] text-zinc-500 mt-1">
                  {say(selectedJob.branch)} • {say(selectedJob.minDan)}
                </p>
              </div>

              {submitted ? (
                <FormSent heading="h4" title={say('We have your application')}>
                  {say('Thank you. We will read it and get in touch about an interview and a trial class.')}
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

                  <div className="space-y-1.5">
                    <label htmlFor="join-name" className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 ml-1">
                      {t.joinTeam.fullName} *
                    </label>
                    <input
                      id="join-name"
                      type="text"
                      required
                      autoComplete="name"
                      aria-required="true"
                      aria-invalid={!!errorMsg}
                      placeholder={say('Your full name')}
                      data-field="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3.5 text-base lg:text-sm focus:outline-none focus:border-brand-red focus:ring-2 focus:ring-brand-red/50 text-zinc-900 dark:text-white"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="join-phone" className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 ml-1">
                        {t.joinTeam.phoneWhatsapp} *
                      </label>
                      <input
                        id="join-phone"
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
                        className="w-full bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3.5 text-base lg:text-sm focus:outline-none focus:border-brand-red focus:ring-2 focus:ring-brand-red/50 text-zinc-900 dark:text-white"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="join-email" className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 ml-1">
                        {t.joinTeam.emailAddress} *
                      </label>
                      <input
                        id="join-email"
                        type="email"
                        required
                        inputMode="email"
                        autoComplete="email"
                        aria-required="true"
                        aria-invalid={!!errorMsg}
                        placeholder="coach@example.com"
                        data-field="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3.5 text-base lg:text-sm focus:outline-none focus:border-brand-red focus:ring-2 focus:ring-brand-red/50 text-zinc-900 dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="join-dan" className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 ml-1">
                      {t.joinTeam.danRank}
                    </label>
                    <input
                      id="join-dan"
                      type="text"
                      placeholder={say('e.g. Kukkiwon 3rd Dan / Acrobatics Coach')}
                      data-field="danRank"
                      value={formData.danRank}
                      onChange={(e) => setFormData({ ...formData, danRank: e.target.value })}
                      className="w-full bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3.5 text-base lg:text-sm focus:outline-none focus:border-brand-red focus:ring-2 focus:ring-brand-red/50 text-zinc-900 dark:text-white"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="join-why" className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 ml-1">
                      {t.joinTeam.teachingBackground} *
                    </label>
                    <textarea
                      id="join-why"
                      rows={4}
                      required
                      aria-required="true"
                      aria-invalid={!!errorMsg}
                      placeholder={say('Summarize your martial arts coaching history, tournament medals, and why you want to teach at Infinity...')}
                      data-field="whyJoin"
                      value={formData.whyJoin}
                      onChange={(e) => setFormData({ ...formData, whyJoin: e.target.value })}
                      className="w-full bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3.5 text-base lg:text-sm focus:outline-none focus:border-brand-red focus:ring-2 focus:ring-brand-red/50 resize-none text-zinc-900 dark:text-white"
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
                        <Loader2 className="w-4 h-4 animate-spin" /> {say('Submitting Application...')}
                      </>
                    ) : (
                      <>
                        {t.joinTeam.submitApplication} <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <div className="pt-2 text-center">
                    <a
                      href={MESSAGING_LINKS.telegram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-xs text-zinc-500 hover:text-brand-red font-medium transition-colors"
                    >
                      <span>{say('Prefer direct messaging? Reach out on Telegram')} {TELEGRAM_HANDLE}</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
