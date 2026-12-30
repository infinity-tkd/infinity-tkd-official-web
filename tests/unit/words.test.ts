/**
 * The words that are fetched only for the people who read them (lib/words.ts).
 * Run with: npm run test:unit
 */
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { createElement, use } from 'react'
import { prerenderToNodeStream } from 'react-dom/static'
import { withWords } from '@/lib/i18n'
import { fetchWordsInUse, noteWordsInUse, wordPack, wordsAreHere, type Shown, type Words } from '@/lib/words'

const file = (text: string, ms = 0) => () => new Promise<{ default: { text: string } }>((resolve) => setTimeout(() => resolve({ default: { text } }), ms))

describe('a word pack', () => {
  it('has the English at once, and the rest after it is asked for', async () => {
    const pack = wordPack({ text: 'kick' }, { km: file('ទាត់') })
    assert.equal(pack.here('en')?.text, 'kick')
    assert.equal(pack.here('km'), undefined)
    assert.equal((await pack.fetch('km')).text, 'ទាត់')
    assert.equal(pack.here('km')?.text, 'ទាត់')
  })

  it('shows what the English holds in a language that has no file', async () => {
    const pack = wordPack({ text: 'kick' }, { km: file('ទាត់') })
    assert.equal(pack.here('zh')?.text, 'kick')
    assert.equal((await pack.orEnglish('zh')).text, 'kick')
  })

  it('can be read by React without waiting once it is here', async () => {
    const pack = wordPack({ text: 'kick' }, { ko: file('차기') })
    await pack.fetch('ko')
    const promise = pack.orEnglish('ko') as Shown<{ text: string }>
    assert.equal(promise.status, 'fulfilled')
    assert.equal(promise.value?.text, '차기')
    assert.equal(pack.orEnglish('ko'), promise, 'the same promise each time')
  })

  it('asks again after the network was away, and shows English until then', async () => {
    let online = false
    const pack = wordPack({ text: 'kick' }, { km: () => (online ? file('ទាត់')() : Promise.reject(new Error('offline'))) })
    assert.equal((await pack.orEnglish('km')).text, 'kick')
    await assert.rejects(pack.fetch('km'))
    online = true
    await pack.fetch('km')
    assert.equal((await pack.orEnglish('km')).text, 'ទាត់')
  })
})

describe('a part of a page with several packs', () => {
  it('gets the words of each one, in whatever order they arrive', async () => {
    for (const waits of [[0, 5, 10], [10, 5, 0], [5, 0, 5]]) {
      const packs = ['one', 'two', 'three'].map((text, i) => wordPack({ text: 'English' }, { km: file(text, waits[i]) }))
      const Part = () => createElement('p', null, packs.map((pack) => use(pack.orEnglish('km')).text).join(' '))
      const { prelude } = await prerenderToNodeStream(createElement(Part))
      let html = ''
      for await (const piece of prelude) html += piece
      assert.equal(html, '<p>one two three</p>')
    }
  })
})

describe('a change of language', () => {
  it('waits for everything on the page, also for a part that appears meanwhile', async () => {
    const late = wordPack({ text: 'late' }, { zh: file('晚', 5) })
    const first = wordPack({ text: 'first' }, { zh: () => (noteWordsInUse(late as Words<unknown>), file('先')()) })
    noteWordsInUse(first as Words<unknown>)
    assert.equal(wordsAreHere('zh'), false)
    await fetchWordsInUse('zh')
    assert.equal(first.here('zh')?.text, '先')
    assert.equal(late.here('zh')?.text, '晚')
  })
})

describe('a list with words laid over it', () => {
  it('keeps the English of an item or a field that has none', () => {
    const belts = [{ id: 'white', name: 'White', hex: '#fff' }, { id: 'yellow', name: 'Yellow', hex: '#ff0' }]
    assert.deepEqual(withWords(belts, { white: { name: 'ស' } }), [{ id: 'white', name: 'ស', hex: '#fff' }, belts[1]])
  })
})
