import type { CollaborationText } from '@/data/collaborations'

/** Korean for collaborationsData in data/collaborations.ts, by id. The English is in that file; change both together. */
const words: Record<string, CollaborationText> = {
  'collab-wt': {
    name: '세계태권도연맹 (WT)',
    kind: '국제 연맹',
    summary: '국제올림픽위원회가 인정한 태권도 국제 연맹입니다.',
    relation: '연맹의 경기 규칙에 맞춰 공인품새와 자유품새를 수련합니다.',
  },
  'collab-kukkiwon': {
    name: '국기원 (Kukkiwon)',
    kind: '세계태권도본부',
    summary: '서울에 있는 세계태권도본부로, 품증과 단증을 발급합니다.',
    relation: '태극 1장부터 유단자 품새까지 국기원 교육과정을 가르치고, 품·단 심사를 준비합니다.',
  },
  'collab-ctf': {
    name: '캄보디아 태권도 연맹 (CTF)',
    kind: '국가 연맹',
    summary: '캄보디아의 태권도 국가 연맹으로, 캄보디아 국가올림픽위원회 회원 단체입니다.',
    relation: '우리 창립자들이 뛰었던 국가대표팀을 포함해 캄보디아의 태권도를 책임집니다.',
  },
  'collab-cta': {
    name: '캄보디아 태권도 아카데미 (CTA)',
    kind: '태권도 아카데미',
    summary: '프놈펜에 있는 태권도 아카데미입니다.',
    relation: '캄보디아 태권도를 위해 함께하는 동료 아카데미입니다.',
  },
  'collab-gravzero': { name: '그라브제로 스튜디오', kind: '사진과 영상', summary: '프놈펜의 전문 미디어 팀입니다.', relation: '우리 태권도의 사진과 영상을 함께 만듭니다.' },
  'collab-sela': { name: '셀라 스튜디오', kind: '디자인', summary: '프놈펜의 디자인 스튜디오입니다.', relation: '인피니티 태권도의 디자인을 함께합니다.' },
  'collab-pla': {
    name: 'Play-Based Learning Academy (PLA)',
    kind: '학교',
    summary: '어린아이들이 놀이로 배우는 프놈펜의 학교입니다.',
    relation: '어린이 태권도를 함께합니다.',
  },
}

export default words
