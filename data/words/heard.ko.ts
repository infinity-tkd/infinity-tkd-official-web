import type { HeardWords } from '@/data/heardFrom'

/** Korean for HEARD_WORDS in data/heardFrom.ts. The English is in that file; change both together. */
const words: HeardWords = {
  question: '저희를 어떻게 알게 되셨나요? (선택)',
  none: '선택해 주세요',
  answers: {
    'Friend or family': '친구나 가족',
    'Google search': 'Google 검색',
    'Google Maps': 'Google 지도',
    'ChatGPT or another AI': 'ChatGPT 등 AI',
    'School or event': '학교나 행사',
    'Passed by': '도장 앞을 지나다가',
    'Something else': '기타',
  },
}

export default words
