'use client'

import * as React from 'react'
import { INFINITY_SYMBOL } from '@/components/InfinityLogo'
import { cn } from '@/lib/utils'
import './HeroLogoMotion.css'

/**
 * The belt's centre line, computed from the logo's own paths (viewBox units). The light runs along it as one
 * journey: from the bottom belt end up the band and round the left loop, out along the left tail, under the
 * band, through the knot, under the other band, round the right loop and up the band to the top belt end.
 */
const BELT = {
  left: {
    d: 'M314.37 413.03L186.73 323.7L180.52 319.99L175.04 317.44L169.63 315.64L163.68 314.5L160.83 314.36L157.36 314.57L153.44 315.16L149.44 316.12L146.37 317.11L142.73 318.63L139.3 320.46L136.09 322.58L133.11 325L130.88 327.14L128.29 330.1L126.41 332.63L124.34 335.98L122.59 339.51L121.42 342.43L120.27 346.2L119.59 349.28L119.07 353.18L118.91 357.11L119.11 361.05L119.52 364.11L120.37 367.93L121.3 370.93L122.75 374.58L124.5 378.11L126.55 381.48L128.9 384.66L130.99 387.04L133.88 389.76L136.34 391.68L139.66 393.77L142.49 395.19L145.43 396.36L148.44 397.28L151.51 397.96L155.38 398.49L159.27 398.67L163.15 398.53L166.87 398.1L169.6 397.51L179.1 394.53L191.8 389.58L227.91 373.17',
    length: 388.27,
  },
  knot: { d: 'M263.63 356.6L311.09 334.34', length: 52.42 },
  right: {
    d: 'M346.64 316.91L382.75 300.49L395.45 295.54L404.95 292.57L407.67 291.97L411.4 291.54L415.27 291.4L419.16 291.59L423.04 292.11L426.11 292.79L429.12 293.72L432.05 294.89L434.88 296.31L438.21 298.4L440.67 300.32L443.55 303.04L445.65 305.41L448 308.59L450.05 311.96L451.79 315.49L453.25 319.15L454.18 322.15L455.02 325.96L455.43 329.03L455.63 332.96L455.47 336.89L454.95 340.8L454.28 343.87L453.12 347.64L451.96 350.57L450.2 354.09L448.13 357.44L446.26 359.98L443.67 362.93L441.44 365.08L438.45 367.5L435.25 369.62L431.82 371.44L428.17 372.96L425.11 373.96L421.1 374.91L417.19 375.51L413.72 375.71L410.87 375.57L404.92 374.43L399.5 372.63L394.02 370.09L387.82 366.38L260.18 277.04',
    length: 388.27,
  },
  /** Where the strip passes under the left and the right band (hidden stretches of the journey). */
  under: [39.38, 39.6],
} as const

type Part = 'left' | 'knot' | 'right'

/** Where each part starts along the journey. */
const START: Record<Part, number> = {
  left: 0,
  knot: BELT.left.length + BELT.under[0],
  right: BELT.left.length + BELT.under[0] + BELT.knot.length + BELT.under[1],
}
const JOURNEY = START.right + BELT.right.length

/**
 * The light: brightest at its head, fading in steps along its tail. It is cut into short strips of the belt, ready-made and
 * softly blurred, and each strip only fades in and out as the light passes. Browsers do that without redrawing anything;
 * a light that is redrawn as it moves keeps a slow phone busy the whole time the mark is on the screen.
 */
const TAIL = 170
const STRIP = 10.5
/** How bright a strip is when the light's head is this far past the strip's middle. */
const GLOW = [
  [-5.25, 0],
  [5.25, 0.75],
  [22.75, 0.75],
  [33.25, 0.373],
  [58.75, 0.373],
  [69.25, 0.201],
  [104.75, 0.201],
  [115.25, 0.086],
  [164.75, 0.086],
  [175.25, 0],
] as const
/** One lap: the light's head travels the journey and its tail clears the far end, then the next one enters. */
const PERIOD = JOURNEY + TAIL
const CYCLE_MS = 6500
/** The light starts when the belt is tied (see the hm-* rules in globals.css). */
const INTRO_MS = 1600
/** Each lap eases in and out: unhurried at the belt ends, fastest as it bursts through the knot. */
const EASE = [0.45, 0.05, 0.55, 0.95] as const

/** Time fraction of a lap at which the eased light has travelled `progress` of it. */
function lapTimeAt(progress: number) {
  const [x1, y1, x2, y2] = EASE
  const curve = (t: number, a: number, b: number) => 3 * (1 - t) ** 2 * t * a + 3 * (1 - t) * t ** 2 * b + t ** 3
  let lo = 0
  let hi = 1
  for (let i = 0; i < 32; i++) {
    const mid = (lo + hi) / 2
    if (curve(mid, y1, y2) < progress) lo = mid
    else hi = mid
  }
  return curve((lo + hi) / 2, x1, x2)
}

/** The knot flexes when the brightest part of the light is inside it. */
const KNOT_PEAK = lapTimeAt((START.knot + BELT.knot.length / 2 + 14) / PERIOD)
/** The middle of the knot, in % of the mark. */
const KNOT_MIDDLE = '49.985% 50.225%'

const PARTS: Part[] = ['left', 'knot', 'right']
const [LEFT, TOP, WIDTH, HEIGHT] = INFINITY_SYMBOL.viewBox.split(' ').map(Number)
const percent = (part: number, whole: number) => `${((part / whole) * 100).toFixed(3)}%`

/** The strips of one part of the belt: where each one's middle is on the light's journey, and its markup. */
function cutStrips(part: Part, uid: string) {
  const line = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  line.setAttribute('d', BELT[part].d)
  const count = Math.round(BELT[part].length / STRIP)
  const size = BELT[part].length / count
  return Array.from({ length: count }, (_, i) => {
    const middle = (i + 0.5) * size
    // Just the piece of the mark that this strip can light up.
    const points = [i * size, middle, (i + 1) * size].map((at) => line.getPointAtLength(at))
    const [x, y] = [Math.min(...points.map((p) => p.x)) - 22, Math.min(...points.map((p) => p.y)) - 22]
    const [w, h] = [Math.max(...points.map((p) => p.x)) + 22 - x, Math.max(...points.map((p) => p.y)) + 22 - y]
    // A little longer than its share, so that two half-bright neighbours look as bright as one.
    const dash = size * 1.2
    return {
      at: START[part] + middle,
      html:
        `<div style="left:${percent(x - LEFT, WIDTH)};top:${percent(y - TOP, HEIGHT)};width:${percent(w, WIDTH)};height:${percent(h, HEIGHT)}">` +
        `<svg viewBox="${INFINITY_SYMBOL.viewBox}" style="left:${percent(LEFT - x, w)};top:${percent(TOP - y, h)};width:${percent(WIDTH, w)};height:${percent(HEIGHT, h)}">` +
        `<g clip-path="url(#${uid}-${part})"><use href="#${uid}-${part}-line" filter="url(#${uid}-soft)" stroke-dasharray="${dash} 999" stroke-dashoffset="${dash / 2 - middle}"/></g></svg></div>`,
    }
  })
}

/** Starts the endless part: the light runs through the strips, and the knot flexes as it passes. */
function startLight(mark: HTMLElement, light: HTMLElement, uid: string): Animation[] {
  const strips = PARTS.flatMap((part) => cutStrips(part, uid))
  light.innerHTML = strips.map(({ html }) => html).join('')
  const timing = { duration: CYCLE_MS, iterations: Infinity }
  const laps = strips.map(({ at }, i) => {
    const glow = GLOW.map(([behind, opacity]) => ({ opacity, offset: lapTimeAt(Math.min(1, Math.max(0, (at + behind) / PERIOD))) }))
    return light.children[i].animate([{ opacity: 0, offset: 0 }, ...glow, { opacity: 0, offset: 1 }], timing)
  })
  const knot = mark.querySelector('.hm-knot')
  if (knot) {
    // A quick pop as the light bursts through, then an unhurried release.
    laps.push(
      knot.animate(
        [
          { transform: 'none', offset: 0 },
          { transform: 'none', offset: KNOT_PEAK - 0.03, easing: 'cubic-bezier(0.2, 0.7, 0.3, 1)' },
          { transform: 'scale(1.13)', offset: KNOT_PEAK, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' },
          { transform: 'none', offset: KNOT_PEAK + 0.13 },
          { transform: 'none', offset: 1 },
        ],
        timing
      )
    )
  }
  // All on one clock: when the belt has tied itself, or now if that is over (or there is no intro, with reduced motion).
  const now = Number(document.timeline.currentTime ?? 0)
  const intro = mark.querySelector('.hm-tie')?.getAnimations()[0]?.startTime
  const start = intro === undefined ? now : Math.max(now, Number(intro ?? now) + INTRO_MS)
  for (const lap of laps) lap.startTime = start
  return laps
}

const vars = (v: Record<string, string | number>) => v as React.CSSProperties

interface HeroLogoMotionProps {
  /** auto: plays unless the visitor prefers reduced motion. playing / paused: the visitor's own choice. */
  motion: 'auto' | 'playing' | 'paused'
  label: string
  className?: string
}

/**
 * The Infinity Taekwondo mark, alive: the belt ties itself into the Infinity loop (each end wraps into its
 * loop and the knot pulls them together), then a light keeps running through the belt, endlessly, and the knot
 * flexes each time it passes. The intro is SVG + CSS only (styles in globals.css), so it starts with the first paint.
 * Reduced motion shows the finished mark, still, until the visitor presses play.
 */
export function HeroLogoMotion({ motion, label, className }: HeroLogoMotionProps) {
  const mark = React.useRef<HTMLDivElement>(null)
  const light = React.useRef<HTMLDivElement>(null)
  const laps = React.useRef<Animation[]>([])
  const uid = `hm${React.useId().replace(/[^a-zA-Z0-9]/g, '')}`

  React.useEffect(() => {
    if (!mark.current || !light.current || !mark.current.animate) return
    const [whole, strips] = [mark.current, light.current]
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    let seen = true
    const follow = () => {
      if (still.matches && motion !== 'playing') {
        for (const lap of laps.current) lap.cancel()
        laps.current = []
      } else if (motion === 'paused' || !seen) {
        for (const lap of laps.current) lap.pause()
      } else if (!laps.current.length) {
        laps.current = startLight(whole, strips, uid)
      } else {
        for (const lap of laps.current) if (lap.playState === 'paused') lap.play()
      }
    }
    follow()
    still.addEventListener('change', follow)
    // Hold the endless part while the mark is off the screen.
    const observer =
      'IntersectionObserver' in window
        ? new IntersectionObserver(([entry]) => {
            seen = entry.isIntersecting
            follow()
          })
        : undefined
    observer?.observe(whole)
    return () => {
      still.removeEventListener('change', follow)
      observer?.disconnect()
    }
  }, [motion, uid])

  React.useEffect(
    () => () => {
      for (const lap of laps.current) lap.cancel()
      laps.current = []
    },
    []
  )

  const clip = (part: Part) => `url(#${uid}-${part})`

  return (
    <div ref={mark} className={cn('hero-mark', className)} role="img" aria-label={label}>
      <svg viewBox={INFINITY_SYMBOL.viewBox} xmlns="http://www.w3.org/2000/svg" className="h-auto w-full" aria-hidden="true" focusable="false">
        <defs>
          {PARTS.map((part) => (
            <React.Fragment key={part}>
              <clipPath id={`${uid}-${part}`}>
                <path d={INFINITY_SYMBOL[part]} />
              </clipPath>
              <path id={`${uid}-${part}-line`} d={BELT[part].d} />
            </React.Fragment>
          ))}
          <filter id={`${uid}-soft`} filterUnits="userSpaceOnUse" x="95" y="250" width="385" height="190">
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>

        {/* 1. The belt ties itself: each end wraps into its loop (the right one is drawn from its far end). */}
        <g clipPath={clip('left')}>
          <use className="hm-draw" href={`#${uid}-left-line`} style={vars({ '--len': BELT.left.length, '--draw-from': BELT.left.length + 1 })} />
        </g>
        <g clipPath={clip('right')}>
          <use className="hm-draw" href={`#${uid}-right-line`} style={vars({ '--len': BELT.right.length, '--draw-from': -(BELT.right.length + 1) })} />
        </g>

        {/* 2. The finished mark, shown the moment the draw completes (covers every corner exactly). */}
        <path className="hm-fill" d={INFINITY_SYMBOL.left} />
        <path className="hm-fill" d={INFINITY_SYMBOL.right} />
      </svg>

      {/* 3. The knot pulls the loops together, then flexes as the light runs through it. */}
      <div className="hm-tie" style={{ transformOrigin: KNOT_MIDDLE }} aria-hidden="true">
        <svg viewBox={INFINITY_SYMBOL.viewBox} className="hm-knot h-full w-full" style={{ transformOrigin: KNOT_MIDDLE }} focusable="false">
          <path d={INFINITY_SYMBOL.knot} fill="currentColor" />
        </svg>
      </div>

      {/* 4. The light, clipped to each part so it slips under the bands where the strip does. */}
      <div ref={light} className="hm-light" aria-hidden="true" />
    </div>
  )
}
