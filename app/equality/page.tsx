import { LegalLayout } from '@/components/LegalLayout'
import { JsonLd } from '@/components/seo/JsonLd'
import { pageTrail } from '@/lib/pageTrail'
import { pageMetadata } from '@/lib/seo'
import { Heart } from 'lucide-react'

/* Write only what the dojang really does. Scholarships or adaptive classes belong here once they exist. */

export const metadata = pageMetadata({
  title: 'Equality & Inclusion Policy',
  description:
    'Taekwondo is for everyone. How we treat students fairly, whatever their gender, nationality, religion, age, ability or income, and who to talk to.',
  path: '/equality',
  keywords: ['Taekwondo for everyone', 'inclusive martial arts', 'equality policy'],
})

const SECTIONS = [
  ['everyone', '1. Everyone is welcome'],
  ['girls-and-women', '2. Girls and women'],
  ['disability', '3. Students with a disability'],
  ['money', '4. If money is a problem'],
  ['respect', '5. Respect in the dojang'],
  ['report', '6. Tell us'],
] as const

export default function EqualityPage() {
  return (
    <>
      <JsonLd data={[pageTrail('/equality')]} />
      <LegalLayout
        title="Equality & Inclusion"
        subtitle="Taekwondo is for everyone"
        lastUpdated="December 2026"
        sidebar={
          <>
            <a href="#summary" className="sidebar-link">
              In short
            </a>
            {SECTIONS.map(([id, title]) => (
              <a key={id} href={`#${id}`} className="sidebar-link">
                {title}
              </a>
            ))}
          </>
        }
        policyType="equality"
      >
        <div id="summary" className="mb-8 space-y-3 rounded-2xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-950">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-red">
            <Heart className="h-4 w-4" aria-hidden="true" /> In short
          </div>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
            Courtesy (<span lang="ko">예의</span>) is the first of the five tenets we recite. It means the same respect for every
            person on the mat.
          </p>
        </div>

        <h2 id="everyone">1. Everyone is welcome</h2>
        <p>
          We treat students, parents, coaches and visitors fairly, whatever their gender, nationality, race, religion, age,
          disability or income. Belts and places in a competition are given for what a student can do, and for nothing else.
        </p>

        <h2 id="girls-and-women">2. Girls and women</h2>
        <p>Girls and women train in the same classes, take the same belt tests and have the same chance to compete.</p>

        <h2 id="disability">3. Students with a disability</h2>
        <p>
          Tell us what you or your child needs before the first class. We will talk about what we can adapt, and we will be honest
          when we cannot offer something safely.
        </p>

        <h2 id="money">4. If money is a problem</h2>
        <p>If the fee is hard for your family, please talk to us before you decide to stop. We would like to look for a way together.</p>

        <h2 id="respect">5. Respect in the dojang</h2>
        <p>
          Jokes, insults or bad treatment because of who someone is are not allowed. We will talk to the person first. If it
          happens again, or if it is serious, they may be suspended or asked to leave.
        </p>

        <h2 id="report">6. Tell us</h2>
        <p>
          If you were treated unfairly here, or saw it happen, call <a href="tel:012220124">012 220 124</a> or write to{' '}
          <a href="mailto:infinity.tkd.kh@gmail.com?subject=Equality%20and%20inclusion">infinity.tkd.kh@gmail.com</a>. For a worry
          about a child, see our <a href="/safeguarding">child protection page</a>.
        </p>
      </LegalLayout>
    </>
  )
}
