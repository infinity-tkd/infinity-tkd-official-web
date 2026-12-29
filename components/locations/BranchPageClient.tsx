'use client'

import * as React from 'react'
import Link from '@/components/ui/SiteLink'
import { ArrowRight, Building2, Calendar, Check, Mail, MessageCircle, Navigation, Phone, Send } from 'lucide-react'
import { dojangBranches } from '@/data/locations'
import { branchPagePath, type BranchPageId } from '@/data/branchPages'
import type { CoachProfile } from '@/data/coaches'
import { DOJANG_VISIT, WAY_IN, type VisitNote } from '@/data/dojangVisit'
import { libraryCategoriesMeta } from '@/data/library/categories'
import { MESSAGING_LINKS } from '@/config/navigation'
import { useLanguage } from '@/context/LanguageContext'
import { sitePhoto } from '@/data/sitePhotos'
import type { ClosedDay } from '@/lib/closedDays'
import { fill } from '@/lib/membership'
import { freeClassHref } from '@/lib/freeClass'
import { ClosedDaysNotice } from '@/components/locations/ClosedDaysNotice'
import { TeamCards } from '@/components/team/TeamCards'
import { ClassTime } from '@/components/ui/ClassTime'
import { OptimizedImage } from '@/components/ui/OptimizedImage'
import { PageHero } from '@/components/ui/PageHero'
import { PhotoCredit } from '@/components/ui/PhotoCredit'
import { CtaBanner } from '@/components/ui/CtaBanner'
import { buttonStyles } from '@/components/ui/Button'

/**
 * One dojang's own page: when classes run, what to know before a first visit, where it is and how to book. It states
 * only what the academy has confirmed (data/dojangVisit.ts). The way in (WAY_IN), the coaches and the link for Google
 * reviews (data/reviewLinks.json) show once there is something real to put there.
 */
const COPY = {
  en: {
    pages: {
      'kouk-khleang-branch': {
        title: 'Taekwondo in Sen Sok:',
        accent: 'Kouk Khleang Dojang',
        intro:
          "Infinity Taekwondo's headquarters is in Kouk Khleang, Sen Sok, Phnom Penh. Classes for kids, teens and adults run Tuesday to Sunday, in the morning, afternoon and evening. Your first class is free.",
      },
      'olympic-branch': {
        title: 'Taekwondo at',
        accent: 'Olympic Stadium',
        intro:
          'Infinity Taekwondo also teaches at the National Olympic Stadium complex in Phnom Penh. Classes run on Saturday and Sunday mornings. Your first class is free.',
      },
    },
    getThere: 'How to get here',
    openMaps: 'Open in Google Maps',
    learn: 'What you can learn',
    learnIntro: 'Read the lessons from our free library before your first class.',
    ctaTitle: 'Your first class is free',
    ctaText: 'Tell us who will train and which day suits you, and we will confirm your trial class.',
    otherDojang: 'Our other dojang',
    wayIn: 'The way in, step by step',
    team: 'Meet the coaches',
    reviewTitle: 'Do you train here?',
    reviewText: 'Your honest review helps other parents choose.',
    reviewLink: 'Write a review on Google',
  },
  km: {
    pages: {
      'kouk-khleang-branch': {
        title: 'តេក្វាន់ដូនៅសែនសុខ៖',
        accent: 'សាខាគោកឃ្លាង',
        intro:
          'ទីស្នាក់ការកណ្តាលរបស់ អុីនហ្វីនីធី តេក្វាន់ដូ ស្ថិតនៅគោកឃ្លាង ខណ្ឌសែនសុខ រាជធានីភ្នំពេញ។ មានថ្នាក់សម្រាប់កុមារ យុវជន និងមនុស្សពេញវ័យ ពីថ្ងៃអង្គារដល់ថ្ងៃអាទិត្យ ទាំងពេលព្រឹក រសៀល និងល្ងាច។ ថ្នាក់ដំបូងមិនគិតថ្លៃ។',
      },
      'olympic-branch': {
        title: 'តេក្វាន់ដូនៅ',
        accent: 'ពហុកីឡដ្ឋានជាតិអូឡាំពិក',
        intro:
          'អុីនហ្វីនីធី តេក្វាន់ដូ ក៏បង្រៀននៅបរិវេណពហុកីឡដ្ឋានជាតិអូឡាំពិក រាជធានីភ្នំពេញផងដែរ។ មានថ្នាក់នៅព្រឹកថ្ងៃសៅរ៍ និងអាទិត្យ។ ថ្នាក់ដំបូងមិនគិតថ្លៃ។',
      },
    },
    getThere: 'របៀបធ្វើដំណើរមកទីនេះ',
    openMaps: 'បើកក្នុង Google Maps',
    learn: 'អ្វីដែលអ្នកអាចរៀន',
    learnIntro: 'អានមេរៀនពីបណ្ណាល័យឥតគិតថ្លៃរបស់យើង មុនពេលចូលរៀនថ្នាក់ដំបូង។',
    ctaTitle: 'ថ្នាក់ដំបូងមិនគិតថ្លៃ',
    ctaText: 'ប្រាប់យើងថាអ្នកណានឹងហ្វឹកហាត់ និងថ្ងៃណាងាយស្រួល យើងនឹងបញ្ជាក់ថ្នាក់សាកល្បងជូន។',
    otherDojang: 'សាខាមួយទៀត',
    wayIn: 'ផ្លូវចូល ម្តងមួយជំហាន',
    team: 'ស្គាល់គ្រូបង្វឹក',
    reviewTitle: 'តើអ្នកហាត់នៅទីនេះមែនទេ?',
    reviewText: 'មតិពិតរបស់អ្នកជួយឪពុកម្តាយដទៃទៀតក្នុងការជ្រើសរើស។',
    reviewLink: 'សរសេរមតិនៅលើ Google',
  },
  zh: {
    pages: {
      'kouk-khleang-branch': {
        title: '森速区跆拳道：',
        accent: '克良总馆',
        intro:
          '无限跆拳道总馆位于金边森速区 Kouk Khleang。周二至周日开设儿童、青少年和成人班，设有上午、下午和晚间时段。首次试课免费。',
      },
      'olympic-branch': {
        title: '奥林匹克体育场',
        accent: '跆拳道课程',
        intro: '无限跆拳道同时在金边国家奥林匹克体育场综合区授课，周六和周日上午开课。首次试课免费。',
      },
    },
    getThere: '如何到达',
    openMaps: '在 Google 地图中打开',
    learn: '你能学到什么',
    learnIntro: '第一堂课之前，可以先在我们的免费资料库中阅读课程内容。',
    ctaTitle: '首次试课免费',
    ctaText: '告诉我们谁来训练、哪天方便，我们会确认您的试课时间。',
    otherDojang: '另一所道馆',
    wayIn: '入口路线，一步一步',
    team: '认识教练',
    reviewTitle: '您在这里训练吗？',
    reviewText: '您的真实评价能帮助其他家长做选择。',
    reviewLink: '在 Google 上写评价',
  },
  ko: {
    pages: {
      'kouk-khleang-branch': {
        title: '센속 태권도:',
        accent: '콕클레앙 본관',
        intro:
          '인피니티 태권도 본관은 프놈펜 센속 구 Kouk Khleang에 있습니다. 화요일부터 일요일까지 오전·오후·저녁에 유아, 청소년, 성인 수업이 열립니다. 첫 수업은 무료입니다.',
      },
      'olympic-branch': {
        title: '올림픽 스타디움',
        accent: '태권도 수업',
        intro:
          '인피니티 태권도는 프놈펜 국가 올림픽 스타디움 단지에서도 수업합니다. 토요일과 일요일 오전에 수업이 있습니다. 첫 수업은 무료입니다.',
      },
    },
    getThere: '오시는 길',
    openMaps: 'Google 지도에서 열기',
    learn: '배우는 내용',
    learnIntro: '첫 수업 전에 무료 자료실에서 교육 내용을 미리 읽어 보세요.',
    ctaTitle: '첫 수업 무료 체험',
    ctaText: '수련할 분과 편한 요일을 알려 주시면 체험 수업을 확정해 드립니다.',
    otherDojang: '다른 지점',
    wayIn: '들어오는 길, 한 걸음씩',
    team: '사범님 소개',
    reviewTitle: '이곳에서 수련하시나요?',
    reviewText: '솔직한 후기는 다른 부모님의 선택에 도움이 됩니다.',
    reviewLink: 'Google에 후기 쓰기',
  },
}

/** The library sections that match what is taught in class. */
const LESSON_SECTIONS = ['poomsae', 'kicking-fundamentals', 'hosinsul', 'tricking-acrobatics']

const headingClass = 'text-xl font-black uppercase tracking-tight text-zinc-900 sm:text-2xl dark:text-white'
const panelClass = 'rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6 dark:border-zinc-800 dark:bg-zinc-900/40'
const textLinkClass =
  'inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-zinc-900 transition-colors hover:text-brand-red dark:text-white'

/** Short notes in two columns, each under a thin line. */
/** iPhones only call a number that is a link, so {phone} in a sentence becomes one. */
function WithPhone({ text, words }: { text: string; words: Record<string, string | number> }) {
  const phone = String(words.phone)
  const parts = fill(text, { ...words, phone: '{phone}' }).split('{phone}')
  return parts.map((part, index) => (
    <React.Fragment key={index}>
      {index > 0 && (
        <a href={`tel:${phone.replace(/\s+/g, '')}`} className="whitespace-nowrap font-semibold text-zinc-900 underline underline-offset-2 hover:text-brand-red dark:text-white">
          {phone}
        </a>
      )}
      {part}
    </React.Fragment>
  ))
}

function NoteList({ notes, words }: { notes: VisitNote[]; words: Record<string, string | number> }) {
  return (
    <dl className="mt-6 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
      {notes.map((note) => (
        <div key={note.title} className="border-t border-zinc-200 pt-4 dark:border-zinc-800">
          <dt className="text-sm font-bold text-zinc-900 dark:text-white">{note.title}</dt>
          <dd className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400"><WithPhone text={note.text} words={words} /></dd>
        </div>
      ))}
    </dl>
  )
}

interface BranchPageProps {
  branchId: BranchPageId
  /** From content/pricing.json, so that this page and the prices never disagree. */
  classesPerWeek: number
  /** The article about a first class: its Khmer version on a Khmer address, once that is published. */
  firstClassHref: string
  /** The holidays and other days without classes that are still to come (content/closed-days.json). */
  closed: ClosedDay[]
  /** The day the page was built, YYYY-MM-DD in Phnom Penh. */
  builtOn: string
  /** The coaches in the editor; none yet hides the section. */
  team: CoachProfile[]
  /** "/review/olympic" once this dojang's Google review link is known (data/reviewLinks.json). */
  reviewHref?: string
}

export function BranchPageClient({ branchId, classesPerWeek, firstClassHref, closed, builtOn, team, reviewHref }: BranchPageProps) {
  const { t, language, localizeList } = useLanguage()
  const copy = COPY[language]
  const page = copy.pages[branchId]
  const visit = DOJANG_VISIT[language]

  const branches = localizeList(dojangBranches)
  const branch = branches.find((b) => b.id === branchId) ?? branches[0]
  const other = branches.find((b) => b.id !== branchId)
  const sections = localizeList(libraryCategoriesMeta).filter((c) => LESSON_SECTIONS.includes(c.id))
  const photo = sitePhoto(branch.pageImage)
  const words = { classes: classesPerWeek, phone: branch.phone }
  const trialHref = freeClassHref({ branch: branch.id })
  const wayIn = WAY_IN[branchId]

  return (
    <div className="pb-20 sm:pb-28">
      <PageHero
        eyebrow={branch.isHeadquarters ? t.common.headquarters : t.common.branch02}
        eyebrowIcon={Building2}
        title={page.title}
        accent={page.accent}
        description={page.intro}
      >
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href={trialHref} className={buttonStyles({ variant: 'primary', size: 'lg' })}>
            {t.locations.bookTrialAtBranch} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a
            href={branch.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonStyles({ variant: 'outline', size: 'lg' })}
          >
            <Navigation className="h-4 w-4" aria-hidden="true" /> {copy.openMaps}
          </a>
        </div>
      </PageHero>

      <div className="container mx-auto max-w-5xl space-y-14 px-4 sm:space-y-16 sm:px-6 lg:px-8">
        <section aria-labelledby="class-times">
          <h2 id="class-times" className={headingClass}>
            {t.locations.operatingHours}
          </h2>
          <ul className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-3">
            {branch.scheduleGroups.map((group) => (
              <li key={group.label} className={panelClass}>
                <p className="flex items-start gap-2 text-sm font-bold text-zinc-900 dark:text-white">
                  <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" />
                  {group.label}
                </p>
                <ul className="mt-3 space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
                  {group.slots.map((slot) => (
                    <li key={slot}>
                      <ClassTime slot={slot} />
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <ClosedDaysNotice days={closed} builtOn={builtOn} />
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-zinc-600 dark:text-zinc-400">
            {visit.basics.map((fact) => (
              <li key={fact} className="flex items-center gap-2">
                <Check className="h-4 w-4 shrink-0 text-brand-red" aria-hidden="true" />
                {fill(fact, words)}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="good-to-know">
          <h2 id="good-to-know" className={headingClass}>
            {visit.notesTitle}
          </h2>
          {branch.pageImage && photo && (
            <figure className="mt-6">
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-zinc-200 dark:bg-zinc-900">
                <OptimizedImage
                  src={branch.pageImage}
                  alt={photo.alt[language]}
                  fill
                  sizes="(min-width: 1024px) 960px, 100vw"
                  className="object-cover"
                />
              </div>
              {photo.credit && (
                <figcaption>
                  <PhotoCredit src={branch.pageImage} className="mt-2 text-zinc-500 dark:text-zinc-400" />
                </figcaption>
              )}
            </figure>
          )}
          <NoteList notes={visit.notes[branchId]} words={words} />
        </section>

        <section aria-labelledby="first-visit">
          <h2 id="first-visit" className={headingClass}>
            {visit.firstTitle}
          </h2>
          <NoteList notes={visit.first} words={words} />
          <ul className="mt-4 flex flex-wrap gap-x-6">
            {[
              { href: firstClassHref, label: visit.firstClassLink },
              { href: '/blog/what-to-bring-to-taekwondo', label: visit.packingLink },
            ].map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={textLinkClass}>
                  {link.label} <ArrowRight className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {team.length > 0 && (
          <section aria-labelledby="coaches">
            <h2 id="coaches" className={headingClass}>
              {copy.team}
            </h2>
            <TeamCards team={team} className="mt-6" />
          </section>
        )}

        <section aria-labelledby="get-there">
          <h2 id="get-there" className={headingClass}>
            {copy.getThere}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className={panelClass}>
              <address className="text-base not-italic leading-relaxed text-zinc-700 dark:text-zinc-300">
                {branch.address.street}
                <br />
                {branch.address.district}, {branch.address.city}, {branch.address.country}
              </address>

              <h3 className="mt-6 text-[11px] font-bold uppercase tracking-widest text-zinc-500">{t.locations.directContact}</h3>
              <ul className="mt-2">
                <li>
                  <a href={`tel:${branch.phone.replace(/\s+/g, '')}`} className={textLinkClass}>
                    <Phone className="h-4 w-4 text-zinc-400" aria-hidden="true" /> {branch.phone}
                  </a>
                </li>
                <li>
                  <a href={MESSAGING_LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className={textLinkClass}>
                    <MessageCircle className="h-4 w-4 text-zinc-400" aria-hidden="true" /> WhatsApp
                  </a>
                </li>
                <li>
                  <a href={MESSAGING_LINKS.telegram} target="_blank" rel="noopener noreferrer" className={textLinkClass}>
                    <Send className="h-4 w-4 text-zinc-400" aria-hidden="true" /> Telegram
                  </a>
                </li>
                <li>
                  <a href={`mailto:${branch.email}`} className={`${textLinkClass} break-all`}>
                    <Mail className="h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" /> {branch.email}
                  </a>
                </li>
              </ul>
            </div>

            <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950">
              <iframe
                src={branch.mapEmbedUrl}
                width="100%"
                height="320"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`${branch.name} Google Map`}
                className="h-full min-h-[320px] w-full grayscale contrast-125 dark:invert dark:hue-rotate-180"
              />
            </div>
          </div>

          {wayIn.length > 0 && (
            <>
              <h3 className="mt-10 text-lg font-bold text-zinc-900 dark:text-white">{copy.wayIn}</h3>
              <ol className="mt-4 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                {wayIn.map((step, index) => (
                  <li key={step.photo}>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-zinc-200 dark:bg-zinc-900">
                      <OptimizedImage
                        src={step.photo}
                        alt={sitePhoto(step.photo)?.alt[language] ?? ''}
                        fill
                        sizes="(min-width: 1024px) 304px, (min-width: 640px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                    <p className="mt-3 flex gap-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                      <span className="font-black text-brand-red">{index + 1}</span>
                      {step.text[language]}
                    </p>
                  </li>
                ))}
              </ol>
            </>
          )}
        </section>

        <section aria-labelledby="learn">
          <h2 id="learn" className={headingClass}>
            {copy.learn}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{copy.learnIntro}</p>
          <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {sections.map((section) => (
              <li key={section.id}>
                <Link
                  href={`/library/${section.id}`}
                  className={`${panelClass} group flex h-full items-start justify-between gap-3 transition-colors touch-press hover:border-zinc-400 dark:hover:border-zinc-600`}
                >
                  <span className="min-w-0">
                    <span className="block text-sm font-bold text-zinc-900 dark:text-white">{section.title}</span>
                    <span className="mt-1 block text-xs leading-relaxed text-zinc-500">{section.subtitle}</span>
                  </span>
                  <ArrowRight
                    className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400 transition-colors group-hover:text-brand-red"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-4 flex flex-wrap gap-x-6">
            {[
              { href: '/academy', label: t.footer.syllabus },
              { href: '/belt-journey', label: t.footer.beltJourney },
              { href: '/pricing', label: t.footer.pricing },
              { href: '/safeguarding', label: t.footer.safeguarding },
            ].map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={textLinkClass}>
                  {link.label} <ArrowRight className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {reviewHref && (
          <section aria-labelledby="review" className="flex flex-col items-start gap-4 border-y border-zinc-200 py-6 sm:flex-row sm:items-center sm:justify-between dark:border-zinc-800">
            <div>
              <h2 id="review" className="text-base font-bold text-zinc-900 dark:text-white">
                {copy.reviewTitle}
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{copy.reviewText}</p>
            </div>
            <a href={reviewHref} target="_blank" rel="noopener noreferrer" className={buttonStyles({ variant: 'outline', className: 'shrink-0' })}>
              {copy.reviewLink}
            </a>
          </section>
        )}

        <CtaBanner
          title={copy.ctaTitle}
          description={copy.ctaText}
          href={trialHref}
          label={t.nav.bookTrial}
          secondary={other ? { href: branchPagePath(other.id), label: copy.otherDojang } : undefined}
        />
      </div>
    </div>
  )
}
