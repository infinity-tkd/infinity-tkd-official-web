import type { BranchPageId } from '@/data/branchPages'

/**
 * What a parent wants to know before coming to a dojang for the first time, for the two dojang pages
 * (components/locations/BranchPageClient.tsx).
 *
 * Only facts the academy has confirmed. Which entrance to use, where to park, which room it is and who teaches there are
 * NOT here, because nobody has told us yet: add them to `notes` once the academy has.
 *
 * {classes} is the number of classes a week (content/pricing.json) and {phone} the dojang's own number
 * (data/locations.ts). tests/unit/dojangVisit.test.ts checks these words against the timetable.
 */

/** The article about a first class, linked from both pages. */
export const FIRST_CLASS_ARTICLE = 'what-to-expect-at-your-first-taekwondo-class'

export interface VisitNote {
  title: string
  text: string
}

export interface DojangVisitCopy {
  /** Four short facts under the class times. */
  basics: string[]
  notesTitle: string
  notes: Record<BranchPageId, VisitNote[]>
  firstTitle: string
  first: VisitNote[]
  firstClassLink: string
  packingLink: string
}

export interface WayInStep {
  /** A photo from public/photos, listed in data/sitePhotos.ts. */
  photo: string
  text: Record<'en' | 'km' | 'zh' | 'ko', string>
}

/**
 * The way to the mat in photos, one step after another: the street or gate, the entrance, the hall. Empty until the
 * academy has sent the photos and said which gate it is; the dojang's page shows the steps as soon as there is one.
 */
export const WAY_IN: Record<BranchPageId, WayInStep[]> = {
  'kouk-khleang-branch': [],
  'olympic-branch': [],
}

export const DOJANG_VISIT: Record<'en' | 'km' | 'zh' | 'ko', DojangVisitCopy> = {
  en: {
    basics: ['From age 4', '90 to 120 minutes a class', '{classes} classes a week', 'First class free'],
    notesTitle: 'Good to know about this dojang',
    notes: {
      'kouk-khleang-branch': [
        {
          title: 'Classes for children only',
          text: 'From Tuesday to Friday, two classes a day are for children only. They are marked "Kids class" in the times above.',
        },
        {
          title: 'Evening classes',
          text: 'There is an evening class every day from Tuesday to Sunday, for people who work or study during the day.',
        },
        {
          title: 'Mondays',
          text: 'Monday is our rest day. In some seasons we hold an open workshop on a Monday, and we announce it beforehand.',
        },
        {
          title: 'Finding the entrance',
          text: 'The pin on the map marks the dojang. If you cannot find the entrance, call or message us on {phone}.',
        },
      ],
      'olympic-branch': [
        {
          title: 'Which gate to use',
          text: 'The stadium complex is large and has several gates. Message us on {phone} before your first visit and we will tell you which one is closest.',
        },
        {
          title: 'One class each morning',
          text: 'There is one class on Saturday and one on Sunday. Children, teenagers and adults share it.',
        },
        {
          title: 'On weekdays',
          text: 'There are no weekday classes here. Kouk Khleang has classes from Tuesday to Friday.',
        },
        {
          title: 'The same lessons and belts',
          text: 'Both dojangs follow the same belt syllabus.',
        },
      ],
    },
    firstTitle: 'Before your first visit',
    first: [
      { title: 'Come ten minutes early', text: 'That leaves time to meet the coach and look around before class starts.' },
      { title: 'Wear sports clothes', text: 'A T-shirt and loose trousers are enough. Do not buy a uniform yet.' },
      { title: 'Bring water and a small towel', text: 'We train barefoot. Flip-flops are handy for walking to the mat.' },
      { title: 'Tell us about your health', text: 'If there is asthma, an old injury or anything else the coach should know, say so before class starts.' },
    ],
    firstClassLink: 'What happens in a first class',
    packingLink: 'The full packing list',
  },
  km: {
    basics: ['ចាប់ពីអាយុ ៤ ឆ្នាំ', 'មួយថ្នាក់ ៩០ ទៅ ១២០ នាទី', '{classes} ថ្នាក់ក្នុងមួយសប្តាហ៍', 'ថ្នាក់ដំបូងមិនគិតថ្លៃ'],
    notesTitle: 'ព័ត៌មានគួរដឹងអំពីដូជាំងនេះ',
    notes: {
      'kouk-khleang-branch': [
        {
          title: 'ថ្នាក់សម្រាប់តែកុមារ',
          text: 'ពីថ្ងៃអង្គារដល់ថ្ងៃសុក្រ មានថ្នាក់សម្រាប់តែកុមារពីរថ្នាក់ក្នុងមួយថ្ងៃ។ ម៉ោងសិក្សាខាងលើមានសរសេរថា «ថ្នាក់កុមារ» នៅខាងក្រោយ។',
        },
        {
          title: 'ថ្នាក់ពេលល្ងាច',
          text: 'មានថ្នាក់ពេលល្ងាចរៀងរាល់ថ្ងៃ ពីថ្ងៃអង្គារដល់ថ្ងៃអាទិត្យ សម្រាប់អ្នកដែលធ្វើការ ឬរៀននៅពេលថ្ងៃ។',
        },
        {
          title: 'ថ្ងៃចន្ទ',
          text: 'ថ្ងៃចន្ទជាថ្ងៃសម្រាករបស់យើង។ នៅរដូវកាលខ្លះ យើងរៀបចំសិក្ខាសាលាបើកទូលាយនៅថ្ងៃចន្ទ ហើយយើងប្រកាសជាមុន។',
        },
        {
          title: 'ការរកច្រកចូល',
          text: 'សញ្ញានៅលើផែនទីបង្ហាញទីតាំងដូជាំង។ បើរកច្រកចូលមិនឃើញ សូមទូរស័ព្ទ ឬផ្ញើសារមកលេខ {phone}។',
        },
      ],
      'olympic-branch': [
        {
          title: 'ត្រូវចូលតាមច្រកណា',
          text: 'បរិវេណពហុកីឡដ្ឋានធំ ហើយមានច្រកទ្វារច្រើន។ សូមផ្ញើសារមកលេខ {phone} មុនមកលើកដំបូង យើងនឹងប្រាប់ច្រកដែលនៅជិតជាងគេ។',
        },
        {
          title: 'ថ្នាក់មួយក្នុងមួយព្រឹក',
          text: 'មានថ្នាក់មួយនៅថ្ងៃសៅរ៍ និងមួយនៅថ្ងៃអាទិត្យ។ កុមារ យុវវ័យ និងមនុស្សពេញវ័យហាត់ជាមួយគ្នា។',
        },
        {
          title: 'ថ្ងៃធ្វើការ',
          text: 'នៅទីនេះគ្មានថ្នាក់ថ្ងៃធ្វើការទេ។ ដូជាំងគោកឃ្លាងមានថ្នាក់ពីថ្ងៃអង្គារដល់ថ្ងៃសុក្រ។',
        },
        {
          title: 'មេរៀន និងខ្សែក្រវាត់ដូចគ្នា',
          text: 'ដូជាំងទាំងពីរបង្រៀនតាមកម្មវិធីខ្សែក្រវាត់តែមួយ។',
        },
      ],
    },
    firstTitle: 'មុនមកលើកដំបូង',
    first: [
      { title: 'មកដល់ ១០ នាទីមុនម៉ោងចូលរៀន', text: 'អ្នកមានពេលជួបគ្រូបង្វឹក និងមើលកន្លែងហាត់ មុនចូលរៀន។' },
      { title: 'ស្លៀកពាក់សម្លៀកបំពាក់កីឡា', text: 'អាវយឺត និងខោជើងវែងធូរៗគឺគ្រប់គ្រាន់ហើយ។ កុំទាន់ទិញឯកសណ្ឋាន។' },
      { title: 'យកទឹក និងកន្សែងតូចមួយ', text: 'យើងហាត់ជើងទទេ។ ស្បែកជើងផ្ទាត់ងាយស្រួលសម្រាប់ដើរទៅកម្រាល។' },
      { title: 'ប្រាប់យើងអំពីសុខភាព', text: 'បើមានជំងឺហឺត របួសចាស់ ឬអ្វីផ្សេងទៀតដែលគ្រូគួរដឹង សូមប្រាប់មុនចូលរៀន។' },
    ],
    firstClassLink: 'អ្វីដែលកើតឡើងក្នុងថ្នាក់ដំបូង',
    packingLink: 'បញ្ជីរបស់ដែលត្រូវយក (ជាភាសាអង់គ្លេស)',
  },
  zh: {
    basics: ['4 岁起可参加', '每节课 90 至 120 分钟', '每周 {classes} 节课', '首次试课免费'],
    notesTitle: '关于这所道馆',
    notes: {
      'kouk-khleang-branch': [
        { title: '儿童专班', text: '周二至周五每天有两节课只收儿童，在上面的时间后标有“儿童班”。' },
        { title: '晚间课程', text: '周二至周日每天都有晚间课程，适合白天上班或上学的人。' },
        { title: '周一', text: '周一是休息日。部分时段我们会在周一举办公开工作坊，并提前通知。' },
        { title: '寻找入口', text: '地图上的标记就是道馆的位置。如果找不到入口，请拨打 {phone} 或发消息给我们。' },
      ],
      'olympic-branch': [
        { title: '从哪个门进', text: '体育场综合区很大，有多个入口。第一次来之前，请发消息至 {phone}，我们会告诉您哪个门最近。' },
        { title: '每天上午一节课', text: '周六一节，周日一节。儿童、青少年和成人一起上课。' },
        { title: '工作日', text: '这里工作日没有课程。克良总馆周二至周五都有课。' },
        { title: '课程与腰带相同', text: '两所道馆使用同一套腰带课程。' },
      ],
    },
    firstTitle: '第一次来之前',
    first: [
      { title: '提前十分钟到', text: '上课前可以先认识教练，看看场地。' },
      { title: '穿运动服', text: 'T 恤和宽松长裤就够了，先不用买道服。' },
      { title: '带水和一条小毛巾', text: '我们赤脚训练。带一双拖鞋，走到垫子边时很方便。' },
      { title: '告诉我们健康情况', text: '如有哮喘、旧伤或其他教练应该知道的情况，请在上课前告诉我们。' },
    ],
    firstClassLink: '第一堂课会做什么（英文）',
    packingLink: '完整的携带清单（英文）',
  },
  ko: {
    basics: ['4세부터', '수업 시간 90~120분', '주 {classes}회 수업', '첫 수업 무료'],
    notesTitle: '이 도장에 대해 알아 두세요',
    notes: {
      'kouk-khleang-branch': [
        { title: '어린이 전용 수업', text: '화요일부터 금요일까지 하루 두 번은 어린이만 참여합니다. 위 시간표에 "어린이반"이라고 표시되어 있습니다.' },
        { title: '저녁 수업', text: '화요일부터 일요일까지 매일 저녁 수업이 있어 낮에 일하거나 공부하는 분도 다닐 수 있습니다.' },
        { title: '월요일', text: '월요일은 휴관일입니다. 시즌에 따라 월요일에 공개 워크숍을 열 때가 있으며, 미리 알려 드립니다.' },
        { title: '입구 찾기', text: '지도의 핀이 도장 위치입니다. 입구를 찾기 어려우면 {phone}으로 전화하거나 메시지를 보내 주세요.' },
      ],
      'olympic-branch': [
        { title: '어느 문으로 들어가나요', text: '스타디움 단지는 넓고 출입문이 여러 개입니다. 첫 방문 전에 {phone}으로 메시지를 주시면 가장 가까운 문을 알려 드립니다.' },
        { title: '오전에 한 번', text: '토요일에 한 번, 일요일에 한 번 수업이 있습니다. 어린이, 청소년, 성인이 함께 수련합니다.' },
        { title: '평일', text: '이곳에는 평일 수업이 없습니다. 콕클레앙 본관은 화요일부터 금요일까지 수업합니다.' },
        { title: '같은 수업, 같은 띠', text: '두 도장은 같은 띠 교육 과정을 따릅니다.' },
      ],
    },
    firstTitle: '첫 방문 전에',
    first: [
      { title: '10분 일찍 오세요', text: '수업 전에 사범님을 만나고 도장을 둘러볼 시간이 생깁니다.' },
      { title: '운동복을 입고 오세요', text: '티셔츠와 편한 긴바지면 충분합니다. 도복은 아직 사지 않으셔도 됩니다.' },
      { title: '물과 작은 수건을 가져오세요', text: '맨발로 수련합니다. 매트까지 걸어갈 때 슬리퍼가 있으면 편합니다.' },
      { title: '건강 상태를 알려 주세요', text: '천식이나 예전 부상처럼 사범님이 알아야 할 점은 수업 전에 말씀해 주세요.' },
    ],
    firstClassLink: '첫 수업에서 하는 일 (영어)',
    packingLink: '준비물 전체 목록 (영어)',
  },
}
