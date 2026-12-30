import type { BrainText } from './types'

/** Korean for brainNodes in components/InfinityBrainAnimation.tsx, by id. The English is in that file; change both together. */
const words: Record<string, BrainText> = {
  prefrontal: {
    name: '전두엽 (Prefrontal Cortex)',
    region: '집중과 기억',
    desc: '뇌의 앞부분은 계획하고, 다음 동작을 기억하고, 방해를 무시하도록 돕습니다. 새 품새를 배울 때 쓰입니다.',
    practice: '품새를 짧게 나누어 익힌 뒤, 처음부터 끝까지 혼자 해 봅니다.',
  },
  motor: {
    name: '운동 피질 (Motor Cortex)',
    region: '움직임',
    desc: '근육에 신호를 보내는 부분입니다. 발차기를 바르게 반복할수록 동작이 부드러워집니다.',
    practice: '먼저 천천히 정확하게 차고, 그다음 속도, 마지막에 높이를 더합니다.',
  },
  cerebellum: {
    name: '소뇌 (Cerebellum)',
    region: '균형과 타이밍',
    desc: '뇌의 뒷부분은 한 발로 균형을 잡고, 동작의 타이밍을 맞추고, 회전 발차기 뒤에 두 발로 착지하도록 돕습니다.',
    practice: '무릎을 들어 몇 번 호흡하는 동안 버틴 뒤, 발을 내리지 않고 찹니다.',
  },
  budongsim: {
    name: '부동심 (不動心)',
    region: '침착함',
    desc: '부동심은 바람 속의 산처럼 흔들리지 않는 마음입니다. 승급 심사 전에는 누구나 긴장합니다. 천천히 호흡하면 침착하게 시작할 수 있습니다.',
    practice: '첫 동작 전에 천천히 세 번 호흡합니다.',
  },
}

export default words
