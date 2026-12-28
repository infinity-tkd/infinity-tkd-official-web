/**
 * The answers that the buttons under a Telegram message start with (lib/staffAnswer.ts), in the language the visitor used
 * on the website. They are only typed into the chat: a member of staff reads them, changes them if needed, and sends them.
 *
 * {name}, {when}, {branch} and {map} are filled in. The facts are those of the booking page (data/freeClassCopy.ts).
 * The Khmer, Chinese and Korean are written for review: a native reader should check them.
 */
import type { Language } from '@/data/translations'

interface StaffReplies {
  /** A free class with a day and a time. */
  booking: string
  /** A free class, but the day or the time is still open. */
  bookingOpen: string
  /** Anything else. */
  message: string
  days: Record<string, string>
}

export const STAFF_REPLIES: Record<Language, StaffReplies> = {
  en: {
    booking:
      'Hello {name}, this is Infinity Taekwondo. Your free class is booked: {when}, {branch}. Please come ten minutes early and bring water. The way there: {map}',
    bookingOpen: 'Hello {name}, this is Infinity Taekwondo. Thank you for asking about a free class. Which day and time suit you?',
    message: 'Hello {name}, this is Infinity Taekwondo. Thank you for your message. ',
    days: {
      Monday: 'Monday',
      Tuesday: 'Tuesday',
      Wednesday: 'Wednesday',
      Thursday: 'Thursday',
      Friday: 'Friday',
      Saturday: 'Saturday',
      Sunday: 'Sunday',
    },
  },
  km: {
    booking:
      'សួស្តី {name}! យើងជាអុីនហ្វីនីធី តេក្វាន់ដូ។ ថ្នាក់ឥតគិតថ្លៃរបស់អ្នក៖ {when} នៅ {branch}។ សូមមកមុនម៉ោងដប់នាទី ហើយយកទឹកមកជាមួយ។ {map}',
    bookingOpen: 'សួស្តី {name}! យើងជាអុីនហ្វីនីធី តេក្វាន់ដូ។ សូមអរគុណ។ តើថ្ងៃណា និងម៉ោងណាងាយស្រួលសម្រាប់អ្នក?',
    message: 'សួស្តី {name}! យើងជាអុីនហ្វីនីធី តេក្វាន់ដូ។ សូមអរគុណសម្រាប់សាររបស់អ្នក។ ',
    days: {
      Monday: 'ថ្ងៃចន្ទ',
      Tuesday: 'ថ្ងៃអង្គារ',
      Wednesday: 'ថ្ងៃពុធ',
      Thursday: 'ថ្ងៃព្រហស្បតិ៍',
      Friday: 'ថ្ងៃសុក្រ',
      Saturday: 'ថ្ងៃសៅរ៍',
      Sunday: 'ថ្ងៃអាទិត្យ',
    },
  },
  zh: {
    booking: '{name}，您好！这里是无限跆拳道。您的免费课程已预约：{when}，{branch}。请提前十分钟到，并带上水。路线：{map}',
    bookingOpen: '{name}，您好！这里是无限跆拳道。感谢您咨询免费课程。您哪天、什么时间方便？',
    message: '{name}，您好！这里是无限跆拳道。感谢您的留言。',
    days: {
      Monday: '星期一',
      Tuesday: '星期二',
      Wednesday: '星期三',
      Thursday: '星期四',
      Friday: '星期五',
      Saturday: '星期六',
      Sunday: '星期日',
    },
  },
  ko: {
    booking:
      '{name}님, 안녕하세요. 인피니티 태권도입니다. 무료 수업이 예약되었습니다: {when}, {branch}. 10분 일찍 오시고 물을 가져오세요. 오시는 길: {map}',
    bookingOpen: '{name}님, 안녕하세요. 인피니티 태권도입니다. 무료 수업에 관심 가져 주셔서 감사합니다. 어느 요일과 시간이 좋으신가요?',
    message: '{name}님, 안녕하세요. 인피니티 태권도입니다. 메시지 감사합니다. ',
    days: {
      Monday: '월요일',
      Tuesday: '화요일',
      Wednesday: '수요일',
      Thursday: '목요일',
      Friday: '금요일',
      Saturday: '토요일',
      Sunday: '일요일',
    },
  },
}

/** The language as the staff read it, so that they answer in the right one. */
export const LANGUAGE_FOR_STAFF: Record<Language, string> = { en: 'English', km: 'Khmer', zh: 'Chinese', ko: 'Korean' }
