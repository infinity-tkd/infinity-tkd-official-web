import type { TrainingDisciplineText } from '@/data/belts'

/** Korean for TRAINING_DISCIPLINES in data/belts.ts, by key. The English is in that file; change both together. */
const words: Record<string, TrainingDisciplineText> = {
  poomsae: {
    label: '품새',
    summary: '공인 품새, 새 품새, 자유 품새',
    description: '공인 품새(태극 품새와 유단자 품새), 유단자를 위한 국기원 새 품새, 그리고 음악에 맞춰 구성하는 자유 품새.',
  },
  demonstration: {
    label: '시범',
    summary: '팀 시범과 안무 구성',
    description: '품새, 발차기, 격파, 아크로바틱을 결합한 팀 시범 루틴으로 공연, 축제, 각종 행사에서 선보입니다.',
  },
  tricking: {
    label: '트릭킹',
    summary: '공중 발차기, 플립, 트위스트',
    description: '공중 발차기, 플립, 트위스트를 단계별로 익혀 자유 품새와 시범에 필요한 기술을 쌓습니다.',
  },
  hosinsul: {
    label: '호신술',
    summary: '실전 국기원 호신술',
    description: '띠별로 배우는 국기원 호신술: 잡기와 목조르기에서 빠져나오기, 꺾기, 던지기, 그리고 상급자를 위한 무기 방어.',
  },
  breaking: {
    label: '격파',
    summary: '파워, 스피드, 정확성',
    description: '격파는 파워, 스피드, 정확성을 시험합니다. 흰띠의 송판 한 장부터 시범을 위한 다중 표적 격파까지 이어집니다.',
  },
}

export default words
