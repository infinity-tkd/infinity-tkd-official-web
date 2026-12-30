import type { TrackText } from './types'

/** Korean for the three kinds of project on /incubator (app/incubator/page.tsx). The English is in that file; change both together. */
const words: Record<string, TrackText> = {
  community: {
    title: '지역사회 태권도',
    description: '학교, 동네, 친구들처럼 아직 태권도를 해 보지 못한 사람들에게 태권도를 전합니다.',
    ideas: ['학교에서 여는 첫 태권도 수업', '청소년을 위한 호신술 오전 수업', '동네에서 여는 태권도의 날'],
  },
  science: {
    title: '태권도 과학',
    description: '발차기, 스트레칭, 회복에 대한 질문을 정하고 훈련에서 확인한 뒤 알게 된 것을 나눕니다.',
    ideas: ['휴대폰으로 발차기를 찍어 골반, 무릎, 발목 비교하기', '한 가지 스트레칭을 한 달 동안 하고 발차기 높이 재 보기', '어린 수련생을 위한 준비운동 안내서 만들기'],
  },
  events: {
    title: '도장 행사',
    description: '첫 아이디어부터 마지막 인사까지, 도장 행사를 직접 기획하고 진행합니다.',
    ideas: ['지점 품새의 날', '학부모를 위한 시범', '음악에 맞춘 자유 발차기 시간'],
  },
}

export default words
