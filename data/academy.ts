import { wordPack } from '@/lib/words'

export interface AcademyCourse {
  id: string
  division: 'taekwondo' | 'science'
  title: string
  subtitle: string
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels'
  beltRequirement?: string
  /** The Korean word shown large on the card when the course has no photo of its own. */
  plate: string
  /** A photo that shows what the course teaches (listed in data/sitePhotos.ts). */
  image?: string
  badge: string
  description: string
  learningObjectives: string[]
  prerequisites: string
}

/** The fields of a course that are translated. */
export type AcademyCourseText = Partial<Omit<AcademyCourse, 'id' | 'division' | 'level'>> & { level?: string }

/**
 * What the academy teaches. Class times live in one place only (content/schedule.json, shown as the timetable), so a
 * course never states its own days: the ones written here before said Monday, which is the rest day.
 */
export const academyCourses: AcademyCourse[] = [
  // Taekwondo
  {
    id: 'poomsae-fundamentals',
    division: 'taekwondo',
    title: 'Traditional Taekwondo & Poomsae',
    subtitle: 'Basics, etiquette and recognized poomsae',
    level: 'All Levels',
    beltRequirement: 'White belt and above',
    plate: '품새',
    image: '/photos/punch.jpg',
    badge: 'Taekwondo',
    description: 'Our core belt programme in traditional Kukkiwon Taekwondo: basic movements (gibon), etiquette and the recognized poomsae, from Taegeuk 1 to 8 through the black belt forms (Koryo, Keumgang, Taebaek, Pyongwon, Sipjin, Jitae, Cheonkwon, Hansu, Ilyeo). Black belts also learn the Kukkiwon New Poomsae.',
    learningObjectives: [
      'The main stances: ap-seogi, ap-kubi, dwit-kubi and hakdari-seogi',
      'How to turn the hips so blocks and strikes arrive with power',
      'Breathing and timing through a whole form',
      'What examiners look for in a Kukkiwon Poom or Dan test',
    ],
    prerequisites: 'None. Beginners are welcome.',
  },
  {
    id: 'freestyle-poomsae-tricking',
    division: 'taekwondo',
    title: 'Freestyle Poomsae & Tricking',
    subtitle: 'Jumping and spinning kicks, set to music',
    level: 'Intermediate',
    beltRequirement: 'Green belt and above',
    plate: '자유품새',
    image: '/photos/spin-in-the-air.jpg',
    badge: 'Taekwondo',
    description: 'Learn jumping, spinning and acrobatic kicks one step at a time, then put them into a freestyle poomsae with music. Every new kick starts low and simple, and gets higher only when the landing is safe.',
    learningObjectives: [
      'Take-offs and landings for jumping and spinning kicks',
      'Clean 540 and 720 degree kicks, with height and control',
      'Knowing where you are in the air during a twist',
      'Building a freestyle routine that fits the music',
    ],
    prerequisites: 'You can already do a roundhouse kick, a tornado kick and a cartwheel.',
  },
  {
    id: 'hosinsul-breaking',
    division: 'taekwondo',
    title: 'Hosinsul Self-Defence & Board Breaking',
    subtitle: 'Kukkiwon hosinsul (호신술) and kyukpa (격파)',
    level: 'All Levels',
    beltRequirement: 'White belt and above',
    plate: '호신술 격파',
    image: '/photos/board-break-in-the-air.jpg',
    badge: 'Taekwondo',
    description: 'Practical Kukkiwon self-defence and board breaking. Learn to get out of grabs, chokes and strikes with releases, locks and throws, then build accuracy and power by breaking one board, and later several in a row.',
    learningObjectives: [
      'Getting free from wrist, clothing and hair grabs, chokes and bear hugs',
      'Joint locks, takedowns and falling safely (nakbeop)',
      'Breaking a board with hand strikes, kicks and spinning kicks',
      'Breaking several targets in a row for a demonstration',
    ],
    prerequisites: 'None. The techniques get harder with your belt.',
  },
  {
    id: 'elite-competition-team',
    division: 'taekwondo',
    title: 'Competition Training',
    subtitle: 'For national and international competitions',
    level: 'Advanced',
    beltRequirement: 'By selection',
    plate: '선수부',
    image: '/photos/spinning-kick.jpg',
    badge: 'Elite performance',
    description: 'Training for students who want to compete in recognized poomsae, freestyle poomsae and demonstration, in Cambodia and abroad.',
    learningObjectives: [
      'Performing a full form under competition rules and time limits',
      'Accuracy (4.0) and presentation (6.0), the two halves of a recognized poomsae score',
      'Pair and team poomsae: moving as one',
      'Planning training so you are at your best on the day',
    ],
    prerequisites: 'Talk to your coach. Places are by selection.',
  },

  // Taekwondo science
  {
    id: 'calisthenics-progression',
    division: 'science',
    title: 'Strength & Flexibility for Taekwondo',
    subtitle: 'Kick higher, hold your balance, land softly',
    level: 'All Levels',
    plate: '근력 유연성',
    image: '/photos/high-kick.jpg',
    badge: 'Taekwondo Science',
    description: 'Body-weight training that serves your Taekwondo: stronger legs and hips for kicking, a strong middle for balance, and the flexibility to raise the leg without straining it.',
    learningObjectives: [
      'Leg and hip strength for higher, faster kicks',
      'Core strength for balance on one leg',
      'Flexibility work that is safe for growing bodies',
      'Jumping and landing with control',
    ],
    prerequisites: 'None. Every exercise has an easier version.',
  },
  {
    id: 'sports-first-aid-injury-prevention',
    division: 'science',
    title: 'How Kicks Work & Staying Injury-Free',
    subtitle: 'Movement, warm-up and recovery',
    level: 'All Levels',
    plate: '부상 예방',
    image: '/photos/kick-towards-a-held-board.jpg',
    badge: 'Taekwondo Science',
    description: 'Why a kick works, and how to keep training for years. Students learn the order in which the hip, knee and ankle move, how to warm up, and what to do after a hard session.',
    learningObjectives: [
      'The order of a kick: hip, knee, ankle, and back again',
      'A warm-up that prepares the hips, knees and ankles',
      'Rest and recovery after hard training',
      'When to stop and tell your coach',
    ],
    prerequisites: 'None.',
  },
]

/** The courses in the other languages, by id. */
export const COURSE_WORDS = wordPack<Record<string, AcademyCourseText>>({}, {
  km: () => import('@/data/words/courses.km'),
  zh: () => import('@/data/words/courses.zh'),
  ko: () => import('@/data/words/courses.ko'),
})

export default academyCourses
