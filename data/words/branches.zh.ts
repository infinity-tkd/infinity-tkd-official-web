import type { DojangBranchText } from '@/data/locations'

/** Chinese for dojangBranches in data/locations.ts, by id. The English is in that file; change both together. */
const words: Record<string, DojangBranchText> = {
  'kouk-khleang-branch': {
    name: '克良校区 (Kouk Khleang Branch)',
    tagline: '我们的总馆，周二至周日上课',
    address: {
      street: 'Kouk Khleang, 森速区',
      district: '森速区 (Khan Sen Sok)',
      city: '金边市',
      country: '柬埔寨',
    },
    scheduleGroups: [
      {
        badge: '工作日',
        label: '周二与周三班 (Tuesday & Wednesday Class)',
        slots: [
          '07:00 AM – 08:30 AM',
          '09:00 AM – 11:00 AM',
          '01:00 PM – 03:00 PM',
          '03:30 PM – 05:00 PM',
          '06:00 PM – 08:00 PM',
        ],
      },
      {
        badge: '工作日',
        label: '周四与周五班 (Thursday & Friday Class)',
        slots: [
          '07:00 AM – 08:30 AM',
          '09:00 AM – 11:00 AM',
          '01:00 PM – 03:00 PM',
          '03:30 PM – 05:00 PM',
          '06:00 PM – 08:00 PM',
        ],
      },
      {
        badge: '周末',
        label: '周末综合班 (周六与周日)',
        slots: [
          '07:00 AM – 09:00 AM',
          '09:30 AM – 11:30 AM',
          '01:00 PM – 03:00 PM',
          '03:30 PM – 05:30 PM',
          '06:00 PM – 08:00 PM',
        ],
      },
    ],
    features: [
      '周二至周日，设上午、下午与晚间课程',
      '儿童、青少年与成人，从白带到黑带',
      '公认品势与自由品势、腿法、护身术与击破',
      '入会前可免费体验一节课',
    ],
  },
  'olympic-branch': {
    name: '奥林匹克校区 (Olympic Branch)',
    tagline: '国家奥林匹克体育场的周末课程',
    address: {
      street: '国家奥林匹克体育场综合区、戴高乐大道',
      district: '玛卡拉区 (Khan 7 Makara)',
      city: '金边市',
      country: '柬埔寨',
    },
    scheduleGroups: [
      {
        badge: '周末特训',
        label: '周末精英班 (周六与周日)',
        slots: ['09:00 AM – 11:00 AM'],
      },
    ],
    features: [
      '周六与周日上午上课',
      '位于金边市中心的国家奥林匹克体育场',
      '公认品势与自由品势',
      '入会前可免费体验一节课',
    ],
  },
}

export default words
