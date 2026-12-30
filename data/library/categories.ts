import type { LibraryCategoryMeta, LibraryCategoryText } from './types'
import { wordPack } from '@/lib/words'

export const libraryCategoriesMeta: LibraryCategoryMeta[] = [
  {
    id: 'poomsae',
    title: 'Poomsae (Forms)',
    koreanTitle: '공인 품새',
    subtitle: 'Taegeuk 1 to 8 and the black belt forms',
    description:
      'Set patterns of blocks, strikes, kicks and stances, from Taegeuk 1 for beginners to the forms of the highest Dan ranks.',
    iconName: 'BookOpen',
    accentColor: '#EF2F38',
    bgGradient: 'from-brand-red/20 to-transparent',
  },
  {
    id: 'kicking-fundamentals',
    title: 'Basic kicks',
    koreanTitle: '기본 발차기',
    subtitle: 'The kicks every student learns first',
    description:
      'Front kick, roundhouse kick, side kick, axe kick and the other kicks that everything else is built on.',
    iconName: 'Zap',
    accentColor: '#FFD505',
    bgGradient: 'from-amber-500/20 to-transparent',
  },
  {
    id: 'kicking-advanced',
    title: 'Advanced kicks',
    koreanTitle: '특수 및 회전 발차기',
    subtitle: 'Jumping, spinning and 540° kicks',
    description:
      'Spinning and jumping kicks for demonstrations, freestyle poomsae and competition.',
    iconName: 'Flame',
    accentColor: '#09BB00',
    bgGradient: 'from-emerald-500/20 to-transparent',
  },
  {
    id: 'hand-techniques',
    title: 'Hand Techniques',
    koreanTitle: '손기술 및 막기',
    subtitle: 'Blocks, knife-hands, elbows and punches',
    description:
      'Low, middle and high blocks, knife-hand guards, punches and elbow strikes.',
    iconName: 'Shield',
    accentColor: '#0042EA',
    bgGradient: 'from-blue-600/20 to-transparent',
  },
  {
    id: 'stances',
    title: 'Stances (Seogi)',
    koreanTitle: '서기 (자세)',
    subtitle: 'Where your weight is, and why',
    description:
      'What every other technique stands on: walking stance, forward long stance, back stance, cat stance, and crane stance.',
    iconName: 'Layers',
    accentColor: '#A05B00',
    bgGradient: 'from-amber-800/20 to-transparent',
  },
  {
    id: 'hosinsul',
    title: 'Hosinsul (self-defence)',
    koreanTitle: '실전 호신술 및 관절기',
    subtitle: 'Escapes, joint locks and staying safe',
    description:
      'How to get free from a grab, control a joint and leave safely. Walking away always comes first.',
    iconName: 'Shield',
    accentColor: '#09BB00',
    bgGradient: 'from-emerald-600/20 to-transparent',
  },
  {
    id: 'tricking-acrobatics',
    title: 'Tricking',
    koreanTitle: '마샬아츠 트릭킹',
    subtitle: 'Flips and twists for freestyle poomsae',
    description:
      'Taekwondo kicks joined with flips and twists, used in freestyle poomsae and demonstrations.',
    iconName: 'Sparkles',
    accentColor: '#A855F7',
    bgGradient: 'from-purple-600/20 to-transparent',
  },
  {
    id: 'history',
    title: 'History',
    koreanTitle: '태권도 역사 & 국기원 유산',
    subtitle: 'From old Korea to the Olympic Games',
    description:
      'How Taekwondo grew: old Korean fighting arts, the first schools (kwans), Kukkiwon in 1972 and the Olympic Games.',
    iconName: 'BookOpen',
    accentColor: '#EF2F38',
    bgGradient: 'from-red-600/20 to-transparent',
  },
  {
    id: 'competition-rules',
    title: 'Competition rules',
    koreanTitle: '세계연맹 공인 경기 규칙',
    subtitle: 'How points and penalties work',
    description:
      'The World Taekwondo competition rules in plain words: points, penalties, video review and how poomsae is judged.',
    iconName: 'Award',
    accentColor: '#0042EA',
    bgGradient: 'from-blue-600/20 to-transparent',
  },
]

/** The categories in the other languages, by id. */
export const LIBRARY_CATEGORY_WORDS = wordPack<Record<string, LibraryCategoryText>>({}, {
  km: () => import('@/data/words/libraryCategories.km'),
  zh: () => import('@/data/words/libraryCategories.zh'),
  ko: () => import('@/data/words/libraryCategories.ko'),
})
