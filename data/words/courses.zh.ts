import type { AcademyCourseText } from '@/data/academy'

/** Chinese for academyCourses in data/academy.ts, by id. The English is in that file; change both together. */
const words: Record<string, AcademyCourseText> = {
  'poomsae-fundamentals': {
    title: '传统跆拳道与品势',
    subtitle: '基本动作、礼仪与公认品势',
    description: '我们的核心晋级课程，教授国技院传统跆拳道：基本动作、道场礼仪，以及从太极一章至八章到黑带品势（高丽、金刚、太白、平原、十进、地跆、天拳、汉水、一如）的公认品势。黑带学员还会学习国技院新品势。',
    level: '所有级别',
    beltRequirement: '白带及以上',
    badge: '跆拳道',
    learningObjectives: [
      '主要步法：前行步、弓步、后弓步与鹤立步',
      '如何转动髋部，让格挡和击打有力',
      '整套品势中的呼吸与节奏',
      '国技院品/段考试中考官看重什么',
    ],
    prerequisites: '无。欢迎初学者。',
  },
  'freestyle-poomsae-tricking': {
    title: '自由品势与特技踢腿',
    subtitle: '配合音乐的跳踢与旋踢',
    description: '循序渐进地学习跳踢、旋踢与空翻踢，再配上音乐编入自由品势。每个新动作都从低而简单开始，落地稳了才加高度。',
    level: '中级',
    beltRequirement: '绿带及以上',
    badge: '跆拳道',
    learningObjectives: [
      '跳踢与旋踢的起跳和落地',
      '干净的 540 度与 720 度踢腿，有高度也有控制',
      '旋转时清楚自己在空中的位置',
      '编排与音乐相配的自由品势',
    ],
    prerequisites: '您已经会横踢、旋风踢和侧手翻。',
  },
  'hosinsul-breaking': {
    title: '护身术与击破',
    subtitle: '国技院护身术 (호신술) 与击破 (격파)',
    description: '实用的国技院护身术与击破训练。学习用解脱、关节技与摔法应对抓握、锁喉与击打，再从击破一块木板开始，逐步提升精准与力量，直到连续击破多个目标。',
    level: '所有级别',
    beltRequirement: '白带及以上',
    badge: '跆拳道',
    learningObjectives: [
      '挣脱抓手腕、抓衣服、抓头发、锁喉和熊抱',
      '关节技、摔法与安全倒地（落法）',
      '用手技、踢腿和旋踢击破木板',
      '表演中的连续击破',
    ],
    prerequisites: '无。技术随腰带级别逐步加深。',
  },
  'elite-competition-team': {
    title: '比赛训练',
    subtitle: '备战国内与国际比赛',
    description: '面向希望参加公认品势、自由品势与表演项目的学员，备战柬埔寨国内与国际比赛。',
    level: '高级',
    beltRequirement: '择优选拔',
    badge: '竞技训练',
    learningObjectives: [
      '按竞赛规则和时间限制完成整套品势',
      '准确度（4.0）与表现力（6.0）：公认品势评分的两个部分',
      '双人与团体品势：动作如一',
      '安排训练，让自己在比赛当天状态最好',
    ],
    prerequisites: '请先和教练沟通。名额通过选拔确定。',
  },
  'calisthenics-progression': {
    title: '跆拳道力量与柔韧',
    subtitle: '踢得更高、站得更稳、落地更轻',
    description: '为跆拳道服务的自重训练：强化腿部与髋部以利踢腿，强化核心以保持平衡，提升柔韧以抬高腿而不拉伤。',
    level: '所有级别',
    badge: '跆拳道科学',
    learningObjectives: [
      '腿部和髋部力量，让踢腿更高更快',
      '核心力量，单腿站立更稳',
      '对发育中的身体安全的柔韧练习',
      '有控制地起跳与落地',
    ],
    prerequisites: '无。每个练习都有更简单的做法。',
  },
  'sports-first-aid-injury-prevention': {
    title: '踢腿原理与预防受伤',
    subtitle: '动作、热身与恢复',
    description: '了解踢腿为何有效，以及如何长久地练下去。学员学习髋、膝、踝的发力顺序、正确的热身方法，以及高强度训练后的恢复。',
    level: '所有级别',
    badge: '跆拳道科学',
    learningObjectives: [
      '踢腿的顺序：髋、膝、踝，再依次收回',
      '为髋、膝、踝做好准备的热身',
      '高强度训练后的休息与恢复',
      '什么时候该停下来并告诉教练',
    ],
    prerequisites: '无。',
  },
}

export default words
