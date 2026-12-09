import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { faqItemsOf, plainText } from '@/lib/blogFaq'

describe('blog questions and answers as plain text', () => {
  it('keeps the words of links and drops the marks around them', () => {
    assert.equal(plainText('Read **the guide** and [book a trial](/contact) or *ask us*.'), 'Read the guide and book a trial or ask us.')
    assert.equal(plainText('- one\n- two\n\n1. three'), 'one two three')
  })

  it('reads every question block that has an answer', () => {
    const post = [
      'Intro.',
      '',
      '{% faq question="Is it safe?" %}',
      'Yes, with a [good coach](/about) and **supervision**.',
      '{% /faq %}',
      '',
      '{% faq question="Empty one" %}',
      '{% /faq %}',
      '',
      '{% faq question="How long?" %}',
      'A few weeks.',
      '{% /faq %}',
    ].join('\n')
    assert.deepEqual(faqItemsOf(post), [
      { question: 'Is it safe?', answer: 'Yes, with a good coach and supervision.' },
      { question: 'How long?', answer: 'A few weeks.' },
    ])
  })

  it('returns nothing for a post without question blocks', () => {
    assert.deepEqual(faqItemsOf('Just a paragraph.\n\n## And a heading'), [])
  })
})
