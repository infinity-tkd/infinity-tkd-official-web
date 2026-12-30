import type { LibraryCategoryText } from '@/data/library/types'

/** Chinese for libraryCategoriesMeta in data/library/categories.ts, by id. The English is in that file; change both together. */
const words: Record<string, LibraryCategoryText> = {
  poomsae: {
    title: '品势 (Poomsae)',
    subtitle: '太极一至八章与黑带品势',
    description: '由格挡、击打、踢腿和步法组成的固定套路，从初学者的太极一章到最高段位的品势。',
  },
  'kicking-fundamentals': {
    title: '基础腿法',
    subtitle: '每位学员最先学的踢法',
    description: '前踢、横踢、侧踢、下劈，以及其他一切动作所依赖的基本踢法。',
  },
  'kicking-advanced': {
    title: '高级腿法',
    subtitle: '跳踢、旋踢与 540° 踢',
    description: '用于示范、自由品势和比赛的旋转与腾空腿法。',
  },
  'hand-techniques': {
    title: '手部技术',
    subtitle: '格挡、手刀、肘击与冲拳',
    description: '下段、中段与上段格挡，手刀防守，冲拳和肘击。',
  },
  stances: {
    title: '步法 (Seogi)',
    subtitle: '重心在哪里，为什么',
    description: '其他所有技术的立足点：前行步 (Ap-seogi)、弓步 (Ap-kubi)、后弓步 (Dwit-kubi)、虎步 (Beom-seogi) 与鹤立步 (Hakdari-seogi)。',
  },
  hosinsul: {
    title: '护身术 (Hosinsul)',
    subtitle: '解脱、关节技与自我保护',
    description: '如何挣脱抓握、控制关节并安全离开。能走开时，先走开。',
  },
  'tricking-acrobatics': {
    title: '特技 (Tricking)',
    subtitle: '用于自由品势的空翻与转体',
    description: '跆拳道腿法与空翻、转体相结合，用于自由品势与示范表演。',
  },
  history: {
    title: '跆拳道历史',
    subtitle: '从古代朝鲜到奥运会',
    description: '跆拳道的发展：古代朝鲜武艺、最早的道馆（馆）、1972年的国技院，以及奥运会。',
  },
  'competition-rules': {
    title: '比赛规则',
    subtitle: '得分与判罚怎么算',
    description: '用简单的话解释世界跆拳道联盟的比赛规则：得分、判罚、录像审议，以及品势如何评分。',
  },
}

export default words
