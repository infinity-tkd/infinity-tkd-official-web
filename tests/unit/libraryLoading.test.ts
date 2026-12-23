import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

const read = (file: string) => readFileSync(file, 'utf8')

/** The six sections that open in an explorer. */
const EXPLORERS = [
  'CompetitionRulesReader',
  'HistoryHeritageMaster',
  'PoomsaeMasterExplorer',
  'HosinsulMasterExplorer',
  'KickingMasterExplorer',
  'AdvancedKickingMasterExplorer',
]

test('the lessons of the Library are part of the page as it is sent', () => {
  // With `ssr: false` or a `loading` box the self-defence page arrived with 231 of its 1,288 words, and a reader without
  // scripts (many search engines and AI assistants) never saw the rest. tests/e2e/no-javascript.spec.ts reads the pages.
  for (const name of ['CategoryViewClient', 'TechniqueDetailClient']) {
    const code = read(`components/library/${name}.tsx`)
    assert.doesNotMatch(code, /ssr:\s*false/, name)
    assert.doesNotMatch(code, /loading:\s*\(/, name)
  }
  const code = read('components/library/CategoryViewClient.tsx')
  for (const name of EXPLORERS) assert.ok(code.includes(`<${name}`), `${name} is shown`)
})

test('opening the Library or one section does not download all of the library', () => {
  // '@/data/library' joins every lesson of every section into one file of about 412 KB.
  for (const name of ['LibraryHubClient', 'CategoryViewClient', 'TechniqueDetailClient', 'TechniqueDisciplineCards', 'LessonIndex', ...EXPLORERS]) {
    const code = read(`components/library/${name}.tsx`)
    const wholeLibrary = [...code.matchAll(/import\s+(type\s+)?\{([^}]*)\}\s+from\s+'@\/data\/library'/g)]
      .filter(([, onlyTypes, names]) => !onlyTypes && names.split(',').some((part) => part.trim() && !part.trim().startsWith('type ')))
    assert.equal(wholeLibrary.length, 0, `${name} brings the whole library into the browser`)
  }
})
