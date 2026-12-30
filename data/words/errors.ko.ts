import type { ErrorText } from './types'

/** Korean for the error pages (components/ErrorScreen.tsx), by error. The English is in that file; change both together. */
const words: Record<string, ErrorText> = {
  '404': {
    badge: '페이지 없음',
    title: '페이지를 찾을 수 없습니다',
    message: '페이지가 옮겨졌거나 없습니다. 주소를 확인하거나 홈페이지에서 다시 시작해 주세요.',
  },
  '500': {
    badge: '오류가 발생했습니다',
    title: '문제가 발생했습니다',
    message: '페이지를 불러오지 못했습니다. 다시 시도해 주세요. 계속되면 전화나 메시지로 알려 주세요.',
  },
  '501': {
    badge: '준비 중',
    title: '아직 준비 중입니다',
    message: '이 부분은 아직 준비하고 있습니다.',
  },
  '502': {
    badge: '연결 문제',
    title: '연결에 문제가 있습니다',
    message: '제시간에 응답을 받지 못했습니다. 잠시 후 다시 시도해 주세요.',
  },
  '503': {
    badge: '곧 돌아옵니다',
    title: '잠시 점검 중입니다',
    message: '웹사이트를 업데이트하고 있습니다. 몇 분 후 다시 방문해 주세요.',
  },
  '504': {
    badge: '응답 지연',
    title: '응답이 너무 늦습니다',
    message: '응답이 너무 오래 걸렸습니다. 인터넷 연결을 확인하고 다시 시도해 주세요.',
  },
  'server-error': {
    badge: '연결 없음',
    title: '연결할 수 없습니다',
    message: '웹사이트에 연결할 수 없습니다. 인터넷 연결을 확인하고 다시 시도해 주세요.',
  },
}

export default words
