import type { CollaborationText } from '@/data/collaborations'

/** Chinese for collaborationsData in data/collaborations.ts, by id. The English is in that file; change both together. */
const words: Record<string, CollaborationText> = {
  'collab-wt': {
    name: '世界跆拳道联盟 (WT)',
    kind: '国际联合会',
    summary: '国际奥委会承认的跆拳道国际联合会。',
    relation: '我们按照其竞赛规则训练公认品势与自由品势。',
  },
  'collab-kukkiwon': {
    name: '国技院 (Kukkiwon)',
    kind: '世界跆拳道总部',
    summary: '位于首尔的世界跆拳道总部，负责颁发品、段位证书。',
    relation: '我们教授其课程，从太极一章到黑带品势，并帮助学员准备品、段位考试。',
  },
  'collab-ctf': {
    name: '柬埔寨跆拳道联合会 (CTF)',
    kind: '国家联合会',
    summary: '柬埔寨的国家跆拳道联合会，柬埔寨国家奥委会成员。',
    relation: '负责柬埔寨的跆拳道运动，包括我们两位创始人曾效力的国家队。',
  },
  'collab-cta': {
    name: '柬埔寨跆拳道学院 (CTA)',
    kind: '跆拳道学院',
    summary: '位于金边的一所跆拳道学院。',
    relation: '与我们一起推动柬埔寨跆拳道的同行学院。',
  },
  'collab-gravzero': { name: 'Gravzero Studio', kind: '摄影与视频', summary: '位于金边的专业媒体团队。', relation: '与我们合作拍摄跆拳道照片与视频。' },
  'collab-sela': { name: 'Sela Studio', kind: '设计', summary: '位于金边的设计工作室。', relation: '与我们合作设计 无限跆拳道的形象。' },
  'collab-pla': { name: 'Play-Based Learning Academy (PLA)', kind: '学校', summary: '位于金边、让幼儿在游戏中学习的学校。', relation: '与我们合作开展幼儿跆拳道。' },
}

export default words
