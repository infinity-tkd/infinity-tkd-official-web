import { ProgramPathfinder } from '@/components/ProgramPathfinder'
import { TestimonialsSection } from '@/components/TestimonialsSection'
import { HeroSection } from '@/components/home/HeroSection'
import { StatsBanner } from '@/components/home/StatsBanner'
import { DojangSection } from '@/components/home/DojangSection'
import { NewStudentOffer } from '@/components/home/NewStudentOffer'
import { BranchesSection } from '@/components/home/BranchesSection'
import { FirstStepSection } from '@/components/home/FirstStepSection'
import { ExploreSection } from '@/components/home/ExploreSection'
import { LatestNews } from '@/components/home/LatestNews'
import { tournamentAchievements } from '@/data/achievements'
import { beltProgression } from '@/data/belts'
import { membership } from '@/data/pricing'
import { getAnswerEntry } from '@/lib/answers'
import { membershipPrices } from '@/lib/membership'

/**
 * Everything on the home page, for its English address (app/page.tsx) and its Khmer one (app/km/page.tsx). A server
 * component; the interactive sections are client components.
 */
export function HomeContent() {
  const prices = membershipPrices(membership)

  return (
    <div className="overflow-x-hidden bg-white text-zinc-900 dark:bg-black dark:text-white">
      <HeroSection prices={prices} />

      {/* Where the arrow under the hero lands. It always exists, so the arrow still works while the stats strip below is empty. */}
      <div id="overview" className="scroll-mt-2" />
      <StatsBanner />

      {/* The order follows a visitor's questions: can I do this, what does it cost, where and when, which class.
          Who we are and what is taught come after that. */}
      <FirstStepSection />

      {/* What it costs to start, from content/pricing.json; shows nothing while no offer is running. */}
      <NewStudentOffer prices={prices} />

      {/* Short announcements; shows nothing until the first one is added in the content editor. */}
      <LatestNews />

      <BranchesSection answer={getAnswerEntry('learn-in-phnom-penh')} />

      <section className="border-t border-zinc-200 bg-white py-16 sm:py-20 lg:py-24 dark:border-zinc-900 dark:bg-black">
        <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <ProgramPathfinder />
        </div>
      </section>

      <DojangSection />

      <TestimonialsSection />

      {/* The belts, medals, library and articles: one card each, because each has a page of its own. */}
      <ExploreSection
        belts={beltProgression.map(({ id, hex, borderHex }) => ({ id, hex, borderHex }))}
        results={tournamentAchievements.slice(0, 2).map(({ id, tournament, year, medal, athleteOrTeam }) => ({ id, tournament, year, medal, athleteOrTeam }))}
      />
    </div>
  )
}
