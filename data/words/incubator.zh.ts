import type { TrackText } from './types'

/** Chinese for the three kinds of project on /incubator (app/incubator/page.tsx). The English is in that file; change both together. */
const words: Record<string, TrackText> = {
  community: {
    title: '社区跆拳道',
    description: '把跆拳道带给还没有接触过的人：学校、社区或一群朋友。',
    ideas: ['在您的学校办第一堂跆拳道课', '为青少年办一个护身术上午', '在您的社区办一天跆拳道活动'],
  },
  science: {
    title: '跆拳道科学',
    description: '针对踢腿、拉伸或恢复提出一个问题，在训练中验证，并分享您的发现。',
    ideas: ['用手机拍下踢腿，比较髋、膝、踝的动作', '坚持一个拉伸动作一个月，测量踢腿高度', '为低龄学员制作一份热身指南'],
  },
  events: {
    title: '道馆活动',
    description: '在道馆策划并举办一次活动，从第一个想法到最后一次敬礼。',
    ideas: ['为您的校区办一天品势活动', '为家长办一场表演', '配合音乐的自由踢腿练习'],
  },
}

export default words
