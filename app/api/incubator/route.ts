import type { NextRequest } from 'next/server'
import {
  sanitizeInput,
  sanitizeEmail,
  sanitizePhone,
  isValidEmail,
  validateHoneypot,
  detectMaliciousPayload,
} from '@/lib/security'
import { dispatchLead } from '@/lib/notify'
import { answerButtons, messageAnswer, reachForStaff } from '@/lib/staffAnswer'
import {
  dispatchFailureResponse,
  jsonError,
  jsonOk,
  readJsonBody,
  rejectCrossOrigin,
  rejectIfRateLimited,
  str,
} from '@/lib/formApi'

/** Room for a second and third try when Telegram is slow (lib/telegram.ts). */
export const maxDuration = 30

export async function POST(request: NextRequest) {
  try {
    const blocked = rejectCrossOrigin(request) ?? rejectIfRateLimited(request, 'incubator')
    if (blocked) return blocked

    const body = await readJsonBody(request)
    if (!body) return jsonError('Invalid JSON payload format.', 400)

    if (!validateHoneypot(str(body.hp_security_token))) {
      return jsonOk('Idea received.')
    }

    const studentName = str(body.studentName)
    const email = str(body.email)
    const title = str(body.title)
    const summary = str(body.summary)

    if (
      detectMaliciousPayload(studentName) ||
      detectMaliciousPayload(email) ||
      detectMaliciousPayload(title) ||
      detectMaliciousPayload(summary, { prose: true })
    ) {
      return jsonError('Your text contains characters that are not allowed. Please remove any HTML or code.', 400)
    }

    const cleanStudentName = sanitizeInput(studentName, 100)
    const cleanBelt = sanitizeInput(str(body.beltRank), 100)
    const cleanPhone = sanitizePhone(str(body.phone))
    const cleanEmail = sanitizeEmail(email)
    const cleanTrack = sanitizeInput(str(body.track), 100)
    const cleanTitle = sanitizeInput(title, 150)
    const cleanSummary = sanitizeInput(summary, 2000)

    if (!cleanStudentName || !cleanEmail || !cleanPhone || !cleanSummary) {
      return jsonError('Please complete all required fields.', 400)
    }
    if (!isValidEmail(cleanEmail)) {
      return jsonError('Please provide a valid email address.', 400)
    }

    const result = await dispatchLead({
      source: 'incubator',
      title: 'New student project idea',
      icon: '💡',
      tag: 'project',
      fields: [
        { label: 'Student', value: cleanStudentName },
        { label: 'Belt', value: cleanBelt || 'Not provided' },
        { label: 'Phone', value: reachForStaff(cleanPhone) },
        { label: 'Email', value: cleanEmail },
        { label: 'Track', value: cleanTrack || 'Not provided' },
        { label: 'Project', value: cleanTitle || 'Untitled' },
      ],
      body: cleanSummary,
      buttons: answerButtons(cleanPhone, messageAnswer('en', cleanStudentName)),
    })
    if (!result.ok) return dispatchFailureResponse(result)

    return jsonOk('We have your idea. We will read it and get in touch.')
  } catch (err) {
    console.error('Incubator pitch submission error:', err)
    return jsonError('An unexpected error occurred while sending your idea.', 500)
  }
}
