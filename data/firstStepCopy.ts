/**
 * The words of the "Your first class" part of the home page, in every language of the site: what holds people back, and
 * the answer. Each answer is short and leads to the page that holds the details. The facts are the owner's answers of
 * 2026-12-22 and the article about a first class.
 *
 * The Khmer, Chinese and Korean are written for review: a native reader should check them.
 */
import { wordPack } from '@/lib/words'

export interface FirstStepCopy {
  eyebrow: string
  title: string
  accent: string
  text: string
  worries: { question: string; answer: string; href: string; link: string }[]
  book: string
}

export const FIRST_STEP_COPY = wordPack<FirstStepCopy>(
  {
    eyebrow: 'Your first class',
    title: 'The first step',
    accent: 'is a small one',
    text: 'Four common worries, and our answers.',
    worries: [
      {
        question: '"My child is shy."',
        answer: 'Write it in the booking form, and we will tell the coach. Come ten minutes early, while the hall is still quiet.',
        href: '/blog/taekwondo-for-shy-kids',
        link: 'Help for a shy child',
      },
      {
        question: '"I have never done any sport."',
        answer: 'You start with the basics: how to stand, a punch and one kick. You do not have to be fit or flexible first.',
        href: '/programs/adult-taekwondo',
        link: 'Classes for adults',
      },
      {
        question: '"Will someone get hit?"',
        answer: 'In the first class you kick pads, not people. We have no sparring programme.',
        href: '/safeguarding',
        link: 'How we look after children',
      },
      {
        question: '"What if we do not like it?"',
        answer: 'Then you owe nothing. The first class is free, and you can decide at home.',
        href: '/pricing',
        link: 'What it costs if you stay',
      },
    ],
    book: 'Book a free class',
  },
  {
    km: () => import('@/data/words/firstStep.km'),
    zh: () => import('@/data/words/firstStep.zh'),
    ko: () => import('@/data/words/firstStep.ko'),
  }
)
