import type { BrainText } from './types'

/** Chinese for brainNodes in components/InfinityBrainAnimation.tsx, by id. The English is in that file; change both together. */
const words: Record<string, BrainText> = {
  prefrontal: {
    name: '前额叶皮层 (Prefrontal Cortex)',
    region: '专注与记忆',
    desc: '大脑前部帮助您计划、记住下一个动作并排除干扰。学习新品势时就会用到它。',
    practice: '把品势分成小段来学，再独立从头到尾完整做一遍。',
  },
  motor: {
    name: '运动皮层 (Motor Cortex)',
    region: '动作',
    desc: '它向肌肉发出信号。同一个踢腿正确重复得越多，动作就越流畅。',
    practice: '先慢而准确地踢，再加速度，最后加高度。',
  },
  cerebellum: {
    name: '小脑 (Cerebellum)',
    region: '平衡与时机',
    desc: '大脑后部帮助您单腿站稳、把握动作时机，并在旋踢后稳稳落地。',
    practice: '提膝，保持几次呼吸，然后不落脚直接踢出。',
  },
  budongsim: {
    name: '不动心 (Budongsim)',
    region: '保持冷静',
    desc: '“不动心”指不动摇的心，如风中的山。升带考试前人人都会紧张，缓慢呼吸能帮助您平静地开始。',
    practice: '第一个动作之前，慢慢呼吸三次。',
  },
}

export default words
