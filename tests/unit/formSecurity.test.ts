/**
 * The three forms (contact, coaching jobs, student projects): who may send them, how big and how often, and that a
 * long message still reaches us. Run with: npm run test:unit
 */
import { afterEach, describe, it, mock } from 'node:test'
import assert from 'node:assert/strict'
import { NextRequest } from 'next/server.js'
import { proxy } from '@/proxy'
import { siteSettings } from '@/config/siteSettings'
import { isCrossSite } from '@/lib/crossSite'
import { MAX_FORM_BYTES, readJsonBody, rejectIfRateLimited } from '@/lib/formApi'
import { dispatchLead } from '@/lib/notify'

const HOST = 'www.infinitytkd.asia'
const post = (headers: Record<string, string>, body = '{}') =>
  new NextRequest(`https://${HOST}/api/contact`, { method: 'POST', headers: { host: HOST, 'content-type': 'application/json', ...headers }, body })

describe('a form sent from another website', () => {
  const refused: Record<string, string>[] = [
    { origin: 'https://evil.example' },
    { origin: `https://${HOST}.evil.example` },
    { origin: 'https://infinitytaekwondo.com' },
    { origin: 'http://localhost:3000' },
    { origin: 'null' },
    { origin: 'not an address' },
    { referer: 'https://evil.example/page' },
    { 'sec-fetch-site': 'cross-site' },
  ]
  for (const headers of refused) {
    it(`is refused: ${JSON.stringify(headers)}`, () => {
      assert.equal(isCrossSite(post(headers).headers), true)
      assert.equal(proxy(post(headers)).status, 403)
    })
  }

  it('is not what our own pages send', () => {
    const ours: Record<string, string>[] = [{ origin: `https://${HOST}`, 'sec-fetch-site': 'same-origin' }, { referer: `https://${HOST}/contact` }]
    for (const headers of ours) {
      assert.equal(proxy(post(headers)).status, 200)
    }
  })
})

describe('the size and kind of a form', () => {
  it('reads a normal one, also a long message in Khmer', async () => {
    const message = 'ក'.repeat(3000)
    assert.deepEqual(await readJsonBody(post({}, JSON.stringify({ message }))), { message })
  })

  it('refuses one that is far too big, is not JSON or is not a list of fields', async () => {
    assert.equal(await readJsonBody(post({}, JSON.stringify({ message: 'a'.repeat(MAX_FORM_BYTES) }))), null)
    assert.equal(await readJsonBody(post({ 'content-length': String(MAX_FORM_BYTES + 1) })), null)
    assert.equal(await readJsonBody(post({ 'content-type': 'text/plain' })), null)
    assert.equal(await readJsonBody(post({}, '[1]')), null)
    assert.equal(await readJsonBody(post({}, '{')), null)
  })
})

describe('how often one visitor may send a form', () => {
  afterEach(() => mock.timers.reset())

  it('is 5 times a minute, and a fixed number of times an hour', () => {
    mock.timers.enable({ apis: ['Date'], now: 1_000_000 })
    const send = () => rejectIfRateLimited(post({ 'x-forwarded-for': '203.0.113.7' }), 'test')?.status ?? 200
    assert.deepEqual(Array.from({ length: 6 }, send), [200, 200, 200, 200, 200, 429])

    let sent = 5
    for (let minute = 0; minute < 10; minute++) {
      mock.timers.tick(60_001)
      for (let i = 0; i < 5; i++) if (send() === 200) sent++
    }
    assert.equal(sent, siteSettings.security.spamProtection.maxSubmissionsPerHour)
  })
})

describe('a long message to Telegram', () => {
  const saved = { token: process.env.TELEGRAM_BOT_TOKEN, chat: process.env.TELEGRAM_CHAT_ID }
  afterEach(() => {
    mock.restoreAll()
    process.env.TELEGRAM_BOT_TOKEN = saved.token ?? ''
    process.env.TELEGRAM_CHAT_ID = saved.chat ?? ''
  })

  it('is shortened between letters, never in the middle of a code such as &amp;', async () => {
    process.env.TELEGRAM_BOT_TOKEN = 'test'
    process.env.TELEGRAM_CHAT_ID = 'test'
    let text = ''
    mock.method(globalThis, 'fetch', async (_url: string, init: RequestInit) => {
      text = JSON.parse(String(init.body)).text
      return new Response('{}')
    })
    const result = await dispatchLead({ source: 'contact', title: 'Test', fields: [{ label: 'Name', value: 'A & B' }], body: '&<'.repeat(1500) })
    assert.deepEqual(result, { ok: true, channel: 'telegram' })
    assert.ok(text.length > 3000 && text.length <= 4096, String(text.length))
    assert.equal(text.replace(/&(amp|lt);/g, '').replace(/<\/?b>/g, '').includes('&'), false)
  })
})
