import type { Metadata, Viewport } from 'next'
import { Montserrat, Kantumruy_Pro } from 'next/font/google'
import { ThemeProvider } from '@/components/ThemeProvider'
import { ThemeColorSync } from '@/components/ThemeColorSync'
import { LanguageProvider } from '@/context/LanguageContext'
import { SITE_KM } from '@/data/khmer/site'
import { khmerText } from '@/lib/khmerText'
import { Navbar } from '@/components/Navbar'
import { MobileBottomNav } from '@/components/MobileBottomNav'
import { Footer } from '@/components/Footer'
import { SiteChrome } from '@/components/SiteChrome'
import { HtmlDocument } from '@/components/HtmlDocument'
import { ScrollNavProvider } from '@/context/ScrollNavContext'
import { AutoErrorHandler } from '@/components/AutoErrorHandler'
import { ServiceWorkerRegister } from '@/components/ServiceWorkerRegister'
import { VisitCounter } from '@/components/VisitCounter'
import type { LinkedPages } from '@/config/navigation'
import { ScrollProgressBar } from '@/components/ui/ScrollProgressBar'
import { BackToTop } from '@/components/ui/BackToTop'
import { coachFaculty } from '@/data/coaches'
import { athleteSpotlights } from '@/data/students'
import { newsItems } from '@/data/news'
import { isThinCommunity, isThinNews } from '@/lib/indexing'
import { THEME_COLOR } from '@/lib/themeColor'
import { buildSiteJsonLd, jsonLdString } from '@/lib/structuredData'
import { CORE_KEYWORDS, FACEBOOK_DOMAIN_VERIFICATION, GOOGLE_SITE_VERIFICATION, SHARE_DESCRIPTION, SHARE_IMAGE, SITE_NAME, SITE_URL } from '@/lib/seo'
import './globals.css'

// Self-hosted at build time by next/font: no render-blocking third-party CSS, no layout shift.
// Both are variable fonts, so a single file per script covers every weight.
const montserrat = Montserrat({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-montserrat',
})

const kantumruy = Kantumruy_Pro({
  subsets: ['khmer', 'latin'],
  display: 'swap',
  variable: '--font-kantumruy',
  preload: false, // only fetched when Khmer text is actually rendered
})

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: THEME_COLOR.light },
    { media: '(prefers-color-scheme: dark)', color: THEME_COLOR.dark },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
  // The browser paints its own parts (scroll bars, form fields, the moment before the page is there) in the visitor's mode.
  colorScheme: 'light dark',
}

const DEFAULT_TITLE = 'Infinity Taekwondo | Taekwondo Academy in Phnom Penh, Cambodia'
const DEFAULT_DESCRIPTION =
  'Infinity Taekwondo: Kukkiwon Taekwondo classes in Phnom Penh, Cambodia for kids, teens and adults. Poomsae, kicks, self-defence and black belt.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: '%s | Infinity Taekwondo',
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    ...CORE_KEYWORDS,
    'Taekwondo classes',
    'Taekwondo for kids',
    'Taekwondo black belt',
    'Kukkiwon black belt Cambodia',
    'Poomsae',
    'Taegeuk Poomsae',
    'Freestyle Poomsae',
    'Taekwondo kicks',
    'Hosinsul self-defence',
    'Martial arts Phnom Penh',
    'Kids martial arts Phnom Penh',
    'Olympic Stadium Taekwondo',
    'Sen Sok Taekwondo',
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: 'sports',
  // iPhones otherwise turn numbers that look like a phone number (a date, a price, a class time) into call links, inside
  // the page we sent. Our real phone numbers, email addresses and maps are proper links (tests/e2e/head-tags.spec.ts).
  formatDetection: { telephone: false, date: false, address: false, email: false },
  // Note: no site-wide canonical or language links, which every page would inherit. Each page sets its own canonical, and
  // a page with a Khmer address (lib/khmerAddress.ts) declares the pair itself: Chinese and Korean are only switched in
  // the browser, on the same address.
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  // Becomes <meta name="facebook-domain-verification" content="..."/> in the <head> of the static HTML (see lib/seo.ts).
  verification: {
    ...(GOOGLE_SITE_VERIFICATION ? { google: GOOGLE_SITE_VERIFICATION } : {}),
    other: { 'facebook-domain-verification': FACEBOOK_DOMAIN_VERIFICATION },
  },
  openGraph: {
    title: DEFAULT_TITLE,
    description: SHARE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: 'en_US',
    type: 'website',
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_TITLE,
    description: SHARE_DESCRIPTION,
    images: [SHARE_IMAGE],
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/icons/favicon-32.png', sizes: '32x32', type: 'image/png' },
    ],
    shortcut: '/favicon.svg',
    apple: [{ url: '/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  // iOS home-screen name and look (iOS 16.4+ also reads the manifest's display: standalone).
  appleWebApp: { capable: true, title: 'Infinity', statusBarStyle: 'default' },
  alternates: {
    types: { 'application/rss+xml': '/blog/feed.xml' },
  },
}

// The menu and footer link to Coaches & Students, and to News, only once the page has something to show: the same rule
// that lists a page in the sitemap and lets search engines index it (lib/indexing.ts). Each link appears by itself with
// the first profile or the first announcement.
const linked: LinkedPages = {
  community: !isThinCommunity(coachFaculty.length + athleteSpotlights.length),
  onlyCoaches: coachFaculty.length > 0 && athleteSpotlights.length === 0,
  news: !isThinNews(newsItems.length),
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The language provider is outside <html> so that the element's own `lang` can follow it (components/HtmlDocument.tsx).
    <LanguageProvider>
      <HtmlDocument className={`${montserrat.variable} ${kantumruy.variable}`}>
        <head>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: jsonLdString(buildSiteJsonLd()) }}
          />
        </head>
        <body className="min-h-screen flex flex-col font-sans selection:bg-brand-red selection:text-white">
          {/* Skip to Main Content Link (WCAG 2.4.1 Bypass Blocks). One layer above the header, which used to cover it. */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-[calc(1rem+env(safe-area-inset-top,0px))] focus:left-[calc(1rem+env(safe-area-inset-left,0px))] focus:z-[60] focus:px-4 focus:py-2.5 focus:bg-brand-red focus:text-white focus:font-bold focus:rounded-xl focus:shadow-xl focus:outline-none"
          >
            {khmerText(SITE_KM)('Skip to main content')}
          </a>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
            <ThemeColorSync />
            <ScrollNavProvider>
              <SiteChrome
                before={
                  <>
                    <AutoErrorHandler />
                    <ServiceWorkerRegister />
                    {/* Vercel's counter exists only on the live website, not on a preview or someone's computer. */}
                    <VisitCounter counting={process.env.VERCEL_ENV === 'production'} />
                    <ScrollProgressBar />
                    <Navbar linked={linked} />
                  </>
                }
                after={
                  <>
                    <Footer linked={linked} builtIn={new Date().getFullYear()} />
                    <MobileBottomNav />
                    <BackToTop />
                  </>
                }
              >
                {children}
              </SiteChrome>
            </ScrollNavProvider>
          </ThemeProvider>
        </body>
      </HtmlDocument>
    </LanguageProvider>
  )
}
