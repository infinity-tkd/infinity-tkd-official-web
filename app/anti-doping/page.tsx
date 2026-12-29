import { LegalLayout } from '@/components/LegalLayout'
import { JsonLd } from '@/components/seo/JsonLd'
import { pageTrail } from '@/lib/pageTrail'
import { pageMetadata } from '@/lib/seo'
import { ShieldCheck } from 'lucide-react'

export const metadata = pageMetadata({
  title: 'Anti-Doping & Clean Sport Policy',
  description:
    'Infinity Taekwondo athletes compete clean. The anti-doping rules of WADA and World Taekwondo in plain words: medicine, supplements, testing and sanctions.',
  path: '/anti-doping',
  keywords: ['Taekwondo anti-doping', 'clean sport', 'WADA prohibited list'],
})

const SECTIONS = [
  ['rules', '1. The rules we follow'],
  ['responsibility', '2. You are responsible'],
  ['medicine', '3. If you take medicine'],
  ['supplements', '4. Supplements'],
  ['testing', '5. Testing and sanctions'],
  ['questions', '6. Questions'],
] as const

export default function AntiDopingPage() {
  return (
    <>
      <JsonLd data={[pageTrail('/anti-doping')]} />
      <LegalLayout
        title="Anti-Doping & Clean Sport"
        subtitle="Fair competition and your health"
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
        policyType="anti-doping"
      >
        <div id="summary" className="mb-8 space-y-3 rounded-2xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-950">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-red">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" /> In short
          </div>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
            Our athletes compete clean. If you compete for Infinity Taekwondo, check every medicine and supplement before you take
            it, and ask your coach when you are not sure.
          </p>
        </div>

        <h2 id="rules">1. The rules we follow</h2>
        <p>
          We follow the World Anti-Doping Code of the World Anti-Doping Agency (WADA) and the anti-doping rules of World
          Taekwondo. They apply to every athlete who competes for us, at any age.
        </p>
        <p>
          WADA publishes a list of banned substances and methods and updates it every year. Some are banned all the time, such as
          anabolic steroids, growth hormone and EPO. Others are banned during a competition, such as many stimulants and
          narcotics. The current list is on{' '}
          <a href="https://www.wada-ama.org/en/prohibited-list" target="_blank" rel="noopener noreferrer">
            the WADA website
          </a>
          .
        </p>

        <h2 id="responsibility">2. You are responsible</h2>
        <p>
          An athlete is responsible for whatever is found in their body, even when it got there by accident. This rule is called
          strict liability. &ldquo;I did not know&rdquo; is not enough to avoid a sanction.
        </p>

        <h2 id="medicine">3. If you take medicine</h2>
        <p>
          Some normal medicines contain banned substances. If you need one for your health, you can apply for a Therapeutic Use
          Exemption (TUE) with a letter from your doctor. Never stop a medicine you need without asking your doctor. Tell your
          coach early, because a TUE has to be approved before the competition.
        </p>

        <h2 id="supplements">4. Supplements</h2>
        <p>
          Protein powders, pre-workout drinks and fat burners can contain banned substances that are not on the label. We advise
          our athletes to eat well first. If you do use a supplement, choose one tested by an independent programme such as
          Informed Sport or NSF Certified for Sport.
        </p>

        <h2 id="testing">5. Testing and sanctions</h2>
        <p>
          Athletes can be tested at a competition and also outside one. Refusing a test, or trying to change a sample, breaks the
          rules just like a positive test. An athlete who breaks them can lose their results and be banned from the sport for
          years, and can no longer compete for us.
        </p>
        <p>
          WADA offers free online lessons about clean sport on{' '}
          <a href="https://adel.wada-ama.org" target="_blank" rel="noopener noreferrer">
            its ADEL website
          </a>
          . We recommend them to every athlete who competes.
        </p>

        <h2 id="questions">6. Questions</h2>
        <p>
          Ask your coach, call <a href="tel:012220124">012 220 124</a>, or write to{' '}
          <a href="mailto:infinity.tkd.kh@gmail.com?subject=Anti-doping%20question">infinity.tkd.kh@gmail.com</a>.
        </p>
      </LegalLayout>
    </>
  )
}
