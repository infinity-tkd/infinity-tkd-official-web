/**
 * The letters shown in place of a photo. Run with: npm run test:unit
 */
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { initialsOf } from '@/lib/initials'

describe('initialsOf', () => {
  it('takes the first letter of the first and the last word', () => {
    assert.equal(initialsOf('Keo Moni'), 'KM')
    assert.equal(initialsOf('chon sovan'), 'CS')
    assert.equal(initialsOf('Mary Ann Lee'), 'ML')
  })

  it('gives one letter for one word', () => {
    assert.equal(initialsOf('Sophea'), 'S')
  })

  it('reads initials written with dots or dashes', () => {
    assert.equal(initialsOf('Borey K.'), 'BK')
    assert.equal(initialsOf('S.K.'), 'SK')
    assert.equal(initialsOf('Mary-Ann'), 'MA')
  })

  it('gives nothing for an empty name', () => {
    assert.equal(initialsOf(''), '')
    assert.equal(initialsOf('   '), '')
    assert.equal(initialsOf('. -'), '')
  })

  it('keeps a whole character of Khmer, Chinese and Korean names', () => {
    for (const name of ['សុខា', '李小龙', '김민수']) {
      const letters = initialsOf(name)
      assert.ok(letters.length > 0, name)
      assert.ok(name.startsWith(Array.from(letters)[0]), `${name} -> ${letters}`)
    }
  })
})
