/**
 * The answers to "How did you hear about us?" on the contact form. The academy always receives the English words in
 * `value`; visitors see `label` in their own language. The question is optional, and the form's API accepts only the
 * values listed here (app/api/contact/route.ts).
 */
export const HEARD_FROM = [
  { value: 'Friend or family', label: { en: 'A friend or family member', km: 'មិត្តភក្តិ ឬគ្រួសារ', zh: '朋友或家人', ko: '친구나 가족' } },
  { value: 'Facebook', label: { en: 'Facebook', km: 'Facebook', zh: 'Facebook', ko: 'Facebook' } },
  { value: 'Instagram', label: { en: 'Instagram', km: 'Instagram', zh: 'Instagram', ko: 'Instagram' } },
  { value: 'TikTok', label: { en: 'TikTok', km: 'TikTok', zh: 'TikTok', ko: 'TikTok' } },
  { value: 'Google search', label: { en: 'Google search', km: 'ស្វែងរកតាម Google', zh: 'Google 搜索', ko: 'Google 검색' } },
  { value: 'Google Maps', label: { en: 'Google Maps', km: 'Google Maps', zh: 'Google 地图', ko: 'Google 지도' } },
  { value: 'ChatGPT or another AI', label: { en: 'ChatGPT or another AI', km: 'ChatGPT ឬ AI ផ្សេងទៀត', zh: 'ChatGPT 或其他 AI', ko: 'ChatGPT 등 AI' } },
  { value: 'School or event', label: { en: 'A school or an event', km: 'សាលារៀន ឬព្រឹត្តិការណ៍', zh: '学校或活动', ko: '학교나 행사' } },
  { value: 'Passed by', label: { en: 'I passed the dojang', km: 'ធ្លាប់ឆ្លងកាត់ដូជាំង', zh: '路过道馆', ko: '도장 앞을 지나다가' } },
  { value: 'Something else', label: { en: 'Something else', km: 'ផ្សេងទៀត', zh: '其他', ko: '기타' } },
] as const

export const HEARD_QUESTION = {
  en: { label: 'How did you hear about us? (optional)', none: 'Choose one' },
  km: { label: 'តើអ្នកស្គាល់យើងតាមណា? (មិនបង្ខំ)', none: 'ជ្រើសរើសមួយ' },
  zh: { label: '您是怎么知道我们的？（选填）', none: '请选择' },
  ko: { label: '저희를 어떻게 알게 되셨나요? (선택)', none: '선택해 주세요' },
} as const

/** The value as sent, or '' for an empty or unknown answer. */
export const heardFrom = (value: string): string => HEARD_FROM.find((answer) => answer.value === value)?.value ?? ''
