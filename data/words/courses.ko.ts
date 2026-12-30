import type { AcademyCourseText } from '@/data/academy'

/** Korean for academyCourses in data/academy.ts, by id. The English is in that file; change both together. */
const words: Record<string, AcademyCourseText> = {
  'poomsae-fundamentals': {
    title: '전통 태권도 & 품새',
    subtitle: '기본동작, 예절, 공인품새',
    description: '국기원 전통 태권도를 바탕으로 한 핵심 승급 과정입니다. 기본동작과 예절, 태극 1장부터 8장, 그리고 유단자 품새(고려, 금강, 태백, 평원, 십진, 지태, 천권, 한수, 일여)를 배웁니다. 유단자는 국기원 새품새도 함께 배웁니다.',
    level: '모든 수준',
    beltRequirement: '흰띠 이상',
    badge: '태권도',
    learningObjectives: [
      '주요 서기: 앞서기, 앞굽이, 뒷굽이, 학다리서기',
      '막기와 지르기에 힘이 실리도록 허리를 쓰는 법',
      '품새 전체의 호흡과 완급',
      '국기원 품·단 심사에서 심사위원이 보는 것',
    ],
    prerequisites: '없음. 초보자도 환영합니다.',
  },
  'freestyle-poomsae-tricking': {
    title: '자유품새 & 트릭킹',
    subtitle: '음악에 맞춘 뛰어차기와 회전 발차기',
    description: '뛰어차기, 회전 발차기, 아크로바틱 발차기를 한 단계씩 배우고 음악에 맞춰 자유품새로 완성합니다. 새로운 발차기는 낮고 쉬운 동작부터 시작하며, 착지가 안전해진 뒤에 높이를 올립니다.',
    level: '중급',
    beltRequirement: '초록띠 이상',
    badge: '태권도',
    learningObjectives: [
      '뛰어차기와 회전 발차기의 도약과 착지',
      '높이와 조절력을 갖춘 깔끔한 540도·720도 발차기',
      '회전하는 동안 공중에서 내 위치 알기',
      '음악에 맞는 자유품새 구성',
    ],
    prerequisites: '돌려차기, 회오리차기(턴차기), 옆돌기를 할 수 있어야 합니다.',
  },
  'hosinsul-breaking': {
    title: '호신술 & 격파',
    subtitle: '국기원 호신술과 격파',
    description: '국기원 호신술과 격파를 함께 배웁니다. 잡기, 목조르기, 타격에서 빠져나오기, 꺾기, 던지기로 대응하는 법을 익히고, 송판 한 장부터 연속 격파까지 정확성과 힘을 단계적으로 기릅니다.',
    level: '모든 수준',
    beltRequirement: '흰띠 이상',
    badge: '태권도',
    learningObjectives: [
      '손목·옷·머리카락 잡기, 목 조르기, 끌어안기에서 벗어나기',
      '관절 꺾기, 넘기기, 안전하게 넘어지기(낙법)',
      '손기술, 발차기, 회전 발차기로 송판 격파하기',
      '시범을 위한 연속 격파',
    ],
    prerequisites: '없음. 띠가 오를수록 기술이 어려워집니다.',
  },
  'elite-competition-team': {
    title: '대회 훈련',
    subtitle: '국내외 대회 준비',
    description: '공인품새, 자유품새, 시범 종목으로 캄보디아와 해외 대회에 출전하려는 수련생을 위한 훈련입니다.',
    level: '고급',
    beltRequirement: '선발제',
    badge: '엘리트 선수 훈련',
    learningObjectives: [
      '경기 규칙과 제한 시간에 맞춰 품새 전체를 수행하기',
      '정확성(4.0)과 표현력(6.0), 공인품새 채점의 두 부분',
      '페어·단체 품새: 한 몸처럼 움직이기',
      '대회 당일 가장 좋은 상태가 되도록 훈련 계획하기',
    ],
    prerequisites: '지도자와 상의하세요. 선발을 통해 참여합니다.',
  },
  'calisthenics-progression': {
    title: '태권도를 위한 근력 & 유연성',
    subtitle: '더 높이 차고, 균형을 잡고, 부드럽게 착지하기',
    description: '태권도에 도움이 되는 맨몸 운동입니다. 발차기를 위한 다리와 골반 근력, 균형을 위한 코어, 무리 없이 다리를 들어 올리는 유연성을 기릅니다.',
    level: '모든 수준',
    badge: '태권도 과학',
    learningObjectives: [
      '더 높고 빠른 발차기를 위한 다리와 고관절 근력',
      '한 발로 균형을 잡기 위한 코어 근력',
      '성장기 몸에도 안전한 유연성 운동',
      '조절하며 뛰고 착지하기',
    ],
    prerequisites: '없음. 모든 운동에는 더 쉬운 방법이 있습니다.',
  },
  'sports-first-aid-injury-prevention': {
    title: '발차기의 원리 & 부상 예방',
    subtitle: '움직임, 준비운동, 회복',
    description: '발차기가 왜 되는지, 어떻게 오래 수련할 수 있는지 배웁니다. 골반, 무릎, 발목이 움직이는 순서, 준비운동 방법, 힘든 훈련 뒤에 할 일을 익힙니다.',
    level: '모든 수준',
    badge: '태권도 과학',
    learningObjectives: [
      '발차기의 순서: 고관절, 무릎, 발목, 그리고 다시 거두기',
      '고관절, 무릎, 발목을 준비시키는 준비 운동',
      '힘든 훈련 뒤의 휴식과 회복',
      '언제 멈추고 지도자에게 말해야 하는지',
    ],
    prerequisites: '없음.',
  },
}

export default words
