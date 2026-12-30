import { wordPack } from '@/lib/words'

/**
 * The organisations on /collaborations and, the first four, on /about.
 *
 * Say only what can be shown: who they are, and in one line what they have to do with us. The earlier text here listed
 * joint camps, a club registration number and a camera lab that nobody could confirm, so it was removed. Add a
 * programme when it exists and the partner agrees to be named.
 */
export interface CollaborationItem {
  id: string
  name: string
  koreanName: string
  /** `follow`: we follow their rules or curriculum. `partner`: they work with us. */
  group: 'follow' | 'partner'
  kind: string
  /** A file in public/Collaboration. The initials are shown when there is none. */
  logo?: string
  place: string
  /** Only when it is public and certain. */
  establishedYear?: string
  websiteUrl?: string
  summary: string
  /** What they have to do with Infinity Taekwondo. */
  relation: string
}

/** The fields of a partner that are translated. */
export type CollaborationText = Pick<CollaborationItem, 'name' | 'kind' | 'summary' | 'relation'>

export const collaborationsData: CollaborationItem[] = [
  {
    id: 'collab-wt',
    name: 'World Taekwondo (WT)',
    koreanName: '세계태권도연맹',
    group: 'follow',
    kind: 'International federation',
    logo: '/Collaboration/WorldTaekwondo.png',
    place: 'Seoul, South Korea',
    establishedYear: '1973',
    websiteUrl: 'https://www.worldtaekwondo.org',
    summary: 'The international federation for Taekwondo, recognised by the International Olympic Committee.',
    relation: 'We train recognized and freestyle poomsae to its competition rules.',
  },
  {
    id: 'collab-kukkiwon',
    name: 'Kukkiwon',
    koreanName: '국기원',
    group: 'follow',
    kind: 'World Taekwondo Headquarters',
    logo: '/Collaboration/Kukkiwon.png',
    place: 'Seoul, South Korea',
    establishedYear: '1972',
    websiteUrl: 'https://www.kukkiwon.or.kr',
    summary: 'The World Taekwondo Headquarters in Seoul, which issues Poom and Dan certificates.',
    relation: 'We teach its curriculum, from Taegeuk 1 to the black belt forms, and prepare students for its Poom and Dan tests.',
  },
  {
    id: 'collab-ctf',
    name: 'Cambodia Taekwondo Federation (CTF)',
    koreanName: '캄보디아 태권도 연맹',
    group: 'follow',
    kind: 'National federation',
    logo: '/Collaboration/CambodiaTaekwondoFederation.png',
    place: 'Phnom Penh, Cambodia',
    summary: 'The national federation for Taekwondo in Cambodia, a member of the National Olympic Committee of Cambodia.',
    relation: 'It is responsible for the sport in Cambodia, including the national team our founders competed for.',
  },
  {
    id: 'collab-cta',
    name: 'Cambodia Taekwondo Academy (CTA)',
    koreanName: '캄보디아 태권도 아카데미',
    group: 'partner',
    kind: 'Taekwondo academy',
    logo: '/Collaboration/CambodiaTaekwondoAcademy.png',
    place: 'Phnom Penh, Cambodia',
    summary: 'A Taekwondo academy in Phnom Penh.',
    relation: 'A fellow academy we work with on Taekwondo in Cambodia.',
  },
  {
    id: 'collab-gravzero',
    name: 'Gravzero Studio',
    koreanName: '그라브제로 스튜디오',
    group: 'partner',
    kind: 'Photo and video',
    logo: '/Collaboration/Gravzero.png',
    place: 'Phnom Penh, Cambodia',
    summary: 'A professional media team in Phnom Penh.',
    relation: 'Works with us on photos and videos of our Taekwondo.',
  },
  {
    id: 'collab-sela',
    name: 'Sela Studio',
    koreanName: '셀라 스튜디오',
    group: 'partner',
    kind: 'Design',
    place: 'Phnom Penh, Cambodia',
    summary: 'A design studio in Phnom Penh.',
    relation: 'Works with us on the look of Infinity Taekwondo.',
  },
  {
    id: 'collab-pla',
    name: 'Play-Based Learning Academy (PLA)',
    koreanName: '놀이 기반 학습 아카데미',
    group: 'partner',
    kind: 'School',
    place: 'Phnom Penh, Cambodia',
    summary: 'A school in Phnom Penh where young children learn through play.',
    relation: 'Works with us on Taekwondo for young children.',
  },
]

/** The partners in the other languages, by id. */
export const PARTNER_WORDS = wordPack<Record<string, CollaborationText>>({}, {
  km: () => import('@/data/words/partners.km'),
  zh: () => import('@/data/words/partners.zh'),
  ko: () => import('@/data/words/partners.ko'),
})
