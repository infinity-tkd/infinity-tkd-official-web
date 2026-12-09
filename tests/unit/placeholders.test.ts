/**
 * Sample content that was taken off the site on 2026-12-09 must not come back by accident. The audit found
 * statistics, staff profiles, testimonials and results with nothing behind them, and stock photos shown beside
 * real-sounding names. Real versions are added through the content editor when they exist; until then this test fails
 * if the old samples reappear, or if a person is ever shown with a stock photo. Run with: npm run test:unit
 *
 * If one of the names below turns out to be real (a real coach, a real result), delete it from the list and say why.
 */
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { coachFaculty } from '@/data/coaches'
import { athleteSpotlights } from '@/data/students'
import { achievementMetrics, tournamentAchievements } from '@/data/achievements'
import { teamMembers } from '@/data/team'
import { testimonials } from '@/data/testimonials'
import { en } from '@/data/translations/en'
import { km } from '@/data/translations/km'
import { ko } from '@/data/translations/ko'
import { zh } from '@/data/translations/zh'

/** People from the sample profiles and quotes, written in full, so a common first name alone never trips this. */
const SAMPLE_PEOPLE = ['Vichea Sothea', 'Kim Heng', 'Rithy Panha', 'Hul ThaiPhirun', 'ChanDara', 'Sokha Rith', 'Dara Chan', 'Vannak Heng']

/** Tournaments from the sample results that nobody has been able to show a record of. */
const SAMPLE_RESULTS = [
  'Southeast Asia Martial Arts Open',
  'Asian Cities Taekwondo Cup',
  'Cambodia National Youth Games',
  'International Tricking & Martial Arts Gathering',
  'Kukkiwon Official Dan Promotion Board',
  'National Poomsae League',
]

/** The sample headline numbers, in every script the site was written in. */
const SAMPLE_NUMBERS = ['500+', '15+', '200+', '145+', '80+', '350+', '៥០០+', '១៥+', '២០០+']

const STOCK_PHOTO_HOSTS = /unsplash\.com|pexels\.com|pixabay\.com|shutterstock\.com|istockphoto\.com|stock\.adobe\.com|gettyimages\./i

describe('sample content stays off the site', () => {
  it('has none of the sample people or results in anything a visitor reads', () => {
    const found: string[] = []
    for (const folder of ['app', 'components', 'config', 'content', 'data', 'lib']) {
      for (const file of readdirSync(folder, { recursive: true, encoding: 'utf8' })) {
        const isCode = /\.tsx?$/.test(file)
        if (!isCode && !/\.(json|md)$/.test(file)) continue
        readFileSync(path.join(folder, file), 'utf8')
          .split('\n')
          .forEach((line, index) => {
            if (isCode && /^\s*(\/\/|\/?\*)/.test(line)) return // code comments are not shown to anyone
            for (const sample of [...SAMPLE_PEOPLE, ...SAMPLE_RESULTS]) {
              if (line.includes(sample)) found.push(`${folder}/${file}:${index + 1} ${sample}`)
            }
          })
      }
    }
    assert.deepEqual(found, [])
  })

  it('shows no headline number that is one of the samples', () => {
    for (const dictionary of [en, km, ko, zh]) {
      for (const value of [dictionary.stats.students, dictionary.stats.experience, dictionary.stats.competitions]) {
        assert.ok(!SAMPLE_NUMBERS.includes(value), `stats on the home page: ${value}`)
      }
    }
    for (const metric of achievementMetrics) {
      assert.ok(!SAMPLE_NUMBERS.includes(metric.value), `${metric.label}: ${metric.value}`)
    }
  })

  it('never shows a person beside a stock photo', () => {
    const people = [
      ...coachFaculty.map((coach) => ({ who: `coach ${coach.name}`, image: coach.image })),
      ...athleteSpotlights.map((student) => ({ who: `student ${student.name}`, image: student.image })),
      ...teamMembers.map((member) => ({ who: `team member ${member.name}`, image: member.image })),
      ...testimonials.map((quote) => ({ who: `quote from ${quote.name}`, image: quote.avatar })),
      ...tournamentAchievements.flatMap((record) =>
        (record.studentCompetitors ?? []).map((student) => ({ who: `${record.tournament}: ${student.name}`, image: student.image }))
      ),
    ]
    for (const { who, image } of people) {
      assert.ok(!image || !STOCK_PHOTO_HOSTS.test(image), `${who} uses a stock photo: ${image}`)
    }
  })

  it('has no stock photo standing in for a person in the pages that list people', () => {
    for (const file of ['app/achievements/page.tsx', 'app/community/page.tsx', 'app/about/page.tsx', 'components/TestimonialsSection.tsx']) {
      assert.ok(!STOCK_PHOTO_HOSTS.test(readFileSync(file, 'utf8')), `${file} falls back to a stock photo`)
    }
  })
})
