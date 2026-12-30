import { KoreanNamePage } from '@/components/korean-name/KoreanNamePage'
import { JsonLd } from '@/components/seo/JsonLd'
import { pageMetadata } from '@/lib/seo'
import { buildBreadcrumbJsonLd } from '@/lib/structuredData'

export const metadata = pageMetadata({
  title: 'Your Name in Korean on a Black Belt',
  description:
    'Type your name and see it in Korean letters on a Taekwondo black belt. Free picture to share, made for fun by Infinity Taekwondo. Your name stays on your phone.',
  path: '/korean-name',
  keywords: ['your name in Korean', 'name in Hangul', 'Korean name on black belt', 'Khmer names in Korean'],
})

export default function Page() {
  return (
    <>
      <JsonLd data={[buildBreadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Your name in Korean', path: '/korean-name' }])]} />
      <KoreanNamePage />
    </>
  )
}
