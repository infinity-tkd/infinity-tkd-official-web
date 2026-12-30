import type { HeardWords } from '@/data/heardFrom'

/** Chinese for HEARD_WORDS in data/heardFrom.ts. The English is in that file; change both together. */
const words: HeardWords = {
  question: '您是怎么知道我们的？（选填）',
  none: '请选择',
  answers: {
    'Friend or family': '朋友或家人',
    'Google search': 'Google 搜索',
    'Google Maps': 'Google 地图',
    'ChatGPT or another AI': 'ChatGPT 或其他 AI',
    'School or event': '学校或活动',
    'Passed by': '路过道馆',
    'Something else': '其他',
  },
}

export default words
