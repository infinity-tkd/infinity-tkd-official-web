/**
 * Shared plumbing for the public form endpoints (contact, join-team, incubator):
 * origin check, rate limit, JSON parsing and consistent JSON error responses.
 */

import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { siteSettings } from '@/config/siteSettings'
import { isCrossSite } from '@/lib/crossSite'
import { getClientIp, isRateLimited } from '@/lib/rateLimit'
import type { DispatchResult } from '@/lib/notify'

export const FALLBACK_CONTACT_HINT =
  'We could not deliver your message right now. Please reach us on WhatsApp or by phone instead.'

export function jsonError(message: string, status: number, headers?: HeadersInit) {
  return NextResponse.json({ error: message }, { status, headers })
}

export function jsonOk(message: string) {
  return NextResponse.json({ success: true, message }, { status: 200, headers: { 'Cache-Control': 'no-store' } })
}

/** Refuses a form sent from another website's page. Returns an error response, or `null` when the request is allowed. */
export function rejectCrossOrigin(request: NextRequest): NextResponse | null {
  return isCrossSite(request.headers) ? jsonError('Forbidden cross-origin request.', 403) : null
}

export function rejectIfRateLimited(request: NextRequest, scope: string): NextResponse | null {
  const ip = getClientIp(request.headers)
  const perHour = siteSettings.security.spamProtection.maxSubmissionsPerHour
  if (
    isRateLimited(`${scope}:${ip}`, { max: 5, windowMs: 60_000 }) ||
    isRateLimited(`${scope}:hour:${ip}`, { max: perHour, windowMs: 3_600_000 })
  ) {
    return jsonError('Too many requests. Please wait a moment before trying again.', 429, { 'Retry-After': '60' })
  }
  return null
}

/** The longest form is about 10 KB, even in Khmer (3 bytes a letter). Anything far bigger is not a form. */
export const MAX_FORM_BYTES = 50_000

/** The form's fields, or `null` when the request is not JSON, is not an object or is far too big. */
export async function readJsonBody(request: NextRequest): Promise<Record<string, unknown> | null> {
  if (!request.headers.get('content-type')?.includes('application/json')) return null
  if (Number(request.headers.get('content-length')) > MAX_FORM_BYTES) return null
  try {
    const text = await request.text()
    if (text.length > MAX_FORM_BYTES) return null
    const body = JSON.parse(text)
    return body && typeof body === 'object' && !Array.isArray(body) ? (body as Record<string, unknown>) : null
  } catch {
    return null
  }
}

/** Coerces an unknown JSON value to a string ('' when missing or not a string). */
export function str(value: unknown): string {
  return typeof value === 'string' ? value : ''
}

/** Maps a failed dispatch to the response the visitor should see. */
export function dispatchFailureResponse(result: Extract<DispatchResult, { ok: false }>) {
  return jsonError(FALLBACK_CONTACT_HINT, result.reason === 'not-configured' ? 503 : 502)
}
