/**
 * The drawings on the three pillar cards. Each one shows a real thing from Taekwondo, so none of them needs a photo:
 * the trigrams the Taegeuk forms are named after, a front kick joint by joint, and how a recognized poomsae is scored.
 */

const LINE = { stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' } as const

/** Taegeuk 1 to 8 in order: Keon, Tae, Ri, Jin, Seon, Gam, Gan, Gon. Each is [top, middle, bottom], true = unbroken. */
const TRIGRAMS: [boolean, boolean, boolean][] = [
  [true, true, true],
  [false, true, true],
  [true, false, true],
  [false, false, true],
  [true, true, false],
  [false, true, false],
  [true, false, false],
  [false, false, false],
]

/** The eight trigrams, one for each Taegeuk form. The first form a white belt learns is red. */
export function TrigramArt() {
  return (
    <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden="true">
      {TRIGRAMS.map((lines, index) => {
        const x = 37 + (index % 4) * 66
        const y = 34 + Math.floor(index / 4) * 68
        return (
          <g key={index} className={index === 0 ? 'text-brand-red' : 'text-zinc-400'}>
            {lines.map((whole, row) => (
              <path
                key={row}
                d={whole ? `M${x} ${y + row * 16}h46` : `M${x} ${y + row * 16}h17m12 0h17`}
                {...LINE}
                strokeLinecap="butt"
                strokeWidth="8"
              />
            ))}
          </g>
        )
      })}
    </svg>
  )
}

const HIP = { x: 118, y: 92 }
const THIGH = 50
const SHANK = 48
const FOOT = 17
/** Angles in degrees from straight down, forwards is positive: thigh, shank, foot. The last one is the moment of contact. */
const FRONT_KICK: [number, number, number][] = [
  [-24, -44, 46],
  [18, -58, 24],
  [70, -30, 48],
  [88, 38, 104],
  [94, 90, 150],
]
const along = (from: { x: number; y: number }, angle: number, length: number) => {
  const radians = (angle * Math.PI) / 180
  // Two decimals, so the server and the browser always write the same markup.
  return { x: Number((from.x + Math.sin(radians) * length).toFixed(2)), y: Number((from.y + Math.cos(radians) * length).toFixed(2)) }
}

/** A front kick (ap-chagi) drawn joint by joint: hip, knee and ankle move in that order, and the red leg is the contact. */
export function KickArt() {
  const frames = FRONT_KICK.map(([thigh, shank, foot]) => {
    const knee = along(HIP, thigh, THIGH)
    const ankle = along(knee, shank, SHANK)
    return { knee, ankle, toe: along(ankle, foot, FOOT) }
  })
  const path = frames.map(({ ankle }, i) => `${i ? 'L' : 'M'}${ankle.x} ${ankle.y}`).join('')
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
      <path d="M48 188h232" {...LINE} strokeWidth="1.5" className="text-zinc-700" />
      {/* Head, body and the standing leg. */}
      <g className="text-zinc-400">
        <circle cx="104" cy="24" r="10" {...LINE} strokeWidth="4" />
        <path d={`M107 38L${HIP.x} ${HIP.y}L121 140L116 187h15`} {...LINE} strokeWidth="5" />
      </g>
      <path d={path} {...LINE} strokeWidth="1.5" strokeDasharray="2 7" className="text-zinc-500" />
      {frames.map(({ knee, ankle, toe }, i) => {
        const contact = i === frames.length - 1
        return (
          <g key={i} className={contact ? 'text-brand-red' : 'text-zinc-500'} opacity={contact ? 1 : 0.35 + i * 0.14}>
            <path d={`M${HIP.x} ${HIP.y}L${knee.x} ${knee.y}L${ankle.x} ${ankle.y}L${toe.x} ${toe.y}`} {...LINE} strokeWidth={contact ? 5 : 3} />
            <circle cx={knee.x} cy={knee.y} r={contact ? 5 : 3.5} fill="currentColor" />
            <circle cx={ankle.x} cy={ankle.y} r={contact ? 5 : 3.5} fill="currentColor" />
          </g>
        )
      })}
      <circle cx={HIP.x} cy={HIP.y} r="5.5" className="fill-white" />
    </svg>
  )
}

const RADIUS = 66
const TURN = 2 * Math.PI * RADIUS
const GAP = 5
const arc = (from: number, share: number) => ({
  strokeDasharray: `${(share * TURN - GAP).toFixed(2)} ${(TURN - share * TURN + GAP).toFixed(2)}`,
  strokeDashoffset: (-from * TURN - GAP / 2).toFixed(2),
})

/** How a recognized poomsae is scored (World Taekwondo): 4.0 for accuracy, in red, and 6.0 for presentation. */
export function ScoreArt() {
  return (
    <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden="true">
      <g transform="rotate(-90 160 90)">
        <circle cx="160" cy="90" r={RADIUS} fill="none" strokeWidth="13" className="stroke-brand-red" {...arc(0, 0.4)} />
        <circle cx="160" cy="90" r={RADIUS} fill="none" strokeWidth="13" className="stroke-zinc-500" {...arc(0.4, 0.6)} />
      </g>
      <g textAnchor="middle" fontWeight="900" className="fill-white">
        <text x="160" y="102" fontSize="36">10.0</text>
        <text x="262" y="66" fontSize="20" className="fill-brand-red">4.0</text>
        <text x="56" y="126" fontSize="20" className="fill-zinc-400">6.0</text>
      </g>
    </svg>
  )
}