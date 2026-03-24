import { SingleDateJournalPage } from '@/components/roles/teacher/journal/actions/SingleDateJournalPage'
import { ViewJournalPage } from '@/components/roles/teacher/journal/actions/ViewJournalPage'
import { redirect } from 'next/navigation'

export default async function TeacherJournalActionRoute({ searchParams }) {
	const resolvedParams = await searchParams
	const { classId, subject, date } = resolvedParams

	// Agar sana (date) ham tanlangan bo'lsa, faqat bitta kunlik jurnalni ochamiz
	if (classId && subject && date) {
		return (
			<SingleDateJournalPage classId={classId} subject={subject} date={date} />
		)
	}

	// Agar faqat sinf va fan bo'lsa, umumiy oylik jurnalni ochamiz
	if (classId && subject) {
		return <ViewJournalPage classId={classId} subject={subject} />
	}

	redirect('/dashboards/teacher/journal')
}
