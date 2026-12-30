/**
 * What the staff receive in Telegram, and what happens when Telegram has a problem. Nothing here leaves the computer:
 * `fetch` is replaced.
 * Run with: npm run test:unit
 */
import { afterEach, beforeEach, describe, it, mock } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { STAFF_REPLIES } from '@/data/staffReplies'
import { BRANCH_WORDS, dojangBranches } from '@/data/locations'
import { classDays, classSlots, shortBranchName } from '@/lib/freeClass'
import { dispatchLead, staffMessage, tagsFor, type Lead } from '@/lib/notify'
import { answerButtons, bookingAnswer, internationalNumber, messageAnswer, reachForStaff, telegramName } from '@/lib/staffAnswer'
import { CHECKED_PAGES, isScheduledCall, weeklyReport } from '@/lib/weeklyCheck'

const lead: Lead = {
  source: 'contact',
  title: 'New free class booking',
  tag: 'booking',
  fields: [{ label: 'Name', value: 'Sok <b>Dara</b> & son' }],
  body: 'He is shy.',
  buttons: [{ text: 'Answer on Telegram', url: 'https://t.me/+85512345678' }],
}

describe('a phone number for chat apps', () => {
  const cases: [string, string][] = [
    ['012 345 678', '85512345678'],
    ['096-123-4567', '855961234567'],
    ['+855 12 345 678', '85512345678'],
    ['+855 012 345 678', '85512345678'],
    ['00855 12 345 678', '85512345678'],
    ['855 12 345 678', '85512345678'],
    ['+82 10 1234 5678', '821012345678'],
    ['០១២ ៣៤៥ ៦៧៨', '85512345678'],
    // Not certain which country: no button rather than a stranger's chat.
    ['12345678', ''],
    ['0123', ''],
    ['@sokdara', ''],
  ]
  for (const [written, expected] of cases) {
    it(`"${written}" becomes "${expected}"`, () => assert.equal(internationalNumber(written), expected))
  }

  it('is shown next to what the person wrote', () => {
    assert.equal(reachForStaff('012 345 678'), '012 345 678 (+85512345678)')
    assert.equal(reachForStaff('+855 12 345 678'), '+855 12 345 678')
    assert.equal(reachForStaff('@sokdara'), '@sokdara')
  })
})

describe('the buttons under a message', () => {
  it('open Telegram and WhatsApp for a phone number, with the answer already typed', () => {
    const buttons = answerButtons('012 345 678', 'Hello & welcome')
    assert.deepEqual(buttons.map(({ url }) => url), [
      'https://t.me/+85512345678?text=Hello%20%26%20welcome',
      'https://wa.me/85512345678?text=Hello%20%26%20welcome',
    ])
  })

  it('open only Telegram for a Telegram name, however it was written', () => {
    for (const written of ['@sokdara', 'sokdara', 't.me/sokdara', 'https://t.me/sokdara']) {
      assert.equal(telegramName(written), 'sokdara')
      assert.deepEqual(answerButtons(written, 'Hi').map(({ url }) => url), ['https://t.me/sokdara?text=Hi'])
    }
  })

  it('are left out when there is no number and no name', () => assert.deepEqual(answerButtons('', 'Hi'), []))

  it('never have a very long address, in any language and for any class', () => {
    const name = 'ឈ្មោះវែង'.repeat(6)
    for (const language of ['en', 'km', 'zh', 'ko'] as const) {
      for (const branch of dojangBranches) {
        for (const day of classDays(branch.id)) {
          for (const time of classSlots(branch.id, day)) {
            const text = bookingAnswer(language, name, { age: '7-11', branch: branch.id, day, time })
            for (const { url } of answerButtons('012 345 678', text)) assert.ok(url.length <= 2_000, `${language}: ${url.length}`)
          }
        }
      }
    }
  })
})

describe('the first answer', () => {
  const choice = { age: '7-11', branch: 'olympic-branch', day: 'Saturday', time: '09:00 AM – 11:00 AM' }

  it('to a booking names the class, the dojang and the way there', () => {
    const olympic = dojangBranches.find((branch) => !branch.isHeadquarters)!
    const text = bookingAnswer('en', 'Dara', { ...choice, branch: olympic.id })
    assert.match(text, /^Hello Dara, this is Infinity Taekwondo\. Your free class is booked: Saturday 9:00 AM, Olympic/)
    assert.ok(text.includes(olympic.googleMapsUrl))
  })

  it("names the dojang in the visitor's language", async () => {
    for (const language of ['km', 'zh', 'ko'] as const) {
      const names = await BRANCH_WORDS.fetch(language)
      for (const branch of dojangBranches) {
        const own = shortBranchName({ ...branch, ...names[branch.id] })
        assert.notEqual(own, shortBranchName(branch), `${branch.id} has a name in ${language}`)
        assert.ok(bookingAnswer(language, 'Dara', { ...choice, branch: branch.id, day: branch.scheduleGroups[0].days![0] }).includes(own), `${branch.id} in ${language}`)
      }
    }
  })

  it('asks for the day when it is still open', () => {
    assert.match(bookingAnswer('en', 'Dara', { ...choice, day: '', time: '' }), /Which day and time suit you\?$/)
    assert.match(bookingAnswer('en', 'Dara', { ...choice, branch: '' }), /Which day and time suit you\?$/)
  })

  it('leaves no {gap} in any language', () => {
    for (const language of ['en', 'km', 'zh', 'ko'] as const) {
      const olympic = dojangBranches.find((branch) => !branch.isHeadquarters)!
      for (const text of [bookingAnswer(language, 'Dara', { ...choice, branch: olympic.id }), bookingAnswer(language, 'Dara', { ...choice, day: '' }), messageAnswer(language, 'Dara')]) {
        assert.ok(text.includes('Dara'), language)
        assert.doesNotMatch(text, /[{}]|undefined/, language)
      }
    }
  })

  it("writes the school's Khmer name the owner's way", () => {
    const name = /អុីនហ្វីនីធី តេក្វាន់ដូ/.exec(readFileSync('data/words/freeClass.km.ts', 'utf8'))?.[0]
    assert.ok(name)
    for (const text of [STAFF_REPLIES.km.booking, STAFF_REPLIES.km.bookingOpen, STAFF_REPLIES.km.message]) assert.ok(text.includes(name))
  })
})

describe('the message in the group', () => {
  it('shows what a person typed as text, never as formatting', () => {
    const { html, plain } = staffMessage(lead)
    assert.ok(html.includes('Sok &lt;b&gt;Dara&lt;/b&gt; &amp; son'))
    assert.ok(plain.includes('Sok <b>Dara</b> & son'))
    assert.ok(html.includes('<blockquote>He is shy.</blockquote>'))
  })

  it('has a tag for its kind and one for the month in Phnom Penh', () => {
    // 31 December 2026, 18:00 in London is already 1 January in Phnom Penh.
    assert.equal(tagsFor('booking', new Date('2026-12-31T18:00:00Z')), '#booking #booking_2027_01')
    assert.ok(staffMessage(lead).html.includes('#booking'))
  })
})

describe('sending to Telegram', () => {
  const saved = { token: process.env.TELEGRAM_BOT_TOKEN, chat: process.env.TELEGRAM_CHAT_ID }
  let sent: Record<string, unknown>[] = []
  let logged: string[] = []

  /** Telegram answers with these, one after the other. `null`: it does not answer. */
  function telegramAnswers(...answers: ([number, object] | null)[]) {
    mock.method(globalThis, 'fetch', async (_url: string, init: RequestInit) => {
      sent.push(JSON.parse(String(init.body)))
      const answer = answers[sent.length - 1]
      if (!answer) throw new TypeError('fetch failed for https://api.telegram.org/botSECRET')
      return new Response(JSON.stringify(answer[1]), { status: answer[0] })
    })
  }

  beforeEach(() => {
    sent = []
    logged = []
    process.env.TELEGRAM_BOT_TOKEN = ' SECRET '
    process.env.TELEGRAM_CHAT_ID = '-100 '
    mock.method(console, 'error', (...parts: unknown[]) => void logged.push(parts.join(' ')))
  })
  afterEach(() => {
    mock.restoreAll()
    process.env.TELEGRAM_BOT_TOKEN = saved.token ?? ''
    process.env.TELEGRAM_CHAT_ID = saved.chat ?? ''
  })

  it('works the first time, with the buttons and without the spaces of a hurried paste', async () => {
    telegramAnswers([200, { ok: true }])
    assert.deepEqual(await dispatchLead(lead), { ok: true, channel: 'telegram' })
    assert.equal(sent.length, 1)
    assert.equal(sent[0].chat_id, '-100')
    assert.deepEqual(sent[0].reply_markup, { inline_keyboard: [lead.buttons] })
  })

  it('tries again when Telegram does not answer or has an error', async () => {
    telegramAnswers(null, [502, {}], [200, { ok: true }])
    assert.equal((await dispatchLead(lead)).ok, true)
    assert.equal(sent.length, 3)
  })

  it('sends plain text when Telegram cannot read the formatting or a button', async () => {
    telegramAnswers([400, { ok: false, description: 'Bad Request: BUTTON_URL_INVALID' }], [200, { ok: true }])
    assert.equal((await dispatchLead(lead)).ok, true)
    assert.equal(sent[1].parse_mode, undefined)
    assert.equal(sent[1].reply_markup, undefined)
    assert.ok(String(sent[1].text).includes('He is shy.'))
  })

  it("follows the group to its new number and tells the staff", async () => {
    telegramAnswers([400, { ok: false, description: 'Bad Request: group chat was upgraded', parameters: { migrate_to_chat_id: -100777 } }], [200, { ok: true }])
    assert.equal((await dispatchLead(lead)).ok, true)
    assert.equal(sent[1].chat_id, '-100777')
    assert.equal(sent[1].parse_mode, 'HTML')
    assert.match(String(sent[1].text), /new number: -100777/)
  })

  it('never says "sent" when it was not, and stops when trying again cannot help', async () => {
    telegramAnswers([401, { ok: false, description: 'Unauthorized' }])
    assert.deepEqual(await dispatchLead(lead), { ok: false, reason: 'delivery-failed' })
    assert.equal(sent.length, 1)

    sent = []
    mock.restoreAll()
    mock.method(console, 'error', (...parts: unknown[]) => void logged.push(parts.join(' ')))
    telegramAnswers(null, null, null)
    assert.equal((await dispatchLead(lead)).ok, false)
    assert.equal(sent.length, 3)
  })

  it('gives up when Telegram asks to wait for long', async () => {
    telegramAnswers([429, { ok: false, parameters: { retry_after: 40 } }])
    assert.equal((await dispatchLead(lead)).ok, false)
    assert.equal(sent.length, 1)
  })

  it('writes neither the token nor the person into the log', async () => {
    telegramAnswers(null, [500, {}], [403, { ok: false, description: 'Forbidden' }])
    await dispatchLead(lead)
    assert.equal(logged.length, 3)
    assert.doesNotMatch(logged.join('\n'), /SECRET|Dara|shy|85512345678/)
  })
})

describe('the weekly report', () => {
  const all = (status: number) => CHECKED_PAGES.map(({ name }) => ({ name, status }))
  const text = (pages: { name: string; status: number }[]) => staffMessage(weeklyReport(pages, new Date('2027-01-05T01:00:00Z'))).plain

  it('says so when everything is fine, and points to the bookings of the month', () => {
    assert.match(text(all(200)), /^✅ Weekly website check: all good/)
    assert.match(text(all(200)), /tap #booking_2027_01/)
  })

  it('names the page that has a problem', () => {
    const pages = all(200)
    pages[1].status = 500
    pages[2].status = 0
    assert.match(text(pages), /^⚠️ [\s\S]*Free class booking \(500\), Prices \(no answer\)/)
    assert.doesNotMatch(text(pages), /open normally/)
  })

  it('does not call a page broken when it was only taken for a robot', () => {
    assert.match(text(all(429)), /^✅ Weekly website check: messages arrive[\s\S]*could not be checked/)
    assert.doesNotMatch(text(all(429)), /open normally/)
  })

  it('is started only by a call with the secret', () => {
    const secret = 'a-long-secret-of-the-owner'
    assert.equal(isScheduledCall(`Bearer ${secret}`, secret), true)
    assert.equal(isScheduledCall('Bearer something else', secret), false)
    assert.equal(isScheduledCall(null, secret), false)
    assert.equal(isScheduledCall('Bearer ', ''), false)
    assert.equal(isScheduledCall('Bearer short', 'short'), false)
  })

  it('is due on Tuesday at 8:00 in Phnom Penh', () => {
    const { crons } = JSON.parse(readFileSync('vercel.json', 'utf8'))
    assert.deepEqual(crons, [{ path: '/api/weekly-check', schedule: '0 1 * * 2' }])
  })
})
