import drawn from './chartFiles.json' with { type: 'json' }

/**
 * The files of the page /charts, drawn by `npm run charts` (scripts/generate-charts.ts), which also writes chartFiles.json.
 * After changing belts, forms, addresses or the phone number, run it again: tests/unit/charts.test.ts says when.
 */

/**
 * The Khmer charts are offered only after somebody who reads Khmer has approved them. Then run `npm run charts -- km` and
 * set this to true.
 */
export const KHMER_CHARTS_READY: boolean = false

export interface ChartFile {
  id: 'belts' | 'taegeuk'
  language: 'en' | 'km'
  pdf: string
  picture: string
  /** In bytes, for the buttons. */
  pdfSize: number
  pictureSize: number
}

/** The picture is an A4 page at 192 dots per inch. */
export const CHART_WIDTH = 1588
export const CHART_HEIGHT = 2246

const NAMES = { belts: 'taekwondo-belt-order', taegeuk: 'taegeuk-1-to-8' } as const
type Sizes = Record<ChartFile['id'], { fingerprint: string; pdf: number; picture: number }>
const sizes = drawn as { en: Sizes; km?: Sizes }

const filesOf = (language: 'en' | 'km'): ChartFile[] => {
  const drawnSizes = sizes[language]
  if (!drawnSizes) return []
  return (['belts', 'taegeuk'] as const).map((id) => ({
    id,
    language,
    pdf: `/charts/${NAMES[id]}-${language}.pdf`,
    picture: `/charts/${NAMES[id]}-${language}.jpg`,
    pdfSize: drawnSizes[id].pdf,
    pictureSize: drawnSizes[id].picture,
  }))
}

export const chartFiles: ChartFile[] = [...filesOf('en'), ...(KHMER_CHARTS_READY ? filesOf('km') : [])]