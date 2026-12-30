import type { FirstStepCopy } from '@/data/firstStepCopy'

/** Korean for FIRST_STEP_COPY in data/firstStepCopy.ts. The English is in that file; change both together. */
const words: FirstStepCopy = {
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
}

export default words
