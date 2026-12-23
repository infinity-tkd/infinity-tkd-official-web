/**
 * ==============================================================================
 * INFINITY TAEKWONDO - SITE SETTINGS
 * ==============================================================================
 * Brand identity, SEO defaults, contact details, social channels and HTTP security
 * configuration. Everything here is consumed by the app:
 *
 *   brand, seo, contact, socials  -> metadata, JSON-LD, footer, forms
 *   security                      -> proxy.ts (headers, CSP, request filtering) and lib/security.ts
 *
 * Related configuration lives next to the code that uses it:
 *   config/navigation.ts   Header menus, mobile drawer and footer links
 *   data/*.ts              Page content (courses, pricing, locations, coaches...)
 *   data/translations/     UI strings (en, km, zh, ko)
 *   tailwind.config.ts and app/globals.css   Design tokens (colors, radii, fonts, motion)
 * ==============================================================================
 */

export interface SiteSettings {
  /** Brand Identity & Global Metadata */
  brand: {
    name: string
    koreanName: string
    khmerName: string
    chineseName: string
    tagline: string
    slogan: string
    foundedYear: number
    headquartersCity: string
    canonicalDomain: string
  }

  /** SEO, OpenGraph & Social Sharing */
  seo: {
    defaultTitle: string
    titleTemplate: string
    description: string
    keywords: string[]
    ogImage: string
    favicon: string
    locale: string
  }

  /** Contact Information & Dojang Operations */
  contact: {
    generalEmail: string
    supportEmail: string
    pressEmail: string
    hotlinePhone: string
    headquartersAddress: {
      facilityName: string
      street: string
      district: string
      city: string
      country: string
      mapLocationUrl: string
    }
    olympicBranchAddress: {
      facilityName: string
      street: string
      district: string
      city: string
      country: string
      mapLocationUrl: string
    }
    operatingHours: {
      weekdays: string
      saturday: string
      sunday: string
    }
  }

  /** Official Social Media Profiles */
  socials: {
    platform: string
    url: string
    handle: string
    ariaLabel: string
  }[]

  /** Frontend & HTTP Security Settings */
  security: {
    headers: {
      contentSecurityPolicy: {
        defaultSrc: string[]
        scriptSrc: string[]
        styleSrc: string[]
        imgSrc: string[]
        fontSrc: string[]
        connectSrc: string[]
        frameSrc: string[]
        frameAncestors: string[]
        baseUri: string[]
        formAction: string[]
        objectSrc: string[]
      }
      xFrameOptions: 'DENY' | 'SAMEORIGIN'
      xContentTypeOptions: 'nosniff'
      referrerPolicy: 'strict-origin-when-cross-origin' | 'no-referrer' | 'same-origin'
      permissionsPolicy: string
      strictTransportSecurity: string
      xXssProtection: string
      crossOriginOpenerPolicy: 'same-origin' | 'same-origin-allow-popups' | 'unsafe-none'
      crossOriginResourcePolicy: 'same-origin' | 'same-site' | 'cross-origin'
    }
    inputSanitization: {
      stripHtmlTags: boolean
      neutralizeScriptProtocols: boolean
      preventCrlfInjection: boolean
      maxInputLength: number
      maxNameLength: number
      maxEmailLength: number
      maxPhoneLength: number
    }
    spamProtection: {
      enableHoneypotTrap: boolean
      honeypotFieldName: string
      formCooldownSeconds: number
      maxSubmissionsPerHour: number
    }
    blockedPathPatterns: string[]
    maliciousQueryPatterns: string[]
  }
}

/**
 * ==============================================================================
 * MASTER CONFIGURATION OBJECT
 * Edit the values below to customize the design, theme, and behavior site-wide!
 * ==============================================================================
 */
export const siteSettings: SiteSettings = {
  // ----------------------------------------------------------------------------
  // 1. BRAND IDENTITY
  // ----------------------------------------------------------------------------
  brand: {
    name: 'Infinity Taekwondo',
    koreanName: '태권도 INFINITY',
    khmerName: 'អុីនហ្វីនីធី តេក្វាន់ដូ',
    chineseName: '无限跆拳道',
    tagline: 'Traditional Taekwondo and freestyle poomsae in Phnom Penh',
    // The one slogan, on every Infinity site. Visitors read it from t.common.slogan, in their language.
    slogan: 'A little courage. Infinite possibilities.',
    // Founded on 16 August 2025 (lib/structuredData.ts gives the full date).
    foundedYear: 2025,
    headquartersCity: 'Phnom Penh, Cambodia',
    // The address people share (infinitytkd.asia forwards to it, a Vercel domain setting). Canonical links, the
    // sitemap, robots.txt, the RSS feed, structured data and link previews are all built from it.
    canonicalDomain: 'https://www.infinitytkd.asia',
  },

  // ----------------------------------------------------------------------------
  // 2. SEO & META TAGS
  // ----------------------------------------------------------------------------
  seo: {
    defaultTitle: 'Infinity Taekwondo | Taekwondo in Phnom Penh',
    titleTemplate: '%s | Infinity Taekwondo',
    description:
      'Traditional Kukkiwon Taekwondo and freestyle poomsae in Phnom Penh, for children, teenagers and adults.',
    keywords: [
      'Taekwondo Cambodia',
      'Infinity Taekwondo',
      'Kukkiwon Black Belt',
      'World Taekwondo Phnom Penh',
      'Martial Arts Tricking',
      'Poomsae Training',
      'Freestyle Poomsae',
      'Taekwondo Demonstration Team',
      'Hosinsul Self-Defense',
      'Kids Martial Arts Phnom Penh',
      'Olympic Stadium Taekwondo Phnom Penh',
      'Kouk Khleang Sen Sok Martial Arts',
    ],
    ogImage: '/logo.svg',
    favicon: '/favicon.svg',
    locale: 'en_US',
  },

  // ----------------------------------------------------------------------------
  // 5. CONTACT ENDPOINTS & DOJANG BRANCH LOCATIONS
  // ----------------------------------------------------------------------------
  contact: {
    generalEmail: 'infinity.tkd.kh@gmail.com',
    supportEmail: 'infinity.tkd.kh@gmail.com',
    pressEmail: 'infinity.tkd.kh@gmail.com',
    hotlinePhone: '012 220 124',

    // The headquarters is the Kouk Khleang branch (data/locations.ts marks it; tests/unit/headquarters.test.ts).
    headquartersAddress: {
      facilityName: 'Kouk Khleang Branch (HQ)',
      street: 'Kouk Khleang, Sen Sok',
      district: 'Khan Sen Sok',
      city: 'Phnom Penh',
      country: 'Cambodia',
      mapLocationUrl: 'https://maps.app.goo.gl/QgYNFhQLwkuQB9LN8',
    },

    olympicBranchAddress: {
      facilityName: 'Olympic Branch',
      street: 'National Olympic Stadium Complex, Charles de Gaulle Blvd',
      district: 'Khan 7 Makara',
      city: 'Phnom Penh',
      country: 'Cambodia',
      mapLocationUrl: 'https://maps.app.goo.gl/Qw3aSuaBCGiFAR6k8',
    },

    // A summary of the class times in data/locations.ts (the source the Locations page and the structured data use).
    operatingHours: {
      weekdays: 'Tuesday – Friday: 07:00 AM – 08:00 PM (Kouk Khleang)',
      saturday: 'Saturday: 07:00 AM – 08:00 PM (Kouk Khleang), 09:00 AM – 11:00 AM (Olympic)',
      sunday: 'Sunday: 07:00 AM – 08:00 PM (Kouk Khleang), 09:00 AM – 11:00 AM (Olympic)',
    },
  },

  // ----------------------------------------------------------------------------
  // 6. SOCIAL MEDIA CHANNELS
  // ----------------------------------------------------------------------------
  // Only accounts Infinity Taekwondo owns. The footer, the contact page and the structured data (`sameAs`, which tells
  // Google and AI assistants which profiles are ours) are all built from this list. Other schools use the
  // "infinitytaekwondo" handles (a school in Texas, one in Indonesia...): never link those. Add YouTube here once the
  // channel exists (tests/unit/socialLinks.test.ts checks every address).
  socials: [
    {
      platform: 'Facebook',
      url: 'https://www.facebook.com/infinity.tkd.kh',
      handle: 'infinity.tkd.kh',
      ariaLabel: 'Follow Infinity Taekwondo on Facebook',
    },
    {
      platform: 'TikTok',
      url: 'https://www.tiktok.com/@infinity.tkd',
      handle: '@infinity.tkd',
      ariaLabel: 'Watch Infinity Taekwondo on TikTok',
    },
    {
      platform: 'Instagram',
      url: 'https://www.instagram.com/infinity.tkd/',
      handle: '@infinity.tkd',
      ariaLabel: 'Follow Infinity Taekwondo on Instagram',
    },
    {
      platform: 'LinkedIn',
      url: 'https://www.linkedin.com/company/infinity-tkd',
      handle: 'infinity-tkd',
      ariaLabel: 'Follow Infinity Taekwondo on LinkedIn',
    },
  ],

  // ----------------------------------------------------------------------------
  // 10. FRONTEND & HTTP SECURITY CONFIGURATION
  // ----------------------------------------------------------------------------
  security: {
    headers: {
      contentSecurityPolicy: {
        defaultSrc: ["'self'"],
        // 'unsafe-eval' is only needed by the dev server (React Refresh); never ship it to production.
        scriptSrc: ["'self'", ...(process.env.NODE_ENV === 'production' ? [] : ["'unsafe-eval'"]), "'unsafe-inline'"],
        // Fonts: Montserrat/Kantumruy are self-hosted by next/font; only Pretendard (Korean) comes from jsDelivr. Only
        // that one font's folder is allowed: jsDelivr hands out anybody's files. Keep it the same in next.config.mjs.
        styleSrc: ["'self'", "'unsafe-inline'", 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/'],
        // Pictures: any https address. Editors paste links from Google Drive, Dropbox, Imgur and other sites
        // (see lib/imageUrl.ts), and no list of hosts could keep up with that. What this gives up: if a script
        // ever ran on a page, it could send data out in a picture request to any host. Nothing in the content
        // can add HTML or scripts (Markdown is rendered without raw HTML), `connect-src` below stays closed to
        // other hosts, and pictures from hosts that are not on config/imageHosts.mjs are loaded by the visitor's
        // own browser with no referrer. Keep this list the same as the img-src in next.config.mjs.
        imgSrc: ["'self'", 'data:', 'blob:', 'https:'],
        fontSrc: ["'self'", 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/', 'data:'],
        connectSrc: ["'self'"],
        frameSrc: ["'self'", 'https://www.youtube-nocookie.com', 'https://www.youtube.com', 'https://www.google.com', 'https://maps.google.com'],
        frameAncestors: ["'none'"],
        baseUri: ["'self'"],
        formAction: ["'self'"],
        objectSrc: ["'none'"],
      },
      xFrameOptions: 'DENY',
      xContentTypeOptions: 'nosniff',
      referrerPolicy: 'strict-origin-when-cross-origin',
      permissionsPolicy:
        'camera=(), microphone=(), geolocation=(), payment=(), usb=(), display-capture=()',
      strictTransportSecurity: 'max-age=63072000; includeSubDomains; preload',
      xXssProtection: '0', // off on purpose, see next.config.mjs
      crossOriginOpenerPolicy: 'same-origin',
      crossOriginResourcePolicy: 'same-origin',
    },

    inputSanitization: {
      stripHtmlTags: true,
      neutralizeScriptProtocols: true,
      preventCrlfInjection: true,
      maxInputLength: 2000,
      maxNameLength: 100,
      maxEmailLength: 254,
      maxPhoneLength: 25,
    },

    spamProtection: {
      enableHoneypotTrap: true,
      honeypotFieldName: 'hp_security_token',
      formCooldownSeconds: 3,
      // Per visitor address. Many phones in Cambodia share one address, so this stays above what one family needs.
      maxSubmissionsPerHour: 20,
    },

    blockedPathPatterns: [
      '/\\.env',
      '/\\.git',
      '/\\.aws',
      '/\\.svn',
      '/\\.ds_store',
      '/\\.htaccess',
      '/\\.htpasswd',
      '/web\\.config',
      '/wp-admin',
      '/wp-login\\.php',
      '/wp-content',
      '/phpmyadmin',
      '/xmlrpc\\.php',
      '/eval-stdin\\.php',
      '^/actuator(?:/|$)',
      '^/server-status(?:/|$)',
      '/etc/passwd',
      '/etc/shadow',
      '/proc/self',
      '^/console(?:/|$)',
      '^/solr(?:/|$)',
      '^/telescope(?:/|$)',
      '\\.php$',
      '\\.sql$',
      '\\.bak$',
      '\\.config$',
      '\\.yml$',
      '\\.yaml$',
      '\\.ini$',
      '\\.log$',
      '\\.(tar|gz|zip|rar|7z)$',
    ],

    maliciousQueryPatterns: [
      '<script\\b',
      '<iframe\\b',
      '<embed\\b',
      '<object\\b',
      'javascript:',
      'vbscript:',
      'data:text/html',
      'union\\s+select',
      '\\bdrop\\b\\s+\\btable\\b',
      'waitfor\\s+delay',
      'sleep\\(\\s*\\d+\\s*\\)',
      '\\.\\.[\\\\/]',
      '%2e%2e[\\\\/]',
      'etc/passwd',
      'win\\.ini',
      'boot\\.ini',
      '\\bon[a-z]{3,15}\\s*=',
      'document\\.cookie',
      'document\\.domain',
      '__proto__',
      'constructor\\[',
      'constructor\\.',
      'prototype\\[',
      'prototype\\.',
      '__defineGetter__',
      '__lookupGetter__',
    ],
  },
}

/** Get full headquarters address string */
export const getHeadquartersFullAddress = () =>
  `${siteSettings.contact.headquartersAddress.street}, ${siteSettings.contact.headquartersAddress.district}, ${siteSettings.contact.headquartersAddress.city}, ${siteSettings.contact.headquartersAddress.country}`

/**
 * What the content editor (/keystatic) needs on top of the public policy: its own font from Google Fonts, the
 * GitHub API it saves through, raw.githubusercontent.com (where it READS the project's files while the GitHub
 * project is public: without it every page that opens a file says "Failed to fetch"; tests/unit/security.test.ts
 * checks this list against the addresses Keystatic's own code uses), and permission to preview whatever image
 * link an editor pastes. The public pages never get these.
 */
export const editorContentSecurityPolicy = {
  styleSrc: ['https://fonts.googleapis.com'],
  fontSrc: ['https://fonts.gstatic.com'],
  imgSrc: ['https:'],
  connectSrc: ['https://api.github.com', 'https://raw.githubusercontent.com'],
}

/** Build formatted CSP header string. `editor` adds what the content editor needs (see above). */
export function buildCspHeader(isFigma = Boolean(process.env.FIGMA), { editor = false }: { editor?: boolean } = {}): string {
  const csp = siteSettings.security.headers.contentSecurityPolicy
  const extra = editor ? editorContentSecurityPolicy : { styleSrc: [], fontSrc: [], imgSrc: [], connectSrc: [] }
  const frameAncestors = isFigma
    ? ["'self'", 'https://*.figma.com', 'https://figma.com']
    : csp.frameAncestors

  return [
    `default-src ${csp.defaultSrc.join(' ')}`,
    `script-src ${csp.scriptSrc.join(' ')}`,
    `style-src ${[...csp.styleSrc, ...extra.styleSrc].join(' ')}`,
    `img-src ${[...csp.imgSrc, ...extra.imgSrc].join(' ')}`,
    `font-src ${[...csp.fontSrc, ...extra.fontSrc].join(' ')}`,
    `connect-src ${[...csp.connectSrc, ...extra.connectSrc].join(' ')}`,
    `frame-src ${csp.frameSrc.join(' ')}`,
    `frame-ancestors ${frameAncestors.join(' ')}`,
    `base-uri ${csp.baseUri.join(' ')}`,
    `form-action ${csp.formAction.join(' ')}`,
    `object-src ${csp.objectSrc.join(' ')}`,
    'upgrade-insecure-requests',
  ].join('; ')
}

export default siteSettings
