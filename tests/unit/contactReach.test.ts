/**
 * The contact form asks for a phone number or a Telegram name; the email is optional. Run with: npm run test:unit
 */
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { NextRequest } from 'next/server'
import { POST } from '@/app/api/contact/route'
import { MAX_REACH_LENGTH, isReachable, sanitizeReach } from '@/lib/security'

describe('a phone number or a Telegram name', () => {
  for (const good of ['012 220 124', '012220124', '+855 12 220 124', '(023) 123-4567', '០១២ ២២០ ១២៤', '@sokha_dara', 'sokha_dara', 't.me/sokha_dara', 'https://t.me/sokha_dara', 'telegram.me/sokha']) {
    it(`accepts ${good}`, () => assert.equal(isReachable(good), true))
  }
  for (const bad of ['', '   ', '123', '1234567', '12345678901234567', '@abc', 'my phone', '1name_here', 'student@example.com', '@name with spaces']) {
    it(`refuses ${JSON.stringify(bad)}`, () => assert.equal(isReachable(bad), false))
  }

  it('turns Khmer digits into digits a phone can dial', () => {
    assert.equal(sanitizeReach('០១២ ៣៤៥ ៦៧៨'), '012 345 678')
  })

  it('drops line breaks, HTML brackets and anything too long', () => {
    assert.equal(sanitizeReach('012 345 678\r\nBcc: x'), '012 345 678 Bcc: x')
    assert.equal(sanitizeReach('<b>@sokha</b>'), 'b@sokha/b')
    assert.equal(sanitizeReach('1'.repeat(200)).length, MAX_REACH_LENGTH)
  })
})

describe('POST /api/contact', () => {
  const HOST = 'www.infinitytkd.asia'
  // Each call comes from its own address, so the rate limit does not get in the way.
  let visitor = 0
  const send = (body: Record<string, string>) =>
    POST(
      new NextRequest(`https://${HOST}/api/contact`, {
        method: 'POST',
        headers: { host: HOST, origin: `https://${HOST}`, 'content-type': 'application/json', 'x-forwarded-for': `203.0.113.${++visitor}` },
        body: JSON.stringify(body),
      })
    )
  const message = 'I would like to try a class.'

  for (const [what, body] of [
    ['no phone, Telegram or email', { name: 'Test', message }],
    ['a phone number that is too short', { name: 'Test', reach: '123', message }],
    ['a broken email next to a good phone number', { name: 'Test', reach: '012 345 678', email: 'not-an-email', message }],
    ['no name', { reach: '012 345 678', message }],
    ['no message', { name: 'Test', reach: '012 345 678' }],
  ] as [string, Record<string, string>][]) {
    it(`refuses ${what}`, async () => assert.equal((await send(body)).status, 400))
  }

  for (const [what, body] of [
    ['a phone number and no email', { name: 'Test', reach: '012 345 678', message }],
    ['a Telegram name', { name: 'Test', reach: '@sokha_dara', message }],
    ['only an email (a page opened before the form changed)', { name: 'Test', email: 'student@example.com', message }],
  ] as [string, Record<string, string>][]) {
    it(`takes ${what}`, async () => assert.notEqual((await send(body)).status, 400))
  }
})
