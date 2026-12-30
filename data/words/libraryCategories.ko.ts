import type { LibraryCategoryText } from '@/data/library/types'

/** Korean for libraryCategoriesMeta in data/library/categories.ts, by id. The English is in that file; change both together. */
const words: Record<string, LibraryCategoryText> = {
  poomsae: {
    title: '품새 (Poomsae)',
    subtitle: '태극 1장부터 8장, 그리고 유단자 품새',
    description: '막기, 치기, 차기, 서기를 정해진 순서로 이어 가는 동작입니다. 초보자의 태극 1장부터 고단자 품새까지 있습니다.',
  },
  'kicking-fundamentals': {
    title: '기본 발차기',
    subtitle: '모든 수련생이 가장 먼저 배우는 발차기',
    description: '앞차기, 돌려차기, 옆차기, 내려차기 등 다른 모든 기술의 바탕이 되는 발차기입니다.',
  },
  'kicking-advanced': {
    title: '고급 발차기',
    subtitle: '뛰어차기, 회전 발차기, 540도 발차기',
    description: '시범, 자유품새, 겨루기에서 쓰는 회전 발차기와 뛰어차기입니다.',
  },
  'hand-techniques': {
    title: '손기술',
    subtitle: '막기, 손날, 팔굽, 지르기',
    description: '아래막기, 몸통막기, 얼굴막기, 손날막기, 지르기와 팔굽치기입니다.',
  },
  stances: {
    title: '서기 (Seogi)',
    subtitle: '무게중심이 어디에 있고, 왜 그런지',
    description: '다른 모든 기술이 딛고 서는 자세입니다. 앞서기, 앞굽이, 뒷굽이, 범서기, 학다리서기.',
  },
  hosinsul: {
    title: '호신술 (Hosinsul)',
    subtitle: '빠져나오기, 관절 꺾기, 안전하게 피하기',
    description: '잡혔을 때 빠져나오고, 관절을 제어하고, 안전하게 자리를 피하는 방법입니다. 피할 수 있으면 먼저 피합니다.',
  },
  'tricking-acrobatics': {
    title: '트릭킹',
    subtitle: '자유품새를 위한 공중제비와 비틀기',
    description: '태권도 발차기에 공중 회전과 트위스트를 더한 기술로, 자유품새와 시범에서 사용합니다.',
  },
  history: {
    title: '태권도 역사',
    subtitle: '옛 한국 무예에서 올림픽까지',
    description: '태권도가 걸어온 길입니다. 옛 한국 무예, 처음 생긴 관, 1972년 국기원, 그리고 올림픽.',
  },
  'competition-rules': {
    title: '경기 규칙',
    subtitle: '점수와 감점은 어떻게 매기나',
    description: '세계태권도연맹 경기 규칙을 쉬운 말로 풀었습니다. 득점, 감점, 비디오 판독, 품새 채점 방법.',
  },
}

export default words
