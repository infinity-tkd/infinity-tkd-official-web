import { wordPack } from '@/lib/words'

/** The words of the page "Your name in Korean on a black belt" (components/korean-name/KoreanNamePage.tsx). */
export interface KoreanNameCopy {
  eyebrow: string
  title: string
  accent: string
  intro: string
  nameLabel: string
  nameHint: string
  /** Shown when nothing in the field can be read as English or Korean letters. */
  onlyLatin: string
  koreanLabel: string
  koreanHint: string
  size: string
  post: string
  story: string
  share: string
  save: string
  saved: string
  failed: string
  /** The small line inside the picture. */
  pictureNote: string
  /** Read aloud for the picture; {name} and {korean} are filled in. */
  pictureAlt: string
  private: string
  notRank: string
  wordsLink: string
  noScript: string
  ctaTitle: string
  ctaText: string
  ctaLabel: string
}

export const KOREAN_NAME_COPY = wordPack<KoreanNameCopy>(
  {
    eyebrow: 'Just for fun',
    title: 'Your name in Korean',
    accent: 'on a black belt',
    intro: 'Type your name, see it in Korean letters, and share the picture with your friends.',
    nameLabel: 'Your name',
    nameHint: 'Use English letters, as in a passport.',
    onlyLatin: 'Please type your name in English letters.',
    koreanLabel: 'In Korean letters',
    koreanHint: 'This is one possible spelling. If you know a better one, change it here.',
    size: 'Picture size',
    post: 'Post',
    story: 'Story',
    share: 'Share',
    save: 'Save picture',
    saved: 'The picture is in your downloads.',
    failed: 'That did not work here. Press and hold the picture to save it.',
    pictureNote: 'My name in Korean, just for fun',
    pictureAlt: 'A black belt with the name {name} on it in Korean letters: {korean}',
    private: 'Your name stays on this device. We do not send it, save it or count it.',
    notRank: 'This is not a rank or a certificate.',
    wordsLink: 'Korean words you will hear in class',
    noScript: 'This page needs JavaScript, and it is switched off in your browser.',
    ctaTitle: 'Everyone starts with a white belt',
    ctaText: 'Come and try a class at Infinity Taekwondo in Phnom Penh. The first one is free.',
    ctaLabel: 'Book a free class',
  },
  {
    km: () => import('@/data/words/koreanName.km'),
    zh: () => import('@/data/words/koreanName.zh'),
    ko: () => import('@/data/words/koreanName.ko'),
  }
)
