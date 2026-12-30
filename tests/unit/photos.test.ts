/**
 * Photos are the owner's own, or (since 2026-12-22) openly licensed Taekwondo photos that fit the page and name their
 * author. An outside photo is never shown as our student, our coach or our dojang. Where there is no photo yet, the page shows the Korean name of the technique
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
import { dojangBranches } from '@/data/locations'
import { ALL_PHOTOS, ARTICLE_PHOTOS } from '@/data/articlePhotos'
import { libraryItems } from '@/data/library'
import { LIBRARY_PHOTOS, lessonPhoto } from '@/data/libraryPhotos'
import { SITE_PHOTOS } from '@/data/sitePhotos'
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
  it('are files of this site, never links to a stock library', () => {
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
      ...dojangBranches.map((branch) => branch.image),
    ].filter((src) => src?.startsWith('/'))
    assert.deepEqual(named.filter((src) => !existsSync(path.join('public', src ?? ''))), [])
  })

  it('in public/photos are all listed, described in four languages and light enough', () => {
    const files = readdirSync('public/photos').map((name) => `/photos/${name}`)
    assert.deepEqual(files.sort(), Object.keys(ALL_PHOTOS).sort())
    for (const [src, photo] of Object.entries(ALL_PHOTOS)) {
      assert.ok(statSync(path.join('public', src)).size < 400_000, `too heavy: ${src}`)
      for (const text of Object.values(photo.alt)) assert.ok(text.trim().length > 10, `no description: ${src}`)
    }
  })

  it('that are written in a page or an article are all listed', () => {
    const used = SHOWN.flatMap((line) => line.match(/\/photos\/[\w-]+\.\w+/g) ?? [])
    assert.deepEqual([...new Set(used)].filter((src) => !(src in ALL_PHOTOS)), [])
  })

  it('are in the short list when a page shows them, and in the list for articles when only articles do', () => {
    assert.deepEqual(Object.keys(SITE_PHOTOS).filter((src) => src in ARTICLE_PHOTOS), [])
    // Articles and the drawn pictures for shared links are made on the server; everything else runs in the browser.
    const onPages = SHOWN.filter((line) => !/^(content\/blog|data\/(sitePhotos|articlePhotos|libraryPhotos)\.ts|data\/sharePictures\.json)/.test(line))
      .flatMap((line) => line.match(/\/photos\/[\w-]+\.\w+/g) ?? [])
    assert.deepEqual([...new Set(onPages)].filter((src) => !(src in SITE_PHOTOS)), [])
    const inTheBrowser = shownLines(['app', 'components', 'context', 'lib']).filter((line) => /data\/articlePhotos/.test(line) && !/^(app\/(km\/)?blog\/\[slug\]\/page|components\/blog\/MarkdownContent)\.tsx|^lib\/articleShare\.ts/.test(line))
    assert.deepEqual(inTheBrowser, [])
    // The two files that draw an article stay on the server, or every reader would download the list.
    for (const file of ['components/blog/MarkdownContent.tsx', 'components/blog/PostBody.tsx']) assert.doesNotMatch(readFileSync(file, 'utf8'), /use client/, file)
    // The picture of a shared article is chosen on the server too: that file also reads the articles themselves.
    assert.match(readFileSync('lib/articleShare.ts', 'utf8'), /from '@\/lib\/blog'/)
  })

  it('of library lessons belong to a real lesson, and only the server reads that list', () => {
    const lessons = new Map(libraryItems.map((item) => [item.id, item]))
    for (const [id, src] of Object.entries(LIBRARY_PHOTOS)) {
      assert.ok(lessons.has(id), `no lesson called ${id}`)
      assert.equal(lessonPhoto(id)?.src, src)
      // Somebody else's photo may show the sport or a building, but never stand for how WE teach a technique.
      if (ALL_PHOTOS[src].credit) assert.match(lessons.get(id)?.category ?? '', /^(history|competition-rules)$/, `${id} shows an outside photo`)
    }
    // A type costs a reader nothing; the list itself would travel to the browser.
    const readers = shownLines(['app', 'components', 'context', 'lib']).filter((line) => /data\/libraryPhotos/.test(line) && !/ import type /.test(line))
    assert.deepEqual(readers.map((line) => line.split(':')[0]), ['app/library/[category]/[slug]/page.tsx'])
  })

  it('from outside name the author, the licence and the source', () => {
    for (const [src, { credit }] of Object.entries(ALL_PHOTOS)) {
      if (!credit) continue
      assert.ok(credit.author, src)
      assert.match(credit.licence, /^(CC0|CC BY(-SA)? \d\.\d( [A-Z]{2})?|Public domain)$/, src)
      assert.match(credit.licenceUrl, /^https:\/\/creativecommons\.org\//, src)
      assert.match(credit.source, /^https:\/\//, src)
    }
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
