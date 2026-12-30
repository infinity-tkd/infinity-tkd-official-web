import { AcademyPage } from '@/components/academy/AcademyPage'
import { classFormats, studentAgeDivisions } from '@/data/ageDivisions'
import { englishOnly } from '@/data/contentWords'

export default function Page() {
  return <AcademyPage ageGroups={englishOnly(studentAgeDivisions)} formats={englishOnly(classFormats)} />
}
