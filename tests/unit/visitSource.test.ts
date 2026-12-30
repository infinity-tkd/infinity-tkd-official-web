/**
 * Measuring what brings people to the academy, without learning who they are.
 * Run with: npm run test:unit
 */
import { afterEach, describe, it, mock } from 'node:test'
import assert from 'node:assert/strict'
import { NextRequest } from 'next/server.js'
import { POST } from '@/app/api/contact/route'
import { HEARD_FROM, HEARD_WORDS, heardFrom } from '@/data/heardFrom'
import { counterAddress, countedVisit } from '@/lib/countedVisit'
import { MAX_VISIT_SOURCE_LENGTH, cleanVisitSource, visitSourceOf } from '@/lib/visitSource'

const HOME = 'https://www.infinitytkd.asia/'

describe('where a visit came from', () => {
  it('reads the tags of an advertisement, in the words of a person', () => {
    const cases: [string, string][] = [
      ['?utm_source=fb&utm_medium=paid&utm_campaign=Kids+January', 'Facebook, paid, Kids January'],
      ['?utm_source=ig&utm_medium=paid&utm_campaign=free_trial', 'Instagram, paid, free trial'],
      ['?utm_source=gbp', 'Google Maps'],
      ['?utm_source=Rainbow%20School&utm_medium=flyer', 'Rainbow School, flyer'],
      [`?utm_source=facebook&utm_campaign=${encodeURIComponent('ថ្នាក់កុមារ')}`, 'Facebook, ថ្នាក់កុមារ'],
    ]
    for (const [query, words] of cases) assert.equal(visitSourceOf(HOME + query, ''), words, query)
  })

  it('otherwise names the website the visitor came from', () => {
    const cases: [string, string][] = [
      ['https://l.facebook.com/', 'Facebook'],
      ['https://www.instagram.com/', 'Instagram'],
      ['https://www.google.com/', 'Google'],
      ['https://www.google.com.kh/', 'Google'],
      ['https://chatgpt.com/', 'ChatGPT'],
      ['https://news.example.com/page', 'news.example.com'],
      ['https://notfacebook.com/', 'notfacebook.com'],
      ['https://google.evil.example/', 'google.evil.example'],
    ]
    for (const [referrer, words] of cases) assert.equal(visitSourceOf(HOME, referrer), words, referrer)
  })

  it('says nothing when there is nothing to say', () => {
    assert.equal(visitSourceOf(HOME, ''), '')
    assert.equal(visitSourceOf(HOME, 'https://www.infinitytkd.asia/blog'), '')
    assert.equal(visitSourceOf(HOME, 'not an address'), '')
    assert.equal(visitSourceOf('not an address', ''), '')
  })

  it('never keeps the number of one person\'s click', () => {
    const words = visitSourceOf(`${HOME}?fbclid=IwAR0PersonalClick123&gclid=Cj0Personal`, '')
    assert.equal(words, 'Facebook or Instagram')
    const counted = countedVisit({ type: 'pageview', url: `${HOME}pricing?fbclid=IwAR0PersonalClick123&subject=x#top` })
    assert.deepEqual(counted, { type: 'pageview', url: `${HOME}pricing` })
  })

  it('is short, and holds no code, whatever a link says', () => {
    const words = visitSourceOf(`${HOME}?utm_source=${'a'.repeat(400)}&utm_campaign=${encodeURIComponent('<script>alert(1)</script>')}`, '')
    assert.ok(words.length <= MAX_VISIT_SOURCE_LENGTH)
    assert.doesNotMatch(words, /[<>()/]/)
    assert.equal(cleanVisitSource(words), words, 'what the page sends is what the API accepts')
  })
})

describe('what the visit counter sends', () => {
  it('leaves out the content editor and the form addresses', () => {
    for (const path of ['keystatic', 'keystatic/branch/main', 'api/contact']) assert.equal(countedVisit({ url: HOME + path }), null, path)
    assert.ok(countedVisit({ url: `${HOME}km/blog/taekwondo-discipline` }))
    assert.equal(countedVisit({ url: '' }), null)
  })
})

describe('where the visit counter is', () => {
  const usual = { src: '/_vercel/insights/script.js', endpoints: {} }

  it('is at the address Vercel gives this project', () => {
    const config = JSON.stringify({ analytics: { scriptSrc: '/3f9a1c/script.js', viewEndpoint: '/3f9a1c/view', eventEndpoint: '3f9a1c/event' } })
    assert.deepEqual(counterAddress(config), { src: '/3f9a1c/script.js', endpoints: { viewEndpoint: '/3f9a1c/view', eventEndpoint: '/3f9a1c/event' } })
  })

  it('is at the usual place when Vercel gives none, or nonsense', () => {
    for (const config of [undefined, '', '{}', 'null', 'not json', '{"analytics":null}', '{"analytics":{"scriptSrc":5}}']) assert.deepEqual(counterAddress(config), usual, String(config))
  })

  it('is never on another website', () => {
    for (const scriptSrc of ['https://other.example/a.js', '//other.example/a.js', 'javascript:alert(1)', '/\\other.example/a.js']) {
      assert.deepEqual(counterAddress(JSON.stringify({ analytics: { scriptSrc, viewEndpoint: scriptSrc } })), usual, scriptSrc)
    }
  })
})

describe('the message the academy receives', () => {
  afterEach(() => mock.restoreAll())

  /** Sends one contact form through the real API, with the delivery replaced, and returns the text that would be delivered. */
  async function delivered(extra: Record<string, unknown>, ip: string) {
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
          headers: { 'Content-Type': 'application/json', 'x-forwarded-for': ip },
          body: JSON.stringify({ name: 'Test', reach: '012 345 678', message: 'Hello', ...extra }),
        })
      )
      assert.equal(response.status, 200)
      return sent.join('\n')
    } finally {
      process.env = before
    }
  }

  it('says how the visitor heard about us and what brought them, when known', async () => {
    const text = await delivered({ heard: 'Friend or family', cameFrom: 'Facebook, paid, Kids January' }, '203.0.113.41')
    assert.match(text, /Heard about us from/)
    assert.match(text, /Friend or family/)
    assert.match(text, /Came to the website from/)
    assert.match(text, /Facebook, paid, Kids January/)
  })

  it('leaves both lines out when there is nothing, or nonsense', async () => {
    for (const [index, extra] of [{}, { heard: '', cameFrom: '' }, { heard: 'Click http://bad.example', cameFrom: '<<<>>>' }, { heard: 5, cameFrom: {} }].entries()) {
      const text = await delivered(extra, `203.0.113.${50 + index}`)
      assert.match(text, /012 345 678/)
      assert.doesNotMatch(text, /Heard about us from|Came to the website from|bad\.example/, JSON.stringify(extra))
    }
  })

  it('accepts exactly the answers the form offers', async () => {
    for (const { value, label } of HEARD_FROM) {
      assert.equal(heardFrom(value), value)
      assert.ok(label, value)
    }
    // A translation belongs to an answer that exists, and only a name (Facebook, TikTok) may stay as it is.
    for (const language of ['km', 'zh', 'ko'] as const) {
      const words = await HEARD_WORDS.fetch(language)
      assert.deepEqual(Object.keys(words.answers).filter((value) => !heardFrom(value)), [], language)
      const untranslated = HEARD_FROM.map(({ value }) => value).filter((value) => !words.answers[value])
      assert.deepEqual(untranslated.filter((value) => !['Facebook', 'Instagram', 'TikTok', 'Google Maps'].includes(value)), [], language)
    }
    assert.equal(heardFrom('facebook'), '')
  })
})
