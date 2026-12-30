import type { Metadata } from 'next'
import { ErrorScreenLater } from '@/components/ErrorScreenLater'

export const metadata: Metadata = {
  title: 'Page Not Found (404)',
  robots: {
    index: false,
    follow: false,
  },
}

export default function NotFound() {
  return <ErrorScreenLater code="404" />
}
