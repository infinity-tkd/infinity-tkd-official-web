import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { NAME_LIMIT, onlyKorean, toKorean } from '@/lib/koreanName'

/**
 * Common Cambodian names, as they are written in English letters, and the Korean the page gives for them.
 * NOT VERIFIED: no Korean speaker has read this list yet. When one has, put their spelling here, change
 * lib/koreanName.ts until the test passes again, and remove this note.
 */
const CAMBODIAN_NAMES: Record<string, string> = {
  Sokha: '소카',
  Dara: '다라',
  Sophea: '소피아',
  Bopha: '보파',
  Chanthy: '찬티',
  Vannak: '반낙',
  Sreymom: '스레이몸',
  Phirun: '피룬',
  Rithy: '리티',
  Kosal: '코살',
  Veasna: '비아스나',
  Samnang: '삼낭',
  Moni: '모니',
  Sovan: '소반',
  Danita: '다니타',
  Visal: '비살',
  Ratanak: '라타낙',
  Pisey: '피세이',
  Sopheak: '소피악',
  Makara: '마카라',
  Kunthea: '쿤티아',
  Thida: '티다',
  Rachana: '라차나',
  Vibol: '비볼',
  Borey: '보레이',
  Seyha: '세이하',
  Kimhong: '킴홍',
  Menghour: '멩후어',
  Sothea: '소티아',
  Davin: '다빈',
  Piseth: '피셋',
  Sambath: '삼밧',
  Theary: '티아리',
  Phalla: '팔라',
  Malis: '말리스',
  Chhaya: '차야',
  Reaksmey: '리악스메이',
  Oudom: '우돔',
  Sokheng: '속헹',
  Davy: '다비',
  Keo: '케오',
  Nuth: '눗',
}

describe('a name in Korean letters', () => {
  it('writes 40 common Cambodian names', () => {
    assert.ok(Object.keys(CAMBODIAN_NAMES).length >= 40)
    for (const [name, korean] of Object.entries(CAMBODIAN_NAMES)) assert.equal(toKorean(name), korean, name)
  })

  it('does not mind capitals, spaces around the name or a family name', () => {
    assert.equal(toKorean('  sOKHA '), '소카')
    assert.equal(toKorean('Keo Moni'), '케오 모니')
  })

  it('leaves nothing but whole Korean letters, whatever is typed', () => {
    for (const name of ['Bcdfg', 'Xzq', 'Aaaaaaa', "O'Neil", 'Jean-Luc', 'Zoë', 'Nguyễn', 'Smith123', 'a', 'ng', 'W', 'Schwarzenegger'])
      assert.match(toKorean(name), /^[\uac00-\ud7a3 ]+$/, name)
  })

  it('keeps Korean that was typed, and gives nothing for letters it cannot read', () => {
    assert.equal(toKorean('소카'), '소카')
    for (const name of ['', '   ', 'សុខា', '李', '123', '🙂']) assert.equal(toKorean(name), '', name)
  })

  it('lets only Korean letters into the spelling field, and only as many as fit on the belt', () => {
    assert.equal(onlyKorean('소ka카 1!'), '소카 ')
    assert.equal(onlyKorean('가'.repeat(99)).length, NAME_LIMIT)
  })
})
