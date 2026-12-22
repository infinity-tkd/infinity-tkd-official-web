import type { Metadata } from 'next'
import { BeltJourneyPreview } from '@/components/home/BeltJourneyPreview'
import { ProgramPathfinder } from '@/components/ProgramPathfinder'
import { TestimonialsSection } from '@/components/TestimonialsSection'
import { HeroSection } from '@/components/home/HeroSection'
import { StatsBanner } from '@/components/home/StatsBanner'
import { DojangSection } from '@/components/home/DojangSection'
import { NewStudentOffer } from '@/components/home/NewStudentOffer'
import { PillarsSection } from '@/components/home/PillarsSection'
import { BranchesSection } from '@/components/home/BranchesSection'
import { RecordsSection } from '@/components/home/RecordsSection'
import { LatestJournal } from '@/components/home/LatestJournal'
import { LatestNews } from '@/components/home/LatestNews'
import { membership } from '@/data/pricing'
import { getAnswerEntry } from '@/lib/answers'
import { membershipPrices } from '@/lib/membership'
import { buildFaqJsonLd, jsonLdString } from '@/lib/structuredData'

// Server component: owns the homepage's own canonical URL and renders the blog teaser from
// Markdown at build time. Interactive sections below are client components.
export const metadata: Metadata = {
  // What people search for, then the brand. Link previews keep their own title (set in app/layout.tsx).
  title: { absolute: 'Taekwondo in Phnom Penh | Infinity Taekwondo' },
  alternates: { canonical: '/' },
}

export default function HomePage() {
  const prices = membershipPrices(membership)
  // The one place on the site that answers "Where can I learn Taekwondo in Phnom Penh?" (data/searchQuestions.ts).
  const learnAnswer = getAnswerEntry('learn-in-phnom-penh')
  const faqJsonLd = buildFaqJsonLd([{ question: learnAnswer.question.en, answer: learnAnswer.answer.en }], '/')

  return (
    <div className="overflow-x-hidden bg-white text-zinc-900 dark:bg-black dark:text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(faqJsonLd) }} />
      <HeroSection prices={prices} />

      {/* Where the arrow under the hero lands. It always exists, so the arrow still works while the stats strip below is empty. */}
      <div id="overview" className="scroll-mt-2" />
      <StatsBanner />

      {/* What it costs to start, from content/pricing.json; shows nothing while no offer is running. */}
      <NewStudentOffer prices={prices} />

      {/* Short announcements; shows nothing until the first one is added in the content editor. */}
      <LatestNews />

      <DojangSection />

      {/* All eight ranks at a glance; the full interactive guide lives at /belt-journey. */}
      <BeltJourneyPreview />

      <PillarsSection />
      <BranchesSection answer={learnAnswer} />

      <section className="border-t border-zinc-200 bg-white py-16 sm:py-20 lg:py-24 dark:border-zinc-900 dark:bg-black">
        <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <ProgramPathfinder />
        </div>
      </section>

      <RecordsSection />
      <LatestJournal />
      <TestimonialsSection />
    </div>
  )
}
