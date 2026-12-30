'use client'

import * as React from 'react'
import { useSearchParams } from 'next/navigation'
import { ArrowRight, ChevronDown, Loader2 } from 'lucide-react'
import Link from '@/components/ui/SiteLink'
import { buttonStyles } from '@/components/ui/Button'
import { ChatButtons, FormProblem } from '@/components/ui/FormProblem'
import { FormSent } from '@/components/ui/FormSent'
import { TELEGRAM_HANDLE } from '@/config/navigation'
import { useLanguage } from '@/context/LanguageContext'
import { branchPagePath } from '@/data/branchPages'
import { FREE_CLASS_COPY } from '@/data/freeClassCopy'
import { HEARD_FROM, HEARD_WORDS } from '@/data/heardFrom'
import { BRANCH_WORDS, KIDS_CLASS_TIMES, dojangBranches } from '@/data/locations'
import { readableTime } from '@/lib/classTime'
import { CLOSED_WORDS, closedNext, dayInWords, todayInPhnomPenh, type ClosedDay } from '@/lib/closedDays'
import { useEarlyForm } from '@/lib/earlyTyping'
import {
  NO_NOTE,
  STUDENT_AGES,
  branchForStaff,
  choiceFromLink,
  classDays,
  classSlots,
  nameDays,
  shortBranchName,
  validChoice,
  type StudentAgeId,
} from '@/lib/freeClass'
import { fill } from '@/lib/membership'
import { useLocalized, useWords } from '@/lib/useWords'
import {
  MAX_REACH_LENGTH,
  checkRateLimit,
  detectMaliciousPayload,
  isReachable,
  sanitizeInput,
  sanitizeReach,
  validateHoneypot,
} from '@/lib/security'
import { useCarriedForm } from '@/lib/useCarriedForm'
import { rememberedVisitSource } from '@/lib/visitSource'
import { cn } from '@/lib/utils'

const EMPTY_FORM = {
  age: '',
  /** A dojang's id, or empty: "not sure yet". */
  branch: '',
  day: '',
  time: '',
  name: '',
  reach: '',
  note: '',
  heard: '',
  /** The link whose choices were last filled in, so that the same link does not choose again. */
  readyLink: '',
  hp_security_token: '',
}

const legendClass = 'mb-3 block text-[15px] font-bold leading-snug text-zinc-900 dark:text-white'
const fieldClass =
  'w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-base text-zinc-900 transition-colors placeholder:text-zinc-500 focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/50 disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-700 dark:bg-black dark:text-white dark:placeholder:text-zinc-400'

/** One answer to tap. The real radio button lies over the whole card, so the keyboard and screen readers get a normal one. */
function Choice({ children, className, ...input }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={cn('relative block touch-press', className)}>
      <input type="radio" className="peer absolute inset-0 z-10 h-full w-full cursor-pointer appearance-none rounded-xl focus:outline-none" {...input} />
      <span className="flex h-full min-h-[52px] flex-col justify-center rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-[15px] font-semibold leading-snug text-zinc-800 transition-colors peer-checked:border-brand-red peer-checked:bg-brand-red/[0.06] peer-checked:text-zinc-900 peer-checked:shadow-[inset_0_0_0_1px_#D0272F] peer-hover:border-zinc-500 peer-checked:peer-hover:border-brand-red peer-focus-visible:ring-2 peer-focus-visible:ring-brand-red peer-focus-visible:ring-offset-2 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200 dark:peer-checked:border-brand-red dark:peer-checked:bg-brand-red/10 dark:peer-checked:text-white dark:peer-focus-visible:ring-offset-black">
        {children}
      </span>
    </label>
  )
}

function Select({ children, ...select }: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <span className="relative block">
      <select className={cn(fieldClass, 'min-h-[52px] appearance-none text-ellipsis pr-11')} {...select}>
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" aria-hidden="true" />
    </span>
  )
}

/** Reads ?branch=, ?day=, ?time= and ?age= in its own Suspense boundary, so the form itself is in the page as sent. */
function LinkChoices({ onParams }: { onParams: (params: URLSearchParams) => void }) {
  const searchParams = useSearchParams()
  React.useEffect(() => {
    if (searchParams) onParams(new URLSearchParams(searchParams.toString()))
  }, [searchParams, onParams])
  return null
}

type Problem = 'wait' | 'code' | 'required' | 'reach' | 'failed'

/** The booking form: who, where, when, and how to reach you. It sends a request to the academy, which a person answers. */
export function FreeClassForm({ closed }: { closed: ClosedDay[] }) {
  const { t, language, localizeList } = useLanguage()
  const copy = useWords(FREE_CLASS_COPY)
  const heard = useWords(HEARD_WORDS)
  const branches = useLocalized(dojangBranches, BRANCH_WORDS)

  const [form, setForm] = useCarriedForm('free-class', EMPTY_FORM)
  const { formRef, ready } = useEarlyForm(setForm)
  const [sent, setSent] = React.useState(false)
  const [sending, setSending] = React.useState(false)
  // Which problem, not its words: the words follow the language when it changes.
  const [problem, setProblem] = React.useState<{ kind: Problem; server?: string } | null>(null)
  const problemText = problem
    ? (language === 'en' && problem.server) ||
      (problem.kind === 'required' ? copy.required : fill(t.contact.errors[problem.kind], { telegram: TELEGRAM_HANDLE }))
    : ''

  const applyLink = React.useCallback(
    (params: URLSearchParams) => {
      const link = params.toString()
      const asked = choiceFromLink(params)
      setForm((now) => {
        if (now.readyLink === link) return now
        // Something chosen before the page was ready stays; the link only fills in the rest.
        const untouched = !now.branch && !now.day
        return {
          ...now,
          age: now.age || asked.age,
          ...(untouched ? { branch: asked.branch, day: asked.day, time: asked.time } : {}),
          readyLink: link,
        }
      })
    },
    [setForm]
  )

  // A day or time that the chosen dojang does not have counts as "not chosen", on the screen and in what is sent.
  const choice = validChoice(form)
  const slots = choice.day ? classSlots(choice.branch, choice.day, choice.age) : []
  // "Friday" while the coming Friday is a holiday: say so, and which Friday has a class again. Only after somebody picked
  // a day, so the page as sent never depends on today's date.
  const holiday = choice.day ? closedNext(closed, choice.day, choice.branch, todayInPhnomPenh()) : undefined
  const holidayNote = holiday
    ? fill(CLOSED_WORDS[language].form, {
        date: dayInWords(holiday.day.date, language, t.schedule.days),
        reason: holiday.day.reason[language] ?? holiday.day.reason.en,
        next: dayInWords(holiday.next, language, t.schedule.days),
      })
    : ''
  const slotLabel = (slot: string) => (KIDS_CLASS_TIMES.includes(slot) ? `${readableTime(slot)} (${t.schedule.kidsClass})` : readableTime(slot))

  const set = (field: keyof typeof EMPTY_FORM) => (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { value } = event.target
    setForm((now) => ({ ...now, [field]: value }))
  }

  const branchName = branches.find((branch) => branch.id === choice.branch)
  const chatText = fill(copy.chatMessage, {
    age: choice.age ? copy.ages[choice.age as StudentAgeId] : '...',
    branch: branchName ? shortBranchName(branchName) : copy.notSure,
    when: choice.day
      ? `${t.schedule.days[choice.day as keyof typeof t.schedule.days]}, ${readableTime(choice.time) || copy.anyTime}`
      : copy.anyDay,
  })

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (sending) return
    setProblem(null)

    // A field people cannot see: only a program fills it in.
    if (!validateHoneypot(form.hp_security_token)) return setSent(true)
    if (detectMaliciousPayload(form.name) || detectMaliciousPayload(form.reach) || detectMaliciousPayload(form.note, { prose: true })) {
      return setProblem({ kind: 'code' })
    }

    const name = sanitizeInput(form.name, 100)
    const reach = sanitizeReach(form.reach)
    if (!choice.age || !name || !reach) return setProblem({ kind: 'required' })
    if (!isReachable(reach)) return setProblem({ kind: 'reach' })
    // Last, so that a mistake put right quickly is not told to wait.
    if (!checkRateLimit('free_class_submit', 3).allowed) return setProblem({ kind: 'wait' })

    setSending(true)
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          reach,
          email: '',
          branch: branchForStaff(choice.branch),
          subject: 'Free trial class',
          message: sanitizeInput(form.note, 1000) || NO_NOTE,
          student: choice.age,
          branchId: choice.branch,
          day: choice.day,
          time: choice.time,
          heard: form.heard,
          language,
          // Which advertisement or website this visit started from (lib/visitSource.ts); the privacy page says so.
          cameFrom: rememberedVisitSource(),
          hp_security_token: form.hp_security_token,
        }),
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) return setProblem({ kind: 'failed', server: data.error })
      setSent(true)
    } catch {
      setProblem({ kind: 'failed' })
    } finally {
      setSending(false)
    }
  }

  if (sent) {
    const visit = branches.filter((branch) => !choice.branch || branch.id === choice.branch)
    return (
      <div>
        <FormSent heading="h3" title={copy.sentTitle}>
          {copy.sentText}
        </FormSent>
        <h3 className="mt-8 text-lg font-bold text-zinc-900 dark:text-white">{copy.nextTitle}</h3>
        <ol className="mt-4 space-y-4">
          {copy.next.map((step, index) => (
            <li key={step} className="flex gap-3 text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-300">
              <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-zinc-300 text-xs font-bold text-zinc-900 dark:border-zinc-700 dark:text-white">
                {index + 1}
              </span>
              <span className="pt-0.5">{step}</span>
            </li>
          ))}
        </ol>
        <ul className="mt-6 space-y-1 border-t border-zinc-200 pt-4 dark:border-zinc-800">
          {visit.map((branch) => (
            <li key={branch.id}>
              <Link href={branchPagePath(branch.id)} className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-zinc-900 hover:text-brand-red dark:text-white">
                {copy.seeDojang} {shortBranchName(branch)} <ArrowRight className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  return (
    <>
      <React.Suspense fallback={null}>
        <LinkChoices onParams={applyLink} />
      </React.Suspense>

      <form ref={formRef} onSubmit={handleSubmit} className="space-y-7">
        <input
          type="text"
          name="hp_security_token"
          value={form.hp_security_token}
          onChange={set('hp_security_token')}
          className="hidden text-base"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />

        <fieldset>
          <legend className={legendClass}>{copy.who}</legend>
          <div className="grid grid-cols-2 gap-2.5">
            {STUDENT_AGES.map(({ id }) => (
              <Choice key={id} name="free-class-age" data-field="age" value={id} checked={form.age === id} onChange={set('age')} required>
                {copy.ages[id]}
              </Choice>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className={legendClass}>{copy.where}</legend>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {branches.map((branch) => (
              <Choice key={branch.id} name="free-class-branch" data-field="branch" value={branch.id} checked={form.branch === branch.id} onChange={set('branch')}>
                {shortBranchName(branch)}
                <span className="mt-0.5 block text-[13px] font-normal text-zinc-600 dark:text-zinc-400">
                  {nameDays(classDays(branch.id), t.schedule.days, t.schedule)}
                </span>
              </Choice>
            ))}
            <Choice name="free-class-branch" data-field="branch" value="" checked={form.branch === ''} onChange={set('branch')}>
              {copy.notSure}
              <span className="mt-0.5 block text-[13px] font-normal text-zinc-600 dark:text-zinc-400">{copy.notSureNote}</span>
            </Choice>
          </div>
        </fieldset>

        <div className="grid grid-cols-1 gap-x-4 gap-y-7 sm:grid-cols-2">
          <div>
            <label htmlFor="free-class-day" className={legendClass}>
              {copy.day}
            </label>
            <Select id="free-class-day" data-field="day" value={choice.day} onChange={set('day')}>
              <option value="">{copy.anyDay}</option>
              {classDays(choice.branch).map((day) => (
                <option key={day} value={day}>
                  {t.schedule.days[day]}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <label htmlFor="free-class-time" className={legendClass}>
              {copy.time}
            </label>
            <Select id="free-class-time" data-field="time" value={choice.time} onChange={set('time')} disabled={!choice.day}>
              <option value="">{choice.day ? copy.anyTime : copy.dayFirst}</option>
              {slots.map((slot) => (
                <option key={slot} value={slot}>
                  {slotLabel(slot)}
                </option>
              ))}
            </Select>
          </div>
          {/* Always there, so that a screen reader announces the words when they come. */}
          <p role="status" className={cn('text-sm font-semibold leading-relaxed text-zinc-900 sm:col-span-2 dark:text-white', !holidayNote && 'hidden')}>
            {holidayNote}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-4 gap-y-7 sm:grid-cols-2">
          <div>
            <label htmlFor="free-class-name" className={legendClass}>
              {copy.name}
            </label>
            <input id="free-class-name" type="text" required maxLength={100} autoComplete="name" data-field="name" value={form.name} onChange={set('name')} className={fieldClass} />
          </div>
          <div>
            <label htmlFor="free-class-reach" className={legendClass}>
              {t.contact.reach}
            </label>
            {/* Plain text, not type="tel": a Telegram name has letters, and "tel" opens a number pad. */}
            <input
              id="free-class-reach"
              type="text"
              required
              maxLength={MAX_REACH_LENGTH}
              autoComplete="tel"
              autoCapitalize="none"
              spellCheck={false}
              placeholder={t.contact.reachPlaceholder}
              aria-invalid={problem?.kind === 'reach' || undefined}
              data-field="reach"
              value={form.reach}
              onChange={set('reach')}
              className={fieldClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor="free-class-note" className={legendClass}>
            {copy.note}
          </label>
          <textarea id="free-class-note" rows={2} maxLength={1000} placeholder={copy.notePlaceholder} data-field="note" value={form.note} onChange={set('note')} className={cn(fieldClass, 'resize-y')} />
        </div>

        <div>
          <label htmlFor="free-class-heard" className={legendClass}>
            {heard.question}
          </label>
          <Select id="free-class-heard" data-field="heard" value={form.heard} onChange={set('heard')}>
            <option value="">{heard.none}</option>
            {HEARD_FROM.map((answer) => (
              <option key={answer.value} value={answer.value}>
                {heard.answers[answer.value] ?? answer.label}
              </option>
            ))}
          </Select>
        </div>

        <div>
          {/* Beside the button, where the visitor is looking after pressing it. */}
          <FormProblem text={problemText} />
          <button type="submit" disabled={sending || !ready} aria-busy={sending} className={buttonStyles({ size: 'lg', className: 'min-h-[56px] w-full text-[13px] disabled:opacity-100 aria-busy:opacity-70' })}>
            {sending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> {t.contact.sending}
              </>
            ) : (
              <>
                {copy.send} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
          <p className="mt-3 text-center text-[13px] leading-relaxed text-zinc-600 [text-wrap:balance] dark:text-zinc-400">{copy.request}</p>
        </div>

        <div className="border-t border-zinc-200 pt-6 dark:border-zinc-800">
          <p className="mb-3 text-sm font-semibold text-zinc-800 dark:text-zinc-200">{copy.chat}</p>
          <ChatButtons text={chatText} />
        </div>
      </form>
    </>
  )
}
