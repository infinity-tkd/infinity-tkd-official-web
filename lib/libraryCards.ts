import type { LibraryItem } from '@/data/library/types'

/**
 * Reduces a full curriculum record (steps, terminology, drills, 4-language translations...)
 * to the few fields a link card needs.
 *
 * Server components that hand lists of items to client components must use this for any
 * list that is only rendered as cards: props are serialised into the page HTML, so passing
 * full records for every sibling technique inflated each technique page to ~325 KB.
 */
export function toLibraryCardStub(item: LibraryItem): LibraryItem {
  const translations = item.translations
    ? (Object.fromEntries(
        Object.entries(item.translations).map(([lang, t]) => [
          lang,
          { name: t?.name, koreanName: t?.koreanName, summary: t?.summary },
        ])
      ) as LibraryItem['translations'])
    : undefined

  return {
    id: item.id,
    slug: item.slug,
    name: item.name,
    koreanName: item.koreanName,
    romanized: item.romanized,
    category: item.category,
    difficulty: item.difficulty,
    beltLevel: item.beltLevel,
    badgeColor: item.badgeColor,
    summary: item.summary,
    image: item.image,
    plate: item.plate,
    steps: [],
    keyDetails: [],
    commonMistakes: [],
    ...(translations ? { translations } : {}),
  }
}

/**
 * What the Library front page needs of a lesson: its card, what the search looks through (keyDetails), and the first lines
 * of its dialog. The rest of the lesson (steps, drills, terms) is fetched when a card is opened.
 */
export function toLibraryHubCard(item: LibraryItem): LibraryItem {
  const stub = toLibraryCardStub(item)
  const translations = item.translations
    ? (Object.fromEntries(
        Object.entries(item.translations).map(([lang, t]) => [
          lang,
          { name: t?.name, koreanName: t?.koreanName, summary: t?.summary, keyDetails: t?.keyDetails },
        ])
      ) as LibraryItem['translations'])
    : undefined

  return {
    ...stub,
    keyDetails: item.keyDetails,
    meaning: item.meaning,
    totalMovements: item.totalMovements,
    diagramSymbol: item.diagramSymbol,
    weightDistribution: item.weightDistribution,
    strikingSurface: item.strikingSurface,
    targetArea: item.targetArea,
    author: item.author,
    publishDate: item.publishDate,
    readTime: item.readTime,
    pdfUrl: item.pdfUrl,
    sourceUrl: item.sourceUrl,
    sourceName: item.sourceName,
    ...(translations ? { translations } : {}),
  }
}
