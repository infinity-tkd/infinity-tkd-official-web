/**
 * Writes a name in Korean letters (Hangul) from its spelling in English letters, as in a passport: "Sokha" becomes 소카.
 *
 * It is one possible spelling. The sounds are read the way Cambodian names are usually spelled in English letters ("ph" is a
 * hard p, "ea" is ee-a, a final r is silent), and a few well-known names that follow no rule are listed below. The visitor can
 * change the result. Everything happens in the visitor's browser: nothing here sends or stores a name.
 */

const FIRST = ['ㄱ', 'ㄲ', 'ㄴ', 'ㄷ', 'ㄸ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅃ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅉ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ']
const MIDDLE = ['ㅏ', 'ㅐ', 'ㅑ', 'ㅒ', 'ㅓ', 'ㅔ', 'ㅕ', 'ㅖ', 'ㅗ', 'ㅘ', 'ㅙ', 'ㅚ', 'ㅛ', 'ㅜ', 'ㅝ', 'ㅞ', 'ㅟ', 'ㅠ', 'ㅡ', 'ㅢ', 'ㅣ']
const LAST = ['', 'ㄱ', 'ㄲ', 'ㄳ', 'ㄴ', 'ㄵ', 'ㄶ', 'ㄷ', 'ㄹ', 'ㄺ', 'ㄻ', 'ㄼ', 'ㄽ', 'ㄾ', 'ㄿ', 'ㅀ', 'ㅁ', 'ㅂ', 'ㅄ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ']

/** One Korean syllable from its parts. */
const syllable = (first: string, middle: string, last = '') =>
  String.fromCharCode(0xac00 + (FIRST.indexOf(first) * 21 + MIDDLE.indexOf(middle)) * 28 + LAST.indexOf(last))

/** Consonants at the start of a syllable, longest spelling first. A "y" after the letter turns the vowel into ya, yo, yu. */
const STARTS: [spelling: string, letter: string, glide?: 'y' | 'w'][] = [
  ['chh', 'ㅊ'], ['ch', 'ㅊ'], ['sh', 'ㅅ', 'y'], ['kh', 'ㅋ'], ['gh', 'ㄱ'], ['ph', 'ㅍ'], ['bh', 'ㅂ'], ['th', 'ㅌ'], ['dh', 'ㄷ'],
  ['nh', 'ㄴ', 'y'], ['gn', 'ㄴ', 'y'], ['ny', 'ㄴ', 'y'], ['ng', 'ㅇ'], ['qu', 'ㅋ', 'w'], ['ck', 'ㅋ'],
  ['b', 'ㅂ'], ['c', 'ㅋ'], ['d', 'ㄷ'], ['f', 'ㅍ'], ['g', 'ㄱ'], ['h', 'ㅎ'], ['j', 'ㅈ'], ['k', 'ㅋ'], ['l', 'ㄹ'], ['m', 'ㅁ'],
  ['n', 'ㄴ'], ['p', 'ㅍ'], ['q', 'ㅋ'], ['r', 'ㄹ'], ['s', 'ㅅ'], ['t', 'ㅌ'], ['v', 'ㅂ'], ['w', 'ㅇ', 'w'], ['x', 'ㅅ'],
  ['y', 'ㅇ', 'y'], ['z', 'ㅈ'],
]

/** Vowels, longest spelling first, as one or two Korean vowels: "ea" is heard as ee-a. */
const VOWELS: [spelling: string, sounds: string[]][] = [
  ['oeur', ['ㅓ']], ['oeu', ['ㅓ']], ['eou', ['ㅓ', 'ㅜ']], ['eav', ['ㅣ', 'ㅏ', 'ㅜ']], ['our', ['ㅜ', 'ㅓ']], ['iev', ['ㅣ', 'ㅔ', 'ㅜ']],
  ['aa', ['ㅏ']], ['ai', ['ㅏ', 'ㅣ']], ['ay', ['ㅏ', 'ㅣ']], ['ao', ['ㅏ', 'ㅗ']], ['au', ['ㅏ', 'ㅜ']], ['av', ['ㅏ', 'ㅜ']], ['aw', ['ㅏ', 'ㅜ']],
  ['ea', ['ㅣ', 'ㅏ']], ['ee', ['ㅣ']], ['ei', ['ㅔ', 'ㅣ']], ['eo', ['ㅔ', 'ㅗ']], ['er', ['ㅓ']], ['eu', ['ㅡ']], ['ey', ['ㅔ', 'ㅣ']],
  ['ia', ['ㅣ', 'ㅏ']], ['ie', ['ㅣ', 'ㅔ']], ['iv', ['ㅣ', 'ㅜ']], ['iu', ['ㅣ', 'ㅜ']], ['oa', ['ㅗ', 'ㅏ']], ['oe', ['ㅓ']], ['oi', ['ㅗ', 'ㅣ']],
  ['oo', ['ㅜ']], ['ou', ['ㅜ']], ['ov', ['ㅗ', 'ㅜ']], ['ow', ['ㅗ', 'ㅜ']], ['oy', ['ㅗ', 'ㅣ']], ['ua', ['ㅜ', 'ㅏ']], ['ue', ['ㅜ', 'ㅔ']], ['ui', ['ㅜ', 'ㅣ']], ['uo', ['ㅜ', 'ㅗ']], ['uy', ['ㅜ', 'ㅣ']],
  ['a', ['ㅏ']], ['e', ['ㅔ']], ['i', ['ㅣ']], ['o', ['ㅗ']], ['u', ['ㅜ']], ['y', ['ㅣ']],
]

/** Consonants that can close a syllable, longest spelling first. An empty letter is not heard. */
const ENDS: [spelling: string, letter: string][] = [
  ['ngk', 'ㅇ'], ['ng', 'ㅇ'], ['nh', 'ㄴ'], ['nn', 'ㄴ'], ['mm', 'ㅁ'], ['ll', 'ㄹ'], ['kh', 'ㄱ'], ['ck', 'ㄱ'], ['ch', 'ㅅ'], ['th', 'ㅅ'], ['tt', 'ㅅ'], ['ph', 'ㅂ'], ['pp', 'ㅂ'],
  ['b', 'ㅂ'], ['c', 'ㄱ'], ['d', 'ㅅ'], ['g', 'ㄱ'], ['h', ''], ['k', 'ㄱ'], ['l', 'ㄹ'], ['m', 'ㅁ'], ['n', 'ㄴ'], ['p', 'ㅂ'], ['q', 'ㄱ'], ['r', ''], ['t', 'ㅅ'], ['w', ''],
]

const WITH_Y: Record<string, string> = { ㅏ: 'ㅑ', ㅓ: 'ㅕ', ㅔ: 'ㅖ', ㅗ: 'ㅛ', ㅜ: 'ㅠ' }
const WITH_W: Record<string, string> = { ㅏ: 'ㅘ', ㅓ: 'ㅝ', ㅔ: 'ㅞ', ㅣ: 'ㅟ', ㅗ: 'ㅝ' }

/** Names whose usual Korean spelling follows the ear, not the letters. */
const KNOWN: Record<string, string> = {
  alex: '알렉스', alice: '앨리스', andrew: '앤드루', anna: '안나', chris: '크리스', daniel: '다니엘', david: '데이비드', emma: '에마', grace: '그레이스',
  jack: '잭', james: '제임스', jane: '제인', john: '존', julie: '줄리', kate: '케이트', lucas: '루카스', lucy: '루시', maria: '마리아', mary: '메리',
  michael: '마이클', mike: '마이크', nguyen: '응우옌', paul: '폴', peter: '피터', rose: '로즈', sam: '샘', sarah: '세라', sophia: '소피아', thomas: '토머스', tom: '톰',
  // Two words written as one: Sok-Heng, not So-kheng.
  sokheng: '속헹', sokhim: '속힘', sokhom: '속홈', sokhour: '속후어', sokhuy: '속후이',
}

const isVowel = (text: string, at: number) => VOWELS.some(([spelling]) => text.startsWith(spelling, at)) && !startsWithGlide(text, at)
/** "y" and "w" before a vowel open a syllable (Cha-ya); elsewhere "y" is the vowel ee (Ri-thy). */
const startsWithGlide = (text: string, at: number) => /^[yw][aeiou]/.test(text.slice(at))

function vowelAt(text: string, at: number): [string, string[]] | undefined {
  return VOWELS.find(([spelling]) => {
    if (!text.startsWith(spelling, at)) return false
    const last = spelling.at(-1) ?? ''
    const next = text[at + spelling.length] ?? ''
    // In "Chhaya", "Davin" and "Davy" the letter belongs to the next syllable.
    if (spelling.length > 1 && 'yvwr'.includes(last) && /[aeiou]/.test(next)) return false
    return !(spelling.length > 1 && 'vwr'.includes(last) && next === 'y')
  })
}

/** One word in English letters, in Korean syllables. */
function word(name: string): string {
  if (KNOWN[name]) return KNOWN[name]
  let out = ''
  let at = 0
  // The final silent e of "Hope" and "Sophie"; Cambodian names that end in a spoken e are written "ey" or "eh".
  const text = /([aeiou][^aeiouy]+|i)e$/.test(name) && name.length > 3 ? name.slice(0, -1) : name
  while (at < text.length) {
    let first = 'ㅇ'
    let glide: 'y' | 'w' | undefined
    if (!isVowel(text, at)) {
      const start = STARTS.find(([spelling]) => text.startsWith(spelling, at))
      if (!start) { at++; continue }
      ;[, first, glide] = start
      at += start[0].length
      if (start[0] === 'ng' && isVowel(text, at)) out += '응' // Ngoun is written 응운.
      if (at >= text.length || !isVowel(text, at)) {
        // A consonant without a vowel of its own gets the short eu: S-rey is 스레이.
        const doubled = text[at] === text[at - 1]
        if (!doubled) out += syllable(first === 'ㅇ' ? 'ㅇ' : first, 'ㅡ', first === 'ㅇ' ? 'ㅇ' : '')
        continue
      }
    }
    const vowel = vowelAt(text, at)
    if (!vowel) { at++; continue }
    at += vowel[0].length
    const sounds = [...vowel[1]]
    if (glide === 'y') sounds[0] = WITH_Y[sounds[0]] ?? sounds[0]
    if (glide === 'w') sounds[0] = WITH_W[sounds[0]] ?? sounds[0]

    // Consonants up to the next vowel: the last one opens the next syllable, one before it may close this one.
    let last = ''
    const end = ENDS.find(([spelling]) => text.startsWith(spelling, at) && !isVowel(text, at))
    if (end) {
      const after = at + end[0].length
      const doubled = end[0].length === 2 && end[0][0] === end[0][1]
      const opensNext = after < text.length && isVowel(text, after)
      if (!opensNext) { last = end[1]; at = after }
      else if (doubled) { last = end[1]; at += 1 }
      else if (end[0] === 'l') last = 'ㄹ' // Malis is written 말리스: an l between vowels is heard in both syllables.
      else if (end[0] === 'ng') { last = 'ㅇ'; at = after }
    }
    sounds.forEach((sound, index) => {
      out += syllable(index === 0 ? first : 'ㅇ', sound, index === sounds.length - 1 ? last : '')
    })
  }
  return out
}

/** The longest name the belt has room for. */
export const NAME_LIMIT = 28

/** Only Korean syllables, separate Korean letters while someone is typing, and single spaces. */
export const onlyKorean = (text: string) => text.replace(/[^\uac00-\ud7a3\u3131-\u318e ]/g, '').replace(/ {2,}/g, ' ').trimStart().slice(0, NAME_LIMIT)

/** A name in Korean letters. Korean letters stay as they are; anything else that is no letter is left out. */
export function toKorean(name: string): string {
  return name
    .replace(/[éè]/gi, 'eh') // A spoken e, as in José.
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .normalize('NFC')
    .toLowerCase()
    .split(/[^a-z\uac00-\ud7a3]+/)
    .filter(Boolean)
    .map((part) => (/[\uac00-\ud7a3]/.test(part) ? onlyKorean(part) : word(part)))
    .filter(Boolean)
    .join(' ')
}
