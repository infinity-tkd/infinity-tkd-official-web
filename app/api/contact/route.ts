import type { NextRequest } from 'next/server'
import {
  sanitizeInput,
  sanitizeEmail,
  sanitizeReach,
  isReachable,
  isValidEmail,
  validateHoneypot,
  detectMaliciousPayload,
} from '@/lib/security'
import { dispatchLead } from '@/lib/notify'
import {
  dispatchFailureResponse,
  jsonError,
  jsonOk,
  readJsonBody,
  rejectCrossOrigin,
  rejectIfRateLimited,
  str,
} from '@/lib/formApi'

export async function POST(request: NextRequest) {
  try {
    const blocked = rejectCrossOrigin(request) ?? rejectIfRateLimited(request, 'contact')
    if (blocked) return blocked

    const body = await readJsonBody(request)
    if (!body) return jsonError('Invalid JSON payload format.', 400)

    // Honeypot: silently accept bot submissions without delivering them.
    if (!validateHoneypot(str(body.hp_security_token))) {
      return jsonOk('Message received.')
    }

    const name = str(body.name)
    const reach = str(body.reach)
    const email = str(body.email)
    const message = str(body.message)

    if (
      detectMaliciousPayload(name) ||
      detectMaliciousPayload(reach) ||
      detectMaliciousPayload(email) ||
      detectMaliciousPayload(message, { prose: true })
    ) {
      return jsonError('Your message contains characters that are not allowed. Please remove any HTML or code.', 400)
    }

    const cleanName = sanitizeInput(name, 100)
    const cleanReach = sanitizeReach(reach)
    const cleanEmail = sanitizeEmail(email)
    const cleanBranch = sanitizeInput(str(body.branch) || 'Kouk Khleang Branch (HQ)', 100)
    const cleanSubject = sanitizeInput(str(body.subject) || 'General question', 100)
    const cleanMessage = sanitizeInput(message, 3000)

    // One way to answer is enough: a phone number or Telegram name, or an email address.
    if (!cleanName || !cleanMessage || (!cleanReach && !cleanEmail)) {
      return jsonError('Please give your name, a phone number or Telegram name, and a message.', 400)
    }
    if (cleanReach && !isReachable(cleanReach)) {
      return jsonError('Please give a phone number or a Telegram name we can reach you on.', 400)
    }
    if (cleanEmail && !isValidEmail(cleanEmail)) {
      return jsonError('Please provide a valid email address.', 400)
    }

    const result = await dispatchLead({
      source: 'contact',
      title: 'New Infinity Taekwondo website message',
      fields: [
        { label: 'Name', value: cleanName },
        { label: 'Phone or Telegram', value: cleanReach || 'Not given' },
        { label: 'Email', value: cleanEmail || 'Not given' },
        { label: 'Branch', value: cleanBranch },
        { label: 'Subject', value: cleanSubject },
      ],
      body: cleanMessage,
    })
    if (!result.ok) return dispatchFailureResponse(result)

    return jsonOk('Your message has been sent successfully. Our team will contact you shortly.')
  } catch (err) {
    console.error('Contact form submission error:', err)
    return jsonError('An unexpected error occurred while processing your request.', 500)
  }
}
