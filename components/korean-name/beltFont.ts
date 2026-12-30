import { Nanum_Myeongjo } from 'next/font/google'

/**
 * The letters stitched on the belt. The page fetches this file only after it is on the screen, so no other page (and not
 * even the first view of this one) waits for a Korean font.
 */
export const beltFont = Nanum_Myeongjo({ weight: '800', preload: false, display: 'swap' })
