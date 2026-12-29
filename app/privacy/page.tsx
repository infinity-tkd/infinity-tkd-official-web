import { LegalLayout } from '@/components/LegalLayout'
import { JsonLd } from '@/components/seo/JsonLd'
import { pageTrail } from '@/lib/pageTrail'
import { pageMetadata } from '@/lib/seo'
import { Shield } from 'lucide-react'

export const metadata = pageMetadata({
  title: 'Privacy Policy',
  description:
    'Infinity Taekwondo privacy policy: how we handle student records, emergency medical details, Kukkiwon Dan registration and photo consent at our dojangs.',
  path: '/privacy',
  keywords: ['Infinity Taekwondo privacy policy', 'student data protection'],
})

export default function PrivacyPage() {
  const sidebar = (
    <>
      <a href="#summary" className="sidebar-link">
        In short
      </a>
      <a href="#information" className="sidebar-link">
        1. What we keep
      </a>
      <a href="#usage" className="sidebar-link">
        2. What we use it for
      </a>
      <a href="#kukkiwon" className="sidebar-link">
        3. Kukkiwon tests
      </a>
      <a href="#medical" className="sidebar-link">
        4. In an emergency
      </a>
      <a href="#media-rights" className="sidebar-link">
        5. Photos and videos
      </a>
      <a href="#sharing" className="sidebar-link">
        6. Who else sees it
      </a>
      <a href="#security" className="sidebar-link">
        7. How we protect it
      </a>
      <a href="#rights" className="sidebar-link">
        8. What you can ask for
      </a>
      <a href="#contact" className="sidebar-link">
        9. Contact us
      </a>
    </>
  )

  return (
    <>
      <JsonLd data={[pageTrail('/privacy')]} />
      <LegalLayout
        title="Privacy Policy"
        subtitle="What we keep about you, and why"
        lastUpdated="December 2026"
        sidebar={sidebar}
        policyType="privacy"
      >
        {/* Executive Summary Callout Grid */}
        <div id="summary" className="p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 mb-8 space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-red">
            <Shield className="w-4 h-4" /> In short
          </div>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 font-light leading-relaxed">
            At <strong>Infinity Taekwondo</strong> (태권도 INFINITY) we protect the personal information of our students and their
            families. We do not sell or rent it. This page explains what we keep, why, and what you can ask for.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="p-3.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs">
              <span className="font-bold text-zinc-900 dark:text-white block mb-0.5">
                We never sell data
              </span>
              <span className="text-zinc-500">Nobody can buy or rent the details of our students or parents.</span>
            </div>

            <div className="p-3.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs">
              <span className="font-bold text-zinc-900 dark:text-white block mb-0.5">
                Medical details stay private
              </span>
              <span className="text-zinc-500">Only the coaches who teach the student see allergies and injuries.</span>
            </div>

            <div className="p-3.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs">
              <span className="font-bold text-zinc-900 dark:text-white block mb-0.5">
                Kukkiwon Poom and Dan tests
              </span>
              <span className="text-zinc-500">For a black belt test, your details are sent to Kukkiwon in Seoul, South Korea.</span>
            </div>

            <div className="p-3.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs">
              <span className="font-bold text-zinc-900 dark:text-white block mb-0.5">
                Photos and videos
              </span>
              <span className="text-zinc-500">We publish a photo of a child only when a parent has said yes.</span>
            </div>
          </div>
        </div>

        <p>
          This page is about our students, their parents and everyone who visits this website or one of our two dojangs in
          Phnom Penh (Kouk Khleang and Olympic).
        </p>

        <h2 id="information">1. What we keep</h2>
        <ul>
          <li>
            <strong>Student and parent details:</strong> name, date of birth, gender, address, phone numbers and who to call in
            an emergency.
          </li>
          <li>
            <strong>Health information you tell us:</strong> for example allergies, asthma, heart problems or old injuries, so
            that we can train safely.
          </li>
          <li>
            <strong>Training:</strong> attendance, belt tests and competition results.
          </li>
          <li>
            <strong>Payments:</strong> what was paid, when, and for which membership.
          </li>
          <li>
            <strong>Messages:</strong> what you write in a form on this website. It is sent to our
            team's private group on Telegram and used to answer you.
          </li>
        </ul>
        <p>
          This website has no advertising and no tracking cookies. It remembers your language and the light or dark setting,
          on your own device.
        </p>
        <p>
          We count visits with Vercel Web Analytics. It tells us which page was opened, which website the visitor came from,
          the country and city, and the kind of phone or computer. It uses no cookies and does not tell us who you are. When
          you send us a message or book a free class with a form on this website, we also see which website or advertisement brought you here, for example
          Facebook.
        </p>

        <h2 id="usage">2. What we use it for</h2>
        <ul>
          <li>To teach safely: a coach needs to know about an injury before you jump or break a board.</li>
          <li>To follow your progress and know when you are ready for a belt test.</li>
          <li>To enter you in a competition when you ask us to.</li>
          <li>To tell you about classes, belt tests, changes in the timetable and your membership.</li>
        </ul>

        <h2 id="kukkiwon">3. Kukkiwon tests</h2>
        <p>
          For a Poom or Dan (black belt) test we send your name, date of birth, nationality, test result and, when it is asked
          for, your passport or ID number to <strong>Kukkiwon</strong> in Seoul, South Korea. Kukkiwon keeps them in its own
          records, so that your rank can be checked later.
        </p>

        <h2 id="medical">4. In an emergency</h2>
        <p>
          If someone is hurt or ill in class, we call for medical help and we call the emergency contact. We tell the medical
          staff what they need to know, such as an allergy.
        </p>

        <h2 id="media-rights">5. Photos and videos</h2>
        <p>We sometimes take photos and videos in class, at belt tests and at competitions.</p>
        <ul>
          <li>
            We publish a photo or video of a student under 18 only when a parent has said yes. Adults decide for themselves.
          </li>
          <li>
            You can change your mind at any time. Tell a coach or write to us, and we take the photo off our website and our
            social media pages.
          </li>
        </ul>

        <h2 id="sharing">6. Who else sees it</h2>
        <p>We do not sell, rent or swap your details. We share only what is needed, with:</p>
        <ul>
          <li>
            <strong>Taekwondo organisations:</strong> Kukkiwon for black belt tests, and the organiser of a competition you
            enter.
          </li>
          <li>
            <strong>The companies that run our website and student app:</strong> they store the information for us.
          </li>
          <li>
            <strong>The authorities:</strong> when the law of Cambodia requires it.
          </li>
        </ul>

        <h2 id="security">7. How we protect it</h2>
        <ul>
          <li>Our website and student app use a secure connection (https).</li>
          <li>Only the coaches and staff who need your details can see them.</li>
          <li>We keep student records while you train with us and for 5 years after that, so we can confirm your belts.</li>
        </ul>

        <h2 id="rights">8. What you can ask for</h2>
        <p>You, or a parent for a child, can ask us to:</p>
        <ul>
          <li>show you what we keep about you;</li>
          <li>correct something that is wrong;</li>
          <li>give you a copy of your training and belt history;</li>
          <li>delete what we no longer need after you leave. We cannot delete what Kukkiwon keeps.</li>
        </ul>

        <h2 id="contact">9. Contact us</h2>
        <p>Questions about your details? Ask at either dojang, or write or call:</p>
        <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-xs space-y-2">
          <p className="font-bold text-zinc-900 dark:text-white">Infinity Taekwondo</p>
          <p className="text-zinc-500">Kouk Khleang Branch (HQ) &bull; Kouk Khleang, Sen Sok, Phnom Penh</p>
          <p className="text-zinc-500">Olympic Branch &bull; National Olympic Stadium Complex, Charles de Gaulle Blvd, Phnom Penh</p>
          <p className="text-zinc-500">Email: <a href="mailto:infinity.tkd.kh@gmail.com" className="text-brand-red hover:underline font-bold">infinity.tkd.kh@gmail.com</a></p>
          <p className="text-zinc-500">Phone: <a href="tel:012220124">012 220 124</a> (during class hours)</p>
        </div>
      </LegalLayout>
    </>
  )
}
