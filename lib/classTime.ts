/**
 * A class time as people read it: "09:00 AM – 11:00 AM" becomes "9:00 AM – 11:00 AM". The data keeps the two digits,
 * because the opening hours for Google and the links to one class are worked out from them.
 */
export const readableTime = (slot: string): string => slot.replace(/\b0(\d:\d{2})/g, '$1').replace(' - ', ' – ')
