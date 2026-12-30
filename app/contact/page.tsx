'use client'

import * as React from 'react'
import Link from '@/components/ui/SiteLink'
import { useSearchParams } from 'next/navigation'
import {
  MapPin,
  Mail,
  Phone,
  Send,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  ChevronDown,
  Building2,
  ArrowRight,
  Sparkles,
  Loader2,
  MessageCircle,
} from 'lucide-react'
import {
  sanitizeInput,
  sanitizeEmail,
  sanitizeReach,
  isReachable,
  MAX_REACH_LENGTH,
  isValidEmail,
  validateHoneypot,
  checkRateLimit,
  detectMaliciousPayload,
} from '@/lib/security'
import { Card3D } from '@/components/ui/Card3D'
import { buttonStyles } from '@/components/ui/Button'
import { FormProblem } from '@/components/ui/FormProblem'
import { FormSent } from '@/components/ui/FormSent'
import { useLanguage } from '@/context/LanguageContext'
import { useCarriedForm } from '@/lib/useCarriedForm'
import { useEarlyForm } from '@/lib/earlyTyping'
import { siteSettings } from '@/config/siteSettings'
import { FREE_TRIAL_HREF, MESSAGING_LINKS, TELEGRAM_HANDLE } from '@/config/navigation'
import { BRANCH_WORDS, dojangBranches } from '@/data/locations'
import { branchPagePath } from '@/data/branchPages'
import { HEARD_FROM, HEARD_WORDS } from '@/data/heardFrom'
import { fill } from '@/lib/membership'
import { useLocalized, useWords } from '@/lib/useWords'
import { rememberedVisitSource } from '@/lib/visitSource'

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  )
}

/**
 * Icons are matched by platform NAME, as in the footer, and cover the same networks as the footer's list, so an
 * account added to `siteSettings.socials` shows in both (tests/unit/socialLinks.test.ts).
 */
const SOCIAL_ICONS: Record<string, React.ElementType> = {
  Facebook,
  Instagram,
  LinkedIn: Linkedin,
  TikTok: TikTokIcon,
  YouTube: Youtube,
}

const socials = [
  { name: 'WhatsApp', icon: MessageCircle, link: MESSAGING_LINKS.whatsapp },
  { name: 'Telegram', icon: Send, link: MESSAGING_LINKS.telegram },
  ...siteSettings.socials
    .filter((social) => SOCIAL_ICONS[social.platform])
    .map((social) => ({ name: social.platform, icon: SOCIAL_ICONS[social.platform], link: social.url })),
]

/** The form's branch choices as the academy receives them, headquarters first (the order of data/locations.ts). */
const BRANCH_CHOICES = dojangBranches.map((branch) => ({
  id: branch.id,
  value: branch.isHeadquarters ? `${branch.name} (HQ)` : branch.name,
}))
const DEFAULT_BRANCH = BRANCH_CHOICES[0].value
const EITHER_BRANCH = 'Either branch'

/** The form's subjects: what the academy receives (always English), and which translated label the visitor sees. */
const SUBJECTS = [
  { key: 'general', value: 'General question' },
  { key: 'trial', value: 'Free trial class' },
  { key: 'register', value: 'New student registration' },
  { key: 'membership', value: 'Membership and prices' },
  { key: 'private', value: 'Private lessons' },
  { key: 'gear', value: 'Uniforms and gear' },
  { key: 'job', value: 'Coaching job' },
  { key: 'project', value: 'Student project' },
] as const
type SubjectKey = (typeof SUBJECTS)[number]['key']

const EMPTY_FORM = {
  name: '',
  reach: '',
  email: '',
  branch: DEFAULT_BRANCH,
  subject: 'general' as SubjectKey,
  message: '',
  /** How the visitor heard about the academy: a value from data/heardFrom.ts, or nothing. */
  heard: '',
  /** The ready-made message last put in the box; a message that still equals it was not written by the visitor. */
  readyMade: '',
  /** The link that last chose the subject and branch, so that the same link does not choose again. */
  readyLink: '',
  hp_security_token: '',
}

/** The subject a link asks for with `?subject=`. The words are the ones used across the site and in links already shared. */
function subjectFromLink(rawSubject: string): SubjectKey | null {
  const text = rawSubject.toLowerCase()
  const has = (...words: string[]) => words.some((word) => text.includes(word))
  if (has('trial', 'free')) return 'trial'
  if (has('shop', 'uniform', 'gear')) return 'gear'
  if (has('junior', 'warrior', 'kid', 'enrollment', 'registration')) return 'register'
  if (has('athlete', 'member')) return 'membership'
  if (has('private')) return 'private'
  if (has('faculty', 'coach', 'career')) return 'job'
  if (has('incubator', 'project')) return 'project'
  return null
}

/**
 * Reads the deep-link query (?subject=, ?branch=, ?plan=, ?coach=) in its own Suspense boundary.
 * useSearchParams() opts its subtree out of static rendering, so keeping it in this tiny leaf lets
 * the rest of the contact page (heading, addresses, form) ship as pre-rendered HTML.
 */
function ContactQueryPrefill({ onParams }: { onParams: (params: URLSearchParams) => void }) {
  const searchParams = useSearchParams()
  React.useEffect(() => {
    if (searchParams) onParams(new URLSearchParams(searchParams.toString()))
  }, [searchParams, onParams])
  return null
}

function ContactContent() {
  const { t, language, localizeList } = useLanguage()
  const c = t.contact
  const heard = useWords(HEARD_WORDS)
  const branches = useLocalized(dojangBranches, BRANCH_WORDS)

  const [formData, setFormData] = useCarriedForm('contact', EMPTY_FORM)
  const { formRef, ready } = useEarlyForm(setFormData)
  const [submitted, setSubmitted] = React.useState(false)
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  // Which problem, not its words: the words follow the language when it changes. The server explains itself in English;
  // other visitors get our own sentence in their language.
  const [problem, setProblem] = React.useState<{ kind: keyof typeof c.errors; server?: string } | null>(null)
  const errorMsg = problem
    ? (language === 'en' && problem.server) || fill(c.errors[problem.kind], { telegram: TELEGRAM_HANDLE })
    : ''

  const scrolledToForm = React.useRef(false)

  // Synchronize URL deep-link parameters into form state
  const applyDeepLink = React.useCallback((searchParams: URLSearchParams) => {
    const rawSubject = searchParams.get('subject') || ''
    const rawBranch = searchParams.get('branch') || ''
    const resolvedSubject = subjectFromLink(rawSubject)
    const prefill = resolvedSubject && resolvedSubject in c.prefill ? c.prefill[resolvedSubject as keyof typeof c.prefill] : ''

    // "olympic" is checked first: links made before the headquarters moved say "Olympic Branch (HQ)".
    const branchLower = (rawBranch || rawSubject).toLowerCase()
    const wantedId = branchLower.includes('olympic')
      ? 'olympic-branch'
      : ['kouk', 'khleang', 'bkk1', 'factory', 'hq'].some((word) => branchLower.includes(word))
        ? 'kouk-khleang-branch'
        : ''
    const resolvedBranch = BRANCH_CHOICES.find((choice) => choice.id === wantedId)?.value

    if (!resolvedSubject && !resolvedBranch) return
    const link = searchParams.toString()
    setFormData((prev) => {
      // This runs again when the language changes. The link has had its say then: a subject or branch the visitor chose
      // since stays. The same goes for one chosen before the page was ready.
      const chosen = (key: 'subject' | 'branch') => prev.readyLink === link || (!prev.readyLink && prev[key] !== EMPTY_FORM[key])
      return {
        ...prev,
        subject: resolvedSubject && !chosen('subject') ? resolvedSubject : prev.subject,
        branch: resolvedBranch && !chosen('branch') ? resolvedBranch : prev.branch,
        // The ready-made message follows the language, until the visitor changes it.
        message: prev.message && prev.message !== prev.readyMade ? prev.message : prefill,
        readyMade: prefill,
        readyLink: link,
      }
    })

    // Go to the form once. This runs again when the language changes, and the page must not move then.
    if (!scrolledToForm.current) {
      scrolledToForm.current = true
      document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [c, setFormData])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (isSubmitting) return
    setProblem(null)

    // 1. Anti-Spam Honeypot Check
    if (!validateHoneypot(formData.hp_security_token)) {
      setSubmitted(true)
      return
    }

    // 2. Proactive Malicious Payload Detection
    if (
      detectMaliciousPayload(formData.name) ||
      detectMaliciousPayload(formData.reach) ||
      detectMaliciousPayload(formData.email) ||
      detectMaliciousPayload(formData.message, { prose: true })
    ) {
      setProblem({ kind: 'code' })
      return
    }

    // 3. Strict Input Sanitization
    const cleanName = sanitizeInput(formData.name, 100)
    const cleanReach = sanitizeReach(formData.reach)
    const cleanEmail = sanitizeEmail(formData.email)
    const cleanBranch = sanitizeInput(formData.branch, 100)
    const cleanSubject = SUBJECTS.find((subject) => subject.key === formData.subject)?.value ?? SUBJECTS[0].value
    const cleanMessage = sanitizeInput(formData.message, 2000)

    if (!cleanName || !cleanReach || !cleanMessage) {
      setProblem({ kind: 'required' })
      return
    }

    if (!isReachable(cleanReach)) {
      setProblem({ kind: 'reach' })
      return
    }

    // The email is optional; when given, it must be a real address.
    if (formData.email.trim() && !isValidEmail(cleanEmail)) {
      setProblem({ kind: 'email' })
      return
    }

    // 4. Pause between two messages. Last, so that a mistake put right quickly is not told to wait.
    if (!checkRateLimit('contact_form_submit', 3).allowed) {
      setProblem({ kind: 'wait' })
      return
    }

    setIsSubmitting(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          reach: cleanReach,
          email: cleanEmail,
          branch: cleanBranch,
          subject: cleanSubject,
          message: cleanMessage,
          heard: formData.heard,
          language,
          // Which advertisement or website this visit started from (lib/visitSource.ts); the privacy page says so.
          cameFrom: rememberedVisitSource(),
          hp_security_token: formData.hp_security_token,
        }),
      })

      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setProblem({ kind: 'failed', server: data.error })
        return
      }

      setSubmitted(true)
    } catch {
      setProblem({ kind: 'failed' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="bg-zinc-50 dark:bg-black min-h-screen pt-20 sm:pt-24 pb-16 sm:pb-20 transition-colors duration-500 font-sans selection:bg-brand-red selection:text-white">
      <React.Suspense fallback={null}>
        <ContactQueryPrefill onParams={applyDeepLink} />
      </React.Suspense>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Page Header */}
        <div className="mb-10 sm:mb-16 text-center max-w-3xl mx-auto pt-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border border-brand-red/30 bg-brand-red/10 text-brand-red text-xs font-bold uppercase tracking-widest mb-4 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5" /> {t.contact.badge}
          </div>
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tight text-zinc-900 dark:text-white mb-4 sm:mb-6 leading-none break-words">
            {t.contact.heroTitle1} <span className="text-brand-red">{t.contact.heroTitle2}</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl leading-relaxed mx-auto font-light px-2">
            {t.contact.heroSubtitle}
          </p>
        </div>

        {/* The two quick ways: book a free class, or chat. */}
        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:mb-10">
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6 dark:border-zinc-800 dark:bg-zinc-900/40">
            <div>
              <h2 className="text-base font-bold text-zinc-900 dark:text-white">{c.trialTitle}</h2>
              <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{c.trialText}</p>
            </div>
            <Link href={FREE_TRIAL_HREF} className={buttonStyles({ variant: 'primary', className: 'w-full' })}>
              {t.hero.ctaTrial} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6 dark:border-zinc-800 dark:bg-zinc-900/40">
            <div>
              <h2 className="text-base font-bold text-zinc-900 dark:text-white">{c.quickTitle}</h2>
              <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{c.quickText}</p>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <a href={MESSAGING_LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className={buttonStyles({ variant: 'outline', className: 'w-full px-3' })}>
                <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
              </a>
              <a href={MESSAGING_LINKS.telegram} target="_blank" rel="noopener noreferrer" className={buttonStyles({ variant: 'outline', className: 'w-full px-3' })}>
                <Send className="h-4 w-4" aria-hidden="true" /> Telegram
              </a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-12">
          {/* The form comes first, so nobody on a phone has to scroll past the addresses to write. */}
          <div className="md:col-span-7" id="contact-form">
            <div className="bg-white dark:bg-zinc-900 rounded-2xl p-6 sm:p-8 md:p-10 border border-zinc-200 dark:border-zinc-800 shadow-xl shadow-zinc-200/50 dark:shadow-black/50 h-full">
              <div className="mb-6 sm:mb-8">
                <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-zinc-900 dark:text-white">
                  {t.contact.sendMessageTitle}
                </h2>
                <p className="text-[13px] sm:text-sm text-zinc-500 mt-1">
                  {t.contact.sendMessageSubtitle}
                </p>
              </div>

              {submitted ? (
                <FormSent heading="h3" title={c.sentTitle}>
                  {c.sentText}
                </FormSent>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                  {/* Anti-Spam Honeypot Field */}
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

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-name" className="block text-sm font-bold leading-snug text-zinc-900 dark:text-white">
                        {t.contact.fullName} *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        autoComplete="name"
                        aria-required="true"
                        aria-invalid={!!errorMsg}
                        placeholder={c.namePlaceholder}
                        data-field="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3.5 text-base lg:text-sm focus:outline-none focus:border-brand-red focus:ring-2 focus:ring-brand-red/50 transition-all placeholder:text-zinc-400 dark:placeholder:text-zinc-600 text-zinc-900 dark:text-white"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="contact-reach" className="block text-sm font-bold leading-snug text-zinc-900 dark:text-white">
                        {c.reach} *
                      </label>
                      {/* Plain text, not type="tel": a Telegram name has letters, and "tel" opens a number pad. */}
                      <input
                        id="contact-reach"
                        type="text"
                        required
                        maxLength={MAX_REACH_LENGTH}
                        autoComplete="tel"
                        autoCapitalize="none"
                        spellCheck={false}
                        aria-required="true"
                        aria-invalid={!!errorMsg}
                        placeholder={c.reachPlaceholder}
                        data-field="reach"
                        value={formData.reach}
                        onChange={(e) => setFormData({ ...formData, reach: e.target.value })}
                        className="w-full bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3.5 text-base lg:text-sm focus:outline-none focus:border-brand-red focus:ring-2 focus:ring-brand-red/50 transition-all placeholder:text-zinc-400 dark:placeholder:text-zinc-600 text-zinc-900 dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="block text-sm font-bold leading-snug text-zinc-900 dark:text-white">
                      {t.contact.emailAddress}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      placeholder="name@example.com"
                      data-field="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3.5 text-base lg:text-sm focus:outline-none focus:border-brand-red focus:ring-2 focus:ring-brand-red/50 transition-all placeholder:text-zinc-400 dark:placeholder:text-zinc-600 text-zinc-900 dark:text-white"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-branch" className="block text-sm font-bold leading-snug text-zinc-900 dark:text-white">
                        {t.contact.preferredBranch}
                      </label>
                      <div className="relative">
                        <select
                          id="contact-branch"
                          data-field="branch"
                          value={formData.branch}
                          onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                          className="w-full bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl pl-4 pr-11 py-3.5 text-base lg:text-sm focus:outline-none focus:border-brand-red focus:ring-2 focus:ring-brand-red/50 transition-all text-zinc-700 dark:text-zinc-300 appearance-none text-ellipsis"
                        >
                          {BRANCH_CHOICES.map((choice) => (
                            <option key={choice.id} value={choice.value}>
                              {(branches.find((branch) => branch.id === choice.id)?.name ?? choice.value).split(' (')[0]}
                            </option>
                          ))}
                          <option value={EITHER_BRANCH}>{c.eitherBranch}</option>
                        </select>
                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 pointer-events-none" />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-subject" className="block text-sm font-bold leading-snug text-zinc-900 dark:text-white">
                        {t.contact.subject}
                      </label>
                      <div className="relative">
                        <select
                          id="contact-subject"
                          data-field="subject"
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value as SubjectKey })}
                          className="w-full bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl pl-4 pr-11 py-3.5 text-base lg:text-sm focus:outline-none focus:border-brand-red focus:ring-2 focus:ring-brand-red/50 transition-all text-zinc-700 dark:text-zinc-300 appearance-none text-ellipsis"
                        >
                          {SUBJECTS.map(({ key }) => (
                            <option key={key} value={key}>
                              {c.subjects[key]}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-message" className="block text-sm font-bold leading-snug text-zinc-900 dark:text-white">
                      {t.contact.message} *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      aria-required="true"
                      aria-invalid={!!errorMsg}
                      placeholder={c.messagePlaceholder}
                      data-field="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3.5 text-base lg:text-sm focus:outline-none focus:border-brand-red focus:ring-2 focus:ring-brand-red/50 transition-all placeholder:text-zinc-400 dark:placeholder:text-zinc-600 resize-none text-zinc-900 dark:text-white"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-heard" className="block text-sm font-bold leading-snug text-zinc-900 dark:text-white">
                      {heard.question}
                    </label>
                    <div className="relative">
                      <select
                        id="contact-heard"
                        data-field="heard"
                        value={formData.heard}
                        onChange={(e) => setFormData({ ...formData, heard: e.target.value })}
                        className="w-full bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl pl-4 pr-11 py-3.5 text-base lg:text-sm focus:outline-none focus:border-brand-red focus:ring-2 focus:ring-brand-red/50 transition-all text-zinc-700 dark:text-zinc-300 appearance-none text-ellipsis"
                      >
                        <option value="">{heard.none}</option>
                        {HEARD_FROM.map((answer) => (
                          <option key={answer.value} value={answer.value}>
                            {heard.answers[answer.value] ?? answer.label}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 pointer-events-none" />
                    </div>
                  </div>

                  <div className="pt-2">
                    <FormProblem
                      text={errorMsg}
                      chatText={problem?.kind === 'failed' ? [formData.message, formData.name].map((part) => part.trim()).filter(Boolean).join('\n') : undefined}
                    />
                    <button
                      type="submit"
                      disabled={isSubmitting || !ready}
                      aria-busy={isSubmitting}
                      className="w-full py-4 rounded-xl bg-brand-red aria-busy:opacity-60 aria-busy:cursor-not-allowed text-white font-bold text-xs uppercase tracking-widest hover:bg-zinc-900 transition-all duration-300 hover:shadow-brand-glow-lg flex items-center justify-center gap-2 touch-press cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" /> {c.sending}
                        </>
                      ) : (
                        <>
                          {t.contact.sendBtn} <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* The two branches and our social media */}
          <div className="md:col-span-5 space-y-5 sm:space-y-6">
            {/* One card per branch, headquarters first */}
            {branches.map((branch) => (
              <Card3D key={branch.id} max={4} depth={3} className="w-full">
                <div className="bg-white dark:bg-zinc-900/50 rounded-2xl p-6 sm:p-8 border border-zinc-200 dark:border-zinc-800 backdrop-blur-sm shadow-sm space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={
                        branch.isHeadquarters
                          ? 'text-xs font-semibold px-2.5 py-1 rounded-lg bg-brand-red text-white'
                          : 'text-xs font-semibold px-2.5 py-1 rounded-lg bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
                      }
                    >
                      {branch.isHeadquarters ? t.common.headquarters : t.common.branch02}
                    </span>
                    <Link
                      href={branchPagePath(branch.id)}
                      aria-label={`${t.common.viewDetails}: ${branch.name}`}
                      className="text-xs font-bold text-brand-red hover:underline flex min-h-[44px] shrink-0 items-center gap-1 touch-press"
                    >
                      {t.common.viewDetails} <ArrowRight className="w-3 h-3" aria-hidden="true" />
                    </Link>
                  </div>

                  <div>
                    <h2 className="text-base font-black text-zinc-900 dark:text-white uppercase">{branch.name}</h2>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">
                      {branch.address.street}, {branch.address.city}
                    </p>
                  </div>

                  <div className="text-xs text-zinc-500 space-y-1.5 pt-2 border-t border-zinc-100 dark:border-zinc-800/80">
                    <p className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-brand-red shrink-0" aria-hidden="true" />
                      <a
                        href={`tel:${branch.phone.replace(/\s+/g, '')}`}
                        className="inline-flex min-h-[32px] items-center hover:text-brand-red font-semibold coarse:min-h-[44px]"
                      >
                        {branch.phone}
                      </a>
                    </p>
                    <p className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-brand-red shrink-0" aria-hidden="true" />
                      <a href={`mailto:${branch.email}`} className="inline-flex min-h-[32px] items-center break-all hover:text-brand-red coarse:min-h-[44px]">
                        {branch.email}
                      </a>
                    </p>
                  </div>
                </div>
              </Card3D>
            ))}

            {/* Socials Card (14px radius) */}
            <Card3D max={3} depth={2} className="w-full">
              <div className="bg-white dark:bg-zinc-900/50 rounded-2xl p-6 sm:p-8 border border-zinc-200 dark:border-zinc-800 backdrop-blur-sm shadow-sm">
                <h2 className="text-xs font-bold uppercase tracking-widest text-brand-red mb-4">
                  {c.channelsTitle}
                </h2>
                <div className="grid grid-cols-3 gap-2 min-[24.375em]:grid-cols-6 sm:flex sm:flex-wrap sm:gap-3">
                  {socials.map((social) => {
                    const Icon = social.icon
                    return (
                      <a
                        key={social.name}
                        href={social.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-brand-red hover:text-white transition-all duration-300 group min-w-[44px] min-h-[44px] flex items-center justify-center touch-press"
                        aria-label={social.name}
                      >
                        <Icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                      </a>
                    )
                  })}
                </div>

                <div className="mt-5 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                  <a
                    href={MESSAGING_LINKS.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    // Telegram blue, deepened where it carries small text: 4.9:1 on the tint, 5.5:1 under white.
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-[#229ED9]/10 text-[#1A6FA0] dark:text-[#229ED9] hover:bg-[#1A6FA0] hover:text-white dark:hover:text-white transition-all text-xs font-bold uppercase tracking-wider touch-press"
                  >
                    <Send className="w-3.5 h-3.5" aria-hidden="true" />
                    {c.telegramCta}
                  </a>
                </div>
              </div>
            </Card3D>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ContactPage() {
  return <ContactContent />
}
