import { LegalLayout } from '@/components/LegalLayout'
import { JsonLd } from '@/components/seo/JsonLd'
import { pageTrail } from '@/lib/pageTrail'
import { pageMetadata } from '@/lib/seo'
import { ShieldCheck } from 'lucide-react'

/*
 * Every line here is a promise to parents, so write only what the dojang really does. An earlier version spoke of police
 * checks, security cameras and glass viewing galleries that nobody had confirmed. Add such a line when it is true.
 */

export const metadata = pageMetadata({
  title: 'Child Protection & Safe Sport Policy',
  description:
    'How Infinity Taekwondo keeps children and students safe at its Phnom Penh dojangs: rules for coaches, touch, photos and messages, and how to report a concern.',
  path: '/safeguarding',
  keywords: ['Taekwondo safeguarding', 'child protection in sport', 'safe sport policy'],
})

const SECTIONS = [
  ['promise', '1. Our promise'],
  ['coaches', '2. Rules for coaches'],
  ['touch', '3. Touch in class'],
  ['parents', '4. Parents can watch'],
  ['bullying', '5. No bullying'],
  ['photos-messages', '6. Photos and messages'],
  ['report', '7. If something is wrong'],
] as const

export default function SafeguardingPage() {
  return (
    <>
      <JsonLd data={[pageTrail('/safeguarding')]} />
      <LegalLayout
        title="Child Protection & Safe Sport"
        subtitle="How we keep students safe"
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
        policyType="safeguarding"
      >
        <div id="summary" className="mb-8 space-y-3 rounded-2xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-950">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-red">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" /> In short
          </div>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
            We do not accept abuse, bullying or harassment of any kind. Parents may watch any class. If you are worried about
            something, tell us straight away: call <a href="tel:012220124">012 220 124</a> or write to{' '}
            <a href="mailto:infinity.tkd.kh@gmail.com?subject=Safeguarding%20concern">infinity.tkd.kh@gmail.com</a>.
          </p>
        </div>

        <h2 id="promise">1. Our promise</h2>
        <p>
          The safety of our students comes before medals, belts and results. This is true for every student, and most of all for
          everyone under 18.
        </p>
        <p>Everyone who teaches or helps at Infinity Taekwondo has to follow the rules on this page.</p>

        <h2 id="coaches">2. Rules for coaches</h2>
        <ul>
          <li>Treat every student with respect, and praise effort as well as results.</li>
          <li>Never shout insults, humiliate a student or use pain as a punishment.</li>
          <li>Never be alone with a child behind a closed door.</li>
          <li>Stop an exercise when a student is hurt, afraid or asks to stop.</li>
        </ul>

        <h2 id="touch">3. Touch in class</h2>
        <p>
          Taekwondo is a physical sport, and a coach sometimes needs to move a foot, a knee or an arm into the right place. When
          that happens:
        </p>
        <ul>
          <li>The coach explains the correction and shows it first.</li>
          <li>The coach only touches what the technique needs, such as a foot, a shoulder or an elbow. Private parts of the body are never touched.</li>
          <li>Any student can say no and be corrected with words only.</li>
        </ul>

        <h2 id="parents">4. Parents can watch</h2>
        <p>Parents and guardians are welcome to watch any class at both branches. We do not hold closed classes for children.</p>

        <h2 id="bullying">5. No bullying</h2>
        <p>
          Bullying, mocking, hazing or hitting a partner too hard on purpose is not allowed. A student who does this will be
          stopped, and may be suspended or asked to leave.
        </p>

        <h2 id="photos-messages">6. Photos and messages</h2>
        <ul>
          <li>Coaches do not send private messages to students under 18. Messages about classes go to a parent or guardian.</li>
          <li>We publish a photo or video of a child only when a parent or guardian has agreed. You can change your mind at any time.</li>
        </ul>

        <h2 id="report">7. If something is wrong</h2>
        <p>
          Tell us about anything that worries you, even if you are not sure. You can speak to a coach you trust, or contact us
          directly. We take every report seriously, and we share your name only with the people who must know it. Nobody will be
          treated badly for speaking up.
        </p>
        <p>
          If a child is in danger now, call the police first. The national police number in Cambodia is <a href="tel:117">117</a>.
        </p>
        <div className="space-y-1 rounded-2xl border border-zinc-200 bg-zinc-50 p-5 text-sm dark:border-zinc-800 dark:bg-zinc-950">
          <p className="font-bold text-zinc-900 dark:text-white">Contact</p>
          <p>
            Phone: <a href="tel:012220124">012 220 124</a>
          </p>
          <p>
            Email: <a href="mailto:infinity.tkd.kh@gmail.com?subject=Safeguarding%20concern">infinity.tkd.kh@gmail.com</a>
          </p>
        </div>
      </LegalLayout>
    </>
  )
}
