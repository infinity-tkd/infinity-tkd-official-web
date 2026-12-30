import type { DojangVisitCopy } from '@/data/dojangVisit'

/** Chinese for DOJANG_VISIT in data/dojangVisit.ts. The English is in that file; change both together. */
const words: DojangVisitCopy = {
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
}

export default words
