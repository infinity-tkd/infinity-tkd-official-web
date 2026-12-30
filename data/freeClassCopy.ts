/**
 * The words of the booking page (/free-class) in every language of the site. The facts are the owner's answers of
 * 2026-12-22 and the article about a first class; days and times come from data/locations.ts (lib/freeClass.ts). What to
 * wear and bring is in data/dojangVisit.ts, shared with the dojang pages.
 *
 * Nothing here promises a place in a class: the form sends a request, and a person answers it.
 * The Khmer, Chinese and Korean are written for review: a native reader should check them.
 */
import type { StudentAgeId } from '@/lib/freeClass'
import { wordPack } from '@/lib/words'

export interface FreeClassCopy {
  eyebrow: string
  title: string
  accent: string
  intro: string
  facts: string[]
  formTitle: string
  who: string
  ages: Record<StudentAgeId, string>
  where: string
  notSure: string
  notSureNote: string
  day: string
  anyDay: string
  time: string
  anyTime: string
  dayFirst: string
  name: string
  note: string
  notePlaceholder: string
  send: string
  /** Under the button: what sending does and does not do. */
  request: string
  /** The visitor's own words are missing: the age, the name or the phone number. */
  required: string
  chat: string
  /** The message a chat app opens with. {age}, {branch} and {when} are filled in. */
  chatMessage: string
  sentTitle: string
  sentText: string
  nextTitle: string
  next: string[]
  seeDojang: string
  stepsTitle: string
  stepsNote: string
  steps: { title: string; text: string }[]
  moreAboutClass: string
}

export const FREE_CLASS_COPY = wordPack<FreeClassCopy>(
  {
    eyebrow: 'Free trial class',
    title: 'Book a free',
    accent: 'Taekwondo class',
    intro: 'Tell us who it is for and which day suits you. We write back to confirm the time.',
    facts: ['Beginners from age 4', 'No uniform needed', 'No need to join afterwards'],
    formTitle: 'Your booking',
    who: 'Who is the class for?',
    ages: { '4-6': 'Child, 4 to 6', '7-11': 'Child, 7 to 11', '12-17': 'Teenager, 12 to 17', '18-plus': 'Adult, 18 or older' },
    where: 'Which dojang is closer to you?',
    notSure: 'Not sure yet',
    notSureNote: 'We help you choose',
    day: 'Which day suits you?',
    anyDay: 'Any day',
    time: 'What time?',
    anyTime: 'Suggest a time for me',
    dayFirst: 'Choose a day first',
    name: 'Your name',
    note: 'Anything the coach should know? (optional)',
    notePlaceholder: 'For example: shy with new people, or an old injury',
    send: 'Book my free class',
    request: 'We usually reply within a day. Please wait for our answer before you come.',
    required: 'Please choose who the class is for, and give your name and a phone number or Telegram name.',
    chat: 'Or send the same request by chat:',
    chatMessage: 'Hello Infinity Taekwondo, I would like to book a free class.\nStudent: {age}\nDojang: {branch}\nDay and time: {when}',
    sentTitle: 'We have your request',
    sentText: 'Thank you. We usually reply within a day, by phone or Telegram.',
    nextTitle: 'What happens next',
    next: [
      'We write to you to confirm the day and time.',
      'You come ten minutes early, in a T-shirt and loose trousers, with water.',
      'You try the class. You can decide about joining later, at home.',
    ],
    seeDojang: 'Find the way to',
    stepsTitle: 'What happens in the first class',
    stepsNote: 'A class lasts 90 to 120 minutes.',
    steps: [
      { title: 'You arrive', text: 'Shoes off, meet the coach, and stand where you can see someone to copy.' },
      { title: 'You bow and warm up', text: 'A little jogging and easy stretching.' },
      { title: 'You learn the basics', text: 'How to stand, a punch and one kick.' },
      { title: 'You kick a pad', text: 'The same kick, now on a target. Your kicks go to pads, never to people.' },
      { title: 'You stretch and go home', text: 'You do not have to decide anything that day.' },
    ],
    moreAboutClass: 'More about the first class',
  },
  {
    km: () => import('@/data/words/freeClass.km'),
    zh: () => import('@/data/words/freeClass.zh'),
    ko: () => import('@/data/words/freeClass.ko'),
  }
)
