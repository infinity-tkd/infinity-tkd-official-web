'use client'

import * as React from 'react'
import { HelpCircle } from 'lucide-react'
import { PageHero } from '@/components/ui/PageHero'
import { CtaBanner } from '@/components/ui/CtaBanner'
import { AnswerBox } from '@/components/seo/AnswerBox'
import { QuestionLinks } from '@/components/seo/QuestionLinks'
import { useLanguage } from '@/context/LanguageContext'
import type { AnswerEntry, QuestionLink } from '@/data/searchQuestions'

const COPY = {
  en: {
    eyebrow: 'FAQ',
    title: 'Taekwondo FAQ',
    accent: 'for parents and beginners',
    intro: 'Short answers to the questions parents and beginners ask most, with links to the full guides.',
    more: { en: 'More questions, answered in full on their own pages', km: 'សំណួរផ្សេងទៀត ដែលមានចម្លើយពេញលេញនៅទំព័ររៀងៗខ្លួន' },
    ctaTitle: 'Still have a question?',
    ctaText: 'Ask the coaches directly. Your first class is free.',
    ctaLabel: 'Contact us',
  },
  km: {
    eyebrow: 'សំណួរញឹកញាប់',
    title: 'សំណួរញឹកញាប់អំពីតេក្វាន់ដូ',
    accent: 'សម្រាប់មាតាបិតា និងអ្នកចាប់ផ្តើម',
    intro: 'ចម្លើយខ្លីៗចំពោះសំណួរដែលមាតាបិតា និងអ្នកចាប់ផ្តើមសួរច្រើនបំផុត ព្រមទាំងតំណទៅមគ្គុទ្ទេសក៍ពេញលេញ។',
    more: { en: 'More questions, answered in full on their own pages', km: 'សំណួរផ្សេងទៀត ដែលមានចម្លើយពេញលេញនៅទំព័ររៀងៗខ្លួន' },
    ctaTitle: 'នៅតែមានសំណួរ?',
    ctaText: 'សួរគ្រូបង្វឹកដោយផ្ទាល់។ ថ្នាក់រៀនដំបូងរបស់អ្នកមិនគិតថ្លៃ។',
    ctaLabel: 'ទាក់ទងយើង',
  },
}

interface FaqPageClientProps {
  /** The questions this page is the one home of, in order (data/searchQuestions.ts). */
  answers: AnswerEntry[]
  /** Every other question the site answers, each linked to the page that answers it. */
  otherQuestions: QuestionLink[]
}

/**
 * /faq: a short list of the questions that have no better page of their own (the age to start, safety for children,
 * how to book a trial), then a link to every other question, each pointing at the one page that answers it in full.
 * The answers are never copied here, so nothing on the site says the same thing twice.
 */
export function FaqPageClient({ answers, otherQuestions }: FaqPageClientProps) {
  const { language } = useLanguage()
  const copy = language === 'km' ? COPY.km : COPY.en
  // The page is English or Khmer. A Chinese or Korean visitor reads the English, marked as English.
  const contentLang = language === 'zh' || language === 'ko' ? 'en' : undefined

  return (
    <div lang={contentLang} className="pb-20 sm:pb-28">
      <PageHero eyebrow={copy.eyebrow} eyebrowIcon={HelpCircle} title={copy.title} accent={copy.accent} description={copy.intro} />

      <div className="container mx-auto max-w-3xl space-y-12 px-4 sm:space-y-14 sm:px-6 lg:px-8">
        <div className="space-y-5">
          {answers.map((answer) => (
            <AnswerBox key={answer.id} entry={answer} />
          ))}
        </div>

        <QuestionLinks links={otherQuestions} heading={copy.more} />

        <CtaBanner title={copy.ctaTitle} description={copy.ctaText} href="/contact" label={copy.ctaLabel} />
      </div>
    </div>
  )
}
