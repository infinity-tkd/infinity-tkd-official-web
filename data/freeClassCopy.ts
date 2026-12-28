/**
 * The words of the booking page (/free-class) in every language of the site. The facts are the owner's answers of
 * 2026-12-22 and the article about a first class; days and times come from data/locations.ts (lib/freeClass.ts). What to
 * wear and bring is in data/dojangVisit.ts, shared with the dojang pages.
 *
 * Nothing here promises a place in a class: the form sends a request, and a person answers it.
 * The Khmer, Chinese and Korean are written for review: a native reader should check them.
 */
import type { Language } from '@/data/translations'
import type { StudentAgeId } from '@/lib/freeClass'

interface FreeClassCopy {
  eyebrow: string
  title: string
  accent: string
  intro: string
  facts: string[]
  formTitle: string
  who: string
  ages: Record<StudentAgeId, string>
  where: string
  notSure: string
  notSureNote: string
  day: string
  anyDay: string
  time: string
  anyTime: string
  dayFirst: string
  name: string
  note: string
  notePlaceholder: string
  send: string
  /** Under the button: what sending does and does not do. */
  request: string
  /** The visitor's own words are missing: the age, the name or the phone number. */
  required: string
  chat: string
  /** The message a chat app opens with. {age}, {branch} and {when} are filled in. */
  chatMessage: string
  sentTitle: string
  sentText: string
  nextTitle: string
  next: string[]
  seeDojang: string
  stepsTitle: string
  stepsNote: string
  steps: { title: string; text: string }[]
  moreAboutClass: string
}

export const FREE_CLASS_COPY: Record<Language, FreeClassCopy> = {
  en: {
    eyebrow: 'Free trial class',
    title: 'Book a free',
    accent: 'Taekwondo class',
    intro: 'Tell us who it is for and which day suits you. We write back to confirm the time.',
    facts: ['Beginners from age 4', 'No uniform needed', 'No need to join afterwards'],
    formTitle: 'Your booking',
    who: 'Who is the class for?',
    ages: { '4-6': 'Child, 4 to 6', '7-11': 'Child, 7 to 11', '12-17': 'Teenager, 12 to 17', '18-plus': 'Adult, 18 or older' },
    where: 'Which dojang is closer to you?',
    notSure: 'Not sure yet',
    notSureNote: 'We help you choose',
    day: 'Which day suits you?',
    anyDay: 'Any day',
    time: 'What time?',
    anyTime: 'Suggest a time for me',
    dayFirst: 'Choose a day first',
    name: 'Your name',
    note: 'Anything the coach should know? (optional)',
    notePlaceholder: 'For example: shy with new people, or an old injury',
    send: 'Book my free class',
    request: 'We usually reply within a day. Please wait for our answer before you come.',
    required: 'Please choose who the class is for, and give your name and a phone number or Telegram name.',
    chat: 'Or send the same request by chat:',
    chatMessage: 'Hello Infinity Taekwondo, I would like to book a free class.\nStudent: {age}\nDojang: {branch}\nDay and time: {when}',
    sentTitle: 'We have your request',
    sentText: 'Thank you. We usually reply within a day, by phone or Telegram.',
    nextTitle: 'What happens next',
    next: [
      'We write to you to confirm the day and time.',
      'You come ten minutes early, in a T-shirt and loose trousers, with water.',
      'You try the class. You can decide about joining later, at home.',
    ],
    seeDojang: 'Find the way to',
    stepsTitle: 'What happens in the first class',
    stepsNote: 'A class lasts 90 to 120 minutes.',
    steps: [
      { title: 'You arrive', text: 'Shoes off, meet the coach, and stand where you can see someone to copy.' },
      { title: 'You bow and warm up', text: 'A little jogging and easy stretching.' },
      { title: 'You learn the basics', text: 'How to stand, a punch and one kick.' },
      { title: 'You kick a pad', text: 'The same kick, now on a target. Your kicks go to pads, never to people.' },
      { title: 'You stretch and go home', text: 'You do not have to decide anything that day.' },
    ],
    moreAboutClass: 'More about the first class',
  },
  km: {
    eyebrow: 'ថ្នាក់សាកល្បង',
    title: 'ថ្នាក់តេក្វាន់ដូដំបូង',
    accent: 'ឥតគិតថ្លៃ',
    intro: 'ប្រាប់យើងថាថ្នាក់នេះសម្រាប់អ្នកណា និងថ្ងៃណាងាយស្រួលសម្រាប់អ្នក។ យើងនឹងឆ្លើយតបដើម្បីបញ្ជាក់ម៉ោង។',
    facts: ['អ្នកចាប់ផ្តើមដំបូង ចាប់ពីអាយុ ៤ ឆ្នាំ', 'មិនចាំបាច់មានឯកសណ្ឋាន', 'មិនតម្រូវឱ្យចូលរៀនបន្ត'],
    formTitle: 'ការកក់របស់អ្នក',
    who: 'តើថ្នាក់នេះសម្រាប់អ្នកណា?',
    ages: { '4-6': 'កុមារ ៤ ដល់ ៦ ឆ្នាំ', '7-11': 'កុមារ ៧ ដល់ ១១ ឆ្នាំ', '12-17': 'យុវវ័យ ១២ ដល់ ១៧ ឆ្នាំ', '18-plus': 'មនុស្សពេញវ័យ ១៨ ឆ្នាំឡើង' },
    where: 'តើដូជាំង (Dojang) មួយណានៅជិតអ្នកជាង?',
    notSure: 'មិនទាន់ប្រាកដ',
    notSureNote: 'យើងជួយអ្នកជ្រើសរើស',
    day: 'តើថ្ងៃណាងាយស្រួលសម្រាប់អ្នក?',
    anyDay: 'ថ្ងៃណាក៏បាន',
    time: 'តើម៉ោងប៉ុន្មាន?',
    anyTime: 'សូមជួយណែនាំម៉ោង',
    dayFirst: 'សូមជ្រើសរើសថ្ងៃជាមុនសិន',
    name: 'ឈ្មោះរបស់អ្នក',
    note: 'តើមានអ្វីដែលគ្រូគួរដឹងទេ? (បើមាន)',
    notePlaceholder: 'ឧទាហរណ៍៖ អៀនជាមួយមនុស្សថ្មី ឬធ្លាប់មានរបួស',
    send: 'កក់ថ្នាក់ឥតគិតថ្លៃ',
    request: 'ជាធម្មតាយើងឆ្លើយតបក្នុងរយៈពេលមួយថ្ងៃ។ សូមរង់ចាំចម្លើយរបស់យើង មុនពេលអញ្ជើញមក។',
    required: 'សូមជ្រើសរើសថាថ្នាក់នេះសម្រាប់អ្នកណា ហើយបំពេញឈ្មោះ និងលេខទូរស័ព្ទ ឬឈ្មោះ Telegram របស់អ្នក។',
    chat: 'ឬផ្ញើសំណើដដែលនេះតាមសារ៖',
    chatMessage: 'សួស្តី អុីនហ្វីនីធី តេក្វាន់ដូ ខ្ញុំចង់កក់ថ្នាក់ឥតគិតថ្លៃ។\nសិស្ស៖ {age}\nដូជាំង៖ {branch}\nថ្ងៃ និងម៉ោង៖ {when}',
    sentTitle: 'យើងបានទទួលសំណើរបស់អ្នកហើយ',
    sentText: 'សូមអរគុណ។ ជាធម្មតាយើងឆ្លើយតបក្នុងរយៈពេលមួយថ្ងៃ តាមទូរស័ព្ទ ឬ Telegram។',
    nextTitle: 'ជំហានបន្ទាប់',
    next: [
      'យើងផ្ញើសារទៅអ្នក ដើម្បីបញ្ជាក់ថ្ងៃ និងម៉ោង។',
      'អ្នកមកមុនម៉ោងដប់នាទី ដោយពាក់អាវយឺត និងខោធូរៗ ហើយយកទឹកមកជាមួយ។',
      'អ្នកសាកល្បងរៀន។ ការសម្រេចចិត្តចូលរៀន អាចធ្វើនៅពេលក្រោយ នៅផ្ទះក៏បាន។',
    ],
    seeDojang: 'មើលផ្លូវទៅ',
    stepsTitle: 'តើមានអ្វីខ្លះក្នុងថ្នាក់ដំបូង',
    stepsNote: 'ថ្នាក់មួយមានរយៈពេល ៩០ ទៅ ១២០ នាទី។',
    steps: [
      { title: 'អ្នកមកដល់', text: 'ដោះស្បែកជើង ជួបគ្រូ ហើយឈរនៅកន្លែងដែលអាចមើលធ្វើតាមគេបាន។' },
      { title: 'អ្នកគោរព និងកម្តៅសាច់ដុំ', text: 'រត់តិចៗ និងទាញសាច់ដុំស្រាលៗ។' },
      { title: 'អ្នករៀនមូលដ្ឋាន', text: 'របៀបឈរ ការដាល់មួយ និងការទាត់មួយ។' },
      { title: 'អ្នកទាត់លើទ្រនាប់ទាត់', text: 'ការទាត់ដដែល តែលើកនេះទាត់ទៅលើទ្រនាប់ទាត់ មិនមែនទៅលើមនុស្សទេ។' },
      { title: 'អ្នកទាញសាច់ដុំ ហើយទៅផ្ទះវិញ', text: 'អ្នកមិនចាំបាច់សម្រេចចិត្តអ្វីនៅថ្ងៃនោះទេ។' },
    ],
    moreAboutClass: 'អានបន្ថែមអំពីថ្នាក់ដំបូង',
  },
  zh: {
    eyebrow: '免费试课',
    title: '预约一节免费的',
    accent: '跆拳道课',
    intro: '告诉我们谁来上课、哪天方便。我们会回复您并确认时间。',
    facts: ['4 岁以上初学者', '不需要道服', '试课后不必报名'],
    formTitle: '您的预约',
    who: '谁来上课？',
    ages: { '4-6': '儿童，4 至 6 岁', '7-11': '儿童，7 至 11 岁', '12-17': '青少年，12 至 17 岁', '18-plus': '成人，18 岁以上' },
    where: '哪所道馆离您更近？',
    notSure: '还不确定',
    notSureNote: '我们帮您选择',
    day: '哪天方便？',
    anyDay: '哪天都可以',
    time: '什么时间？',
    anyTime: '请为我推荐时间',
    dayFirst: '请先选择日期',
    name: '您的姓名',
    note: '有什么需要教练知道的吗？（选填）',
    notePlaceholder: '例如：怕生，或有旧伤',
    send: '预约免费课程',
    request: '我们通常会在一天内回复。请等我们答复后再来。',
    required: '请选择谁来上课，并填写您的姓名以及电话或 Telegram 用户名。',
    chat: '也可以用聊天软件发送同样的内容：',
    chatMessage: '您好，无限跆拳道，我想预约一节免费课程。\n学员：{age}\n道馆：{branch}\n日期和时间：{when}',
    sentTitle: '我们已收到您的预约',
    sentText: '谢谢。我们通常会在一天内通过电话或 Telegram 回复您。',
    nextTitle: '接下来',
    next: ['我们会联系您，确认日期和时间。', '请提前十分钟到，穿 T 恤和宽松长裤，并带上水。', '先上课体验。要不要报名，可以回家再决定。'],
    seeDojang: '查看路线：',
    stepsTitle: '第一堂课会做什么',
    stepsNote: '每节课 90 至 120 分钟。',
    steps: [
      { title: '到达', text: '脱鞋，认识教练，站在能看到别人动作的位置。' },
      { title: '行礼和热身', text: '慢跑一会儿，做简单的拉伸。' },
      { title: '学习基本动作', text: '怎么站，一个冲拳，一个踢腿。' },
      { title: '踢脚靶', text: '同样的踢腿，这次踢在靶上。只踢靶，不踢人。' },
      { title: '拉伸，然后回家', text: '当天不需要做任何决定。' },
    ],
    moreAboutClass: '进一步了解第一堂课（英文）',
  },
  ko: {
    eyebrow: '무료 체험 수업',
    title: '무료 태권도 수업',
    accent: '예약하기',
    intro: '누가 배울지, 어느 요일이 편한지 알려 주세요. 답장으로 시간을 확정해 드립니다.',
    facts: ['4세부터, 처음이어도 괜찮아요', '도복이 없어도 됩니다', '체험 후 등록하지 않아도 됩니다'],
    formTitle: '예약 내용',
    who: '누가 수업을 듣나요?',
    ages: { '4-6': '어린이, 4~6세', '7-11': '어린이, 7~11세', '12-17': '청소년, 12~17세', '18-plus': '성인, 18세 이상' },
    where: '어느 도장이 더 가까운가요?',
    notSure: '아직 모르겠어요',
    notSureNote: '함께 골라 드립니다',
    day: '어느 요일이 편한가요?',
    anyDay: '아무 요일이나',
    time: '몇 시가 좋은가요?',
    anyTime: '시간을 추천해 주세요',
    dayFirst: '먼저 요일을 골라 주세요',
    name: '이름',
    note: '사범님이 알아야 할 점이 있나요? (선택)',
    notePlaceholder: '예: 낯을 가려요, 예전에 다친 적이 있어요',
    send: '무료 수업 예약하기',
    request: '보통 하루 안에 답장을 드립니다. 저희 답장을 받은 뒤에 방문해 주세요.',
    required: '누가 수업을 듣는지 고르고, 이름과 전화번호 또는 텔레그램 이름을 적어 주세요.',
    chat: '같은 내용을 메신저로 보내기:',
    chatMessage: '안녕하세요, 인피니티 태권도. 무료 수업을 예약하고 싶습니다.\n수련생: {age}\n도장: {branch}\n요일과 시간: {when}',
    sentTitle: '예약 요청을 받았습니다',
    sentText: '감사합니다. 보통 하루 안에 전화나 텔레그램으로 답장을 드립니다.',
    nextTitle: '다음 순서',
    next: ['요일과 시간을 확정하기 위해 연락드립니다.', '티셔츠와 편한 바지를 입고 물을 챙겨 10분 일찍 오세요.', '수업을 체험해 보세요. 등록은 집에 가서 천천히 결정하셔도 됩니다.'],
    seeDojang: '오시는 길:',
    stepsTitle: '첫 수업에서 하는 일',
    stepsNote: '수업은 90~120분입니다.',
    steps: [
      { title: '도착', text: '신발을 벗고 사범님께 인사한 뒤, 따라 할 사람이 보이는 자리에 섭니다.' },
      { title: '인사와 준비 운동', text: '가볍게 뛰고 쉬운 스트레칭을 합니다.' },
      { title: '기본 동작', text: '서는 법, 지르기 하나, 발차기 하나를 배웁니다.' },
      { title: '미트 차기', text: '같은 발차기로 미트를 찹니다. 사람은 차지 않습니다.' },
      { title: '스트레칭 후 귀가', text: '그날 바로 결정하지 않으셔도 됩니다.' },
    ],
    moreAboutClass: '첫 수업 더 알아보기 (영어)',
  },
}
