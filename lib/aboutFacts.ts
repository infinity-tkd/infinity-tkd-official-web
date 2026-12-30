import type { AboutPageProps } from '@/components/about/AboutPage'
import { beltProgression } from '@/data/belts'
import { coachFaculty } from '@/data/coaches'
import { englishOnly } from '@/data/contentWords'

/** What the About page shows from the data files. The server picks it out, so the browser does not download whole lists for it. */
export const aboutFacts: AboutPageProps = {
  belts: beltProgression.map(({ id, name, shortName, koreanName, rankTitle, hex, borderHex, textColor, meaning, philosophy, timeline }) => ({
    id, name, shortName, koreanName, rankTitle, hex, borderHex, textColor, meaning, philosophy, timeline,
  })),
  team: englishOnly(coachFaculty),
}
