import type { FirstStepCopy } from '@/data/firstStepCopy'

/** Chinese for FIRST_STEP_COPY in data/firstStepCopy.ts. The English is in that file; change both together. */
const words: FirstStepCopy = {
  eyebrow: '您的第一堂课',
  title: '第一步',
  accent: '其实很小',
  text: '四个常见的担心，和我们的回答。',
  worries: [
    {
      question: '“我的孩子怕生。”',
      answer: '请写在预约表里，让教练提前知道。早到十分钟，那时场地还很安静。',
      href: '/blog/taekwondo-for-shy-kids',
      link: '如何帮助怕生的孩子（英文）',
    },
    {
      question: '“我从来没有运动过。”',
      answer: '从基本动作开始：怎么站，一个冲拳，一个踢腿。不需要先练好体能或柔韧。',
      href: '/programs/adult-taekwondo',
      link: '成人课程（英文）',
    },
    {
      question: '“会有人被打到吗？”',
      answer: '第一堂课只踢脚靶，不踢人。我们没有对打课程。',
      href: '/safeguarding',
      link: '我们如何保护儿童（英文）',
    },
    {
      question: '“如果不喜欢怎么办？”',
      answer: '不需要付任何费用。第一堂课免费，可以回家再决定。',
      href: '/pricing',
      link: '继续学习的价格',
    },
  ],
  book: '预约免费课程',
}

export default words
