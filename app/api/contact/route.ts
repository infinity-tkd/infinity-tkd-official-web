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
import { heardFrom } from '@/data/heardFrom'
import { isLanguage } from '@/data/translations'
import { LANGUAGE_FOR_STAFF } from '@/data/staffReplies'
import { NO_NOTE, STUDENT_AGES, validChoice, whenForStaff } from '@/lib/freeClass'
import { dispatchLead } from '@/lib/notify'
import { answerButtons, bookingAnswer, messageAnswer, reachForStaff } from '@/lib/staffAnswer'
import { cleanVisitSource } from '@/lib/visitSource'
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
    // Both are optional, and only for the academy to see what brings people here.
    const heard = heardFrom(str(body.heard))
    const cameFrom = cleanVisitSource(str(body.cameFrom))

    // A free class booking (/free-class) also says who it is for and when; anything the timetable does not have is dropped.
    const choice = validChoice({ age: str(body.student), branch: str(body.branchId), day: str(body.day), time: str(body.time) })
    const student = STUDENT_AGES.find((option) => option.id === choice.age)?.value

    // The language of the page the message was written on, so that the staff answer in the same one.
    const language = isLanguage(body.language) ? body.language : 'en'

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
      title: student ? 'New free class booking' : `New website message: ${cleanSubject}`,
      icon: student ? '🥋' : '💬',
      tag: student ? 'booking' : 'message',
      fields: [
        { label: 'Name', value: cleanName },
        ...(student ? [{ label: 'Student', value: student }] : []),
        { label: 'Dojang', value: cleanBranch },
        ...(student ? [{ label: 'Day and time', value: whenForStaff(choice) }] : []),
        ...(cleanReach ? [{ label: 'Phone or Telegram', value: reachForStaff(cleanReach) }] : []),
        ...(cleanEmail ? [{ label: 'Email', value: cleanEmail }] : []),
        { label: 'Language', value: LANGUAGE_FOR_STAFF[language] },
        ...(heard ? [{ label: 'Heard about us from', value: heard }] : []),
        ...(cameFrom ? [{ label: 'Came to the website from', value: cameFrom }] : []),
      ],
      // A booking without a note says nothing that is not already above.
      body: student && cleanMessage === NO_NOTE ? undefined : cleanMessage,
      buttons: answerButtons(cleanReach, student ? bookingAnswer(language, cleanName, choice) : messageAnswer(language, cleanName)),
    })
    if (!result.ok) return dispatchFailureResponse(result)

    return jsonOk('Your message has been sent successfully. Our team will contact you shortly.')
  } catch (err) {
    console.error('Contact form submission error:', err)
    return jsonError('An unexpected error occurred while processing your request.', 500)
  }
}
