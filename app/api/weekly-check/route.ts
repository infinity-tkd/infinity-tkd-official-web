import type { NextRequest } from 'next/server'
import { SITE_URL } from '@/lib/seo'
import { jsonError, jsonOk } from '@/lib/formApi'
import { dispatchLead } from '@/lib/notify'
import { checkPages, isScheduledCall, weeklyReport } from '@/lib/weeklyCheck'

/** The pages are looked at together (10 seconds at most), then the report is sent (up to three tries). */
export const maxDuration = 60

/** Called by Vercel once a week (vercel.json). See lib/weeklyCheck.ts. */
export async function GET(request: NextRequest) {
  if (!isScheduledCall(request.headers.get('authorization'))) return jsonError('Not allowed.', 401, { 'Cache-Control': 'no-store' })
  const result = await dispatchLead(weeklyReport(await checkPages(SITE_URL)))
  // An error here shows in Vercel's list of runs.
  return result.ok ? jsonOk('Report sent.') : jsonError('The report was not delivered.', 502, { 'Cache-Control': 'no-store' })
}
