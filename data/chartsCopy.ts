import { wordPack } from '@/lib/words'

/** The words of the page with the free charts (components/charts/ChartsPage.tsx). What stands on the charts is in lib/charts.ts. */
export interface ChartsCopy {
  eyebrow: string
  title: string
  accent: string
  intro: string
  charts: Record<'belts' | 'taegeuk', { name: string; text: string; alt: string }>
  pdf: string
  picture: string
  /** Read aloud with the button: {name} is the chart. */
  pdfOf: string
  pictureOf: string
  nameLink: string
  ctaTitle: string
  ctaText: string
  ctaLabel: string
}

export const CHARTS_COPY = wordPack<ChartsCopy>(
  {
    eyebrow: 'Free to print and share',
    title: 'Taekwondo charts',
    accent: 'to print',
    intro: 'Two A4 pages for a bedroom wall, a classroom or a dojang. Download, print and share them for free.',
    charts: {
      belts: {
        name: 'Belt order',
        text: 'Our eight belts from white to 2nd Dan, with the rank and the forms of each one.',
        alt: 'Chart of eight Taekwondo belts in order: white, yellow, green, blue, brown, red, black 1st Dan and black 2nd Dan',
      },
      taegeuk: {
        name: 'Taegeuk 1 to 8',
        text: 'The eight coloured belt forms, with the sign and the meaning of each one.',
        alt: 'Chart of the eight Taegeuk forms, each with its sign of three lines, its meaning and its belt',
      },
    },
    pdf: 'PDF to print',
    picture: 'Picture',
    pdfOf: '{name}: PDF to print',
    pictureOf: '{name}: picture',
    nameLink: 'See your name in Korean on a black belt',
    ctaTitle: 'Learn the first form with us',
    ctaText: 'Come and try a class at Infinity Taekwondo in Phnom Penh. The first one is free.',
    ctaLabel: 'Book a free class',
  },
  {
    km: () => import('@/data/words/charts.km'),
    zh: () => import('@/data/words/charts.zh'),
    ko: () => import('@/data/words/charts.ko'),
  }
)
