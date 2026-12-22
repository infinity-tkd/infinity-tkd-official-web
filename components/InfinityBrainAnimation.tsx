'use client'

import * as React from 'react'
import { Zap, Shield, Activity, Target, Timer, RotateCcw } from 'lucide-react'
import { InfinityMotion } from './InfinityMotion'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { buttonStyles } from '@/components/ui/Button'
import { useLanguage } from '@/context/LanguageContext'
import { cn } from '@/lib/utils'
import { BRAIN_KM } from '@/data/khmer/about'
import { useKhmer, type Phrase } from '@/lib/useKhmer'

/**
 * Region positions on an 800 x 400 grid, read as percentages of the map (x / 800, y / 400). The
 * Infinity mark sits at the centre; the lines are drawn in measured pixels, so they always end at
 * the region buttons, whatever the map's shape (wide on desktop, near-square on phones).
 */
const GRID = { w: 800, h: 400 }

interface BrainNode {
  id: string
  name: string
  korean: string
  region: string
  x: number
  y: number
  desc: string
  /** One thing we do in class that trains it. */
  practice: string
  icon: React.ElementType
  translations: {
    km: { name: string; region: string; desc: string; practice: string }
    zh: { name: string; region: string; desc: string; practice: string }
    ko: { name: string; region: string; desc: string; practice: string }
  }
}

const brainNodes: BrainNode[] = [
  {
    id: 'prefrontal',
    name: 'Prefrontal Cortex',
    korean: '전두엽 · 집중',
    region: 'Focus and memory',
    x: 200,
    y: 120,
    desc: 'The front of the brain helps you plan, remember what comes next and ignore distractions. You use it when you learn a new poomsae.',
    practice: 'Learn a form in small parts, then perform it from start to finish without help.',
    icon: Target,
    translations: {
      km: {
        name: 'ខួរក្បាលផ្នែកខាងមុខ (Prefrontal Cortex)',
        region: 'ការផ្តោតអារម្មណ៍ និងការចងចាំ',
        desc: 'ផ្នែកខាងមុខនៃខួរក្បាលជួយអ្នករៀបចំផែនការ ចងចាំអ្វីដែលត្រូវធ្វើបន្ទាប់ និងមិនរំខានដោយអ្វីផ្សេង។ អ្នកប្រើវានៅពេលរៀន Poomsae ថ្មី។',
        practice: 'រៀន Poomsae ម្តងមួយផ្នែកតូចៗ បន្ទាប់មកធ្វើពីដើមដល់ចប់ដោយខ្លួនឯង។',
      },
      zh: {
        name: '前额叶皮层 (Prefrontal Cortex)',
        region: '专注与记忆',
        desc: '大脑前部帮助您计划、记住下一个动作并排除干扰。学习新品势时就会用到它。',
        practice: '把品势分成小段来学，再独立从头到尾完整做一遍。',
      },
      ko: {
        name: '전두엽 (Prefrontal Cortex)',
        region: '집중과 기억',
        desc: '뇌의 앞부분은 계획하고, 다음 동작을 기억하고, 방해를 무시하도록 돕습니다. 새 품새를 배울 때 쓰입니다.',
        practice: '품새를 짧게 나누어 익힌 뒤, 처음부터 끝까지 혼자 해 봅니다.',
      },
    },
  },
  {
    id: 'motor',
    name: 'Motor Cortex',
    korean: '운동 피질 · 움직임',
    region: 'Movement',
    x: 400,
    y: 72,
    desc: 'This part sends the signal to your muscles. The more often you repeat a kick correctly, the smoother it becomes.',
    practice: 'Kick slowly and correctly first. Add speed later, and height last.',
    icon: Zap,
    translations: {
      km: {
        name: 'ខួរក្បាលផ្នែកចលនា (Motor Cortex)',
        region: 'ចលនា',
        desc: 'ផ្នែកនេះបញ្ជូនសញ្ញាទៅសាច់ដុំរបស់អ្នក។ កាលណាអ្នកទាត់ត្រឹមត្រូវម្តងហើយម្តងទៀត ការទាត់កាន់តែរលូន។',
        practice: 'ទាត់យឺតៗ និងត្រឹមត្រូវជាមុនសិន។ បន្ថែមល្បឿននៅពេលក្រោយ ហើយកម្ពស់ចុងក្រោយ។',
      },
      zh: {
        name: '运动皮层 (Motor Cortex)',
        region: '动作',
        desc: '它向肌肉发出信号。同一个踢腿正确重复得越多，动作就越流畅。',
        practice: '先慢而准确地踢，再加速度，最后加高度。',
      },
      ko: {
        name: '운동 피질 (Motor Cortex)',
        region: '움직임',
        desc: '근육에 신호를 보내는 부분입니다. 발차기를 바르게 반복할수록 동작이 부드러워집니다.',
        practice: '먼저 천천히 정확하게 차고, 그다음 속도, 마지막에 높이를 더합니다.',
      },
    },
  },
  {
    id: 'cerebellum',
    name: 'Cerebellum',
    korean: '소뇌 · 균형',
    region: 'Balance and timing',
    x: 600,
    y: 120,
    desc: 'The back of the brain helps you balance on one leg, time your movements and land a spinning kick on your feet.',
    practice: 'Lift the knee, hold it for a few breaths, then kick without putting the foot down.',
    icon: Activity,
    translations: {
      km: {
        name: 'ខួរក្បាលតូច (Cerebellum)',
        region: 'លំនឹង និងចង្វាក់',
        desc: 'ផ្នែកខាងក្រោយនៃខួរក្បាលជួយអ្នករក្សាលំនឹងលើជើងម្ខាង កំណត់ចង្វាក់ចលនា និងចុះចតលើជើងក្រោយការទាត់បង្វិល។',
        practice: 'លើកជង្គង់ ទុកវាមួយរយៈដង្ហើម បន្ទាប់មកទាត់ដោយមិនដាក់ជើងចុះ។',
      },
      zh: {
        name: '小脑 (Cerebellum)',
        region: '平衡与时机',
        desc: '大脑后部帮助您单腿站稳、把握动作时机，并在旋踢后稳稳落地。',
        practice: '提膝，保持几次呼吸，然后不落脚直接踢出。',
      },
      ko: {
        name: '소뇌 (Cerebellum)',
        region: '균형과 타이밍',
        desc: '뇌의 뒷부분은 한 발로 균형을 잡고, 동작의 타이밍을 맞추고, 회전 발차기 뒤에 두 발로 착지하도록 돕습니다.',
        practice: '무릎을 들어 몇 번 호흡하는 동안 버틴 뒤, 발을 내리지 않고 찹니다.',
      },
    },
  },
  {
    id: 'budongsim',
    name: 'Calm Mind (Budongsim)',
    korean: '부동심 (不動心)',
    region: 'Staying calm',
    x: 400,
    y: 320,
    desc: 'Budongsim is Korean for a mind that does not shake, like a mountain in the wind. Everyone gets nervous before a belt test. Slow breathing helps you begin calmly.',
    practice: 'Take three slow breaths before the first movement.',
    icon: Shield,
    translations: {
      km: {
        name: 'ចិត្តស្ងប់ (Budongsim)',
        region: 'រក្សាភាពស្ងប់ស្ងាត់',
        desc: 'Budongsim ជាភាសាកូរ៉េ មានន័យថាចិត្តដែលមិនរង្គោះរង្គើ ដូចភ្នំក្នុងខ្យល់។ មនុស្សគ្រប់គ្នាភ័យមុនពេលប្រឡងខ្សែក្រវាត់។ ការដកដង្ហើមយឺតៗជួយអ្នកចាប់ផ្តើមដោយស្ងប់ស្ងាត់។',
        practice: 'ដកដង្ហើមយឺតៗបីដង មុនចលនាដំបូង។',
      },
      zh: {
        name: '不动心 (Budongsim)',
        region: '保持冷静',
        desc: '“不动心”指不动摇的心，如风中的山。升带考试前人人都会紧张，缓慢呼吸能帮助您平静地开始。',
        practice: '第一个动作之前，慢慢呼吸三次。',
      },
      ko: {
        name: '부동심 (不動心)',
        region: '침착함',
        desc: '부동심은 바람 속의 산처럼 흔들리지 않는 마음입니다. 승급 심사 전에는 누구나 긴장합니다. 천천히 호흡하면 침착하게 시작할 수 있습니다.',
        practice: '첫 동작 전에 천천히 세 번 호흡합니다.',
      },
    },
  },
]

export function InfinityBrainAnimation() {
  const { language } = useLanguage()
  const say = useKhmer(BRAIN_KM)
  const [activeNodeId, setActiveNodeId] = React.useState<string>('prefrontal')
  // The first signal waits for the lines to draw; later ones answer the click straight away.
  const [hasChosen, setHasChosen] = React.useState(false)
  const mapRef = React.useRef<HTMLDivElement>(null)
  const [size, setSize] = React.useState<{ w: number; h: number } | null>(null)

  React.useLayoutEffect(() => {
    const map = mapRef.current
    if (!map) return
    const measure = () =>
      setSize((prev) =>
        prev && prev.w === map.clientWidth && prev.h === map.clientHeight ? prev : { w: map.clientWidth, h: map.clientHeight }
      )
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(map)
    return () => observer.disconnect()
  }, [])

  // Interactive Reflex Tester State
  const [testState, setTestState] = React.useState<'idle' | 'waiting' | 'ready' | 'result' | 'fault'>('idle')
  const [reactionTime, setReactionTime] = React.useState<number | null>(null)
  const timerStartRef = React.useRef<number>(0)
  const timeoutRef = React.useRef<NodeJS.Timeout | null>(null)
  const faultTimeoutRef = React.useRef<NodeJS.Timeout | null>(null)

  const activeNode = React.useMemo(() => {
    const raw = brainNodes.find((n) => n.id === activeNodeId) || brainNodes[0]
    return language === 'en' ? raw : { ...raw, ...raw.translations[language] }
  }, [activeNodeId, language])

  // Reaction Tester Logic
  const startReactionTest = () => {
    if (faultTimeoutRef.current) clearTimeout(faultTimeoutRef.current)
    setTestState('waiting')
    setReactionTime(null)
    const randomDelay = Math.floor(Math.random() * 2500) + 1500 // 1.5s - 4s
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(() => {
      timerStartRef.current = performance.now()
      setTestState('ready')
    }, randomDelay)
  }

  const handleTestClick = () => {
    if (testState === 'waiting') {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
      setTestState('fault')
      if (faultTimeoutRef.current) clearTimeout(faultTimeoutRef.current)
      faultTimeoutRef.current = setTimeout(() => {
        setTestState('idle')
      }, 1800)
    } else if (testState === 'ready') {
      const duration = Math.round(performance.now() - timerStartRef.current)
      setReactionTime(duration)
      setTestState('result')
    }
  }

  React.useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
      if (faultTimeoutRef.current) clearTimeout(faultTimeoutRef.current)
    }
  }, [])

  // Map geometry in measured pixels.
  const toPx = (node: { x: number; y: number }) =>
    size ? { x: (node.x / GRID.w) * size.w, y: (node.y / GRID.h) * size.h } : null
  const hub = size ? { x: size.w / 2, y: size.h / 2 } : null
  const activeEnd = toPx(activeNode)
  const activeLength = hub && activeEnd ? Math.hypot(activeEnd.x - hub.x, activeEnd.y - hub.y) : 0
  const reflexButton = testState === 'idle' || testState === 'waiting' || testState === 'ready'

  return (
    <div>
      <SectionHeader
        size="md"
        eyebrowStyle="text"
        eyebrow={say('Brain and mind')}
        title={say('What training does')}
        accent={say('for the mind')}
        description={say('A kick starts in the head. Choose a part to see what it does and how we train it.')}
      />

      <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
        {/* Neural map: the lines draw out from the Infinity mark when the tab opens; the chosen
            region's line turns red and carries a short signal. */}
        <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50 lg:col-span-7 dark:border-zinc-800 dark:bg-zinc-900/40">
          <div ref={mapRef} className="relative h-[340px] sm:h-[400px] lg:h-full lg:min-h-[440px]">
            {size && hub && (
              <svg
                width={size.w}
                height={size.h}
                viewBox={`0 0 ${size.w} ${size.h}`}
                className="pointer-events-none absolute inset-0"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx={hub.x}
                  cy={hub.y}
                  r={Math.min(size.w, size.h) * 0.36}
                  className="stroke-zinc-300 dark:stroke-zinc-700"
                  strokeWidth={1}
                  strokeDasharray="2 6"
                />
                {brainNodes.map((node, index) => {
                  const end = toPx(node)!
                  const isSelected = node.id === activeNode.id
                  return (
                    <line
                      key={node.id}
                      x1={hub.x}
                      y1={hub.y}
                      x2={end.x}
                      y2={end.y}
                      className={cn('bm-synapse', isSelected ? 'stroke-brand-red/60' : 'stroke-zinc-300 dark:stroke-zinc-700')}
                      strokeWidth={isSelected ? 1.5 : 1}
                      strokeLinecap="round"
                      style={
                        {
                          '--len': Math.hypot(end.x - hub.x, end.y - hub.y),
                          '--delay': `${0.3 + index * 0.1}s`,
                        } as React.CSSProperties
                      }
                    />
                  )
                })}
                {activeEnd && (
                  // Keyed by region, so every choice sends a fresh signal.
                  <line
                    key={`signal-${activeNode.id}`}
                    x1={hub.x}
                    y1={hub.y}
                    x2={activeEnd.x}
                    y2={activeEnd.y}
                    className="bm-signal stroke-brand-red"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                    style={
                      {
                        '--len': activeLength,
                        '--travel': -activeLength,
                        '--signal-delay': hasChosen ? '0.1s' : '1.3s',
                      } as React.CSSProperties
                    }
                  />
                )}
              </svg>
            )}

            {/* The Infinity mark: the belt draws itself when the tab opens, then rests. */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 flex h-[88px] w-[88px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-zinc-200 bg-white shadow-sm sm:h-28 sm:w-28 dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-none">
              <InfinityMotion highlight="once" className="h-auto w-14 sm:w-[72px]" />
            </div>

            {brainNodes.map((node, index) => {
              const isSelected = node.id === activeNode.id
              const Icon = node.icon
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => {
                    setActiveNodeId(node.id)
                    setHasChosen(true)
                  }}
                  aria-pressed={isSelected}
                  aria-label={language === 'km' ? node.translations.km.name : node.name}
                  className={cn(
                    'bm-node absolute z-20 flex min-h-[44px] -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center gap-2 rounded-xl border bg-white p-1.5 text-xs font-bold transition-colors duration-300 sm:pr-3 dark:bg-zinc-900',
                    isSelected
                      ? 'border-brand-red text-zinc-900 dark:text-white'
                      : 'border-zinc-200 text-zinc-600 hover:border-zinc-400 hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-400 dark:hover:border-zinc-500 dark:hover:text-white'
                  )}
                  style={
                    {
                      left: `${(node.x / GRID.w) * 100}%`,
                      top: `${(node.y / GRID.h) * 100}%`,
                      // Each region appears as its line reaches it.
                      '--delay': `${0.7 + index * 0.1}s`,
                    } as React.CSSProperties
                  }
                >
                  <span
                    className={cn(
                      'flex h-8 w-8 items-center justify-center rounded-lg transition-colors duration-300',
                      isSelected ? 'bg-brand-red text-white' : 'bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400'
                    )}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="hidden sm:inline">{say(node.name.split(' ')[0] as Phrase<typeof BRAIN_KM>)}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* The chosen region */}
        <div
          aria-live="polite"
          className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 lg:col-span-5 dark:border-zinc-800 dark:bg-zinc-900/40"
        >
          <div key={activeNode.id} className="flex flex-1 animate-fade-in flex-col">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">{activeNode.region}</p>
            <h3 className="mt-2 text-2xl font-black uppercase leading-tight tracking-tight text-zinc-900 sm:text-3xl dark:text-white">
              {activeNode.name}
            </h3>
            <p className="mt-2 text-xs font-bold tracking-wide text-brand-red">{activeNode.korean}</p>
            <p className="mt-5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">{activeNode.desc}</p>

            <div className="mt-auto pt-6">
              <dl className="border-t border-zinc-200 pt-5 dark:border-zinc-800">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
                  {{ en: 'How we train it', km: 'របៀបដែលយើងហ្វឹកហាត់', zh: '训练方法', ko: '훈련 방법' }[language]}
                </dt>
                <dd className="mt-1.5 text-base font-semibold leading-snug text-zinc-900 dark:text-white">{activeNode.practice}</dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Reflex test */}
      <div className="mt-5 flex flex-col gap-6 rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 md:flex-row md:items-center md:justify-between lg:mt-6 dark:border-zinc-800 dark:bg-zinc-900/40">
        <div className="max-w-xl">
          <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
            <Timer className="h-3.5 w-3.5" aria-hidden="true" /> {say('Reaction test')}
          </p>
          <h3 className="mt-2 text-lg font-black uppercase tracking-tight text-zinc-900 sm:text-xl dark:text-white">
            {say('How fast do you')} <span className="text-brand-red">{say('react?')}</span>
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {say('Start the test, wait for the button to turn green, then press it as fast as you can. Most people need about a quarter of a second (250 milliseconds).')}
          </p>
        </div>

        <div aria-live="polite" className="w-full shrink-0 md:w-auto">
          {/* One button for start, wait and strike, so keyboard focus stays on it between steps. */}
          {reflexButton && (
            <button
              type="button"
              onClick={testState === 'idle' ? startReactionTest : handleTestClick}
              className={cn(
                testState === 'idle' && buttonStyles({ variant: 'primary', className: 'w-full md:w-auto' }),
                testState === 'waiting' &&
                  'flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-zinc-300 bg-zinc-100 px-6 text-xs font-bold uppercase tracking-widest text-zinc-700 md:w-auto dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200',
                testState === 'ready' &&
                  'bm-pop flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-xl bg-emerald-500 px-10 text-sm font-black uppercase tracking-widest text-zinc-950 hover:bg-emerald-400 md:w-auto'
              )}
            >
              {testState === 'idle' && (
                <>
                  <Zap className="h-4 w-4" aria-hidden="true" /> {say('Start the test')}
                </>
              )}
              {testState === 'waiting' && (
                <>
                  <span aria-hidden="true" className="h-2 w-2 animate-pulse rounded-full bg-zinc-400" />
                  {say('Wait for the green signal')}
                </>
              )}
              {testState === 'ready' && say('Now!')}
            </button>
          )}

          {testState === 'fault' && (
            <div
              role="alert"
              className="bm-pop flex min-h-[44px] w-full items-center justify-center rounded-xl border border-brand-red/30 bg-brand-red/5 px-6 text-xs font-bold uppercase tracking-wider text-brand-red md:w-auto"
            >
              {say('Too early. Wait for green.')}
            </div>
          )}

          {testState === 'result' && reactionTime !== null && (
            <div className="flex items-center gap-4 rounded-xl border border-zinc-200 bg-zinc-50 py-2 pl-5 pr-2 dark:border-zinc-800 dark:bg-zinc-900">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">{say('Your score')}</p>
                <p className="text-2xl font-black tabular-nums text-zinc-900 dark:text-white">
                  {reactionTime} <span className="text-sm font-semibold text-zinc-500">ms</span>
                </p>
              </div>
              <p className="border-l border-zinc-200 pl-4 text-sm font-semibold text-zinc-700 dark:border-zinc-700 dark:text-zinc-300">
                {reactionTime < 200 ? say('Very fast') : reactionTime < 270 ? say('Fast') : say('Try again: it gets faster')}
              </p>
              <button
                type="button"
                onClick={startReactionTest}
                aria-label={say('Try the reaction test again')}
                title={say('Retry')}
                className="ml-auto flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl text-zinc-600 transition-colors hover:bg-zinc-200 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
