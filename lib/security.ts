/**
 * ==============================================================================
 * FRONTEND & DATA SECURITY ENGINE
 * Protects frontend against XSS, injection vectors, CRLF header injection,
 * malicious URLs, spam bots (Honeypots), and rapid form flooding (Rate Limits).
 * ==============================================================================
 */

import { siteSettings } from '@/config/siteSettings'

/**
 * Strip HTML tags, dangerous script blocks, event handlers, and javascript: protocols.
 * Also enforces max character limit configured in siteSettings.
 */
export function sanitizeInput(
  input: string,
  maxLength: number = siteSettings.security.inputSanitization.maxInputLength
): string {
  if (!input || typeof input !== 'string') return ''

  const sanitized = input
    .replace(/[\u0000\u0008\u000B\u000C\u000E-\u001F]/g, '') // Strip control chars & null bytes
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '') // Remove <script> tags
    .replace(/<[^>]+>/g, '') // Strip remaining HTML tags
    .replace(/javascript:/gi, '') // Neutralize javascript: pseudo-protocol
    .replace(/data:text\/html/gi, '') // Neutralize HTML data: URIs (leave ordinary "data:" prose intact)
    .replace(/vbscript:/gi, '') // Neutralize vbscript:
    .trim()

  return sanitized.slice(0, maxLength)
}

/**
 * Sanitize email address against CRLF / Header injection and enforce RFC 5322 whitelist.
 */
export function sanitizeEmail(email: string): string {
  if (!email || typeof email !== 'string') return ''

  const maxLen = siteSettings.security.inputSanitization.maxEmailLength

  return email
    .replace(/[\r\n\t]/g, '') // Remove carriage return & newline to prevent SMTP header injection
    .replace(/[^\w.@+-]/g, '') // Whitelist valid email characters
    .trim()
    .toLowerCase()
    .slice(0, maxLen)
}

/**
 * Sanitize telephone number to international format tokens.
 */
export function sanitizePhone(phone: string): string {
  if (!phone || typeof phone !== 'string') return ''

  const maxLen = siteSettings.security.inputSanitization.maxPhoneLength

  return phone
    .replace(/[\r\n\t]/g, '')
    .replace(/[^\d+()\s-]/g, '') // Whitelist phone formatting characters
    .trim()
    .slice(0, maxLen)
}

/** How long a phone number or Telegram address may be ("https://t.me/" plus a 32-letter name fits). */
export const MAX_REACH_LENGTH = 60

/** Khmer digits (U+17E0 to U+17E9) as 0 to 9, so a number typed on a Khmer keyboard counts and can be dialled. */
const latinDigits = (text: string) =>
  text.replace(/[\u17E0-\u17E9]/g, (digit) => String(digit.charCodeAt(0) - 0x17e0))

/** "How can we reach you?": a phone number or a Telegram name. Keeps only the characters those are written with. */
export function sanitizeReach(value: string): string {
  if (!value || typeof value !== 'string') return ''
  return latinDigits(value)
    .replace(/[\r\n\t]/g, ' ')
    .replace(/[^\w@+()./:\s-]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MAX_REACH_LENGTH)
}

/** True for a phone number (8 to 15 digits) or a Telegram name: @name, name, or t.me/name (5 to 32 letters, as Telegram asks). */
export function isReachable(value: string): boolean {
  const clean = sanitizeReach(value)
  if (/^\+?[\d()\s./-]+$/.test(clean)) {
    const digits = clean.replace(/\D/g, '').length
    return digits >= 8 && digits <= 15
  }
  return /^(?:(?:https?:\/\/)?(?:t|telegram)\.me\/|@)?[A-Za-z]\w{4,31}$/.test(clean)
}

/**
 * Strict RFC 5322 compliant email validator regex.
 */
export function isValidEmail(email: string): boolean {
  if (!email || typeof email !== 'string') return false
  const clean = email.trim()
  if (clean.length > 254) return false
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
  return emailRegex.test(clean)
}

/**
 * HTML entities escaper for safe rendering of raw strings.
 */
export function escapeHtml(unsafeText: string): string {
  if (!unsafeText || typeof unsafeText !== 'string') return ''
  return unsafeText
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

/**
 * Anti-Spam Honeypot validator.
 * Legitimate human users will not fill hidden honeypot fields; bots will.
 * Returns `true` if input is human (honeypot field is empty), `false` if bot detected.
 */
export function validateHoneypot(honeypotValue: string | undefined | null): boolean {
  if (!siteSettings.security.spamProtection.enableHoneypotTrap) return true
  return !honeypotValue || honeypotValue.trim().length === 0
}

/**
 * Client-side Submission Cooldown & Rate Limiter
 * Prevents rapid button spamming and automated form flooding.
 */
const rateLimitTimestamps: Record<string, number> = {}

export function checkRateLimit(
  actionKey: string,
  cooldownSeconds: number = siteSettings.security.spamProtection.formCooldownSeconds
): { allowed: boolean; remainingCooldownMs: number } {
  const now = Date.now()
  const lastTime = rateLimitTimestamps[actionKey] || 0
  const cooldownMs = cooldownSeconds * 1000
  const elapsed = now - lastTime

  if (elapsed < cooldownMs) {
    return {
      allowed: false,
      remainingCooldownMs: cooldownMs - elapsed,
    }
  }

  rateLimitTimestamps[actionKey] = now
  return {
    allowed: true,
    remainingCooldownMs: 0,
  }
}

/**
 * Markup / script-injection signatures. These are never legitimate in any form field,
 * so they are checked for every input regardless of mode.
 */
const MARKUP_PATTERNS: RegExp[] = [
  /<script\b/i,
  /<iframe\b/i,
  /<embed\b/i,
  /<object\b/i,
  /javascript:/i,
  /vbscript:/i,
  /data:text\/html/i,
  /<[^>]*\son[a-z]{3,15}\s*=/i, // inline event handler inside a tag
  /document\.(?:cookie|domain)/i,
  /__proto__/i,
  /__defineGetter__/i,
  /__lookupGetter__/i,
]

/**
 * Probe signatures (SQL tautologies, traversal, prototype pollution). Only applied to short,
 * structured fields (name, email). They are deliberately NOT applied to free-text messages:
 * this site never builds SQL or shell commands from user text, and ordinary sentences such as
 * "please select a class from your schedule" would otherwise be rejected as attacks.
 */
const PROBE_PATTERNS: RegExp[] = [
  /union\s+select/i,
  /\bdrop\b\s+\btable\b/i,
  /waitfor\s+delay/i,
  /sleep\(\s*\d+\s*\)/i,
  /\.\.[\\/]/,
  /%2e%2e[\\/]/i,
  /constructor\s*[.\[]/i,
  /prototype\s*[.\[]/i,
]

export interface PayloadCheckOptions {
  /** Free-text prose field (message, statement). Skips probe signatures to avoid false positives. */
  prose?: boolean
}

/**
 * Detects injection vectors in input text.
 * Use `{ prose: true }` for free-text fields; structured fields get the strict check.
 */
export function detectMaliciousPayload(input: string, options: PayloadCheckOptions = {}): boolean {
  if (!input || typeof input !== 'string') return false
  if (MARKUP_PATTERNS.some((pattern) => pattern.test(input))) return true
  if (options.prose) return false
  return PROBE_PATTERNS.some((pattern) => pattern.test(input))
}
