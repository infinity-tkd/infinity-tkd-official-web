/**
 * Booking a free class: the form, the links to it and the server all follow the timetable in data/locations.ts.
 * Run with: npm run test:unit
 */
import { afterEach, describe, it, mock } from 'node:test'
import assert from 'node:assert/strict'
import { NextRequest } from 'next/server'
import { POST } from '@/app/api/contact/route'
import { chatLink } from '@/config/navigation'
import { FIRST_STEP_COPY } from '@/data/firstStepCopy'
import { FREE_CLASS_COPY } from '@/data/freeClassCopy'
import { KIDS_CLASS_TIMES, dojangBranches } from '@/data/locations'
import { STUDENT_AGES, choiceFromLink, classDays, classSlots, classTimesByDays, classTimesForChildren, freeClassHref, nameDays, startOfClass, validChoice, whenForStaff } from '@/lib/freeClass'

const HQ = 'kouk-khleang-branch'
const OLYMPIC = 'olympic-branch'
const NAMES = { Monday: 'Mon', Tuesday: 'Tue', Wednesday: 'Wed', Thursday: 'Thu', Friday: 'Fri', Saturday: 'Sat', Sunday: 'Sun' }
const WORDS = { to: ' to ', and: ' and ' }

describe('the days and times on offer', () => {
  it('are those of the timetable, and nothing else', () => {
    for (const branch of dojangBranches) {
      for (const day of classDays(branch.id)) {
        const real = branch.scheduleGroups.filter((group) => group.days?.includes(day)).flatMap((group) => group.slots)
        assert.deepEqual([...classSlots(branch.id, day)].sort(), [...new Set(real)].sort(), `${branch.id} ${day}`)
        assert.ok(real.length > 0)
      }
    }
    assert.deepEqual(classDays(OLYMPIC), ['Saturday', 'Sunday'])
    assert.ok(!classDays().includes('Monday'), 'Monday is a rest day')
  })

  it('are in the order of the clock', () => {
    const starts = classSlots(HQ, 'Tuesday').map(startOfClass)
    assert.deepEqual(starts, [...starts].sort())
    assert.equal(startOfClass('12:15 PM – 01:00 PM'), '12:15')
    assert.equal(startOfClass('12:15 AM – 01:00 AM'), '00:15')
    assert.equal(startOfClass('soon'), '')
  })

  it('leave the classes for children out for an adult only', () => {
    const adult = classSlots(HQ, 'Tuesday', '18-plus')
    const child = classSlots(HQ, 'Tuesday', '7-11')
    assert.ok(adult.length > 0 && adult.length < child.length)
    assert.ok(adult.every((slot) => !KIDS_CLASS_TIMES.includes(slot)))
  })

  it('are put together for days that are the same', () => {
    assert.deepEqual(
      classTimesByDays(HQ).map(({ days }) => nameDays(days, NAMES, WORDS)),
      ['Tue to Fri', 'Sat and Sun']
    )
    // For an adult the same days, without the children's classes (the program pages show these).
    assert.ok(classTimesByDays(HQ, '18-plus').every(({ slots }) => slots.length > 0 && slots.every((slot) => !KIDS_CLASS_TIMES.includes(slot))))
    assert.equal(nameDays(['Monday'], NAMES, WORDS), 'Mon')
    assert.equal(nameDays(['Monday', 'Wednesday', 'Friday'], NAMES, WORDS), 'Mon, Wed, Fri')
    assert.equal(nameDays([], NAMES, WORDS), '')
  })

  it('stand in two parts for a parent: for children only first, then for all ages, and none is lost', () => {
    const { kidsOnly, allAges } = classTimesForChildren(HQ)
    assert.deepEqual(kidsOnly, [{ days: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'], slots: [...KIDS_CLASS_TIMES] }])
    assert.deepEqual(allAges.map(({ days }) => nameDays(days, NAMES, WORDS)), ['Tue to Fri', 'Sat and Sun'])
    for (const branch of dojangBranches) {
      const parts = classTimesForChildren(branch.id)
      for (const day of classDays(branch.id)) {
        const shown = [...parts.kidsOnly, ...parts.allAges].filter((group) => group.days.includes(day)).flatMap((group) => group.slots)
        assert.deepEqual(shown.sort(), [...classSlots(branch.id, day)].sort(), `${branch.id} ${day}`)
      }
    }
    assert.deepEqual(classTimesForChildren(OLYMPIC).kidsOnly, [], 'no empty box where a dojang has no class of its own for children')
  })
})

describe('a link with choices already made', () => {
  it('comes back as the same choices, for every class of the week', () => {
    for (const branch of dojangBranches) {
      for (const day of classDays(branch.id)) {
        for (const time of classSlots(branch.id, day)) {
          const href = freeClassHref({ branch: branch.id, day, start: startOfClass(time) })
          assert.deepEqual(choiceFromLink(new URL(href, 'https://x.test').searchParams), { age: '', branch: branch.id, day, time }, href)
        }
      }
    }
    for (const { id } of STUDENT_AGES) assert.equal(choiceFromLink(new URL(freeClassHref({ age: id }), 'https://x.test').searchParams).age, id)
    assert.equal(freeClassHref(), '/free-class')
  })

  it('leaves out what the timetable does not have', () => {
    const none = { age: '', branch: '', day: '', time: '' }
    assert.deepEqual(choiceFromLink(new URLSearchParams('branch=nowhere&day=monday&time=03:00&age=99')), none)
    assert.deepEqual(choiceFromLink(new URLSearchParams('branch=olympic&day=tuesday&time=09:00')), { ...none, branch: OLYMPIC })
    assert.deepEqual(validChoice({ age: '<b>', branch: 'x', day: 'Someday', time: 'late' }), none)
  })

  it('opens a chat with the words written in full', () => {
    const text = 'សួស្តី! Child, 7 to 11 & a friend?'
    for (const app of ['whatsapp', 'telegram'] as const) {
      const url = new URL(chatLink(app, text))
      assert.equal(url.searchParams.get('text'), text)
      assert.match(url.host, app === 'whatsapp' ? /^wa\.me$/ : /^t\.me$/)
      assert.ok(url.pathname.length > 1, 'the academy, not an empty chat')
    }
  })
})

describe('the words', () => {
  const shape = (value: unknown): unknown =>
    Array.isArray(value) ? value.map(shape) : value && typeof value === 'object' ? Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, shape(inner)])) : typeof value
  const texts = (value: unknown): string[] => (typeof value === 'string' ? [value] : value && typeof value === 'object' ? Object.values(value).flatMap(texts) : [])

  for (const [name, copy] of Object.entries({ FREE_CLASS_COPY, FIRST_STEP_COPY })) {
    it(`of ${name} are complete in all four languages`, async () => {
      for (const language of ['km', 'zh', 'ko'] as const) {
        const words = await copy.fetch(language)
        assert.notDeepEqual(words, copy.en, `${language} is the English`)
        assert.deepEqual(shape(words), shape(copy.en), language)
        assert.ok(texts(words).every((text) => text.trim()), language)
        // The same names are filled in everywhere, for example {age} and {branch}.
        const holes = (value: unknown) => texts(value).flatMap((text) => text.match(/\{\w+\}/g) ?? []).sort()
        assert.deepEqual(holes(words), holes(copy.en), language)
      }
    })
  }
})

describe('what the academy receives', () => {
  afterEach(() => mock.restoreAll())

  let visitor = 0
  /** Sends a request through the real API with the delivery replaced, and returns the text that would be delivered. */
  async function delivered(extra: Record<string, unknown>) {
    const before = { ...process.env }
    process.env.TELEGRAM_BOT_TOKEN = 'test-token'
    process.env.TELEGRAM_CHAT_ID = 'test-chat'
    const sent: string[] = []
    mock.method(globalThis, 'fetch', async (_url: unknown, init?: { body?: unknown }) => {
      sent.push(String(init?.body ?? ''))
      return new Response(JSON.stringify({ ok: true }), { status: 200 })
    })
    try {
      const response = await POST(
        new NextRequest('http://localhost:3000/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-forwarded-for': `203.0.113.${100 + ++visitor}` },
          body: JSON.stringify({ name: 'Test', reach: '012 345 678', message: 'Hello', ...extra }),
        })
      )
      assert.equal(response.status, 200)
      return sent.join('\n')
    } finally {
      process.env = before
    }
  }

  it('says who, where and when', async () => {
    const time = classSlots(OLYMPIC, 'Saturday')[0]
    const text = await delivered({ student: '7-11', branchId: OLYMPIC, branch: 'Olympic Branch', day: 'Saturday', time, subject: 'Free trial class' })
    assert.match(text, /New free class booking/)
    assert.match(text, /Child, 7 to 11/)
    assert.match(text, /Olympic Branch/)
    assert.ok(text.includes(`Saturday, ${time}`), text)
    assert.doesNotMatch(text, /Email/, 'the booking form does not ask for one')
  })

  it('drops a day, a time or an age that does not exist', async () => {
    const text = await delivered({ student: '12-17', branchId: OLYMPIC, day: 'Tuesday', time: 'Midnight http://bad.example' })
    assert.match(text, /Any day, please suggest a time/)
    assert.doesNotMatch(text, /Tuesday|bad\.example/)
    const other = await delivered({ student: 'http://bad.example', day: 5, time: {} })
    assert.match(other, /New website message: /)
    assert.doesNotMatch(other, /bad\.example|Day and time/)
  })

  it('of the contact form has no lines about a class and none without an answer', async () => {
    const text = await delivered({ subject: 'Prices' })
    assert.match(text, /New website message: /)
    assert.doesNotMatch(text, /Not given|Email/)
    assert.doesNotMatch(text, /Student|Day and time/)
    assert.equal(whenForStaff({ day: 'Saturday', time: '' }), 'Saturday, please suggest a time')
  })
})
