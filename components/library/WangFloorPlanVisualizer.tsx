'use client'

import * as React from 'react'
import { Compass, Footprints, Info } from 'lucide-react'

export interface WangLineSpec {
  name: string
  meaning: string
  isYang: boolean
  stepsRange: string
  stepForward: boolean
  explanation: string
}

export interface WangFloorPlanVisualizerProps {
  trigramLines?: [boolean, boolean, boolean]
  wangFloorPlanLines?: {
    line1Top: WangLineSpec
    line2Middle: WangLineSpec
    line3Bottom: WangLineSpec
  }
  formName?: string
  trigramSymbol?: string
  elementName?: string
  compact?: boolean
  selectedLine?: 1 | 2 | 3 | null
  onSelectLine?: (line: 1 | 2 | 3 | null) => void
  language?: string
}

const WANG_I18N: Record<string, {
  characterWangFloor: string
  dir12: string
  dir3: string
  dir9: string
  dir6: string
  line1Top: string
  line2Mid: string
  line3Bot: string
  originJoonbi: string
  solidYang: string
  brokenUm: string
  clockVector: string
  facing: string
  trajectory: string
  frontDir: string
  rightDir: string
  rearDir: string
  leftDir: string
}> = {
  en: {
    characterWangFloor: 'Floor pattern 王',
    dir12: '12:00 (Front)',
    dir3: '3:00 (R)',
    dir9: '9:00 (L)',
    dir6: '6:00 (Rear)',
    line1Top: 'Top (heaven)',
    line2Mid: 'Middle (man)',
    line3Bot: 'Bottom (earth)',
    originJoonbi: 'Origin (Joonbi)',
    solidYang: 'Solid (yang): step forward',
    brokenUm: 'Broken (um): stay or turn',
    clockVector: 'Clock directions',
    facing: 'Facing',
    trajectory: 'Path on the floor:',
    frontDir: 'Front (전방)',
    rightDir: 'Right (우측)',
    rearDir: 'Rear (후방)',
    leftDir: 'Left (좌측)',
  },
  km: {
    characterWangFloor: 'គន្លងកម្រាល "王"',
    dir12: '12:00 (មុខ)',
    dir3: '3:00 (ស្តាំ)',
    dir9: '9:00 (ឆ្វេង)',
    dir6: '6:00 (ក្រោយ)',
    line1Top: 'លើ (មេឃ)',
    line2Mid: 'កណ្តាល (មនុស្ស)',
    line3Bot: 'ក្រោម (ដី)',
    originJoonbi: 'ចំណុចដើម (Joonbi)',
    solidYang: 'បន្ទាត់រឹង Yang (បោះជំហាន)',
    brokenUm: 'បន្ទាត់ដាច់ Um (នៅនឹងកន្លែង / បង្វិល)',
    clockVector: 'វ៉ិចទ័រនាឡិកា ៤ ទិស',
    facing: 'បែរមុខ',
    trajectory: 'គន្លងក្បាច់ស្តង់ដារ៖',
    frontDir: 'ខាងមុខ (전방)',
    rightDir: 'ខាងស្តាំ (우측)',
    rearDir: 'ខាងក្រោយ (후방)',
    leftDir: 'ខាងឆ្វេង (좌측)',
  },
  zh: {
    characterWangFloor: '“王”字演武线',
    dir12: '12:00 (正前)',
    dir3: '3:00 (右侧)',
    dir9: '9:00 (左侧)',
    dir6: '6:00 (正后)',
    line1Top: '上 (天爻)',
    line2Mid: '中 (人爻)',
    line3Bot: '下 (地爻)',
    originJoonbi: '原点 (准备 / Joonbi)',
    solidYang: '连贯阳爻 (前进步法)',
    brokenUm: '断裂阴爻 (原地守势 / 转身)',
    clockVector: '四向时钟矢量系统',
    facing: '朝向',
    trajectory: '公认演武轨迹：',
    frontDir: '正前 (전방)',
    rightDir: '右侧 (우측)',
    rearDir: '正后 (후방)',
    leftDir: '左侧 (좌측)',
  },
  ko: {
    characterWangFloor: '王자 품새선',
    dir12: '12:00 (전방)',
    dir3: '3:00 (우측)',
    dir9: '9:00 (좌측)',
    dir6: '6:00 (후방)',
    line1Top: '상효 (하늘)',
    line2Mid: '중효 (사람)',
    line3Bot: '하효 (땅)',
    originJoonbi: '원점 (준비선 / Joonbi)',
    solidYang: '양효 (전진 보법)',
    brokenUm: '음효 (제자리 / 방향전환)',
    clockVector: '4방향 시계좌표 벡터',
    facing: '시선 방향',
    trajectory: '공인 이동 궤적:',
    frontDir: '전방 (Jeon-bang)',
    rightDir: '우측 (Woo-cheuk)',
    rearDir: '후방 (Hoo-bang)',
    leftDir: '좌측 (Jwa-cheuk)',
  },
}

/**
 * Visual Interactive Renderer for the Chinese character 王 (Wang) Floor Pattern.
 * Demonstrates Ronald A. Southwick's (2005) I Ching Trigram Stepping Law:
 * - Line 1 (Top / Heaven / 3:00 <-> 9:00): Solid Yang (advances) or Broken Um (in place/retreat)
 * - Line 2 (Middle / Man / 12:00 axis & flanks): Solid Yang (advances) or Broken Um (in place/retreat)
 * - Line 3 (Bottom / Earth / 9:00 <-> 3:00): Solid Yang (advances) or Broken Um (in place/retreat)
 * - Center Spine: The 12:00 <-> 6:00 vertical axis connecting all lines back to origin.
 */
export function WangFloorPlanVisualizer({
  trigramLines = [true, true, true],
  wangFloorPlanLines,
  formName,
  trigramSymbol,
  elementName,
  compact = false,
  selectedLine = null,
  onSelectLine,
  language = 'en',
}: WangFloorPlanVisualizerProps) {
  const t = WANG_I18N[language] || WANG_I18N.en
  const [hoveredLine, setHoveredLine] = React.useState<1 | 2 | 3 | null>(null)
  // A tap or a key press on a line keeps its explanation open, here or in the parent when it listens.
  const [pickedLine, setPickedLine] = React.useState<1 | 2 | 3 | null>(null)
  const chosen = onSelectLine ? selectedLine : pickedLine
  const activeHighlight = hoveredLine ?? chosen
  const choose = (line: 1 | 2 | 3) => (onSelectLine ?? setPickedLine)(chosen === line ? null : line)

  const isLine1Yang = wangFloorPlanLines?.line1Top?.isYang ?? trigramLines[0]
  const isLine2Yang = wangFloorPlanLines?.line2Middle?.isYang ?? trigramLines[1]
  const isLine3Yang = wangFloorPlanLines?.line3Bottom?.isYang ?? trigramLines[2]

  const floorLines = [
    { line: 1, label: t.line1Top, yang: isLine1Yang },
    { line: 2, label: t.line2Mid, yang: isLine2Yang },
    { line: 3, label: t.line3Bot, yang: isLine3Yang },
  ] as const
  /** "9:00 (L)" on two short rows, so it stays beside the lines instead of running off the drawing. */
  const sideLabel = (x: number, label: string) => (
    <text x={x} y="82" textAnchor="middle" fill="#a1a1aa" fontSize="13" fontWeight="600">
      {label.split(' ').map((part, i) => (
        <tspan key={part} x={x} dy={i === 0 ? 0 : 16}>
          {part}
        </tspan>
      ))}
    </text>
  )

  return (
    <div className={`space-y-3 ${compact ? 'text-xs' : 'text-sm'}`}>
      {/* Visual Canvas Box */}
      <div className="dark relative p-5 rounded-2xl bg-zinc-900 text-white border border-zinc-800 overflow-hidden flex flex-col items-center">
        {/* Ambient Glow */}

        {/* Top Header inside Visualizer */}
        {/* Wraps in narrow columns (the dossier dialog) instead of letting the two halves overlap. */}
        <div className="w-full flex flex-wrap items-center justify-between gap-2 pb-3 mb-2 border-b border-zinc-800/80 z-10 text-xs">
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
            <span className="w-2 h-2 rounded-full bg-brand-red shrink-0" aria-hidden="true" />
            <span className="text-[11px] uppercase font-bold text-zinc-400 tracking-wider shrink-0">
              {t.characterWangFloor}
            </span>
            {formName && (
              <>
                <span className="text-zinc-600">&bull;</span>
                <span className="text-white font-bold truncate max-w-[130px] sm:max-w-[200px]">{formName}</span>
              </>
            )}
          </div>
          {trigramSymbol && (
            <div className="flex min-w-0 max-w-full items-center gap-1.5 px-2 py-0.5 rounded bg-white/5 border border-white/10 text-brand-red text-xs font-bold">
              <span className="shrink-0 text-sm font-serif">{trigramSymbol}</span>
              {elementName && <span className="truncate text-[11px] text-zinc-300 font-sans">{elementName}</span>}
            </div>
          )}
        </div>

        {/* The 王 pattern. Its lines are numbered here and named in the list below, at a size a phone can show. */}
        <svg viewBox="0 0 340 252" className="z-10 my-1 block w-full max-w-[340px] select-none" aria-hidden="true">
          <line x1="170" y1="24" x2="170" y2="205" stroke="#3f3f46" strokeWidth="1" strokeDasharray="3 3" />
          <text x="170" y="16" textAnchor="middle" fill="#a1a1aa" fontSize="13" fontWeight="600">
            {t.dir12}
          </text>
          {sideLabel(316, t.dir3)}
          {sideLabel(24, t.dir9)}
          <text x="170" y="246" textAnchor="middle" fill="#a1a1aa" fontSize="13" fontWeight="600">
            {t.dir6}
          </text>

          {/* The spine that joins the three lines */}
          <rect x="164" y="45" width="12" height="140" rx="3" fill="#52525b" opacity="0.65" />
          <path d="M170 60 L166 70 L174 70 Z" fill="#a1a1aa" opacity="0.6" />
          <path d="M170 170 L166 160 L174 160 Z" fill="#a1a1aa" opacity="0.6" />

          {floorLines.map(({ line, yang }) => {
            const y = 38 + (line - 1) * 70
            const active = activeHighlight === line
            const bar = { y, height: 14, rx: 4, fill: active ? '#EF2F38' : yang ? '#10b981' : '#3b82f6', className: 'transition-colors duration-200' }
            return (
              <g key={line} className="cursor-pointer" onMouseEnter={() => setHoveredLine(line)} onMouseLeave={() => setHoveredLine(null)} onClick={() => choose(line)}>
                {/* A wider area than the bar itself, for a finger */}
                <rect x="50" y={y - 15} width="240" height="44" fill="transparent" />
                {yang ? (
                  <rect x="50" width="240" {...bar} />
                ) : (
                  <>
                    <rect x="50" width="105" {...bar} />
                    <rect x="185" width="105" {...bar} />
                  </>
                )}
                <text x="60" y={y - 6} textAnchor="middle" fill={active ? '#f87171' : '#e4e4e7'} fontSize="14" fontWeight="700">
                  {line}
                </text>
              </g>
            )
          })}

          {/* Where the form starts */}
          <circle cx="170" cy="207" r="5" fill="#EF2F38" />
          <text x="170" y="228" textAnchor="middle" fill="#f87171" fontSize="13" fontWeight="600">
            {t.originJoonbi}
          </text>
        </svg>

        <ul className="z-10 mt-2 w-full space-y-1 border-t border-zinc-800/80 pt-3">
          {floorLines.map(({ line, label, yang }) => (
            <li key={line}>
              <button
                type="button"
                onClick={() => choose(line)}
                onMouseEnter={() => setHoveredLine(line)}
                onMouseLeave={() => setHoveredLine(null)}
                aria-pressed={chosen === line}
                className={`flex min-h-[44px] w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-[13px] transition-colors ${
                  activeHighlight === line ? 'bg-white/10' : 'hover:bg-white/5'
                }`}
              >
                <span className="w-4 shrink-0 text-center font-bold tabular-nums text-white">{line}</span>
                <span className={`flex w-7 shrink-0 gap-1 ${yang ? 'text-emerald-500' : 'text-blue-500'}`} aria-hidden="true">
                  <span className="h-1.5 flex-1 rounded-sm bg-current" />
                  {!yang && <span className="h-1.5 flex-1 rounded-sm bg-current" />}
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold text-zinc-100">{label}</span>
                  <span className="block text-zinc-400">{yang ? t.solidYang : t.brokenUm}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Explanatory Callout when a line is hovered or selected */}
      {activeHighlight && wangFloorPlanLines && (
        <div className="dark p-3.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs space-y-1 animate-fade-in">
          {activeHighlight === 1 && (
            <>
              <div className="flex items-center justify-between text-zinc-300">
                <strong className="text-white font-bold">{wangFloorPlanLines.line1Top.name}</strong>
                <span className="text-[11px] text-brand-red font-bold">
                  {wangFloorPlanLines.line1Top.stepsRange}
                </span>
              </div>
              <p className="text-[13px] text-zinc-400 font-sans leading-relaxed">
                {wangFloorPlanLines.line1Top.explanation}
              </p>
            </>
          )}

          {activeHighlight === 2 && (
            <>
              <div className="flex items-center justify-between text-zinc-300">
                <strong className="text-white font-bold">{wangFloorPlanLines.line2Middle.name}</strong>
                <span className="text-[11px] text-amber-400 font-bold">
                  {wangFloorPlanLines.line2Middle.stepsRange}
                </span>
              </div>
              <p className="text-[13px] text-zinc-400 font-sans leading-relaxed">
                {wangFloorPlanLines.line2Middle.explanation}
              </p>
            </>
          )}

          {activeHighlight === 3 && (
            <>
              <div className="flex items-center justify-between text-zinc-300">
                <strong className="text-white font-bold">{wangFloorPlanLines.line3Bottom.name}</strong>
                <span className="text-[11px] text-blue-400 font-bold">
                  {wangFloorPlanLines.line3Bottom.stepsRange}
                </span>
              </div>
              <p className="text-[13px] text-zinc-400 font-sans leading-relaxed">
                {wangFloorPlanLines.line3Bottom.explanation}
              </p>
            </>
          )}
        </div>
      )}
    </div>
  )
}

/**
 * 4-Point Tactical Direction Compass Dial Visualizer
 * Renders the 12:00, 3:00, 6:00, 9:00 coordinate system from MSU Taekwondo / Southwick (2005).
 */
export function ClockCompassDial({
  trajectory,
  currentDirection,
  compact = false,
  language = 'en',
}: {
  trajectory?: string
  currentDirection?: string
  compact?: boolean
  language?: string
}) {
  const t = WANG_I18N[language] || WANG_I18N.en
  const directions = [
    { hour: '12:00', x: 60, y: 5, anchor: 'middle' },
    { hour: '3:00', x: 114, y: 64, anchor: 'start' },
    { hour: '6:00', x: 60, y: 123, anchor: 'middle' },
    { hour: '9:00', x: 6, y: 64, anchor: 'end' },
  ] as const

  return (
    <div className={`p-4 rounded-xl bg-zinc-950 border border-zinc-800 text-white ${compact ? 'text-xs' : 'text-sm'} space-y-2`}>
      <div className="flex items-center justify-between pb-2 border-b border-zinc-800 text-xs">
        <div className="flex items-center gap-1.5 text-zinc-300">
          <Compass className="w-3.5 h-3.5 text-brand-red" />
          <span className="text-[11px] uppercase font-bold text-zinc-400">{t.clockVector}</span>
        </div>
        {currentDirection && (
          <span className="px-2 py-0.5 rounded bg-brand-red/20 text-brand-red font-bold text-[11px]">
            {t.facing}: {currentDirection}
          </span>
        )}
      </div>

      <div className="flex items-center justify-center py-2">
        <svg viewBox="-22 -8 164 136" className="w-52 max-w-full select-none">
          {/* Compass Rings */}
          <circle cx="60" cy="60" r="50" fill="none" stroke="#27272a" strokeWidth="1.5" />
          <circle cx="60" cy="60" r="42" fill="none" stroke="#3f3f46" strokeWidth="1" strokeDasharray="2 2" />
          <circle cx="60" cy="60" r="4" fill="#EF2F38" />

          {/* Crosshairs */}
          <line x1="60" y1="20" x2="60" y2="100" stroke="#3f3f46" strokeWidth="1" />
          <line x1="20" y1="60" x2="100" y2="60" stroke="#3f3f46" strokeWidth="1" />

          {/* Hour Marks */}
          {directions.map((d) => {
            const isCurrent = currentDirection?.includes(d.hour)

            return (
              <g key={d.hour}>
                <circle
                  cx={d.hour === '12:00' ? 60 : d.hour === '6:00' ? 60 : d.hour === '3:00' ? 100 : 20}
                  cy={d.hour === '12:00' ? 20 : d.hour === '6:00' ? 100 : 60}
                  r="3"
                  fill={isCurrent ? '#EF2F38' : '#71717a'}
                />
                <text
                  x={d.x}
                  y={d.y}
                  textAnchor={d.anchor}
                  fill={isCurrent ? '#EF2F38' : '#a1a1aa'}
                  fontSize="10"
                  fontWeight="bold"
                >
                  {d.hour}
                </text>
              </g>
            )
          })}
        </svg>
      </div>

      {trajectory && (
        <div className="pt-2 border-t border-zinc-800 text-[11px] text-zinc-400 space-y-1">
          <span className="uppercase text-[11px] text-zinc-500 block font-bold">{t.trajectory}</span>
          <p className="text-zinc-300 font-bold overflow-x-auto whitespace-nowrap">
            {trajectory}
          </p>
        </div>
      )}
    </div>
  )
}
