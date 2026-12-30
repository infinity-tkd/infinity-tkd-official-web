import type { TrainingDisciplineText } from '@/data/belts'

/** Chinese for TRAINING_DISCIPLINES in data/belts.ts, by key. The English is in that file; change both together. */
const words: Record<string, TrainingDisciplineText> = {
  poomsae: {
    label: '品势',
    summary: '公认品势、新品势与自由品势',
    description: '公认品势 (太极系列与黑带品势)、国技院为黑带设立的新品势，以及配合音乐编排的自由品势。',
  },
  demonstration: {
    label: '表演',
    summary: '团体表演与编排',
    description: '融合品势、踢法、击破与特技的团体表演套路，在演出、节庆与各类活动中呈现。',
  },
  tricking: {
    label: '特技',
    summary: '腾空踢、空翻与转体',
    description: '循序渐进地练习腾空踢、空翻与转体，打造自由品势与表演所需的技能。',
  },
  hosinsul: {
    label: '护身术',
    summary: '实用的国技院护身术',
    description: '按腰带级别循序教授的国技院护身术：摆脱抓握与锁喉、关节技、摔法，以及高级别学员的防器械技术。',
  },
  breaking: {
    label: '击破',
    summary: '力量、速度与精准',
    description: '击破 (Kyukpa) 考验力量、速度与精准，从白带的单块木板，到表演用的多目标击破。',
  },
}

export default words
