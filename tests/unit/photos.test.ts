/**
 * The owner asked for photos of Infinity Taekwondo or none (2026-12-21): a stranger from a stock library is not our
 * student, our coach or our dojang. Where there is no photo yet, the page shows the Korean name of the technique
 * (components/ui/HangulPlate.tsx). The site is also only about Taekwondo, and says only what we can show.
 * Run with: npm run test:unit
 */
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { academyCourses } from '@/data/academy'
import { studentAgeDivisions } from '@/data/ageDivisions'
import { collaborationsData } from '@/data/collaborations'
import { plateLines } from '@/lib/plateText'

/** Every line a visitor can read, as `file:line text` (code comments left out). */
function shownLines(folders: string[]): string[] {
  return folders.flatMap((folder) =>
    readdirSync(folder, { recursive: true, encoding: 'utf8' })
      .filter((file) => /\.(tsx?|json|md)$/.test(file))
      .flatMap((file) =>
        readFileSync(path.join(folder, file), 'utf8')
          .split('\n')
          .map((line, index) => ({ line, where: `${folder}/${file.replaceAll('\\', '/')}:${index + 1}` }))
          .filter(({ line }) => !/^\s*(\/\/|\/?\*|\{\/\*)/.test(line))
          .map(({ line, where }) => `${where} ${line.trim()}`)
      )
  )
}

const SHOWN = shownLines(['app', 'components', 'config', 'content', 'data'])

/** The offending lines, cut short so a failure stays readable. The whole line is searched. */
function linesWith(pattern: RegExp): string[] {
  return SHOWN.filter((line) => pattern.test(line)).map((line) => line.slice(0, 200))
}

describe('photos', () => {
  it('come from us, never from a stock library', () => {
    // The address of a picture. Bare host names only say where an editor may paste a link from.
    const stock =
      /https?:\/\/[^\s'"`]*(unsplash|pexels|pixabay|shutterstock|istockphoto|gettyimages|freepik|picsum|placehold|dicebear|pravatar|randomuser)[^\s'"`/]*\/[^\s'"`]+/i
    assert.deepEqual(linesWith(stock), [])
  })

  it('exist in the public folder when the site names one', () => {
    const named = [
      ...collaborationsData.map((partner) => partner.logo),
      ...studentAgeDivisions.map((division) => division.image),
      ...academyCourses.map((course) => course.image),
    ].filter((src) => src?.startsWith('/'))
    assert.deepEqual(named.filter((src) => !existsSync(path.join('public', src ?? ''))), [])
  })

  it('show a partner logo only when we have the real file, not a tiny stand-in', () => {
    for (const { name, logo } of collaborationsData) {
      if (logo) assert.ok(statSync(path.join('public', logo)).size > 5_000, `${name}: ${logo}`)
    }
  })
})

describe('the Korean words that stand in for a photo', () => {
  const cases: [string, string[]][] = [
    ['앞차기', ['앞차기']],
    ['뛰어 뒤후려차기', ['뛰어', '뒤후려차기']],
    ['눌러꺾기 (Pressing & Snapping)', ['눌러꺾기']],
    ['태극 1장 (Keon / Heaven & Beginning)', ['태극', '1장']],
    ['No Korean here', ['태권도']],
    ['', ['태권도']],
  ]
  for (const [name, lines] of cases) {
    it(`turns "${name}" into ${lines.join(' / ')}`, () => assert.deepEqual(plateLines(name), lines))
  }
})

describe('the content', () => {
  it('is about Taekwondo: no film studio, stunt or cinema courses', () => {
    const film = /\b(cinema(tic)?|creative studio|stunts?|film gear|camera crew)\b/i
    assert.deepEqual(linesWith(film), [])
  })

  it('claims no equipment, checks or money that nobody has confirmed', () => {
    const claims =
      /force[- ]plates?|telemetry|\bfps\b|motion[- ]capture|180 ?ms|\bCCTV\b|background checks?|viewing galler|physiotherapist|endowment|accreditation #|spring[- ]floors?|air[- ]tracks?|foam pits?|crash (landing )?mats?|held quarterly/i
    // The library's training tips may name a spring floor: they say how to practise, not what our dojang has.
    assert.deepEqual(linesWith(claims).filter((line) => !line.startsWith('data/library/')), [])
  })
})
