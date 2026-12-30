import type { DojangVisitCopy } from '@/data/dojangVisit'

/** Korean for DOJANG_VISIT in data/dojangVisit.ts. The English is in that file; change both together. */
const words: DojangVisitCopy = {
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
}

export default words
