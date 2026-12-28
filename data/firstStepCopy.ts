/**
 * The words of the "Your first class" part of the home page, in every language of the site: what holds people back, and
 * the answer. Each answer is short and leads to the page that holds the details. The facts are the owner's answers of
 * 2026-12-22 and the article about a first class.
 *
 * The Khmer, Chinese and Korean are written for review: a native reader should check them.
 */
import type { Language } from '@/data/translations'
interface FirstStepCopy {
  eyebrow: string
  title: string
  accent: string
  text: string
  worries: { question: string; answer: string; href: string; link: string }[]
  book: string
}

export const FIRST_STEP_COPY: Record<Language, FirstStepCopy> = {
  en: {
    eyebrow: 'Your first class',
    title: 'The first step',
    accent: 'is a small one',
    text: 'Four common worries, and our answers.',
    worries: [
      {
        question: '"My child is shy."',
        answer: 'Write it in the booking form, and we will tell the coach. Come ten minutes early, while the hall is still quiet.',
        href: '/blog/taekwondo-for-shy-kids',
        link: 'Help for a shy child',
      },
      {
        question: '"I have never done any sport."',
        answer: 'You start with the basics: how to stand, a punch and one kick. You do not have to be fit or flexible first.',
        href: '/programs/adult-taekwondo',
        link: 'Classes for adults',
      },
      {
        question: '"Will someone get hit?"',
        answer: 'In the first class you kick pads, not people. We have no sparring programme.',
        href: '/safeguarding',
        link: 'How we look after children',
      },
      {
        question: '"What if we do not like it?"',
        answer: 'Then you owe nothing. The first class is free, and you can decide at home.',
        href: '/pricing',
        link: 'What it costs if you stay',
      },
    ],
    book: 'Book a free class',
  },
  km: {
    eyebrow: 'ថ្នាក់ដំបូងរបស់អ្នក',
    title: 'ជំហានដំបូង',
    accent: 'គឺជាជំហានតូចមួយ',
    text: 'កង្វល់ទូទៅបួនយ៉ាង និងចម្លើយរបស់យើង។',
    worries: [
      {
        question: '«កូនខ្ញុំអៀន។»',
        answer: 'សូមសរសេរប្រាប់ក្នុងទម្រង់កក់ ដើម្បីឱ្យគ្រូបានដឹង។ មកមុនម៉ោងដប់នាទី ពេលដែលសាលហាត់នៅស្ងាត់។',
        href: '/blog/taekwondo-for-shy-kids',
        link: 'ជំនួយសម្រាប់កុមារអៀន (ជាភាសាអង់គ្លេស)',
      },
      {
        question: '«ខ្ញុំមិនធ្លាប់លេងកីឡាទេ។»',
        answer: 'អ្នកចាប់ផ្តើមពីមូលដ្ឋាន៖ របៀបឈរ ការដាល់មួយ និងការទាត់មួយ។ អ្នកមិនចាំបាច់មានកម្លាំង ឬទន់ខ្លួនជាមុនទេ។',
        href: '/programs/adult-taekwondo',
        link: 'ថ្នាក់សម្រាប់មនុស្សពេញវ័យ',
      },
      {
        question: '«តើមានគេត្រូវទាត់ទេ?»',
        answer: 'ក្នុងថ្នាក់ដំបូង អ្នកទាត់លើទ្រនាប់ទាត់ មិនមែនទាត់មនុស្សទេ។ យើងគ្មានកម្មវិធីប្រយុទ្ធ (sparring) ទេ។',
        href: '/safeguarding',
        link: 'របៀបដែលយើងថែទាំកុមារ',
      },
      {
        question: '«ចុះបើយើងមិនចូលចិត្ត?»',
        answer: 'អ្នកមិនជំពាក់អ្វីទេ។ ថ្នាក់ដំបូងឥតគិតថ្លៃ ហើយអ្នកអាចសម្រេចចិត្តនៅផ្ទះ។',
        href: '/pricing',
        link: 'តម្លៃ បើអ្នកបន្តរៀន',
      },
    ],
    book: 'កក់ថ្នាក់ឥតគិតថ្លៃ',
  },
  zh: {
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
  },
  ko: {
    eyebrow: '첫 수업',
    title: '첫걸음은',
    accent: '작아도 됩니다',
    text: '자주 하시는 걱정 네 가지와 저희의 답입니다.',
    worries: [
      {
        question: '"아이가 낯을 가려요."',
        answer: '예약할 때 적어 주시면 사범님이 미리 알 수 있습니다. 도장이 조용할 때 10분 일찍 오세요.',
        href: '/blog/taekwondo-for-shy-kids',
        link: '낯을 가리는 아이를 위한 글 (영어)',
      },
      {
        question: '"운동을 해 본 적이 없어요."',
        answer: '서는 법, 지르기 하나, 발차기 하나부터 시작합니다. 체력이나 유연성을 먼저 기를 필요는 없습니다.',
        href: '/programs/adult-taekwondo',
        link: '성인 수업 (영어)',
      },
      {
        question: '"누가 맞지는 않나요?"',
        answer: '첫 수업에서는 사람이 아니라 미트를 찹니다. 겨루기 수업은 없습니다.',
        href: '/safeguarding',
        link: '어린이 보호 방침 (영어)',
      },
      {
        question: '"마음에 들지 않으면요?"',
        answer: '내실 돈은 없습니다. 첫 수업은 무료이고, 집에 가서 결정하시면 됩니다.',
        href: '/pricing',
        link: '계속 다닐 때의 수련비',
      },
    ],
    book: '무료 수업 예약하기',
  },
}
