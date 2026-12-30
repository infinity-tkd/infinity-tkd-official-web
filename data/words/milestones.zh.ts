import type { MilestoneText } from './types'

/** Chinese for milestones in components/about/AboutPage.tsx, by year. The English is in that file; change both together. */
const words: Record<string, MilestoneText> = {
  '2023': {
    title: '为柬埔寨夺得东南亚运动会铜牌',
    subtitle: '自由品势 · 2023年金边东南亚运动会',
    desc: '在创办无限跆拳道之前，两位创始人代表柬埔寨出战2023年金边东南亚运动会。Keo Moni 获得男子个人自由品势铜牌，Keo Moni 与 Chon Sovan 随柬埔寨混合团体自由品势队获得铜牌。',
    highlights: [
      'Keo Moni：男子个人自由品势铜牌',
      'Keo Moni 与 Chon Sovan：混合团体自由品势铜牌',
      '在本土举办的东南亚运动会上代表柬埔寨出战',
    ],
  },
  '2025': {
    title: '无限跆拳道正式创立',
    subtitle: '金边 · 2025年8月16日',
    desc: 'Keo Moni 与 Chon Sovan 于2025年8月16日在金边创办无限跆拳道，以公认品势与自由品势为训练核心。',
    highlights: ['创立于柬埔寨金边', '由两位东南亚运动会奖牌得主带领', '以公认品势与自由品势为核心'],
  },
  '2026': {
    title: '金边两座道馆',
    subtitle: '克良总馆 · 奥林匹克体育场',
    desc: '无限跆拳道目前在两个校区授课：森速区克良总馆的工作日与周末班，以及国家奥林匹克体育场综合区的周末班。',
    highlights: ['克良总馆：周二至周日上课', '奥林匹克校区：周六与周日上课', '具体课程时间请见校区页面'],
  },
  '2028+': {
    title: '我们的目标',
    subtitle: '1,000名黑带，以及走上世界赛场的运动员',
    desc: '我们希望帮助柬埔寨的1,000名学员取得国技院黑带段位，也希望看到柬埔寨运动员在世界跆拳道联盟的赛事中参赛并获胜。',
    highlights: ['在柬埔寨培养1,000名国技院黑带', '柬埔寨学员参加国际比赛', '有一天，柬埔寨运动员站上奥运会赛场'],
  },
}

export default words
