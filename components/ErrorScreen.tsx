'use client'

import * as React from 'react'
import Link from '@/components/ui/SiteLink'
import {
  AlertTriangle,
  Compass,
  Home,
  RotateCcw,
  ShieldAlert,
  WifiOff,
  ServerCrash,
  Clock,
  Hammer,
  HelpCircle,
  ArrowRight,
  Sparkles,
  MapPin,
} from 'lucide-react'
import { InfinityLogo } from './InfinityLogo'
import { useLanguage } from '@/context/LanguageContext'
import { SITE_KM } from '@/data/khmer/site'
import { useKhmer } from '@/lib/useKhmer'

export type ErrorType = '404' | '500' | '501' | '502' | '503' | '504' | 'server-error'

interface ErrorScreenProps {
  code: ErrorType
  customTitle?: string
  customMessage?: string
  reset?: () => void
}

interface ErrorConfig {
  code: string
  badge: string
  badgeKo: string
  badgeKm: string
  badgeZh: string
  title: string
  titleKo: string
  titleKm: string
  titleZh: string
  message: string
  messageKo: string
  messageKm: string
  messageZh: string
  icon: React.ElementType
  actionType: 'home' | 'retry' | 'contact'
}

const errorConfigs: Record<ErrorType, ErrorConfig> = {
  '404': {
    code: '404',
    badge: 'Page not found',
    badgeKo: '페이지 없음',
    badgeKm: 'រកមិនឃើញទំព័រ',
    badgeZh: '未找到页面',
    title: 'Page Not Found',
    titleKo: '페이지를 찾을 수 없습니다',
    titleKm: 'រកមិនឃើញទំព័រនេះទេ',
    titleZh: '找不到此页面',
    message: 'This page has moved or does not exist. Check the address, or start again from the home page.',
    messageKo: '페이지가 옮겨졌거나 없습니다. 주소를 확인하거나 홈페이지에서 다시 시작해 주세요.',
    messageKm: 'ទំព័រនេះត្រូវបានផ្លាស់ទី ឬមិនមាន។ សូមពិនិត្យអាសយដ្ឋាន ឬចាប់ផ្តើមឡើងវិញពីទំព័រដើម។',
    messageZh: '此页面已移动或不存在。请检查网址，或从首页重新开始。',
    icon: Compass,
    actionType: 'home',
  },
  '500': {
    code: '500',
    badge: 'Something went wrong',
    badgeKo: '오류가 발생했습니다',
    badgeKm: 'មានបញ្ហាកើតឡើង',
    badgeZh: '出错了',
    title: 'Something Went Wrong',
    titleKo: '문제가 발생했습니다',
    titleKm: 'មានបញ្ហាអ្វីមួយ',
    titleZh: '出了点问题',
    message: 'The page could not load. Please try again. If it keeps happening, call or message us.',
    messageKo: '페이지를 불러오지 못했습니다. 다시 시도해 주세요. 계속되면 전화나 메시지로 알려 주세요.',
    messageKm: 'ទំព័រមិនអាចបើកបានទេ។ សូមព្យាយាមម្តងទៀត។ បើនៅតែកើតឡើង សូមទូរស័ព្ទ ឬផ្ញើសារមកយើង។',
    messageZh: '页面无法加载。请重试。如果问题持续出现，请致电或留言给我们。',
    icon: ServerCrash,
    actionType: 'retry',
  },
  '501': {
    code: '501',
    badge: 'Not ready yet',
    badgeKo: '준비 중',
    badgeKm: 'មិនទាន់រួចរាល់',
    badgeZh: '尚未开放',
    title: 'Not Ready Yet',
    titleKo: '아직 준비 중입니다',
    titleKm: 'មិនទាន់រួចរាល់នៅឡើយទេ',
    titleZh: '尚未准备好',
    message: 'We are still working on this part of the website.',
    messageKo: '이 부분은 아직 준비하고 있습니다.',
    messageKm: 'យើងកំពុងរៀបចំផ្នែកនេះនៃគេហទំព័រ។',
    messageZh: '网站的这一部分仍在制作中。',
    icon: Hammer,
    actionType: 'home',
  },
  '502': {
    code: '502',
    badge: 'Connection problem',
    badgeKo: '연결 문제',
    badgeKm: 'បញ្ហាការតភ្ជាប់',
    badgeZh: '连接问题',
    title: 'Connection Problem',
    titleKo: '연결에 문제가 있습니다',
    titleKm: 'មានបញ្ហាការតភ្ជាប់',
    titleZh: '连接出现问题',
    message: 'The website did not get an answer in time. Please try again in a minute.',
    messageKo: '제시간에 응답을 받지 못했습니다. 잠시 후 다시 시도해 주세요.',
    messageKm: 'គេហទំព័រមិនបានទទួលចម្លើយទាន់ពេលទេ។ សូមព្យាយាមម្តងទៀតក្នុងមួយនាទី។',
    messageZh: '网站没有及时收到响应。请稍后再试。',
    icon: ShieldAlert,
    actionType: 'retry',
  },
  '503': {
    code: '503',
    badge: 'Back soon',
    badgeKo: '곧 돌아옵니다',
    badgeKm: 'នឹងត្រឡប់មកវិញឆាប់ៗ',
    badgeZh: '即将恢复',
    title: 'Back Soon',
    titleKo: '잠시 점검 중입니다',
    titleKm: 'កំពុងថែទាំបណ្តោះអាសន្ន',
    titleZh: '暂时维护中',
    message: 'We are updating the website. Please come back in a few minutes.',
    messageKo: '웹사이트를 업데이트하고 있습니다. 몇 분 후 다시 방문해 주세요.',
    messageKm: 'យើងកំពុងធ្វើបច្ចុប្បន្នភាពគេហទំព័រ។ សូមត្រឡប់មកវិញក្នុងប៉ុន្មាននាទីទៀត។',
    messageZh: '我们正在更新网站。请几分钟后再来。',
    icon: AlertTriangle,
    actionType: 'retry',
  },
  '504': {
    code: '504',
    badge: 'Too slow',
    badgeKo: '응답 지연',
    badgeKm: 'យឺតពេក',
    badgeZh: '响应超时',
    title: 'This Took Too Long',
    titleKo: '응답이 너무 늦습니다',
    titleKm: 'ចំណាយពេលយូរពេក',
    titleZh: '等待时间过长',
    message: 'The website took too long to answer. Check your connection and try again.',
    messageKo: '응답이 너무 오래 걸렸습니다. 인터넷 연결을 확인하고 다시 시도해 주세요.',
    messageKm: 'គេហទំព័រឆ្លើយតបយឺតពេក។ សូមពិនិត្យអ៊ីនធឺណិតរបស់អ្នក ហើយព្យាយាមម្តងទៀត។',
    messageZh: '网站响应时间过长。请检查网络后重试。',
    icon: Clock,
    actionType: 'retry',
  },
  'server-error': {
    code: 'OFFLINE',
    badge: 'No connection',
    badgeKo: '연결 없음',
    badgeKm: 'គ្មានការតភ្ជាប់',
    badgeZh: '无法连接',
    title: 'No Connection',
    titleKo: '연결할 수 없습니다',
    titleKm: 'មិនអាចតភ្ជាប់បាន',
    titleZh: '无法连接',
    message: 'We could not reach the website. Check your internet connection and try again.',
    messageKo: '웹사이트에 연결할 수 없습니다. 인터넷 연결을 확인하고 다시 시도해 주세요.',
    messageKm: 'យើងមិនអាចភ្ជាប់ទៅគេហទំព័របានទេ។ សូមពិនិត្យអ៊ីនធឺណិតរបស់អ្នក ហើយព្យាយាមម្តងទៀត។',
    messageZh: '无法连接到网站。请检查网络连接后重试。',
    icon: WifiOff,
    actionType: 'retry',
  },
}

export function ErrorScreen({ code, customTitle, customMessage, reset }: ErrorScreenProps) {
  const { language } = useLanguage()
  const say = useKhmer(SITE_KM)
  const config = errorConfigs[code] || errorConfigs['404']
  const Icon = config.icon

  // Select language specific copy
  const displayBadge =
    language === 'ko'
      ? config.badgeKo
      : language === 'km'
      ? config.badgeKm
      : language === 'zh'
      ? config.badgeZh
      : config.badge

  const displayTitle = customTitle || (
    language === 'ko'
      ? config.titleKo
      : language === 'km'
      ? config.titleKm
      : language === 'zh'
      ? config.titleZh
      : config.title
  )

  const displayMessage = customMessage || (
    language === 'ko'
      ? config.messageKo
      : language === 'km'
      ? config.messageKm
      : language === 'zh'
      ? config.messageZh
      : config.message
  )

  return (
    <div className="min-h-[85vh] flex items-center justify-center bg-white dark:bg-black text-zinc-900 dark:text-white px-4 py-20 relative overflow-hidden font-sans selection:bg-brand-red selection:text-white transition-colors duration-500">
      {/* Background Ambient Glow */}

      {/* Giant Watermark Error Code */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[26vw] font-black text-black/[0.03] dark:text-white/[0.03] select-none pointer-events-none uppercase tracking-tighter whitespace-nowrap z-0">
        {config.code}
      </div>

      <div className="container mx-auto max-w-2xl text-center relative z-10">
        {/* Animated Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-red/30 bg-brand-red/10 text-brand-red text-xs font-bold uppercase tracking-widest mb-6 backdrop-blur-md">
          <Icon className="w-4 h-4" /> {displayBadge}
        </div>

        {/* Large Code & Title */}
        <div className="mb-6">
          <span className="text-6xl sm:text-8xl md:text-9xl font-black tracking-tighter text-brand-red block leading-none drop-shadow-sm">
            {config.code}
          </span>
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-zinc-900 dark:text-white mt-3">
            {displayTitle}
          </h1>
        </div>

        {/* Descriptive Message */}
        <p className="text-sm sm:text-base md:text-lg text-zinc-600 dark:text-zinc-300 font-light leading-relaxed mb-10 max-w-xl mx-auto px-2">
          {displayMessage}
        </p>

        {/* Primary Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 max-w-md mx-auto mb-12">
          {reset ? (
            <button
              onClick={() => reset()}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-brand-red text-white font-bold uppercase tracking-widest text-xs hover:bg-zinc-900 transition-all flex items-center justify-center gap-2 touch-press cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" /> {say('Try Again')}
            </button>
          ) : (
            <Link
              href="/"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-brand-red text-white font-bold uppercase tracking-widest text-xs hover:bg-zinc-900 dark:hover:bg-white dark:hover:text-black transition-all flex items-center justify-center gap-2 touch-press"
            >
              <Home className="w-4 h-4" /> {say('Return to Homepage')}
            </Link>
          )}

          <Link
            href="/academy"
            className="w-full sm:w-auto px-8 py-4 rounded-full border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-white font-bold uppercase tracking-widest text-xs hover:border-brand-red hover:text-brand-red transition-all flex items-center justify-center gap-2 touch-press"
          >
            {say('See our classes')} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Quick Route Directory Helper */}
        <div className="pt-8 border-t border-zinc-200 dark:border-zinc-800">
          <span className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 block mb-4">
            {say('Go to')}
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs">
            <Link href="/about" className="px-3.5 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-900 hover:text-brand-red transition-colors min-h-[40px] coarse:min-h-[44px] inline-flex items-center touch-press">
              {say('About us')}
            </Link>
            <Link href="/academy" className="px-3.5 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-900 hover:text-brand-red transition-colors min-h-[40px] coarse:min-h-[44px] inline-flex items-center touch-press">
              {say('Courses and belts')}
            </Link>
            <Link href="/achievements" className="px-3.5 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-900 hover:text-brand-red transition-colors min-h-[40px] coarse:min-h-[44px] inline-flex items-center touch-press">
              {say('Medals and results')}
            </Link>
            <Link href="/locations" className="px-3.5 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-900 hover:text-brand-red transition-colors min-h-[40px] coarse:min-h-[44px] inline-flex items-center touch-press">
              {say('Branches')}
            </Link>
            <Link href="/pricing" className="px-3.5 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-900 hover:text-brand-red transition-colors min-h-[40px] coarse:min-h-[44px] inline-flex items-center touch-press">
              {say('Memberships')}
            </Link>
            <Link href="/contact" className="px-3.5 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-900 hover:text-brand-red transition-colors min-h-[40px] coarse:min-h-[44px] inline-flex items-center touch-press">
              {say('Contact us')}
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
