import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { poomsaeItems } from '@/data/library/poomsae/poomsae'
import { labelled } from '@/lib/labelled'

describe('labelled', () => {
  it('cuts at the first colon only, so clock directions stay in the text', () => {
    assert.deepEqual(labelled('Eye Focus (시선): Turn to 9:00, then 3:00.'), { label: 'Eye Focus (시선)', text: 'Turn to 9:00, then 3:00.' })
    assert.deepEqual(labelled('视线：先看九点方向。'), { label: '视线', text: '先看九点方向。' })
    assert.deepEqual(labelled('A line without a label.'), { label: '', text: 'A line without a label.' })
  })

  it('loses no word of the eight principles of any Taegeuk form', () => {
    let seen = 0
    for (const { slug, taegeukPhilosophy } of poomsaeItems) {
      for (const line of taegeukPhilosophy?.executionPrinciples ?? []) {
        const { label, text } = labelled(line)
        assert.equal(`${label}${text}`.replace(/\s/g, ''), line.replace(/[:：]/, '').replace(/\s/g, ''), slug)
        assert.ok(label && text, slug)
        seen += 1
      }
    }
    assert.ok(seen > 0)
  })
})
