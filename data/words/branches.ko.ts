import type { DojangBranchText } from '@/data/locations'

/** Korean for dojangBranches in data/locations.ts, by id. The English is in that file; change both together. */
const words: Record<string, DojangBranchText> = {
  'kouk-khleang-branch': {
    name: '콕클레앙 지점 (Kouk Khleang Branch)',
    tagline: '화요일부터 일요일까지 수업하는 본관',
    address: {
      street: 'Kouk Khleang, Sen Sok',
      district: '센속 구 (Khan Sen Sok)',
      city: '프놈펜',
      country: '캄보디아',
    },
    scheduleGroups: [
      {
        badge: '평일반',
        label: '화·수 정규반 (Tuesday & Wednesday Class)',
        slots: [
          '07:00 AM – 08:30 AM',
          '09:00 AM – 11:00 AM',
          '01:00 PM – 03:00 PM',
          '03:30 PM – 05:00 PM',
          '06:00 PM – 08:00 PM',
        ],
      },
      {
        badge: '평일반',
        label: '목·금 정규반 (Thursday & Friday Class)',
        slots: [
          '07:00 AM – 08:30 AM',
          '09:00 AM – 11:00 AM',
          '01:00 PM – 03:00 PM',
          '03:30 PM – 05:00 PM',
          '06:00 PM – 08:00 PM',
        ],
      },
      {
        badge: '주말반',
        label: '주말 종합반 (토요일 & 일요일)',
        slots: [
          '07:00 AM – 09:00 AM',
          '09:30 AM – 11:30 AM',
          '01:00 PM – 03:00 PM',
          '03:30 PM – 05:30 PM',
          '06:00 PM – 08:00 PM',
        ],
      },
    ],
    features: [
      '화요일부터 일요일까지 오전, 오후, 저녁 수업',
      '어린이, 청소년, 성인. 흰띠부터 검은띠까지',
      '공인품새와 자유품새, 발차기, 호신술, 격파',
      '등록 전 무료 체험 수업',
    ],
  },
  'olympic-branch': {
    name: '올림픽 지점 (Olympic Branch)',
    tagline: '국가 올림픽 스타디움의 주말 수업',
    address: {
      street: '국가 올림픽 스타디움 컴플렉스, 샤를 드골 대형대로',
      district: '칸 7 마카라 (7 Makara)',
      city: '프놈펜',
      country: '캄보디아',
    },
    scheduleGroups: [
      {
        badge: '주말반',
        label: '주말 정규 클래스 (토요일 & 일요일)',
        slots: ['09:00 AM – 11:00 AM'],
      },
    ],
    features: [
      '토요일과 일요일 오전 수업',
      '프놈펜 중심의 국가 올림픽 스타디움',
      '공인품새와 자유품새',
      '등록 전 무료 체험 수업',
    ],
  },
}

export default words
